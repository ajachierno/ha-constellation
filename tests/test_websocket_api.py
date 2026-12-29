"""The commands the dashboard card uses."""

import base64
import gc
import json
import weakref
from pathlib import Path

import pytest
from homeassistant.const import EVENT_HOMEASSISTANT_STOP
from homeassistant.core import HomeAssistant
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components import constellation
from custom_components.constellation import session
from custom_components.constellation.const import DEFAULT_OPTIONS, DOMAIN
from tests.common import SlowTool, about, settle, until, use_tool

pytestmark = pytest.mark.usefixtures("integration", "hass_storage")

FRAME = base64.b64encode(b"\x01\x02" * 480).decode()
APPEND = {"type": "input_audio_buffer.append", "audio": FRAME}


@pytest.fixture
async def set_up(hass: HomeAssistant):
    async def set_up(**options) -> MockConfigEntry:
        entry = MockConfigEntry(
            domain=DOMAIN,
            data={"api_key": "test-key-good"},
            options=DEFAULT_OPTIONS | {"house_control": False} | options,
        )
        entry.add_to_hass(hass)
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
        return entry

    return set_up


async def ask(client, kind: str, **fields) -> dict:
    """Send a command and return its result, skipping events."""
    await client.send_json_auto_id({"type": kind, **fields})
    while (message := await client.receive_json(timeout=5))["type"] == "event":
        pass
    return message


async def next_events(client, call: int, last: dict) -> list[dict]:
    """The events of a call up to and including the given one."""
    events = []
    while last not in events:
        message = await client.receive_json(timeout=5)
        if message["id"] == call:
            assert message["type"] == "event"
            events.append(message["event"])
    return events


async def start_call(client, server) -> tuple[int, object]:
    """Start a call; returns its subscription id and socket, past session.update."""
    count = len(server.sockets) + 1
    result = await ask(client, "constellation/call")
    assert result["success"], result
    assert result["result"] is None
    socket = await server.wait_connected(count)
    assert (await socket.next_event())["type"] == "session.update"
    return result["id"], socket


def assert_no_timers(call: session.Call) -> None:
    assert not call._timers._running
    assert call._data.usage._cancel_timer is None


READY = {"type": "state", "state": "ready"}


def ended(reason: str) -> dict:
    return {"type": "ended", "reason": reason}


def reasons(caplog) -> list[str]:
    """Why calls have ended, from the log."""
    return [
        record.getMessage().rpartition(": ")[2]
        for record in caplog.records
        if record.name == session.__name__
    ]


# info


@pytest.mark.parametrize("admin_only", [False, True])
async def test_info(
    hass: HomeAssistant,
    set_up,
    hass_ws_client,
    hass_read_only_access_token,
    admin_only,
):
    await set_up(admin_only=admin_only)
    manifest = Path(constellation.__file__).with_name("manifest.json")
    version = json.loads(manifest.read_text())["version"]
    admin = await hass_ws_client(hass)
    other = await hass_ws_client(hass, hass_read_only_access_token)
    for client, can_start in ((admin, True), (other, not admin_only)):
        result = await ask(client, "constellation/info")
        assert result["result"] == {
            "configured": True,
            "can_start": can_start,
            "sphere": None,
            "version": version,
        }


async def test_without_an_entry(hass: HomeAssistant, hass_ws_client):
    assert await async_setup_component(hass, DOMAIN, {})
    client = await hass_ws_client(hass)
    info = (await ask(client, "constellation/info"))["result"]
    assert (info["configured"], info["can_start"]) == (False, False)
    result = await ask(client, "constellation/call")
    assert not result["success"]
    assert result["error"]["code"] == "not_configured"


# call


async def test_not_allowed(
    hass, set_up, hass_ws_client, hass_read_only_access_token, fake_openrouter
):
    entry = await set_up(admin_only=True)
    client = await hass_ws_client(hass, hass_read_only_access_token)
    result = await ask(client, "constellation/call")
    assert not result["success"]
    assert result["error"]["code"] == "not_allowed"
    assert not entry.runtime_data.calls
    assert fake_openrouter.upgrades == 0


async def test_call_by_someone_who_is_no_admin(
    hass, set_up, hass_ws_client, hass_read_only_access_token, fake_openrouter
):
    await set_up()
    client = await hass_ws_client(hass, hass_read_only_access_token)
    call, socket = await start_call(client, fake_openrouter)
    assert (await ask(client, "unsubscribe_events", subscription=call))["success"]
    await socket.wait_client_closed()


