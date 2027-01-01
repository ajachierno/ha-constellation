"""Setup, options and reauthentication flows."""

import json
import logging
import re
from pathlib import Path
from types import SimpleNamespace

import pytest
from homeassistant.components.http import current_request
from homeassistant.config_entries import SOURCE_REAUTH, SOURCE_USER
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType, InvalidData
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.constellation import realtime
from custom_components.constellation.const import DEFAULT_OPTIONS, DOMAIN

pytestmark = pytest.mark.usefixtures("integration")

COMPONENT = Path(realtime.__file__).parent
KEY = "test-key-good"
NEW_KEY = "test-key-new"

DEFAULTS = {
    "model": "openai/gpt-realtime-2.1",
    "voice": "marin",
    "house_control": True,
    "allow_protected": False,
    "history": False,
    "web_search": False,
    "sphere": "random",
    "max_call_minutes": 10,
    "silence_seconds": 120,
    "daily_minutes": 60,
    "admin_only": False,
}


async def _start(hass: HomeAssistant):
    return await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )


async def _submit_key(hass: HomeAssistant, flow_id: str, key: str):
    """Send a key. At setup, also tick the box that says what leaves the network."""
    flows = hass.config_entries.flow.async_progress_by_handler(DOMAIN)
    (flow,) = [flow for flow in flows if flow["flow_id"] == flow_id]
    data = {"api_key": key}
    if flow["context"]["source"] == SOURCE_USER:
        data["understood"] = True
    return await hass.config_entries.flow.async_configure(flow_id, data)


def _entry(hass: HomeAssistant, **options) -> MockConfigEntry:
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Constellation",
        data={"api_key": KEY},
        options=DEFAULTS | {"prompt": "Be brief."} | options,
    )
    entry.add_to_hass(hass)
    return entry


async def test_user_step_creates_the_entry_with_default_options(
    hass: HomeAssistant, fake_openrouter
):
    result = await _start(hass)
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "user"

    result = await _submit_key(hass, result["flow_id"], f"  {KEY}\n")

    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "Constellation"
    assert result["data"] == {"api_key": KEY}
    options = dict(result["options"])
    prompt = options.pop("prompt")
    assert "voice assistant" in prompt
    assert options == DEFAULTS
    assert fake_openrouter.key_headers["Authorization"] == f"Bearer {KEY}"


@pytest.mark.parametrize(
    ("status", "error"),
    [
        (401, "invalid_auth"),
        (403, "invalid_auth"),
        (429, "busy"),
        (500, "cannot_connect"),
        (503, "busy"),
    ],
)
async def test_user_step_shows_why_the_key_check_failed(
    hass: HomeAssistant, fake_openrouter, status, error
):
    fake_openrouter.key_status = status
    result = await _start(hass)

    result = await _submit_key(hass, result["flow_id"], KEY)

    assert result["type"] is FlowResultType.FORM
    assert result["errors"] == {"base": error}
    assert KEY not in str(result.get("description_placeholders"))
    assert not hass.config_entries.async_entries(DOMAIN)

    fake_openrouter.key_status = 200
    result = await _submit_key(hass, result["flow_id"], KEY)
    assert result["type"] is FlowResultType.CREATE_ENTRY


async def test_unreachable_server_shows_cannot_connect(
    hass: HomeAssistant, fake_openrouter
):
    await fake_openrouter.stop()
    result = await _start(hass)

    result = await _submit_key(hass, result["flow_id"], KEY)

    assert result["errors"] == {"base": "cannot_connect"}
    assert not hass.config_entries.async_entries(DOMAIN)


async def test_key_that_cannot_be_sent_is_invalid_and_not_logged(
    hass: HomeAssistant, fake_openrouter, caplog
):
    result = await _start(hass)

    result = await _submit_key(hass, result["flow_id"], "test-key\r\nsecond-half")

    assert result["type"] is FlowResultType.FORM
    assert result["errors"] == {"base": "invalid_auth"}
    assert "second-half" not in caplog.text
    assert "test-key" not in caplog.text
    assert (
        "custom_components.constellation.config_flow",
        logging.WARNING,
        "Could not check the OpenRouter key: ValueError",
    ) in caplog.record_tuples
    assert "second-half" not in str(result.get("description_placeholders"))
    assert not hass.config_entries.async_entries(DOMAIN)


