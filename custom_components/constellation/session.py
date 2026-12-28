"""One live voice call: the card on one side, OpenRouter on the other.

The owner pays for as long as the socket to OpenRouter is open. One task owns
that socket and closes it on its way out, however it gets there, and every end
goes through ``Call._finish``.
"""

from __future__ import annotations

import asyncio
import logging
import re
from collections.abc import Callable
from typing import TYPE_CHECKING, Any

import aiohttp
from homeassistant.auth.models import User
from homeassistant.const import CONF_API_KEY
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .access import current_options
from .const import (
    CONF_DAILY_MIN,
    CONF_HOUSE_CONTROL,
    CONF_MODEL,
    CONF_PROMPT,
    CONF_VOICE,
)
from .outbox import Outbox
from .realtime import EVENTS, RealtimeError, connect, parse_event, session_update
from .timers import CallTimers
from .tools import HouseTools

if TYPE_CHECKING:
    from . import ConstellationConfigEntry

_LOGGER = logging.getLogger(__name__)

# How long OpenRouter gets to say goodbye before the connection is cut.
CLOSE_S = 3
# How long it gets to say why, once nothing more can be sent to it.
LAST_WORD_S = 1
MAX_ERRORS_LOGGED = 5

# Error types and codes after which there is no credit to go on with.
_NO_BALANCE = re.compile(r"quota|credit|billing|budget|payment|^402$")
_PLAIN_TAG = re.compile(r"[a-z0-9_.]{1,40}")
# After these, the rest of the event still counts. OpenRouter has two more that
# leave the session open, unsupported_option and unpriced_option, but then it
# has taken nothing of the event. If that is our settings, the call can't go on.
_HARMLESS = {"session_option_ignored"}

_CLOSED = {aiohttp.WSMsgType.CLOSE, aiohttp.WSMsgType.CLOSING, aiohttp.WSMsgType.CLOSED}


