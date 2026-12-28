"""The timers that keep a call from running, and costing money, for too long."""

from __future__ import annotations

from collections.abc import Callable, Mapping
from datetime import datetime
from typing import Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.event import async_call_later

from .const import CONF_DAILY_MIN, CONF_MAX_CALL_MIN, CONF_SILENCE_S
from .usage import Usage


class CallTimers:
    """The three limits of one call. ``expired`` gets the reason to end it."""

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
        # What to call to cancel each running timer, by its reason.
        self._running: dict[str, CALLBACK_TYPE] = {}

    @callback
    def start(self) -> None:
        """Start all of them. From now on the call counts as used time."""
        self._running["daily_limit"] = self._usage.track(
            self._options[CONF_DAILY_MIN], lambda: self._expired("daily_limit")
        )
        self._set("max_length", self._options[CONF_MAX_CALL_MIN] * 60)
        self.restart_silence()

    @callback
    def restart_silence(self) -> None:
        """Start the silence over, because somebody spoke."""
        self._set("silence", self._options[CONF_SILENCE_S])

    @callback
    def stop(self) -> None:
        """Cancel all of them and record the time used."""
        while self._running:
            self._running.popitem()[1]()

    def _set(self, reason: str, seconds: float) -> None:
        if cancel := self._running.pop(reason, None):
            cancel()

        @callback
        def expired(_now: datetime) -> None:
            self._expired(reason)

        self._running[reason] = async_call_later(self._hass, seconds, expired)
