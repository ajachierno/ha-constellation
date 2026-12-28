"""Everything that talks to OpenRouter.

The Realtime API is in alpha and may change. Its event names follow the OpenAI
Realtime format.
"""

import asyncio
import json
from typing import Any

import aiohttp
from homeassistant.exceptions import HomeAssistantError

from .const import AUDIO_RATE, KEY_CHECK_URL, REALTIME_URL

TIMEOUT_S = 10
# How often to ping an open socket. Without an answer, it closes.
HEARTBEAT_S = 20
MAX_MESSAGE_BYTES = 4 * 1024 * 1024

_REFERER = "https://github.com/ajachierno/ha-constellation"
_TITLE = "Constellation"

_UPGRADE_CODES = {
    401: "key_rejected",
    402: "no_balance",
    403: "no_realtime_access",
    429: "busy",
    503: "busy",
}
# A key check that is forbidden says nothing about realtime.
_KEY_CHECK_CODES = {
    401: "key_rejected",
    403: "key_rejected",
    429: "busy",
    503: "busy",
}

EVENTS = {
    # Sent
    "sessionUpdate": "session.update",
    "audioAppend": "input_audio_buffer.append",
    "itemCreate": "conversation.item.create",
    "responseCreate": "response.create",
    # Received
    "sessionUpdated": "session.updated",
    "responseCreated": "response.created",
    "responseDone": "response.done",
    "audioDelta": "response.output_audio.delta",
    "speechStarted": "input_audio_buffer.speech_started",
    "speechStopped": "input_audio_buffer.speech_stopped",
    "replyWords": "response.output_audio_transcript.delta",
    "toolCall": "response.function_call_arguments.done",
    "error": "error",
}


class RealtimeError(HomeAssistantError):
    """OpenRouter refused the key or the connection, or could not be reached.

    ``code`` is one of key_rejected, no_realtime_access, no_balance, busy or
    unreachable.
    """

    def __init__(self, code: str) -> None:
        super().__init__(f"OpenRouter request failed: {code}")
        self.code = code


# The errors below are raised "from None" because aiohttp's own exceptions keep
# the request headers, and those include the key.


async def validate_key(session: aiohttp.ClientSession, key: str) -> None:
    """Raise RealtimeError unless OpenRouter accepts the key."""
    try:
        async with (
            asyncio.timeout(TIMEOUT_S),
            session.get(KEY_CHECK_URL, headers=_auth(key)) as response,
        ):
            status = response.status
    except aiohttp.ClientError, TimeoutError:
        raise RealtimeError("unreachable") from None

    if status != 200:
        raise RealtimeError(_KEY_CHECK_CODES.get(status, "unreachable"))


async def connect(
    session: aiohttp.ClientSession, key: str, model: str
) -> aiohttp.ClientWebSocketResponse:
    """Open a realtime socket for one call. The caller closes it."""
    headers = app_headers(key)
    try:
        async with asyncio.timeout(TIMEOUT_S):
            return await session.ws_connect(
                f"{REALTIME_URL}?model={model}",
                headers=headers,
                heartbeat=HEARTBEAT_S,
                max_msg_size=MAX_MESSAGE_BYTES,
            )
    except aiohttp.WSServerHandshakeError as err:
        code = _UPGRADE_CODES.get(err.status, "unreachable")
        raise RealtimeError(code) from None
    except aiohttp.ClientError, TimeoutError:
        raise RealtimeError("unreachable") from None


def session_update(
    instructions: str, voice: str, tools: list[dict[str, Any]]
) -> dict[str, Any]:
    """The session.update event that opens a call."""
    audio_format = {"type": "audio/pcm", "rate": AUDIO_RATE}
    return {
        "type": EVENTS["sessionUpdate"],
        "session": {
            "type": "realtime",
            "instructions": instructions,
            "output_modalities": ["audio"],
            "audio": {
                "input": {
                    "format": audio_format,
                    "turn_detection": {"type": "server_vad"},
                },
                "output": {"format": audio_format, "voice": voice},
            },
            "tools": tools,
            "tool_choice": "auto",
        },
    }


def parse_event(raw: str) -> dict[str, Any] | None:
    """Decode one upstream message, or None if it is not an event."""
    try:
        event = json.loads(raw)
    except ValueError:
        return None
    if not isinstance(event, dict) or not isinstance(event.get("type"), str):
        return None
    return event


def _auth(key: str) -> dict[str, str]:
    return {"Authorization": f"Bearer {key}"}


def app_headers(key: str) -> dict[str, str]:
    """The key, and the name by which OpenRouter knows the app that calls."""
    return _auth(key) | {"HTTP-Referer": _REFERER, "X-OpenRouter-Title": _TITLE}
