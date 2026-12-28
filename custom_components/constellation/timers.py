"""The timers that keep a call from running, and costing money, for too long."""

from __future__ import annotations

from collections.abc import Callable, Mapping
from datetime import datetime
from typing import Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.event import async_call_later

from .const import AUDIO_RATE, CONF_DAILY_MIN, CONF_MAX_CALL_MIN, CONF_SILENCE_S
from .usage import Usage

# Audio from OpenRouter, as the base64 text it comes in. That is a third longer
# than the 16-bit sound in it.
CHARS_PER_S = AUDIO_RATE * 2 * 4 / 3
# How long after we send it the card may start to play the first piece of a
# reply. It waits 0.1 seconds itself, and the rest is for the way there.
PLAY_DELAY_S = 0.5

# An open card never stops sending audio, not even while nobody speaks. After
# this long without any, it is gone, and the call ends.
NO_AUDIO_S = 10
# Sooner than that, it gets no more of the reply. It shares its connection with
# the rest of the dashboard, and Home Assistant logs the last message of a
# connection that falls too far behind. That must not be something that was said.
HOLD_BACK_S = 3


class CallTimers:
    """The limits of one call. ``expired`` gets the reason to end it."""

    def __init__(
        self,
        hass: HomeAssistant,
        usage: Usage,
        options: Mapping[str, Any],
        expired: Callable[[str], None],
    ) -> None:
        self._hass = hass
        self._usage = usage
        self._options = options
        self._expired = expired
        self._card_seen_at = 0.0
        # Who is talking or at work. While anyone is, there is no silence to
        # time.
        self._active: set[str] = set()
        # When the card has played all of the reply it was sent. We can't hear
        # it, so this is an estimate, and rather too late than too early.
        self._played_at = 0.0
        # What to call to cancel each running timer, by its reason.
        self._running: dict[str, CALLBACK_TYPE] = {}

    @callback
    def start(self) -> None:
        """Start all of them. From now on the call counts as used time."""
        self._running["daily_limit"] = self._usage.track(
            self._options[CONF_DAILY_MIN], lambda: self._expired("daily_limit")
        )
        self._set("max_length", self._options[CONF_MAX_CALL_MIN] * 60)
        self._restart_silence()
        self.card_seen()
        self._check_card()

    @callback
    def talk_started(self, who: str) -> None:
        """Hold the silence timer while the user or the voice talks.

        Or while a tool is at work. If the end of it never comes, the other
        limits still end the call.
        """
        self._active.add(who)
        if cancel := self._running.pop("silence", None):
            cancel()

    @callback
    def talk_ended(self, who: str) -> None:
        """Start the silence over, unless another one is still active."""
        self._active.discard(who)
        if not self._active:
            self._restart_silence()

    @callback
    def speech_sent(self, data: str) -> None:
        """Take note of reply audio, base64 PCM16, that the card gets to play.

        It comes faster than it plays, so the voice is heard long after
        OpenRouter is done with it.
        """
        starts_at = max(self._played_at, self._hass.loop.time() + PLAY_DELAY_S)
        self._played_at = starts_at + len(data) / CHARS_PER_S
        if "silence" in self._running:
            self._restart_silence()

    @callback
    def speech_cut(self) -> None:
        """Take note that the card has been told to stop playing."""
        self._played_at = 0.0

    def _restart_silence(self) -> None:
        still_playing = max(0.0, self._played_at - self._hass.loop.time())
        self._set("silence", still_playing + self._options[CONF_SILENCE_S])

    @callback
    def card_seen(self) -> None:
        """Take note that the card has sent audio."""
        self._card_seen_at = self._hass.loop.time()

    @property
    def card_listens(self) -> bool:
        """Whether the card has sent audio so recently that it can get some."""
        return self._hass.loop.time() - self._card_seen_at < HOLD_BACK_S

    @callback
    def stop(self) -> None:
        """Cancel all of them and record the time used."""
        while self._running:
            self._running.popitem()[1]()

    @callback
    def _check_card(self) -> None:
        # Audio comes many times a second, so it doesn't restart the timer. That
        # looks for itself how long ago the last of it was.
        left = self._card_seen_at + NO_AUDIO_S - self._hass.loop.time()
        if left > 0:
            self._set("no_audio", left, self._check_card)
        else:
            self._expired("no_audio")

    def _set(
        self, reason: str, seconds: float, action: Callable[[], None] | None = None
    ) -> None:
        """Start a timer over. It ends the call, unless there is an action."""
        if cancel := self._running.pop(reason, None):
            cancel()

        @callback
        def expired(_now: datetime) -> None:
            if action:
                action()
            else:
                self._expired(reason)

        self._running[reason] = async_call_later(self._hass, seconds, expired)
