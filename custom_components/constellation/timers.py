"""The timers that keep a call from running, and costing money, for too long."""

from __future__ import annotations

from collections.abc import Callable, Mapping
from datetime import datetime
from typing import Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.event import async_call_later

from .const import CONF_DAILY_MIN, CONF_MAX_CALL_MIN, CONF_SILENCE_S
from .usage import Usage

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
        # Who is talking. While anyone is, there is no silence to time.
        self._talking: set[str] = set()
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
        """Hold the silence timer while the user or the voice is talking.

        If the end of it never comes, the other limits still end the call.
        """
        self._talking.add(who)
        if cancel := self._running.pop("silence", None):
            cancel()

    @callback
    def talk_ended(self, who: str) -> None:
        """Start the silence over, unless the other one is still talking."""
        self._talking.discard(who)
        if not self._talking:
            self._restart_silence()

    def _restart_silence(self) -> None:
        self._set("silence", self._options[CONF_SILENCE_S])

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