class Call:
    """A voice call. ``send`` gets every message for the card, "ended" last.

    That one has the reason. The card has a sentence for each of these: user,
    replaced, stopped, max_length, silence, daily_limit, no_audio, the codes of
    RealtimeError (key_rejected, no_realtime_access, no_balance, busy and
    unreachable), upstream_closed, and failed for an error of our own.
    """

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
        # Changes made during the call are for the next one. The tools don't use
        # these: what is allowed can change at any time.
        self._options = current_options(entry)
        self._tools = HouseTools(hass, entry, user)
        self._timers = CallTimers(hass, self._data.usage, self._options, self._end_soon)

        self._task: asyncio.Task[None] | None = None
        self._outbox = Outbox(hass)
        self._started_at = hass.loop.time()
        self._open = False
        self._ended = False

        # OpenRouter has taken our settings, so a later error is not about them.
        self._configured = False
        self._responding = False
        # The user spoke over the reply, so the rest of it is not passed on.
        self._cut = False
        self._user_speaks = False
        # The user has stopped, and OpenRouter makes the reply by itself.
        self._reply_comes = False
        # The model has to be asked to go on, as soon as that is possible.
        self._wants_reply = False
        # What the model wants to call once its response is completed.
        self._tool_calls: list[dict[str, Any]] = []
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
        if self._open and self._outbox.add_audio(data):
            self._timers.card_seen()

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
        reason = "failed"
        try:
            if self._options[CONF_HOUSE_CONTROL]:
                await self._tools.async_load()
            ws = await connect(
                async_get_clientsession(self._hass),
                self._key,
                self._options[CONF_MODEL],
            )
            try:
                self._on_open()
                async with asyncio.TaskGroup() as group:
                    writer = group.create_task(self._write(ws))
                    reason = await self._read(ws)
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
            reason = "failed"
            if isinstance(err, ExceptionGroup):
                err = err.exceptions[0]
            # Its text could quote the key or something that was said.
            _LOGGER.error("A voice call failed: %s", type(err).__name__)
        self._finish(reason)
        if reason in ("key_rejected", "no_realtime_access"):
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
                event = await self._outbox.next()
                await ws.send_json(event)
        except ConnectionError:
            # The reader normally finds out as well, and it can tell why. It
            # then cancels this.
            await asyncio.sleep(LAST_WORD_S)
            self._finish("upstream_closed")

    async def _read(self, ws: aiohttp.ClientWebSocketResponse) -> str:
        """Handle events until the socket closes. Returns why it did."""
        while not self._ended:
            message = await ws.receive()
            if message.type is aiohttp.WSMsgType.TEXT:
                self._receive(message.data)
            elif message.type in _CLOSED:
                # The code is also in ws.close_code, but there a failure to
                # answer the close takes its place.
                if (
                    message.data == aiohttp.WSCloseCode.POLICY_VIOLATION
                    and "budget" in _text(message.extra)
                ):
                    return "no_balance"
                break
        return "upstream_closed"

    @callback
    def _receive(self, raw: str) -> None:
        event = parse_event(raw)
        if event and (handler := self._handlers.get(event["type"])):
            handler(event)

    @callback
    def _emit(self, event: dict[str, Any]) -> None:
        if self._open:
            self._outbox.add(event)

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
        self._cut = self._reply_comes = False
        self._show("thinking")

    @callback
    def _on_response_done(self, event: dict[str, Any]) -> None:
        self._timers.talk_ended("voice")
        cut = self._cut
        self._responding = self._cut = False
        if not cut:
            self._send({"type": "reply_end"})
        response = _dict(event.get("response"))
        tool_calls = self._take_tool_calls(response)
        details = _dict(response.get("status_details"))
        if details.get("error") and self._failed(details["error"]):
            return
        if tool_calls:
            self._use_tools(tool_calls)
        elif not self._ask_for_reply() and not cut:
            # After a cut the user is speaking, or waits for the next reply.
            self._show("ready")

    @callback
    def _on_audio(self, event: dict[str, Any]) -> None:
        if (data := _text(event.get("delta"))) and not self._cut:
            if self._send_speech({"type": "audio", "data": data}):
                self._timers.speech_sent(data)
            self._show("speaking")

    @callback
    def _on_words(self, event: dict[str, Any]) -> None:
        if (text := _text(event.get("delta"))) and not self._cut:
            self._send_speech({"type": "words", "text": text})

    @callback
    def _send_speech(self, message: dict[str, Any]) -> bool:
        """Send a piece of the reply, unless the card may have stopped reading."""
        if not self._timers.card_listens:
            return False
        self._send(message)
        return True

    @callback
    def _on_speech_started(self, event: dict[str, Any]) -> None:
        self._timers.talk_started("user")
        self._timers.speech_cut()
        self._cut = self._responding
        self._user_speaks = True
        # The reply to what the user says now is for the tools as well.
        self._reply_comes = self._wants_reply = False
        self._send({"type": "interrupt"})
        self._show("hearing")

    @callback
    def _on_speech_stopped(self, event: dict[str, Any]) -> None:
        self._timers.talk_ended("user")
        self._user_speaks = False
        self._reply_comes = not self._responding
        self._show("thinking")

    @callback
    def _on_tool_call(self, event: dict[str, Any]) -> None:
        # Not to be run before the response is completed: until then the user
        # can take it back.
        self._tool_calls.append(event)

    @callback
    def _take_tool_calls(self, response: dict[str, Any]) -> list[dict[str, Any]]:
        """Return what to run now that a response is over, and forget the rest."""
        done = _text(response.get("id"))
        ours, others = [], []
        for call in self._tool_calls:
            its = _text(call.get("response_id"))
            (ours if not its or not done or its == done else others).append(call)
        self._tool_calls = others
        # Without a status there is nothing against it.
        return ours if response.get("status") in (None, "completed") else []

    @callback
    def _use_tools(self, tool_calls: list[dict[str, Any]]) -> None:
        # All of them count before the first one starts, as that can be done at
        # once.
        self._tools_running += len(tool_calls)
        self._timers.talk_started("tools")
        self._show()
        for call in tool_calls:
            # Its own task, not tied to the call: what the user asked for is
            # still finished when they hang up right after.
            self._hass.async_create_background_task(
                self._use_tool(
                    _text(call.get("name")),
                    _text(call.get("arguments")),
                    _text(call.get("call_id")),
                ),
                "constellation tool",
            )

    async def _use_tool(self, name: str, arguments: str, call_id: str) -> None:
        try:
            output = await self._tools.async_call(name, arguments)
        finally:
            self._tools_running -= 1
            if not self._tools_running and not self._ended:
                self._timers.talk_ended("tools")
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
        # When the user stops speaking, a reply comes without being asked for.
        self._wants_reply = not self._user_speaks
        if not self._ask_for_reply():
            self._show()

    @callback
    def _ask_for_reply(self) -> bool:
        """Have the model go on after a tool, if it should and can. Or later.

        It can't while a reply is being made or about to be. Nor should it while
        another tool is at work, or the model would speak now and say it all
        again afterwards.
        """
        if (
            not self._wants_reply
            or self._responding
            or self._reply_comes
            or self._tools_running
        ):
            return False
        # From now on, not from response.created, so that another tool's output
        # can't ask again. This one reply answers for every output so far.
        self._responding = True
        self._wants_reply = False
        self._emit({"type": EVENTS["responseCreate"]})
        self._show("thinking")
        return True

    @callback
    def _on_error(self, event: dict[str, Any]) -> None:
        error = _dict(event.get("error"))
        if (code := _text(error.get("code"))) in _HARMLESS:
            self._log_error(code)
        elif not self._failed(error) and not self._configured:
            # Going on would mean a paid call without the owner's prompt and
            # tools.
            self._finish("upstream_closed")

    @callback
    def _failed(self, error: Any) -> bool:
        """Log an error from upstream. Ends the call and returns True if fatal."""
        tags = [str(_dict(error).get(name)) for name in ("type", "code")]
        # Anything but a short plain word could be a message, so it is left out.
        tags = [tag for tag in tags if _PLAIN_TAG.fullmatch(tag)]
        self._log_error(" ".join(tags))
        if not any(_NO_BALANCE.search(tag) for tag in tags):
            return False
        self._finish("no_balance")
        return True

    @callback
    def _log_error(self, tags: str) -> None:
        self._errors += 1
        if self._errors <= MAX_ERRORS_LOGGED:
            _LOGGER.warning("OpenRouter reported an error: %s", tags)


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
