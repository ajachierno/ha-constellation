"""One voice call, from the card's messages to OpenRouter's and back."""

import asyncio
import base64
import json
import logging

import aiohttp
import pytest
from homeassistant.components.homeassistant.exposed_entities import async_expose_entity
from homeassistant.components.light import ColorMode, LightEntity
from homeassistant.components.lock import LockEntity
from homeassistant.config_entries import SOURCE_REAUTH
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import llm
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    MockUser,
    setup_test_component_platform,
)

from custom_components.constellation import session, tools
from custom_components.constellation.const import (
    DEFAULT_OPTIONS,
    DOMAIN,
    NAMED_DEVICE_PROMPT,
)
from custom_components.constellation.guard import REFUSAL
from custom_components.constellation.session import Call
from tests.common import SlowTool, StubTool, about, settle, until, use_tool
from tests.fake_openrouter import (
    FakeSocket,
    response_created,
    response_done,
    tool_call,
)

pytestmark = pytest.mark.usefixtures("integration", "hass_storage")

KEY = "test-key-good"
SECOND = b"\x01\x00" * 24000  # One second of audio.
FRAME = base64.b64encode(b"\x01\x02").decode()


def b64(data: bytes) -> str:
    return base64.b64encode(data).decode()


def listen(clock, seconds: float, *calls: Call) -> None:
    """Let time pass while the cards keep sending audio, as they always do."""
    while seconds > 0:
        clock.tick(min(seconds, 2))
        seconds -= 2
        for call in calls:
            call.append_audio(FRAME)


class Card:
    """Keeps what a call sends to the card."""

    def __init__(self) -> None:
        self.messages: list[dict] = []

    def of(self, kind: str) -> list[dict]:
        return [m for m in self.messages if m["type"] == kind]

    @property
    def states(self) -> list[str]:
        return [m["state"] for m in self.of("state")]

    @property
    def reasons(self) -> list[str]:
        return [m["reason"] for m in self.of("ended")]

    async def wait(self, message: dict, count: int = 1) -> None:
        await until(lambda: self.messages.count(message) >= count)

    async def wait_ended(self) -> None:
        await until(lambda: self.reasons)


class TestLight(LightEntity):
    _attr_name = "Kitchen light"
    _attr_unique_id = "kitchen"
    _attr_supported_color_modes = {ColorMode.ONOFF}
    _attr_color_mode = ColorMode.ONOFF
    _attr_is_on = False
    turned_on = 0

    async def async_turn_on(self, **kwargs) -> None:
        self.turned_on += 1
        self._attr_is_on = True


class TestLock(LockEntity):
    _attr_name = "Front door"
    _attr_unique_id = "front_door"
    _attr_is_locked = True

    async def async_unlock(self, **kwargs) -> None:
        self._attr_is_locked = False


@pytest.fixture
async def house(hass: HomeAssistant) -> dict:
    """A light and a lock that voice control may see."""
    entities = {"light": TestLight(), "lock": TestLock()}
    ids = {"light": "light.kitchen_light", "lock": "lock.front_door"}
    for domain, entity in entities.items():
        setup_test_component_platform(hass, domain, [entity])
        assert await async_setup_component(hass, domain, {domain: {"platform": "test"}})
    await hass.async_block_till_done()
    for entity_id in ids.values():
        assert hass.states.get(entity_id)
        async_expose_entity(hass, "conversation", entity_id, True)
    return entities


@pytest.fixture
async def make_call(hass: HomeAssistant, clock, fake_openrouter, local_auth):
    """Make calls on one entry, and hang up whatever is left at the end."""
    calls: list[Call] = []
    entry: MockConfigEntry | None = None
    admins = await hass.auth.async_get_group("system-admin")
    user = MockUser(id="test-user", name="Test User", groups=[admins])
    user.add_to_hass(hass)

    async def make(**options) -> tuple[Call, Card]:
        nonlocal entry
        if entry is None:
            entry = MockConfigEntry(
                domain=DOMAIN,
                data={"api_key": KEY},
                options=DEFAULT_OPTIONS | options,
            )
            entry.add_to_hass(hass)
            assert await hass.config_entries.async_setup(entry.entry_id)
            await hass.async_block_till_done()
        else:
            hass.config_entries.async_update_entry(
                entry, options=entry.options | options
            )
        card = Card()
        calls.append(Call(hass, entry, user, card.messages.append))
        return calls[-1], card

    yield make
    for call in calls:
        await call.end("user")
    await settle(hass)


@pytest.fixture
def start_call(make_call, fake_openrouter):
    """Start a call; returns it, the card and the socket, past session.update."""

    async def start(**options) -> tuple[Call, Card, FakeSocket]:
        call, card = await make_call(**options)
        await call.start()
        count = len(fake_openrouter.sockets) + 1
        socket = await fake_openrouter.wait_connected(count)
        assert (await socket.next_event())["type"] == "session.update"
        return call, card, socket

    return start


def usage_of(hass: HomeAssistant):
    return hass.config_entries.async_entries(DOMAIN)[0].runtime_data.usage


async def assert_over(hass, call, card, socket, reason, seconds=None) -> None:
    """A call has ended completely: nothing of it is left running."""
    await card.wait_ended()
    assert card.reasons == [reason]
    assert card.messages[-1] == {"type": "ended", "reason": reason}
    data = hass.config_entries.async_entries(DOMAIN)[0].runtime_data
    assert call not in data.calls
    if socket:
        await socket.wait_closed()
    await settle(hass)
    counted = data.usage.seconds_today()
    if seconds is not None:
        assert counted == about(seconds)
    # Recorded once, and nothing goes on counting.
    await call.end("user")
    assert data.usage.seconds_today() == counted
    assert data.usage._cancel_timer is None
    assert card.reasons == [reason]


CREATED = response_created()
DONE = response_done()
CANCELLED = response_done(status="cancelled")