async def test_second_setup_is_refused(hass: HomeAssistant):
    _entry(hass)

    result = await _start(hass)

    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "single_instance_allowed"


async def test_options_flow_saves_every_option(hass: HomeAssistant):
    entry = _entry(hass)
    result = await hass.config_entries.options.async_init(entry.entry_id)
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "init"
    new = {
        "model": "openai/gpt-realtime-2.1-mini",
        "voice": "cedar",
        "prompt": "Talk like a butler.",
        "house_control": False,
        "allow_protected": True,
        "history": True,
        "web_search": True,
        "sphere": "room",
        "max_call_minutes": 30,
        "silence_seconds": 30,
        "daily_minutes": 0,
        "admin_only": True,
    }

    result = await hass.config_entries.options.async_configure(result["flow_id"], new)

    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert entry.options == new
    assert entry.data == {"api_key": KEY}


async def test_options_left_alone_keep_their_values(hass: HomeAssistant):
    entry = _entry(
        hass,
        model="openai/gpt-realtime-2.1-mini",
        voice="cedar",
        house_control=False,
        allow_protected=True,
        history=True,
        web_search=True,
        sphere="integration",
        max_call_minutes=5,
        silence_seconds=45,
        daily_minutes=15,
        admin_only=True,
    )
    before = dict(entry.options)
    result = await hass.config_entries.options.async_init(entry.entry_id)
    suggested = {
        marker.schema: (marker.description or {}).get("suggested_value")
        for marker in result["data_schema"].schema
    }
    assert suggested["prompt"] == before["prompt"]

    # Every other field falls back to the form's own default.
    await hass.config_entries.options.async_configure(result["flow_id"], {})

    # The form omits a text box the user has emptied.
    assert entry.options == before | {"prompt": ""}


@pytest.mark.parametrize(
    ("key", "value"),
    [
        ("max_call_minutes", 0),
        ("max_call_minutes", 31),
        ("silence_seconds", 29),
        ("silence_seconds", 601),
        ("daily_minutes", -1),
        ("model", "some/other-model"),
    ],
)
async def test_options_flow_refuses_out_of_range_values(
    hass: HomeAssistant, key, value
):
    entry = _entry(hass)
    before = dict(entry.options)
    result = await hass.config_entries.options.async_init(entry.entry_id)

    with pytest.raises(InvalidData):
        await hass.config_entries.options.async_configure(
            result["flow_id"], before | {key: value}
        )

    assert entry.options == before


async def test_fractions_round_up_to_whole_numbers(hass: HomeAssistant):
    entry = _entry(hass)
    result = await hass.config_entries.options.async_init(entry.entry_id)

    # Rounding down would turn a tiny daily limit into no limit at all.
    await hass.config_entries.options.async_configure(
        result["flow_id"], dict(entry.options) | {"daily_minutes": 0.5}
    )

    assert entry.options["daily_minutes"] == 1
    assert type(entry.options["max_call_minutes"]) is int


async def test_reauth_replaces_the_key_and_reloads(
    hass: HomeAssistant, fake_openrouter
):
    entry = _entry(hass, voice="cedar")
    assert await hass.config_entries.async_setup(entry.entry_id)
    first_runtime = entry.runtime_data
    result = await entry.start_reauth_flow(hass)
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "reauth_confirm"
    assert KEY not in str(result["description_placeholders"])

    fake_openrouter.key_status = 401
    result = await _submit_key(hass, result["flow_id"], "test-key-bad")
    assert result["errors"] == {"base": "invalid_auth"}
    assert entry.data == {"api_key": KEY}

    fake_openrouter.key_status = 200
    result = await _submit_key(hass, result["flow_id"], f" {NEW_KEY} ")
    await hass.async_block_till_done()

    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "reauth_successful"
    assert entry.data == {"api_key": NEW_KEY}
    assert entry.options["voice"] == "cedar"
    assert entry.runtime_data is not first_runtime
    assert not hass.config_entries.flow.async_progress_by_handler(
        DOMAIN, match_context={"source": SOURCE_REAUTH}
    )


