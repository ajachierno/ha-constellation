"""One live voice call: the card on one side, OpenRouter on the other.

The owner pays for as long as the socket to OpenRouter is open. One task owns
that socket and closes it on its way out, however it gets there, and every end
goes through ``Call._finish``.
"""

from __future__ import annotations

import asyncio
import base64
import logging
import re
from collections import deque
from collections.abc import Callable
from typing import TYPE_CHECKING, Any

import aiohttp
from homeassistant.auth.models import User
from homeassistant.const import CONF_API_KEY
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .const import (
    AUDIO_RATE,
    CONF_ALLOW_PROTECTED,
    CONF_DAILY_MIN,
    CONF_HOUSE_CONTROL,
    CONF_MODEL,
    CONF_PROMPT,
    CONF_VOICE,
    DEFAULT_OPTIONS,
)
from .realtime import EVENTS, RealtimeError, connect, parse_event, session_update
from .timers import CallTimers
from .tools import HouseTools

if TYPE_CHECKING:
    from . import ConstellationConfigEntry

_LOGGER = logging.getLogger(__name__)

BYTES_PER_S = AUDIO_RATE * 2
MAX_FRAME_BYTES = 64 * 1024
# How far the microphone may run ahead of the clock.
BURST_BYTES = 2 * BYTES_PER_S
# How much audio may wait for a slow connection. The oldest is dropped first.
MAX_WAITING_BYTES = 2 * BYTES_PER_S
# How long OpenRouter gets to say goodbye before the connection is cut.
CLOSE_S = 3
MAX_ERRORS_LOGGED = 5

# Error types and codes after which there is no credit to go on with.
_NO_BALANCE = re.compile(r"quota|credit|billing|payment|^402$")
_PLAIN_TAG = re.compile(r"[a-z0-9_.]{1,40}")


