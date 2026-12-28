"""Tests for the OpenRouter realtime client."""

import json

import aiohttp
import pytest
from homeassistant.exceptions import HomeAssistantError

from custom_components.constellation import const, realtime

KEY = "test-key-not-real"
MODEL = "openai/gpt-realtime-2.1"


@pytest.fixture
async def session():
    async with aiohttp.ClientSession() as client:
        yield client


def assert_key_hidden(error: BaseException) -> None:
    assert KEY not in str(error)
    assert KEY not in repr(error)
    # A chained aiohttp error carries the request headers, key included.
    assert error.__cause__ is None
    assert error.__suppress_context__ or error.__context__ is None


async def test_connect_sends_key_model_and_attribution(fake_openrouter, session):
    ws = await realtime.connect(session, KEY, MODEL)
    await fake_openrouter.wait_connected()
    await ws.close()

    headers = fake_openrouter.ws_headers
    assert headers["Authorization"] == f"Bearer {KEY}"
    assert headers["HTTP-Referer"] == "https://github.com/ajachierno/ha-constellation"
    assert headers["X-OpenRouter-Title"] == "Constellation"
    assert fake_openrouter.model == MODEL


async def test_connected_socket_carries_events_both_ways(fake_openrouter, session):
    ws = await realtime.connect(session, KEY, MODEL)
    await ws.send_json({"type": "first"})
    await ws.send_json({"type": "second"})
    assert await fake_openrouter.next_event() == {"type": "first"}
    assert await fake_openrouter.next_event() == {"type": "second"}
    assert [e["type"] for e in fake_openrouter.received] == ["first", "second"]

    await fake_openrouter.push({"type": "session.updated"})
    assert await ws.receive_json(timeout=5) == {"type": "session.updated"}

    assert not fake_openrouter.client_closed
    await ws.close()
    await fake_openrouter.wait_client_closed()
    assert fake_openrouter.client_closed


async def test_server_close_is_not_counted_as_a_client_close(fake_openrouter, session):
    ws = await realtime.connect(session, KEY, MODEL)
    await fake_openrouter.close(1011)
    message = await ws.receive(timeout=5)

    assert message.type is aiohttp.WSMsgType.CLOSE
    assert message.data == 1011
    assert not fake_openrouter.client_closed


async def test_messages_over_4_mib_are_refused(fake_openrouter, session):
    ws = await realtime.connect(session, KEY, MODEL)
    await fake_openrouter.push("x" * (4 * 1024 * 1024 + 1))
    message = await ws.receive(timeout=5)

    assert message.type is aiohttp.WSMsgType.ERROR
    assert message.data.code == aiohttp.WSCloseCode.MESSAGE_TOO_BIG


@pytest.mark.parametrize(
    ("status", "code"),
    [
        (401, "key_rejected"),
        (403, "no_realtime_access"),
        (402, "no_balance"),
        (429, "busy"),
        (500, "unreachable"),
        (503, "busy"),
    ],
)
async def test_refused_upgrade_maps_to_code(fake_openrouter, session, status, code):
    fake_openrouter.upgrade_status = status

    with pytest.raises(realtime.RealtimeError) as caught:
        await realtime.connect(session, KEY, MODEL)

    assert caught.value.code == code
    assert isinstance(caught.value, HomeAssistantError)
    assert_key_hidden(caught.value)


async def test_refused_connection_is_unreachable(fake_openrouter, session):
    await fake_openrouter.stop()

    with pytest.raises(realtime.RealtimeError) as caught:
        await realtime.connect(session, KEY, MODEL)

    assert caught.value.code == "unreachable"
    assert_key_hidden(caught.value)


async def test_silent_upgrade_times_out(fake_openrouter, session, monkeypatch):
    monkeypatch.setattr(realtime, "TIMEOUT_S", 0.1)
    fake_openrouter.upgrade_hang = True

    with pytest.raises(realtime.RealtimeError) as caught:
        await realtime.connect(session, KEY, MODEL)

    assert caught.value.code == "unreachable"
    assert_key_hidden(caught.value)


async def test_validate_key_accepts_200(fake_openrouter, session):
    await realtime.validate_key(session, KEY)

    assert fake_openrouter.key_headers["Authorization"] == f"Bearer {KEY}"


@pytest.mark.parametrize(
    ("status", "code"),
    [
        (401, "key_rejected"),
        # Says nothing about realtime here, only that the key is no good.
        (403, "key_rejected"),
        (429, "busy"),
        (500, "unreachable"),
        (503, "busy"),
    ],
)
async def test_validate_key_maps_status(fake_openrouter, session, status, code):
    fake_openrouter.key_status = status

    with pytest.raises(realtime.RealtimeError) as caught:
        await realtime.validate_key(session, KEY)

    assert caught.value.code == code
    assert_key_hidden(caught.value)


async def test_validate_key_timeout_is_unreachable(
    fake_openrouter, session, monkeypatch
):
    monkeypatch.setattr(realtime, "TIMEOUT_S", 0.1)
    fake_openrouter.key_hang = True

    with pytest.raises(realtime.RealtimeError) as caught:
        await realtime.validate_key(session, KEY)

    assert caught.value.code == "unreachable"
    assert_key_hidden(caught.value)


async def test_validate_key_network_error_is_unreachable(fake_openrouter, session):
    await fake_openrouter.stop()

    with pytest.raises(realtime.RealtimeError) as caught:
        await realtime.validate_key(session, KEY)

    assert caught.value.code == "unreachable"
    assert_key_hidden(caught.value)


def test_session_update():
    tools = [{"type": "function", "name": "turn_on"}]

    event = realtime.session_update("Be brief.", "cedar", tools)

    pcm = {"type": "audio/pcm", "rate": 24000}
    assert event == {
        "type": "session.update",
        "session": {
            "type": "realtime",
            "instructions": "Be brief.",
            "output_modalities": ["audio"],
            "audio": {
                "input": {"format": pcm, "turn_detection": {"type": "server_vad"}},
                "output": {"format": pcm, "voice": "cedar"},
            },
            "tools": tools,
            "tool_choice": "auto",
        },
    }
    json.dumps(event)


def test_event_names():
    assert realtime.EVENTS == {
        "sessionUpdate": "session.update",
        "audioAppend": "input_audio_buffer.append",
        "itemCreate": "conversation.item.create",
        "responseCreate": "response.create",
        "sessionUpdated": "session.updated",
        "responseCreated": "response.created",
        "responseDone": "response.done",
        "audioDelta": "response.output_audio.delta",
        "speechStarted": "input_audio_buffer.speech_started",
        "speechStopped": "input_audio_buffer.speech_stopped",
        "replyWords": "response.output_audio_transcript.delta",
        "replyTranscript": "response.output_audio_transcript.done",
        "heardTranscript": "conversation.item.input_audio_transcription.completed",
        "toolCall": "response.function_call_arguments.done",
        "error": "error",
    }


@pytest.mark.parametrize(
    "raw", ["not json", "[]", "{}", '"text"', "null", '{"type": 3}']
)
def test_parse_event_rejects(raw):
    assert realtime.parse_event(raw) is None


def test_parse_event_keeps_unknown_types():
    assert realtime.parse_event('{"type": "something.new"}') == {
        "type": "something.new"
    }


def test_default_voice_is_listed():
    assert const.DEFAULT_VOICE in const.VOICES