async def test_reconfigure_replaces_the_key_and_keeps_the_options(
    hass: HomeAssistant, fake_openrouter
):
    entry = _entry(hass, voice="cedar", allow_protected=True, daily_minutes=5)
    options = dict(entry.options)
    assert await hass.config_entries.async_setup(entry.entry_id)
    first_runtime = entry.runtime_data
    result = await entry.start_reconfigure_flow(hass)
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "reconfigure"
    # The saved key is not shown.
    assert KEY not in str(result)

    for status, error in ((401, "invalid_auth"), (503, "busy")):
        fake_openrouter.key_status = status
        result = await _submit_key(hass, result["flow_id"], "test-key-bad")
        assert result["errors"] == {"base": error}
        assert entry.data == {"api_key": KEY}

    fake_openrouter.key_status = 200
    result = await _submit_key(hass, result["flow_id"], f" {NEW_KEY} ")
    await hass.async_block_till_done()

    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "reconfigure_successful"
    assert fake_openrouter.key_headers["Authorization"] == f"Bearer {NEW_KEY}"
    assert hass.config_entries.async_entries(DOMAIN) == [entry]
    assert entry.data == {"api_key": NEW_KEY}
    assert entry.options == options
    assert entry.runtime_data is not first_runtime


def test_english_translation_is_a_copy_of_the_strings():
    folder = Path(realtime.__file__).parent

    strings = (folder / "strings.json").read_bytes()

    assert (folder / "translations" / "en.json").read_bytes() == strings


def test_setup_says_everything_that_leaves_the_network():
    """A stranger reads this before giving a key, so it has to name everything."""
    strings = json.loads((COMPONENT / "strings.json").read_text(encoding="utf-8"))
    text = strings["config"]["step"]["user"]["description"]
    for said in (
        "Everything that leaves your network",
        "one company, OpenRouter",
        "OpenAI",
        "Nothing is sent anywhere else",
        "nothing is sent to the developer",
        "Your OpenRouter key",
        "name of the model",
        "microphone",
        "in the background",
        "personality text",
        "names, other names and areas",
        "exposed to Assist",
        "names and descriptions of your exposed scripts",
        "result of everything the voice does or looks up",
        "time zone",
        "With history on",
        "names of the automations, scripts and people",
        "With web search on",
        "the words the voice searches for",
        "which searches the web with them",
        "address of its page on GitHub",
        "public IP address",
        "never sent",
        "Home Assistant Cloud",
    ):
        assert said in text, said
    assert "understand" in strings["config"]["step"]["user"]["data"]["understood"]
    assert strings["config"]["error"]["must_confirm"]


@pytest.mark.parametrize("answer", [{"understood": False}, {}])
async def test_setup_without_the_tick_asks_for_it_and_sends_nothing(
    hass: HomeAssistant, fake_openrouter, answer
):
    result = await _start(hass)

    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {"api_key": KEY} | answer
    )

    assert result["type"] is FlowResultType.FORM
    assert result["errors"] == {"understood": "must_confirm"}
    assert not hass.config_entries.async_entries(DOMAIN)
    # Not even the key check: that is the first thing to leave the network.
    assert fake_openrouter.key_headers is None


async def test_the_tick_is_not_kept(hass: HomeAssistant, fake_openrouter):
    result = await _start(hass)

    result = await _submit_key(hass, result["flow_id"], KEY)

    assert result["data"] == {"api_key": KEY}
    assert "understood" not in result["options"]