async def test_whole_call(hass, set_up, hass_ws_client, fake_openrouter):
    entry = await set_up()
    client = await hass_ws_client(hass)
    call, socket = await start_call(client, fake_openrouter)
    connecting = {"type": "state", "state": "connecting"}
    assert await next_events(client, call, READY) == [connecting, READY]

    # Audio gets no answer, so the next one is for the command after it.
    await client.send_json_auto_id(
        {"type": "constellation/audio", "call": call, "data": FRAME}
    )
    assert await socket.next_event() == APPEND
    await client.send_json_auto_id({"type": "ping"})
    assert (await client.receive_json(timeout=5))["type"] == "pong"

    audio = {"type": "audio", "data": "AAAA"}
    await socket.push({"type": "response.output_audio.delta", "delta": "AAAA"})
    assert await next_events(client, call, audio) == [audio]

    await client.send_json_auto_id({"type": "unsubscribe_events", "subscription": call})
    # The last event still comes before the answer, while the card listens.
    speaking = {"type": "state", "state": "speaking"}
    assert await next_events(client, call, ended("user")) == [speaking, ended("user")]
    assert (await client.receive_json(timeout=5))["success"]
    await socket.wait_client_closed()
    assert not entry.runtime_data.calls


async def test_used_up_day(hass, set_up, hass_ws_client, fake_openrouter):
    entry = await set_up(daily_minutes=1)
    entry.runtime_data.usage.add(60)
    client = await hass_ws_client(hass)
    result = await ask(client, "constellation/call")
    assert result["success"]
    events = await next_events(client, result["id"], ended("daily_limit"))
    assert events == [ended("daily_limit")]
    assert fake_openrouter.upgrades == 0


async def test_lost_connection_ends_the_call(
    hass, set_up, hass_ws_client, fake_openrouter, caplog
):
    caplog.set_level("INFO")
    entry = await set_up()
    client = await hass_ws_client(hass)
    _, socket = await start_call(client, fake_openrouter)
    await client.close()
    await socket.wait_client_closed()
    assert not entry.runtime_data.calls
    assert reasons(caplog) == ["user"]


@pytest.mark.parametrize("how", ["connection lost", "unload"])
async def test_end_during_a_tool(
    hass, set_up, hass_ws_client, fake_openrouter, add_tools, caplog, how
):
    caplog.set_level("INFO")
    slow = SlowTool("test__slow")
    add_tools(slow)
    entry = await set_up(house_control=True)
    data = entry.runtime_data
    client = await hass_ws_client(hass)
    call, socket = await start_call(client, fake_openrouter)
    await use_tool(socket, "test__slow", {})
    await next_events(client, call, {"type": "state", "state": "working"})
    if how == "unload":
        assert await hass.config_entries.async_unload(entry.entry_id)
        await next_events(client, call, ended("stopped"))
    else:
        await client.close()
    await socket.wait_client_closed()
    assert reasons(caplog) == ["stopped" if how == "unload" else "user"]
    assert not data.calls
    assert data.usage._cancel_timer is None
    seconds = data.usage.seconds_today()

    # The tool still finishes, and nobody hears about it.
    slow.go.set()
    await until(lambda: slow.finished)
    await settle(hass)
    assert [event["type"] for event in socket.received] == ["session.update"]
    assert data.usage.seconds_today() == seconds


async def test_second_call_replaces_the_first(
    hass, clock, set_up, hass_ws_client, fake_openrouter
):
    entry = await set_up()
    client = await hass_ws_client(hass)
    first, first_socket = await start_call(client, fake_openrouter)
    clock.tick(2.1)
    await client.send_json_auto_id({"type": "constellation/call"})
    await next_events(client, first, ended("replaced"))
    await first_socket.wait_client_closed()
    second_socket = await fake_openrouter.wait_connected(2)
    assert not second_socket.closed
    assert len(entry.runtime_data.calls) == 1

    # Letting go of the first one leaves the second alone.
    assert (await ask(client, "unsubscribe_events", subscription=first))["success"]
    assert len(entry.runtime_data.calls) == 1
    assert not second_socket.closed


async def test_starts_right_after_each_other_are_refused(
    hass, clock, set_up, hass_ws_client, fake_openrouter
):
    entry = await set_up()
    client = await hass_ws_client(hass)
    call, socket = await start_call(client, fake_openrouter)
    [running] = entry.runtime_data.calls
    clock.tick(1)
    result = await ask(client, "constellation/call")
    assert result["error"]["code"] == "too_many_requests"
    assert entry.runtime_data.calls == {running}
    assert not socket.closed

    # Hanging up first doesn't get around it.
    assert (await ask(client, "unsubscribe_events", subscription=call))["success"]
    result = await ask(client, "constellation/call")
    assert result["error"]["code"] == "too_many_requests"
    assert fake_openrouter.upgrades == 1

    # Time heals it.
    clock.tick(1.1)
    await start_call(client, fake_openrouter)