async def tool_output(socket: FakeSocket, call_id: str = "call_1") -> dict:
    """The next event, which has to be the output of a tool."""
    event = await socket.next_event()
    assert event["type"] == "conversation.item.create"
    item = event["item"]
    assert item["type"] == "function_call_output"
    assert item["call_id"] == call_id
    return json.loads(item["output"])


# Opening a call


async def test_first_message_opens_the_session(
    hass: HomeAssistant, house, make_call, fake_openrouter
):
    call, card = await make_call(prompt="Be brief.", voice="cedar")
    await call.start()
    event = await fake_openrouter.next_event()

    assert event["type"] == "session.update"
    settings = event["session"]
    api = await llm.async_get_api(
        hass,
        llm.LLM_API_ASSIST,
        llm.LLMContext(DOMAIN, None, "en", "conversation", None),
    )
    assert api.api_prompt
    # The house rules end with ours: one name for a device, and not its room.
    assert "exactly one of those names" in NAMED_DEVICE_PROMPT
    assert "no area" in NAMED_DEVICE_PROMPT
    assert settings["instructions"] == (
        f"Be brief.\n\n{api.api_prompt}\n\n{NAMED_DEVICE_PROMPT}"
    )
    assert settings["audio"]["output"]["voice"] == "cedar"
    names = [tool["name"] for tool in settings["tools"]]
    assert names == [tool.name for tool in api.tools]
    turn_on = settings["tools"][names.index("intent__HassTurnOn")]
    assert turn_on.keys() == {"type", "name", "description", "parameters"}
    assert turn_on["type"] == "function"
    assert turn_on["parameters"]["type"] == "object"
    assert "name" in turn_on["parameters"]["properties"]

    await card.wait({"type": "state", "state": "ready"})
    assert card.states == ["connecting", "ready"]
    assert fake_openrouter.ws_headers["Authorization"] == f"Bearer {KEY}"
    assert fake_openrouter.model == DEFAULT_OPTIONS["model"]


async def test_house_control_off_sends_no_tools(house, make_call, fake_openrouter):
    call, _ = await make_call(house_control=False, prompt="Be brief.")
    await call.start()
    settings = (await fake_openrouter.next_event())["session"]
    assert settings["tools"] == []
    assert settings["instructions"] == "Be brief."

    # A tool the model makes up all the same is not run.
    await use_tool(fake_openrouter, "intent__HassTurnOn", {"name": "light"})
    assert "error" in await tool_output(fake_openrouter.sockets[0])
    assert house["light"].turned_on == 0


async def test_call_starts_without_the_assist_api(
    make_call, fake_openrouter, monkeypatch, caplog
):
    async def no_api(*args):
        raise HomeAssistantError("API assist not found")

    monkeypatch.setattr(llm, "async_get_api", no_api)
    call, card = await make_call(prompt="Be brief.")
    await call.start()
    settings = (await fake_openrouter.next_event())["session"]
    assert settings["tools"] == []
    assert settings["instructions"] == "Be brief."
    await card.wait({"type": "state", "state": "ready"})
    warnings = [r for r in caplog.records if r.levelno == logging.WARNING]
    assert [r.name for r in warnings if DOMAIN in r.name] == [tools.__name__]


async def test_tool_that_cannot_be_described_is_left_out(
    make_call, fake_openrouter, add_tools
):
    class OddTool(StubTool):
        @property
        def parameters(self):
            raise ValueError

    add_tools(OddTool("test__odd", None), StubTool("test__fine", None))
    call, _ = await make_call()
    await call.start()
    settings = (await fake_openrouter.next_event())["session"]
    names = [tool["name"] for tool in settings["tools"]]
    assert "test__fine" in names
    assert "test__odd" not in names


async def test_running_call_keeps_its_options(hass, clock, start_call):
    first, card, socket = await start_call(max_call_minutes=5, silence_seconds=600)
    second, _, _ = await start_call(max_call_minutes=1)
    listen(clock, 61, first, second)
    await settle(hass)
    calls = hass.config_entries.async_entries(DOMAIN)[0].runtime_data.calls
    assert calls == {first}
    listen(clock, 240, first)
    await assert_over(hass, first, card, socket, "max_length")


# Audio and phases


async def test_card_audio_goes_upstream(start_call):
    call, _, socket = await start_call()
    frame = b64(b"\x01\x02" * 480)
    call.append_audio(frame)
    call.append_audio(frame)
    for _ in range(2):
        assert await socket.next_event() == {
            "type": "input_audio_buffer.append",
            "audio": frame,
        }


async def test_bad_frames_are_dropped(start_call):
    call, card, socket = await start_call()
    too_big = b64(bytes(70 * 1024))
    for bad in (too_big, "not base64!", "é", "", "A", b64(b"\x01\x02\x03")):
        call.append_audio(bad)
    largest = b64(bytes(64 * 1024))
    call.append_audio(largest)
    assert (await socket.next_event())["audio"] == largest
    assert not card.reasons