def test_openrouter_is_the_only_place_the_code_can_reach():
    """The setup screen says so, so the source has to agree."""
    hosts = set()
    files = [*COMPONENT.glob("*.py"), COMPONENT / "frontend" / "constellation-card.js"]
    for file in files:
        text = file.read_text(encoding="utf-8")
        hosts |= set(re.findall(r"(?:https?|wss?)://([A-Za-z0-9.-]+)", text))
    assert len(files) > 10
    # w3.org is the name of a kind of page element and github.com a link for
    # people to follow. Neither is fetched.
    assert hosts == {"openrouter.ai", "github.com", "www.w3.org"}
    python = "".join(f.read_text(encoding="utf-8") for f in COMPONENT.glob("*.py"))
    assert set(re.findall(r"(?:https?|wss?)://openrouter\.ai[\w/.-]*", python)) == {
        "wss://openrouter.ai/api/alpha/realtime",
        "https://openrouter.ai/api/v1/key",
        "https://openrouter.ai/api/v1/responses",
    }
    # The card only talks to Home Assistant, over the connection the dashboard
    # already has. It has no way of its own to send anything.
    card = (COMPONENT / "frontend" / "constellation-card.js").read_text("utf-8")
    for way_out in (
        "fetch(",
        "XMLHttpRequest",
        "new WebSocket",
        "sendBeacon",
        "EventSource",
        "importScripts",
        "new Image",
        "new Worker",
        'createElement("script")',
    ):
        assert way_out not in card, way_out


def test_web_search_option_explains_what_it_sends_and_costs_on_screen():
    strings = json.loads((COMPONENT / "strings.json").read_text(encoding="utf-8"))
    init = strings["options"]["step"]["init"]
    assert "search the web" in init["data"]["web_search"]
    text = init["data_description"]["web_search"]
    for said in (
        "sent to OpenRouter and on to OpenAI",
        "anything that was said",
        "not a guarantee",
        "billed to your OpenRouter account",
        "Leave this off if",
    ):
        assert said in text
    assert DEFAULT_OPTIONS["web_search"] is False


def test_history_option_explains_its_privacy_cost_on_screen():
    strings = json.loads((COMPONENT / "strings.json").read_text(encoding="utf-8"))
    init = strings["options"]["step"]["init"]
    assert "history" in init["data"]["history"]
    text = init["data_description"]["history"]
    for said in (
        "sent to OpenRouter",
        "when someone was home",
        "leave this off unless",
        "not exposed are left out",
    ):
        assert said in text
    assert DEFAULT_OPTIONS["history"] is False


@pytest.mark.parametrize(
    ("headers", "warned"),
    [
        ({"Origin": "http://homeassistant.local:8123"}, True),
        ({"Referer": "http://192.168.1.20:8123/config/integrations"}, True),
        ({"Origin": "https://home.example.com"}, False),
        ({"Origin": "http://localhost:8123"}, False),
        ({"Origin": "http://127.0.0.1:8123"}, False),
        ({"Origin": "http://ha.localhost:8123"}, False),
        ({"Origin": "null"}, False),
        ({}, False),
    ],
)
async def test_setup_warns_that_the_microphone_needs_https(
    hass: HomeAssistant, headers, warned
):
    token = current_request.set(SimpleNamespace(headers=headers))
    try:
        result = await hass.config_entries.flow.async_init(
            DOMAIN, context={"source": SOURCE_USER}
        )
    finally:
        current_request.reset(token)
    note = result["description_placeholders"]["microphone"]
    assert ("will not work at the address you are using now" in note) is warned
    assert ("#microphone" in note) is warned


async def test_setup_outside_a_browser_says_nothing_of_the_microphone(
    hass: HomeAssistant,
):
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )
    assert result["description_placeholders"] == {"microphone": ""}


def test_setup_text_has_a_place_for_the_microphone_warning():
    strings = json.loads((COMPONENT / "strings.json").read_text(encoding="utf-8"))
    assert strings["config"]["step"]["user"]["description"].startswith("{microphone}")