async def test_new_connection_does_not_get_around_the_wait(
    hass, clock, set_up, hass_ws_client, hass_read_only_access_token, fake_openrouter
):
    entry = await set_up()
    await start_call(await hass_ws_client(hass), fake_openrouter)
    [running] = entry.runtime_data.calls
    clock.tick(1)
    other = await hass_ws_client(hass)
    result = await ask(other, "constellation/call")
    assert result["error"]["code"] == "too_many_requests"
    assert entry.runtime_data.calls == {running}
    assert fake_openrouter.upgrades == 1

    # Somebody else doesn't have to wait.
    someone = await hass_ws_client(hass, hass_read_only_access_token)
    await start_call(someone, fake_openrouter)
    clock.tick(1.1)
    await start_call(other, fake_openrouter)


async def test_only_so_many_calls_at_once(
    hass, clock, set_up, hass_ws_client, fake_openrouter
):
    entry = await set_up()
    clients = [await hass_ws_client(hass) for _ in range(4)]
    started = []
    for client in clients[:3]:
        started.append(await start_call(client, fake_openrouter))
        clock.tick(2.1)
    result = await ask(clients[3], "constellation/call")
    assert result["error"]["code"] == "too_many_requests"
    assert len(entry.runtime_data.calls) == 3
    assert fake_openrouter.upgrades == 3
    assert not any(socket.closed for _, socket in started)

    # One that takes the place of another is no extra call.
    await start_call(clients[2], fake_openrouter)
    await started[2][1].wait_client_closed()
    assert len(entry.runtime_data.calls) == 3

    # The end of one makes room.
    first = started[0][0]
    assert (await ask(clients[0], "unsubscribe_events", subscription=first))["success"]
    clock.tick(2.1)
    await start_call(clients[3], fake_openrouter)
    assert len(entry.runtime_data.calls) == 3


async def test_ended_calls_are_let_go(
    hass, clock, set_up, hass_ws_client, fake_openrouter
):
    entry = await set_up()
    client = await hass_ws_client(hass)
    calls, ids = [], []
    for _ in range(4):
        call, _ = await start_call(client, fake_openrouter)
        ids.append(call)
        calls += [weakref.ref(call) for call in entry.runtime_data.calls]
        clock.tick(2.1)
    assert len(calls) == 4
    await until(lambda: all(socket.closed for socket in fake_openrouter.sockets[:3]))
    await settle(hass)
    gc.collect()
    assert [ref() is None for ref in calls] == [True, True, True, False]
    # The card can still let go of all of them.
    for call in ids:
        assert (await ask(client, "unsubscribe_events", subscription=call))["success"]


async def test_two_connections_hold_two_calls(
    hass, clock, set_up, hass_ws_client, fake_openrouter
):
    entry = await set_up()
    usage = entry.runtime_data.usage
    one, two = await hass_ws_client(hass), await hass_ws_client(hass)
    first, first_socket = await start_call(one, fake_openrouter)
    clock.tick(3)
    second, second_socket = await start_call(two, fake_openrouter)
    assert len(entry.runtime_data.calls) == 2
    clock.tick(3)
    assert (await ask(one, "unsubscribe_events", subscription=first))["success"]
    await first_socket.wait_client_closed()
    assert usage.seconds_today() == about(9)
    assert not second_socket.closed
    clock.tick(3)
    assert (await ask(two, "unsubscribe_events", subscription=second))["success"]
    await second_socket.wait_client_closed()
    assert usage.seconds_today() == about(12)


# audio


async def test_audio_for_someone_elses_call_is_ignored(
    hass, set_up, hass_ws_client, fake_openrouter
):
    await set_up()
    one, two = await hass_ws_client(hass), await hass_ws_client(hass)
    call, socket = await start_call(one, fake_openrouter)
    other = base64.b64encode(b"\x05\x05" * 480).decode()
    audio = {"type": "constellation/audio", "call": call}
    await two.send_json_auto_id({**audio, "data": other})
    # Also a subscription that isn't a call.
    events = await ask(two, "subscribe_events", event_type="test")
    await two.send_json_auto_id({**audio, "call": events["id"], "data": other})
    await two.send_json_auto_id({"type": "ping"})
    assert (await two.receive_json(timeout=5))["type"] == "pong"

    await one.send_json_auto_id({**audio, "data": FRAME})
    assert await socket.next_event() == APPEND