class Call:
    """A voice call. ``send`` gets every message for the card, "ended" last."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConstellationConfigEntry,
        user: User,
        send: Callable[[dict[str, Any]], None],
    ) -> None:
        self._hass = hass
        self._entry = entry
        self._data = entry.runtime_data
        self._user = user
        self._send = send
        self._key: str = entry.data[CONF_API_KEY]
        # Changes made during the call are for the next one.
        self._options = DEFAULT_OPTIONS | entry.options
        self._tools = HouseTools(hass, user.id, self._options[CONF_ALLOW_PROTECTED])
        self._timers = CallTimers(hass, self._data.usage, self._options, self._end_soon)

        self._task: asyncio.Task[None] | None = None
        # What waits to go upstream. Audio is kept apart, with its size.
        self._outbox: deque[dict[str, Any]] = deque()
        self._audio: deque[tuple[int, str]] = deque()
        self._audio_bytes = 0
        self._has_mail = asyncio.Event()
        self._started_at = hass.loop.time()
        self._open = False
        self._ended = False

        # Microphone bytes that may still come in, refilled as time passes.
        self._credit: float = BURST_BYTES
        self._refilled_at = self._started_at

        # OpenRouter has taken our settings, so a later error is not about them.
        self._configured = False
        self._responding = False
        # The user spoke over the reply, so the rest of it is not passed on.
        self._cut = False
        self._wants_reply = False
        self._tools_running = 0
        self._phase = "connecting"
        self._shown = ""
        self._errors = 0
        self._handlers: dict[str, Callable[[dict[str, Any]], None]] = {
            EVENTS["sessionUpdated"]: self._on_session_updated,
            EVENTS["responseCreated"]: self._on_response_created,
            EVENTS["responseDone"]: self._on_response_done,
            EVENTS["audioDelta"]: self._on_audio,
            EVENTS["replyWords"]: self._on_words,
            EVENTS["speechStarted"]: self._on_speech_started,
            EVENTS["speechStopped"]: self._on_speech_stopped,
            EVENTS["toolCall"]: self._on_tool_call,
            EVENTS["error"]: self._on_error,
        }

    async def start(self) -> None:
        """Start connecting. Whatever goes wrong is sent as an "ended" message."""
        if self._ended:
            return
        self._data.calls.add(self)
        if self._data.usage.remaining_seconds(self._options[CONF_DAILY_MIN]) == 0:
            self._finish("daily_limit")
            return
        self._show("connecting")
        self._task = self._entry.async_create_background_task(
            self._hass, self._run(), "constellation call"
        )

    @callback
    def append_audio(self, data: str) -> None:
        """Pass on microphone audio, base64 PCM16. Drops what is unusable."""
        # The first check saves decoding something huge: base64 adds a third.
        if not self._open or len(data) > MAX_FRAME_BYTES * 3 // 2:
            return
        try:
            size = len(base64.b64decode(data, validate=True))
        except ValueError:
            return
        if not 0 < size <= MAX_FRAME_BYTES or size % 2:
            return
        self._timers.card_seen()
        if not self._within_budget(size):
            return
        self._audio.append((size, data))
        self._audio_bytes += size
        while self._audio_bytes > MAX_WAITING_BYTES:
            self._audio_bytes -= self._audio.popleft()[0]
        self._has_mail.set()

    def _within_budget(self, size: int) -> bool:
        """Return False for audio that runs too far ahead of the clock."""
        now = self._hass.loop.time()
        refill = (now - self._refilled_at) * BYTES_PER_S
        self._credit = min(BURST_BYTES, self._credit + refill)
        self._refilled_at = now
        if size > self._credit:
            return False
        self._credit -= size
        return True

    async def end(self, reason: str) -> None:
        """End the call and wait until its socket is closed."""
        self._finish(reason)
        if self._task and self._task is not asyncio.current_task():
            await asyncio.wait([self._task])

    @callback
    def _finish(self, reason: str) -> None:
        """Stop everything. Only the first reason counts."""
        if self._ended:
            return
        self._ended = True
        self._open = False
        self._timers.stop()
        self._data.calls.discard(self)
        if self._task and self._task is not asyncio.current_task():
            self._task.cancel()
        _LOGGER.info(
            "Voice call of user %s ended after %d seconds: %s",
            self._user.id,
            round(self._hass.loop.time() - self._started_at),
            reason,
        )
        self._send({"type": "ended", "reason": reason})

    @callback
    def _end_soon(self, reason: str) -> None:
        """End from a timer. All but the wait for the socket happens at once."""
        self._hass.async_create_task(self.end(reason), "constellation end of call")

    # The connection

    async def _run(self) -> None:
        """Hold the connection to OpenRouter for as long as the call lasts."""
        reason = "unreachable"
        try:
            if self._options[CONF_HOUSE_CONTROL]:
                await self._tools.async_load()
            ws = await connect(
                async_get_clientsession(self._hass),
                self._key,
                self._options[CONF_MODEL],
            )
            reason = "upstream_closed"
            try:
                self._on_open()
                async with asyncio.TaskGroup() as group:
                    writer = group.create_task(self._write(ws))
                    await self._read(ws)
                    writer.cancel()
            finally:
                await _close(ws)
        except asyncio.CancelledError:
            # By _finish, or by Home Assistant when it stops.
            self._finish("stopped")
            raise
        except RealtimeError as err:
            reason = err.code
        except Exception as err:
            if isinstance(err, ExceptionGroup):
                err = err.exceptions[0]
            # Its text could quote the key or something that was said.
            _LOGGER.error("A voice call failed: %s", type(err).__name__)
        self._finish(reason)
        if reason == "key_rejected":
            # Not at the top, because that module imports this one.
            from . import start_reauth

            await start_reauth(self._hass, self._entry)

    @callback
    def _on_open(self) -> None:
        self._open = True
        prompts = (self._options[CONF_PROMPT], self._tools.prompt)
        self._emit(
            session_update(
                "\n\n".join(prompt for prompt in prompts if prompt),
                self._options[CONF_VOICE],
                self._tools.definitions,
            )
        )
        self._timers.start()
        self._show("ready")

    async def _write(self, ws: aiohttp.ClientWebSocketResponse) -> None:
        try:
            while True:
                while event := self._next_to_send():
                    await ws.send_json(event)
                self._has_mail.clear()
                await self._has_mail.wait()
        except ConnectionError:
            self._finish("upstream_closed")

    def _next_to_send(self) -> dict[str, Any] | None:
        if self._outbox:
            return self._outbox.popleft()
        if self._audio:
            size, data = self._audio.popleft()
            self._audio_bytes -= size
            return {"type": EVENTS["audioAppend"], "audio": data}
        return None

    async def _read(self, ws: aiohttp.ClientWebSocketResponse) -> None:
        async for message in ws:
            if message.type is aiohttp.WSMsgType.TEXT:
                self._receive(message.data)
            if self._ended:
                return

    @callback
    def _receive(self, raw: str) -> None:
        event = parse_event(raw)
        if event and (handler := self._handlers.get(event["type"])):
            handler(event)

    @callback
    def _emit(self, event: dict[str, Any]) -> None:
        if self._open:
            self._outbox.append(event)
            self._has_mail.set()

    # What OpenRouter says

    @callback
    def _show(self, phase: str | None = None) -> None:
        """Tell the card the phase of the call, if it changed."""
        if phase:
            self._phase = phase
        state = "working" if self._tools_running else self._phase
        if self._ended or state == self._shown:
            return
        self._shown = state
        self._send({"type": "state", "state": state})

    @callback
    def _on_session_updated(self, event: dict[str, Any]) -> None:
        self._configured = True

    @callback
    def _on_response_created(self, event: dict[str, Any]) -> None:
        self._timers.talk_started("voice")
        self._configured = self._responding = True
        self._cut = False
        self._show("thinking")

    @callback
    def _on_response_done(self, event: dict[str, Any]) -> None:
        self._timers.talk_ended("voice")
        cut = self._cut
        self._responding = self._cut = False
        if not cut:
            self._send({"type": "reply_end"})
        details = _dict(_dict(event.get("response")).get("status_details"))
        if details.get("error") and self._failed(details["error"]):
            return
        if self._wants_reply and not self._tools_running:
            self._ask_for_reply()
        elif not cut:
            # After a cut the user is speaking, or waits for the next reply.
            self._show("ready")

    @callback
    def _on_audio(self, event: dict[str, Any]) -> None:
        if (data := _text(event.get("delta"))) and not self._cut:
            self._send_speech({"type": "audio", "data": data})
            self._show("speaking")

    @callback
    def _on_words(self, event: dict[str, Any]) -> None:
        if (text := _text(event.get("delta"))) and not self._cut:
            self._send_speech({"type": "words", "text": text})

    @callback
    def _send_speech(self, message: dict[str, Any]) -> None:
        """Send a piece of the reply, unless the card may have stopped reading."""
        if self._timers.card_listens:
            self._send(message)

    @callback
    def _on_speech_started(self, event: dict[str, Any]) -> None:
        self._timers.talk_started("user")
        self._cut = self._responding
        self._send({"type": "interrupt"})
        self._show("hearing")

    @callback
    def _on_speech_stopped(self, event: dict[str, Any]) -> None:
        self._timers.talk_ended("user")
        self._show("thinking")

    @callback
    def _on_tool_call(self, event: dict[str, Any]) -> None:
        self._tools_running += 1
        self._show()
        # Its own task, not tied to the call: what the user asked for is still
        # finished when they hang up right after.
        self._hass.async_create_background_task(
            self._use_tool(
                _text(event.get("name")),
                _text(event.get("arguments")),
                _text(event.get("call_id")),
            ),
            "constellation tool",
        )

    async def _use_tool(self, name: str, arguments: str, call_id: str) -> None:
        try:
            output = await self._tools.async_call(name, arguments)
        finally:
            self._tools_running -= 1
        if self._ended:
            return
        self._emit(
            {
                "type": EVENTS["itemCreate"],
                "item": {
                    "type": "function_call_output",
                    "call_id": call_id,
                    "output": output,
                },
            }
        )
        # A reply can't be asked for while one is still being made. Nor while
        # another tool is at work, or the model would speak now and say it all
        # again afterwards.
        if self._responding or self._tools_running:
            self._wants_reply = True
            self._show()
        else:
            self._ask_for_reply()

    @callback
    def _ask_for_reply(self) -> None:
        # From now on, not from response.created, so that another tool's output
        # can't ask again. This one reply answers for every output so far.
        self._responding = True
        self._wants_reply = False
        self._emit({"type": EVENTS["responseCreate"]})
        self._show(None if self._phase == "hearing" else "thinking")

    @callback
    def _on_error(self, event: dict[str, Any]) -> None:
        if not self._failed(event.get("error")) and not self._configured:
            # Going on would mean a paid call without the owner's prompt and
            # tools.
            self._finish("upstream_closed")

    @callback
    def _failed(self, error: Any) -> bool:
        """Log an error from upstream. Ends the call and returns True if fatal."""
        tags = [str(_dict(error).get(name)) for name in ("type", "code")]
        # Anything but a short plain word could be a message, so it is left out.
        tags = [tag for tag in tags if _PLAIN_TAG.fullmatch(tag)]
        self._errors += 1
        if self._errors <= MAX_ERRORS_LOGGED:
            _LOGGER.warning("OpenRouter reported an error: %s", " ".join(tags))
        if not any(_NO_BALANCE.search(tag) for tag in tags):
            return False
        self._finish("no_balance")
        return True


async def _close(ws: aiohttp.ClientWebSocketResponse) -> None:
    """Close the socket, without waiting long for the other side."""
    try:
        async with asyncio.timeout(CLOSE_S):
            await ws.close()
    except TimeoutError:
        # The connection has been cut instead.
        _LOGGER.debug("OpenRouter did not answer the end of a call")


def _text(value: Any) -> str:
    return value if isinstance(value, str) else ""


def _dict(value: Any) -> dict[str, Any]:
    return value if isinstance(value, dict) else {}