async def test_audio_far_ahead_of_the_clock_is_dropped(clock, start_call):
    call, card, socket = await start_call()
    tenth = b64(SECOND[: len(SECOND) // 10])
    for _ in range(50):
        call.append_audio(tenth)
    await asyncio.sleep(0.05)
    sent = [e for e in socket.received if e["type"] == "input_audio_buffer.append"]
    assert 20 <= len(sent) <= 21
    # The allowance fills up again as time passes.
    clock.tick(1.1)
    for _ in range(50):
        call.append_audio(tenth)
    await asyncio.sleep(0.05)
    sent = [e for e in socket.received if e["type"] == "input_audio_buffer.append"]
    assert 30 <= len(sent) <= 32
    assert not card.reasons


async def test_slow_connection_keeps_the_latest_audio(clock, start_call, monkeypatch):
    call, card, socket = await start_call()
    go = asyncio.Event()
    original = aiohttp.ClientWebSocketResponse.send_json

    async def slow(ws, event):
        await go.wait()
        await original(ws, event)

    monkeypatch.setattr(aiohttp.ClientWebSocketResponse, "send_json", slow)
    # Six seconds in pieces of half a second, each of them different.
    frames = [b64(bytes([n, 0]) * 12000) for n in range(12)]
    for frame in frames:
        clock.tick(0.5)
        call.append_audio(frame)
        await asyncio.sleep(0.005)
    await use_tool(socket, "no_such_tool", {})
    await card.wait({"type": "state", "state": "thinking"})
    go.set()
    await until(lambda: len(socket.received) == 8)
    sent = [e["audio"] for e in socket.received if "audio" in e]
    # The first one was on its way already, then the last two seconds.
    assert sent == [frames[0], *frames[-4:]]
    # Everything that isn't audio still gets there.
    kinds = [e["type"] for e in socket.received if "audio" not in e]
    assert kinds == ["session.update", "conversation.item.create", "response.create"]


async def test_audio_outside_a_call_is_dropped(make_call, fake_openrouter):
    call, card = await make_call()
    call.append_audio(b64(b"\x01\x02"))
    await call.start()
    call.append_audio(b64(b"\x01\x02"))
    assert (await fake_openrouter.next_event())["type"] == "session.update"
    await call.end("user")
    call.append_audio(b64(b"\x01\x02"))
    await fake_openrouter.wait_client_closed()
    assert len(fake_openrouter.received) == 1


async def test_reply_reaches_the_card(start_call):
    _, card, socket = await start_call()
    for event in (
        {"type": "input_audio_buffer.speech_started"},
        {"type": "input_audio_buffer.speech_stopped"},
        CREATED,
        {"type": "response.output_audio_transcript.delta", "delta": "Hel"},
        {"type": "response.output_audio.delta", "delta": "AAAA"},
        {"type": "response.output_audio_transcript.delta", "delta": "lo"},
        {"type": "response.output_audio.delta", "delta": "BBBB"},
        DONE,
    ):
        await socket.push(event)
    await card.wait({"type": "state", "state": "ready"}, 2)
    assert card.messages == [
        {"type": "state", "state": "connecting"},
        {"type": "state", "state": "ready"},
        {"type": "interrupt"},
        {"type": "state", "state": "hearing"},
        {"type": "state", "state": "thinking"},
        {"type": "words", "text": "Hel"},
        {"type": "audio", "data": "AAAA"},
        {"type": "state", "state": "speaking"},
        {"type": "words", "text": "lo"},
        {"type": "audio", "data": "BBBB"},
        {"type": "reply_end"},
        {"type": "state", "state": "ready"},
    ]


async def test_rest_of_an_interrupted_reply_is_dropped(start_call):
    _, card, socket = await start_call()
    late = [
        {"type": "response.output_audio.delta", "delta": "LATE"},
        {"type": "response.output_audio_transcript.delta", "delta": "late"},
    ]
    for event in (
        CREATED,
        {"type": "response.output_audio.delta", "delta": "AAAA"},
        {"type": "input_audio_buffer.speech_started"},
        *late,
        CANCELLED,
        {"type": "input_audio_buffer.speech_stopped"},
        CREATED,
        {"type": "response.output_audio.delta", "delta": "BBBB"},
        DONE,
    ):
        await socket.push(event)
    await card.wait({"type": "reply_end"})
    assert [m["data"] for m in card.of("audio")] == ["AAAA", "BBBB"]
    assert not card.of("words")
    assert len(card.of("reply_end")) == 1
    replying = ["thinking", "speaking"]
    assert card.states[2:7] == [*replying, "hearing", *replying]


async def test_unknown_and_odd_events_change_nothing(start_call):
    _, card, socket = await start_call()
    await card.wait({"type": "state", "state": "ready"})
    before = list(card.messages)
    for event in (
        {"type": "something.new", "delta": "AAAA"},
        "not json",
        "[]",
        {"type": "response.output_audio.delta"},
        {"type": "response.output_audio.delta", "delta": 5},
        {"type": "response.output_audio_transcript.delta", "delta": None},
    ):
        await socket.push(event)
    last = {"type": "response.output_audio_transcript.delta", "delta": "end"}
    await socket.push(last)
    await card.wait({"type": "words", "text": "end"})
    assert card.messages == [*before, {"type": "words", "text": "end"}]


# Tools


async def test_tool_runs_once_and_answers(hass, house, start_call):
    _, card, socket = await start_call()
    await socket.push(CREATED)
    await socket.push(tool_call("intent__HassTurnOn", {"name": "Kitchen light"}))
    # The user can still take it back while the response is being made.
    await handled(socket)
    assert house["light"].turned_on == 0
    assert "working" not in card.states

    await socket.push(DONE)
    output = await tool_output(socket)
    assert output["response_type"] == "action_done"
    assert house["light"].turned_on == 1
    assert hass.states.get("light.kitchen_light").state == "on"
    assert hass.states.get("light.kitchen_light").context.user_id == "test-user"

    assert await socket.next_event() == {"type": "response.create"}
    assert card.states[-2:] == ["working", "thinking"]
    # Later responses don't run it again.
    await push_all(card, socket, response_created("resp_2"), response_done("resp_2"))
    assert house["light"].turned_on == 1


@pytest.mark.parametrize("status", ["cancelled", "failed", "incomplete"])
async def test_tools_of_a_response_that_was_not_completed(
    house, start_call, clock, status
):
    """Such as "turn off the heating, no wait"."""
    _, card, socket = await start_call()
    light = tool_call("intent__HassTurnOn", {"name": "Kitchen light"})
    await push_all(card, socket, CREATED, light, STARTED, response_done(status=status))
    await push_all(card, socket, STOPPED, response_created("resp_2"))
    await push_all(card, socket, response_done("resp_2"))
    assert house["light"].turned_on == 0
    assert "working" not in card.states
    assert [event["type"] for event in socket.received] == ["session.update"]


async def test_tools_run_for_their_own_response(start_call, add_tools):
    one, two = SlowTool("test__one"), SlowTool("test__two")
    one.go.set()
    two.go.set()
    add_tools(one, two)
    _, card, socket = await start_call()
    await push_all(
        card,
        socket,
        CREATED,
        tool_call("test__one", {}, "a", "resp_1"),
        STARTED,
        response_created("resp_2"),
        tool_call("test__two", {}, "b", "resp_2"),
        CANCELLED,
        STOPPED,
    )
    assert not one.args + two.args
    await socket.push(response_done("resp_2"))
    assert await tool_output(socket, "b") == {"from": "test__two"}
    assert not one.args


@pytest.mark.parametrize("response", [{}, {"id": "resp_1"}, None])
async def test_response_that_gives_no_status_counts_as_completed(
    start_call, add_tools, response
):
    tool = SlowTool("test__tool")
    tool.go.set()
    add_tools(tool)
    _, _, socket = await start_call()
    await socket.push(tool_call("test__tool", {}))
    await socket.push({"type": "response.done", "response": response})
    assert await tool_output(socket) == {"from": "test__tool"}
    assert len(tool.args) == 1


async def test_two_tools_get_one_reply(start_call, add_tools):
    quick, slow = SlowTool("test__quick"), SlowTool("test__slow")
    add_tools(quick, slow)
    _, card, socket = await start_call()
    await socket.push(CREATED)
    await socket.push(tool_call("test__quick", {}, "a"))
    await socket.push(tool_call("test__slow", {}, "b"))
    await socket.push(DONE)
    await card.wait({"type": "reply_end"})
    quick.go.set()
    assert await tool_output(socket, "a") == {"from": "test__quick"}
    await asyncio.sleep(0.02)
    assert socket.received[-1]["type"] == "conversation.item.create"
    assert card.states[-1] == "working"
    slow.go.set()
    assert await tool_output(socket, "b") == {"from": "test__slow"}
    assert await socket.next_event() == {"type": "response.create"}

    await socket.push(CREATED)
    await socket.push(DONE)
    await card.wait({"type": "reply_end"}, 2)
    kinds = [event["type"] for event in socket.received]
    assert kinds.count("response.create") == 1


async def test_two_tools_done_at_once_get_one_reply(start_call, add_tools):
    one, two = SlowTool("test__one"), SlowTool("test__two")
    one.go.set()
    two.go.set()
    add_tools(one, two)
    _, card, socket = await start_call()
    for event in (
        CREATED,
        tool_call("test__one", {}, "a"),
        tool_call("test__two", {}, "b"),
        DONE,
    ):
        await socket.push(event)
    await tool_output(socket, "a")
    await tool_output(socket, "b")
    assert await socket.next_event() == {"type": "response.create"}
    await socket.push(CREATED)
    await socket.push(DONE)
    await card.wait({"type": "reply_end"}, 2)
    kinds = [event["type"] for event in socket.received]
    assert kinds.count("response.create") == 1


def creates(socket: FakeSocket) -> int:
    """How often a reply was asked for."""
    return socket.received.count({"type": "response.create"})


async def test_no_reply_is_asked_for_while_the_user_speaks(start_call, add_tools):
    slow = SlowTool("test__slow")
    add_tools(slow)
    _, card, socket = await start_call()
    await use_tool(socket, "test__slow", {})
    await push_all(card, socket, STARTED)
    slow.go.set()
    assert await tool_output(socket) == {"from": "test__slow"}
    assert card.states[-1] == "hearing"
    # OpenRouter makes the reply by itself once they stop.
    second = response_created("resp_2")
    await push_all(card, socket, STOPPED, second, response_done("resp_2"))
    assert creates(socket) == 0


async def test_a_new_turn_drops_the_wish_for_a_reply(start_call, add_tools):
    slow = SlowTool("test__slow")
    add_tools(slow)
    _, card, socket = await start_call()
    await use_tool(socket, "test__slow", {})
    # The tool is done during another response, so its reply has to wait.
    await push_all(card, socket, response_created("resp_2"))
    slow.go.set()
    await tool_output(socket)
    await push_all(card, socket, STARTED, response_done("resp_2", "cancelled"), STOPPED)
    await push_all(card, socket, response_created("resp_3"), response_done("resp_3"))
    assert creates(socket) == 0


async def test_tool_done_just_before_the_reply_to_a_new_turn(start_call, add_tools):
    """The user has stopped, and OpenRouter is about to reply."""
    slow = SlowTool("test__slow")
    add_tools(slow)
    _, card, socket = await start_call()
    await use_tool(socket, "test__slow", {})
    await push_all(card, socket, STARTED, STOPPED)
    slow.go.set()
    await tool_output(socket)
    await push_all(card, socket, response_created("resp_2"))
    assert creates(socket) == 0
    await socket.push(response_done("resp_2"))
    assert await socket.next_event() == {"type": "response.create"}


UNLOCK = ("intent__HassTurnOff", {"name": "Front door"})


async def test_lock_is_refused(hass, house, start_call):
    _, _, socket = await start_call()
    await use_tool(socket, *UNLOCK)
    assert await tool_output(socket) == {"error": REFUSAL}
    assert hass.states.get("lock.front_door").state == "locked"


async def test_lock_opens_when_the_owner_allows_it(hass, house, start_call):
    _, _, socket = await start_call(allow_protected=True)
    await use_tool(socket, *UNLOCK)
    assert "error" not in await tool_output(socket)
    assert hass.states.get("lock.front_door").state == "unlocked"


def change_options(hass: HomeAssistant, **options) -> None:
    [entry] = hass.config_entries.async_entries(DOMAIN)
    hass.config_entries.async_update_entry(entry, options=entry.options | options)


async def test_locks_are_refused_as_soon_as_the_option_is_off(hass, house, start_call):
    call, _, socket = await start_call(allow_protected=True)
    change_options(hass, allow_protected=False)
    await use_tool(socket, *UNLOCK)
    assert await tool_output(socket) == {"error": REFUSAL}
    assert hass.states.get("lock.front_door").state == "locked"
    # It is still the same call.
    assert not call._ended


async def test_tools_stop_as_soon_as_house_control_is_off(hass, house, start_call):
    _, _, socket = await start_call()
    change_options(hass, house_control=False)
    await use_tool(socket, "intent__HassTurnOn", {"name": "Kitchen light"})
    assert (await tool_output(socket)).keys() == {"error"}
    assert house["light"].turned_on == 0


@pytest.mark.parametrize("admin", [True, False])
async def test_tools_stop_for_others_once_only_administrators_may_call(
    hass, house, start_call, admin
):
    call, _, socket = await start_call()
    if not admin:
        users = await hass.auth.async_get_group("system-users")
        call._user.groups = [users]
        call._user.invalidate_cache()
    change_options(hass, admin_only=True)
    await use_tool(socket, "intent__HassTurnOn", {"name": "Kitchen light"})
    assert ("error" in await tool_output(socket)) is not admin
    assert house["light"].turned_on == int(admin)


async def test_guard_sees_the_context_of_the_tools(hass, start_call, monkeypatch):
    fetched, checked = [], []
    original = llm.async_get_api

    async def get_api(hass, api_id, context):
        fetched.append(context)
        return await original(hass, api_id, context)

    async def refusal(hass, context, tool, args):
        checked.append((context, tool.name, args))
        return "Not this one."

    monkeypatch.setattr(llm, "async_get_api", get_api)
    monkeypatch.setattr(tools, "refusal_for", refusal)
    _, _, socket = await start_call()
    await use_tool(socket, "llm__GetDateTime", {})
    assert await tool_output(socket) == {"error": "Not this one."}
    [(context, name, args)] = checked
    assert context is fetched[0]
    assert (name, args) == ("llm__GetDateTime", {})
    assert (context.platform, context.assistant) == (DOMAIN, "conversation")
    assert context.context.user_id == "test-user"


@pytest.mark.parametrize("args", ["{not json", "[]", '"text"'])
async def test_arguments_that_are_no_object(start_call, add_tools, args):
    tool = SlowTool("test__tool")
    add_tools(tool)
    _, _, socket = await start_call()
    await use_tool(socket, "test__tool", args)
    assert "error" in await tool_output(socket)
    assert not tool.args


async def test_tool_without_arguments_can_leave_them_out(start_call):
    _, _, socket = await start_call()
    await use_tool(socket, "llm__GetDateTime", "")
    assert "date" in await tool_output(socket)


async def test_failing_tools_answer_with_an_error(start_call, add_tools, caplog):
    async def known():
        raise HomeAssistantError("The kettle is offline")

    async def unknown():
        raise RuntimeError("secret detail")

    async def unsendable():
        return {"answer": object()}

    add_tools(
        StubTool("test__known", known),
        StubTool("test__unknown", unknown),
        StubTool("test__unsendable", unsendable),
    )
    _, card, socket = await start_call()
    await use_tool(socket, "test__known", {}, "a")
    assert await tool_output(socket, "a") == {"error": "The kettle is offline"}
    assert await socket.next_event() == {"type": "response.create"}
    await use_tool(socket, "test__unknown", {}, "b")
    output = await tool_output(socket, "b")
    assert output.keys() == {"error"}
    assert "secret detail" not in output["error"] + caplog.text
    assert "RuntimeError" in caplog.text
    assert await socket.next_event() == {"type": "response.create"}
    await use_tool(socket, "test__unsendable", {}, "c")
    assert (await tool_output(socket, "c")).keys() == {"error"}
    assert await socket.next_event() == {"type": "response.create"}
    assert not card.reasons


# Ends


@pytest.mark.parametrize(
    ("status", "reason"),
    [
        (401, "key_rejected"),
        (402, "no_balance"),
        (403, "no_realtime_access"),
        (429, "busy"),
        (500, "unreachable"),
        (503, "busy"),
    ],
)
async def test_refused_upgrade(hass, make_call, fake_openrouter, status, reason):
    fake_openrouter.upgrade_status = status
    call, card = await make_call()
    await call.start()
    await assert_over(hass, call, card, None, reason, seconds=0)
    flows = hass.config_entries.flow.async_progress_by_handler(DOMAIN)
    needs_key = reason in ("key_rejected", "no_realtime_access")
    expected = [SOURCE_REAUTH] if needs_key else []
    assert [flow["context"]["source"] for flow in flows] == expected


async def test_unexpected_error_while_connecting(hass, make_call, monkeypatch, caplog):
    async def broken(*args):
        raise ValueError(KEY)

    monkeypatch.setattr(session, "connect", broken)
    call, card = await make_call()
    await call.start()
    await assert_over(hass, call, card, None, "failed", seconds=0)
    assert "ValueError" in caplog.text
    assert KEY not in caplog.text


async def test_max_length(hass, clock, start_call):
    call, card, socket = await start_call(silence_seconds=600)
    listen(clock, 300, call)
    await socket.push(DONE)
    await card.wait({"type": "reply_end"})
    listen(clock, 298, call)
    await settle(hass)
    assert not card.reasons
    clock.tick(2)
    await assert_over(hass, call, card, socket, "max_length", seconds=600)
    assert socket.client_closed


@pytest.mark.parametrize("event", [{"type": "input_audio_buffer.speech_stopped"}, DONE])
async def test_silence(hass, clock, start_call, event):
    call, card, socket = await start_call()
    listen(clock, 100, call)
    count = len(card.messages)
    await socket.push(event)
    await until(lambda: len(card.messages) > count)
    listen(clock, 118, call)
    # Other events don't count as somebody speaking.
    await socket.push({"type": "response.output_audio_transcript.delta", "delta": "x"})
    await card.wait({"type": "words", "text": "x"})
    assert not card.reasons
    clock.tick(2)
    await assert_over(hass, call, card, socket, "silence", seconds=220)
    assert socket.client_closed


async def test_silence_without_a_word(hass, clock, start_call):
    call, card, socket = await start_call(silence_seconds=30)
    listen(clock, 28, call)
    await settle(hass)
    assert not card.reasons
    clock.tick(2.1)
    await assert_over(hass, call, card, socket, "silence", seconds=30)
    assert socket.client_closed


STARTED = {"type": "input_audio_buffer.speech_started"}
STOPPED = {"type": "input_audio_buffer.speech_stopped"}


@pytest.fixture(autouse=True)
def handled_events(monkeypatch) -> None:
    """Keep every message that a call has read. It handles each one at once."""
    HANDLED.clear()
    original = session.parse_event

    def parse(raw: str):
        HANDLED.append(raw)
        return original(raw)

    monkeypatch.setattr(session, "parse_event", parse)


HANDLED: list[str] = []


async def handled(socket: FakeSocket) -> None:
    """Wait until the call has dealt with everything pushed so far."""
    # An event that means nothing to it marks the end.
    marker = json.dumps({"type": "test.marker", "number": len(HANDLED)})
    await socket.push(marker)
    await until(lambda: marker in HANDLED)


async def push_all(card: Card, socket: FakeSocket, *events: dict) -> None:
    """Push events, and wait until the call has dealt with them."""
    for event in events:
        await socket.push(event)
    await handled(socket)


@pytest.mark.parametrize(("begin", "end"), [(STARTED, STOPPED), (CREATED, DONE)])
async def test_long_speech_and_long_replies_are_no_silence(
    hass, clock, start_call, begin, end
):
    call, card, socket = await start_call(silence_seconds=30)
    listen(clock, 20, call)
    await push_all(card, socket, begin)
    listen(clock, 45, call)
    await settle(hass)
    assert not card.reasons
    await push_all(card, socket, end)
    listen(clock, 28, call)
    await settle(hass)
    assert not card.reasons
    clock.tick(2.1)
    await assert_over(hass, call, card, socket, "silence", seconds=95)


async def test_speaking_over_a_reply_is_no_silence(hass, clock, start_call):
    """The interrupted reply is over long before the user is."""
    call, card, socket = await start_call(silence_seconds=30)
    await push_all(card, socket, CREATED, STARTED, DONE)
    listen(clock, 45, call)
    await settle(hass)
    assert not card.reasons
    # The next reply begins before the end of the speech is reported.
    await push_all(card, socket, CREATED, STOPPED)
    listen(clock, 45, call)
    await settle(hass)
    assert not card.reasons
    await push_all(card, socket, DONE)
    listen(clock, 30.1, call)
    await assert_over(hass, call, card, socket, "silence", seconds=120)


def speech(seconds: int) -> dict:
    """A piece of a reply that takes this long to play."""
    return {"type": "response.output_audio.delta", "delta": b64(SECOND * seconds)}


async def say_a_minute(clock, call, card, socket) -> None:
    """A reply of 60 seconds that is made in 5."""
    await push_all(card, socket, CREATED)
    for _ in range(5):
        await push_all(card, socket, speech(12))
        listen(clock, 1, call)
    await push_all(card, socket, DONE)


async def test_reply_that_still_plays_is_no_silence(hass, clock, start_call):
    call, card, socket = await start_call(silence_seconds=30)
    await say_a_minute(clock, call, card, socket)
    listen(clock, 84, call)
    await settle(hass)
    assert not card.reasons
    # It has been heard after 60 seconds, and then nobody spoke for 30.
    clock.tick(2.1)
    await assert_over(hass, call, card, socket, "silence", seconds=91)


async def test_reply_that_was_cut_off_plays_no_longer(hass, clock, start_call):
    call, card, socket = await start_call(silence_seconds=30)
    await say_a_minute(clock, call, card, socket)
    await push_all(card, socket, STARTED, STOPPED)
    listen(clock, 28, call)
    await settle(hass)
    assert not card.reasons
    clock.tick(2.1)
    await assert_over(hass, call, card, socket, "silence", seconds=35)


async def test_reply_with_a_pause_is_heard_to_its_end(hass, clock, start_call):
    """What comes after the card has run dry plays from then on."""
    call, card, socket = await start_call(silence_seconds=30)
    await push_all(card, socket, CREATED, speech(2))
    listen(clock, 20, call)
    await push_all(card, socket, speech(10), DONE)
    listen(clock, 38, call)
    await settle(hass)
    assert not card.reasons
    clock.tick(3)
    await assert_over(hass, call, card, socket, "silence", seconds=61)


async def test_long_tool_is_no_silence(hass, clock, start_call, add_tools):
    slow = SlowTool("test__slow")
    add_tools(slow)
    call, card, socket = await start_call(silence_seconds=30)
    await use_tool(socket, "test__slow", {})
    await card.wait({"type": "state", "state": "working"})
    listen(clock, 45, call)
    await settle(hass)
    assert not card.reasons
    slow.go.set()
    await card.wait({"type": "state", "state": "thinking"})
    listen(clock, 28, call)
    await settle(hass)
    assert not card.reasons
    clock.tick(2.1)
    await assert_over(hass, call, card, socket, "silence", seconds=75)


async def test_card_goes_to_sleep_while_the_user_speaks(hass, clock, start_call):
    call, card, socket = await start_call(silence_seconds=30)
    await push_all(card, socket, STARTED)
    clock.tick(9)
    await settle(hass)
    assert not card.reasons
    clock.tick(1.1)
    await assert_over(hass, call, card, socket, "no_audio", seconds=10)


async def test_speech_that_never_stops(hass, clock, start_call):
    call, card, socket = await start_call(silence_seconds=30, max_call_minutes=2)
    await push_all(card, socket, STARTED)
    listen(clock, 118, call)
    await settle(hass)
    assert not card.reasons
    listen(clock, 2.1, call)
    await assert_over(hass, call, card, socket, "max_length", seconds=120)


WORDS = {"type": "response.output_audio_transcript.delta", "delta": "x"}
AUDIO = {"type": "response.output_audio.delta", "delta": "AAAA"}


@pytest.mark.parametrize("frames", [0, 1])
async def test_card_that_stops_sending_audio(hass, clock, start_call, frames):
    """It may have stopped reading too, and then what it is sent piles up."""
    call, card, socket = await start_call()
    for _ in range(frames):
        clock.tick(8)
        call.append_audio(FRAME)
    clock.tick(2.5)
    await socket.push(AUDIO)
    await socket.push(WORDS)
    await card.wait({"type": "words", "text": "x"})
    clock.tick(0.6)
    await socket.push(AUDIO)
    await socket.push(WORDS)
    await socket.push(DONE)
    await card.wait({"type": "reply_end"})
    assert len(card.of("audio")) == len(card.of("words")) == 1

    clock.tick(6)
    await settle(hass)
    assert not card.reasons
    clock.tick(1.1)
    await assert_over(hass, call, card, socket, "no_audio", seconds=10 + 8 * frames)
    assert socket.client_closed


async def test_card_that_starts_sending_again(hass, clock, start_call):
    call, card, socket = await start_call()
    clock.tick(8)
    # Something that is no audio doesn't count.
    call.append_audio("not base64!")
    await socket.push(WORDS)
    await socket.push(DONE)
    await card.wait({"type": "reply_end"})
    assert not card.of("words")
    call.append_audio(FRAME)
    await socket.push(WORDS)
    await card.wait({"type": "words", "text": "x"})
    clock.tick(8)
    await settle(hass)
    assert not card.reasons


async def test_daily_limit_runs_out_during_a_call(hass, clock, start_call):
    call, card, socket = await start_call(daily_minutes=1)
    usage_of(hass).add(20)
    listen(clock, 30, call)
    await settle(hass)
    assert not card.reasons
    listen(clock, 9, call)
    await settle(hass)
    assert not card.reasons
    clock.tick(1.1)
    await assert_over(hass, call, card, socket, "daily_limit", seconds=60)
    assert socket.client_closed


async def test_no_call_once_the_day_is_used_up(hass, make_call, fake_openrouter):
    call, card = await make_call(daily_minutes=1)
    usage_of(hass).add(60)
    await call.start()
    assert card.messages == [{"type": "ended", "reason": "daily_limit"}]
    await assert_over(hass, call, card, None, "daily_limit", seconds=60)
    assert fake_openrouter.upgrades == 0


async def test_upstream_closes(hass, clock, start_call):
    call, card, socket = await start_call()
    clock.tick(8)
    await socket.close(1011)
    await assert_over(hass, call, card, socket, "upstream_closed", seconds=8)


@pytest.mark.parametrize(
    ("code", "why", "reason"),
    [
        (1008, "budget_exhausted", "no_balance"),
        (1008, "access_revoked", "upstream_closed"),
        (1008, "", "upstream_closed"),
        (1000, "max_session_duration", "upstream_closed"),
        (1011, "relay_error", "upstream_closed"),
    ],
)
async def test_upstream_closes_and_says_why(
    hass, start_call, monkeypatch, code, why, reason
):
    original = aiohttp.ClientWebSocketResponse.receive

    async def receive(ws):
        message = await original(ws)
        if message.type is aiohttp.WSMsgType.CLOSE:
            # The microphone goes on meanwhile, on a connection that is gone.
            call.append_audio(FRAME)
            await asyncio.sleep(0.02)
        return message

    monkeypatch.setattr(aiohttp.ClientWebSocketResponse, "receive", receive)
    call, card, socket = await start_call()
    await socket.close(code, why)
    await assert_over(hass, call, card, socket, reason, seconds=0)


async def test_user_ends(hass, clock, start_call, caplog):
    caplog.set_level(logging.INFO)
    call, card, socket = await start_call()
    clock.tick(8)
    await call.end("user")
    # The socket is closed by the time end() returns, as far as we can tell.
    assert call._task.done()
    await assert_over(hass, call, card, socket, "user", seconds=8)
    assert socket.client_closed
    lines = [r for r in caplog.records if r.name == session.__name__]
    assert len(lines) == 1
    assert lines[0].levelno == logging.INFO
    message = lines[0].getMessage()
    assert "test-user" in message
    assert "8 seconds" in message
    assert "user" in message.replace("test-user", "")


async def test_ends_that_race(hass, clock, start_call):
    call, card, socket = await start_call()
    clock.tick(5)
    await asyncio.gather(call.end("user"), call.end("stopped"), socket.close())
    await assert_over(hass, call, card, socket, "user", seconds=5)


async def test_limits_that_race(hass, clock, start_call):
    call, card, socket = await start_call(
        max_call_minutes=1, silence_seconds=60, daily_minutes=1
    )
    listen(clock, 61, call)
    await card.wait_ended()
    await assert_over(hass, call, card, socket, card.reasons[0], seconds=61)


async def test_end_while_connecting(hass, make_call, fake_openrouter):
    fake_openrouter.upgrade_hang = True
    call, card = await make_call()
    await call.start()
    await until(lambda: fake_openrouter.upgrades)
    await call.end("user")
    assert call._task.done()
    await assert_over(hass, call, card, None, "user", seconds=0)
    assert not fake_openrouter.sockets


async def test_end_before_start(hass, make_call, fake_openrouter):
    call, card = await make_call()
    await call.end("replaced")
    await call.start()
    await assert_over(hass, call, card, None, "replaced", seconds=0)
    assert fake_openrouter.upgrades == 0


async def test_error_in_the_relay(hass, clock, start_call, monkeypatch, caplog):
    call, card, socket = await start_call()

    def broken(raw):
        raise RuntimeError("secret detail")

    monkeypatch.setattr(session, "parse_event", broken)
    clock.tick(3)
    await socket.push(DONE)
    await assert_over(hass, call, card, socket, "failed", seconds=3)
    assert socket.client_closed
    assert "RuntimeError" in caplog.text
    assert "secret detail" not in caplog.text


async def test_openrouter_does_not_answer_the_close(
    hass, make_call, fake_openrouter, monkeypatch
):
    monkeypatch.setattr(session, "CLOSE_S", 0.05)
    fake_openrouter.deaf = True
    call, card = await make_call()
    await call.start()
    socket = await fake_openrouter.wait_connected()
    # Ends the call from within, which says goodbye properly.
    await socket.push({"type": "error", "error": {"code": "insufficient_quota"}})
    await assert_over(hass, call, card, socket, "no_balance", seconds=0)
    assert call._task.done()


async def test_user_ends_while_openrouter_is_deaf(hass, make_call, fake_openrouter):
    fake_openrouter.deaf = True
    call, card = await make_call()
    await call.start()
    socket = await fake_openrouter.wait_connected()
    await card.wait({"type": "state", "state": "ready"})
    await call.end("user")
    assert call._task.done()
    await assert_over(hass, call, card, socket, "user", seconds=0)


async def test_openrouter_goes_silent(hass, clock, make_call, fake_openrouter):
    """A connection that has died without a word. Nobody answers our pings."""
    fake_openrouter.deaf = True
    call, card = await make_call()
    await call.start()
    socket = await fake_openrouter.wait_connected()
    await card.wait({"type": "state", "state": "ready"})
    listen(clock, 22, call)
    await settle(hass)
    assert not card.reasons
    listen(clock, 12, call)
    await assert_over(hass, call, card, socket, "upstream_closed", seconds=34)


async def test_pings_are_answered(hass, clock, start_call):
    call, card, _ = await start_call()
    for _ in range(5):
        listen(clock, 22, call)
        await settle(hass)
    assert not card.reasons


@pytest.mark.parametrize(
    ("error", "reason"),
    [(ConnectionResetError, "upstream_closed"), (RuntimeError, "failed")],
)
async def test_error_while_sending(hass, start_call, monkeypatch, error, reason):
    monkeypatch.setattr(session, "LAST_WORD_S", 0.05, raising=False)
    call, card, socket = await start_call()

    async def broken(*args, **kwargs):
        raise error

    monkeypatch.setattr("aiohttp.ClientWebSocketResponse.send_json", broken)
    call.append_audio(b64(b"\x01\x02"))
    await assert_over(hass, call, card, socket, reason, seconds=0)
    assert socket.client_closed


async def test_task_cancelled_from_outside(hass, start_call):
    """The way Home Assistant stops background tasks when it shuts down."""
    call, card, socket = await start_call()
    call._task.cancel()
    await assert_over(hass, call, card, socket, "stopped", seconds=0)
    assert socket.client_closed


async def test_end_while_a_tool_runs(hass, start_call, add_tools):
    slow = SlowTool("test__slow")
    add_tools(slow)
    call, card, socket = await start_call()
    await use_tool(socket, "test__slow", {})
    await card.wait({"type": "state", "state": "working"})
    await call.end("user")
    await assert_over(hass, call, card, socket, "user", seconds=0)
    # What was asked for is still finished, without telling anyone.
    slow.go.set()
    await asyncio.sleep(0.02)
    assert slow.finished
    assert [e["type"] for e in socket.received] == ["session.update"]
    assert card.messages[-1]["type"] == "ended"


async def test_ignored_setting_does_not_end_the_call(start_call, caplog):
    """OpenRouter has taken everything else in our settings."""
    _, card, socket = await start_call()
    error = {
        "type": "invalid_request_error",
        "code": "session_option_ignored",
        "message": "secret detail",
        "param": "session.secret_field",
    }
    await push_all(card, socket, {"type": "error", "error": error}, WORDS)
    assert not card.reasons
    assert card.of("words")
    [warning] = [r for r in caplog.records if r.name == session.__name__]
    assert warning.levelno == logging.WARNING
    assert "session_option_ignored" in warning.getMessage()
    assert "secret" not in caplog.text


@pytest.mark.parametrize("code", ["bad", "unsupported_option", "unpriced_option"])
async def test_settings_refused_upstream(hass, start_call, caplog, code):
    """A session without our settings has no tools and the wrong voice."""
    call, card, socket = await start_call()
    error = {"type": "invalid_request_error", "code": code, "message": "secret detail"}
    await socket.push({"type": "error", "error": error})
    await assert_over(hass, call, card, socket, "upstream_closed", seconds=0)
    assert socket.client_closed
    assert "invalid_request_error" in caplog.text
    assert "secret detail" not in caplog.text


async def test_later_errors(hass, start_call):
    call, card, socket = await start_call()
    await socket.push({"type": "session.updated"})
    await socket.push({"type": "error", "error": {"type": "invalid_request_error"}})
    await socket.push({"type": "response.output_audio_transcript.delta", "delta": "x"})
    await card.wait({"type": "words", "text": "x"})
    assert not card.reasons

    details = {"error": {"code": "insufficient_quota"}}
    await socket.push(response_done(status="failed", status_details=details))
    await assert_over(hass, call, card, socket, "no_balance", seconds=0)
    assert socket.client_closed


async def test_budget_error(hass, start_call):
    call, card, socket = await start_call()
    await socket.push({"type": "error", "error": {"code": "budget_exhausted"}})
    await assert_over(hass, call, card, socket, "no_balance", seconds=0)
    assert socket.client_closed


async def test_nothing_private_is_logged(start_call, house, caplog):
    caplog.set_level(logging.DEBUG, logger="custom_components.constellation")
    call, card, socket = await start_call()
    call.append_audio(b64(b"\x01\x02" * 40))
    await socket.push({"type": "response.output_audio.delta", "delta": "QUJDREVG"})
    await socket.push(
        {"type": "response.output_audio_transcript.delta", "delta": "Good evening"}
    )
    await use_tool(socket, "intent__HassTurnOn", {"name": "Purple lamp"})
    assert (await socket.next_event())["type"] == "input_audio_buffer.append"
    await tool_output(socket)
    await call.end("user")
    ours = "\n".join(
        r.getMessage() for r in caplog.records if r.name.startswith("custom_components")
    )
    assert ours
    for private in (KEY, "Good evening", "QUJDREVG", "Purple lamp", b64(b"\x01\x02")):
        assert private not in ours