async def test_audio_that_names_no_call(
    hass, clock, set_up, hass_ws_client, fake_openrouter
):
    """It is for the one call its connection has."""
    await set_up()
    one, two = await hass_ws_client(hass), await hass_ws_client(hass)
    audio = {"type": "constellation/audio", "data": FRAME}
    call, first = await start_call(one, fake_openrouter)
    # This connection has none.
    await two.send_json_auto_id(audio)
    await two.send_json_auto_id({"type": "ping"})
    assert (await two.receive_json(timeout=5))["type"] == "pong"
    await one.send_json_auto_id(audio)
    assert await first.next_event() == APPEND

    # The one that was replaced is over, and stays among the subscriptions.
    clock.tick(2.1)
    _, second = await start_call(one, fake_openrouter)
    await one.send_json_auto_id(audio)
    assert await second.next_event() == APPEND
    assert len([e for e in first.received if e == APPEND]) == 1


async def test_malformed_audio_command_is_an_error(hass, set_up, hass_ws_client):
    await set_up()
    client = await hass_ws_client(hass)
    result = await ask(client, "constellation/audio", call="x", data=5)
    assert result["error"]["code"] == "invalid_format"


# Unloading and stopping


async def test_unload_ends_every_call(
    hass, clock, set_up, hass_ws_client, fake_openrouter, hass_storage
):
    entry = await set_up()
    data = entry.runtime_data
    one, two = await hass_ws_client(hass), await hass_ws_client(hass)
    first, first_socket = await start_call(one, fake_openrouter)
    clock.tick(3)
    second, second_socket = await start_call(two, fake_openrouter)
    clock.tick(6)
    assert await hass.config_entries.async_unload(entry.entry_id)

    # Saved already, because a reload reads it again right after this.
    assert hass_storage["constellation.usage"]["data"]["seconds"] == about(15)
    await next_events(one, first, ended("stopped"))
    await next_events(two, second, ended("stopped"))
    await first_socket.wait_client_closed()
    await second_socket.wait_client_closed()
    assert not data.calls

    # The commands stay, but there is nothing to call with.
    assert (await ask(one, "constellation/call"))["error"]["code"] == "not_configured"
    assert not (await ask(one, "constellation/info"))["result"]["configured"]
    assert await hass.config_entries.async_setup(entry.entry_id)
    assert entry.runtime_data.usage.seconds_today() == about(15)


async def test_unload_while_connecting(hass, set_up, hass_ws_client, fake_openrouter):
    fake_openrouter.upgrade_hang = True
    entry = await set_up()
    data = entry.runtime_data
    client = await hass_ws_client(hass)
    call = (await ask(client, "constellation/call"))["id"]
    await until(lambda: fake_openrouter.upgrades)
    assert await hass.config_entries.async_unload(entry.entry_id)
    await next_events(client, call, ended("stopped"))
    assert not data.calls
    assert not fake_openrouter.sockets


# Home Assistant leaves the heartbeat timer of its own websocket behind when it
# stops, with or without a call. So these two look at the timers of the call.
leaves_a_heartbeat = pytest.mark.parametrize("expected_lingering_timers", [True])


@leaves_a_heartbeat
async def test_stop_event_ends_every_call(
    hass, clock, set_up, hass_ws_client, fake_openrouter, caplog
):
    caplog.set_level("INFO")
    entry = await set_up()
    client = await hass_ws_client(hass)
    _, socket = await start_call(client, fake_openrouter)
    [call] = entry.runtime_data.calls
    clock.tick(8)
    hass.bus.async_fire(EVENT_HOMEASSISTANT_STOP)
    await socket.wait_client_closed()
    await settle(hass)
    assert reasons(caplog) == ["stopped"]
    assert not entry.runtime_data.calls
    assert entry.runtime_data.usage.seconds_today() == about(8)
    assert_no_timers(call)


@leaves_a_heartbeat
async def test_home_assistant_shuts_down(
    hass, clock, set_up, hass_ws_client, fake_openrouter, hass_storage, caplog
):
    """The real thing, which first cancels everything in the background."""
    caplog.set_level("INFO")
    entry = await set_up()
    client = await hass_ws_client(hass)
    _, socket = await start_call(client, fake_openrouter)
    [call] = entry.runtime_data.calls
    clock.tick(8)
    await hass.async_stop(force=True)
    await socket.wait_client_closed()
    assert reasons(caplog) == ["stopped"]
    assert hass_storage["constellation.usage"]["data"]["seconds"] == about(8)
    assert_no_timers(call)
