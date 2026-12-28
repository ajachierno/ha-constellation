"""How much call time the day has used, and when its limit is reached."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from datetime import datetime
from typing import Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.event import async_call_later
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN

STORAGE_KEY = f"{DOMAIN}.usage"
STORAGE_VERSION = 1

# Running calls are counted at least this often, so a crash loses no more.
COUNT_EVERY_S = 30
# Rounding can leave a hair of the allowance over. Don't spin on it.
SHORTEST_WAIT_S = 0.05


@dataclass(eq=False)
class _Running:
    """A call that is being counted."""

    daily_minutes: int
    used_up: Callable[[], None]


class Usage:
    """The call time of today, in Home Assistant's time zone.

    One timer counts all running calls, because together they use up the day's
    allowance faster than each of them could tell.
    """

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self._day = ""
        self._seconds = 0.0
        self._running: list[_Running] = []
        self._counted_at = 0.0
        self._cancel_timer: CALLBACK_TYPE | None = None

    async def async_load(self) -> None:
        """Read what was saved."""
        if stored := await self._store.async_load():
            self._day = stored["day"]
            self._seconds = stored["seconds"]

    async def async_save(self) -> None:
        """Write right now instead of in the background."""
        await self._store.async_save(self._to_store())

    async def async_remove(self) -> None:
        """Delete what was saved."""
        await self._store.async_remove()

    def seconds_today(self) -> float:
        """Return the call time of today that has been counted."""
        self._start_new_day()
        return self._seconds

    @callback
    def add(self, seconds: float) -> None:
        """Add call time to today and save it."""
        self._start_new_day()
        self._seconds += seconds
        self._store.async_delay_save(self._to_store)

    def remaining_seconds(self, daily_minutes: int) -> float | None:
        """Return what is left of a daily limit, or None for 0, no limit."""
        if not daily_minutes:
            return None
        return max(0.0, daily_minutes * 60 - self.seconds_today())

    @callback
    def track(self, daily_minutes: int, used_up: Callable[[], None]) -> CALLBACK_TYPE:
        """Count a call from now until the returned function is called.

        used_up is called at the moment the day's allowance runs out.
        """
        self._count()
        running = _Running(daily_minutes, used_up)
        self._running.append(running)
        self._schedule()

        @callback
        def stop() -> None:
            if running in self._running:
                self._count()
                self._running.remove(running)
                self._schedule()

        return stop

    def _start_new_day(self) -> None:
        today = dt_util.now().date().isoformat()
        if today != self._day:
            self._day = today
            self._seconds = 0.0

    def _to_store(self) -> dict[str, Any]:
        return {"day": self._day, "seconds": self._seconds}

    def _count(self) -> None:
        """Add the time since the last count for every running call."""
        now = self._hass.loop.time()
        if self._running:
            self.add((now - self._counted_at) * len(self._running))
        self._counted_at = now

    def _schedule(self) -> None:
        """Set the timer for the next count, or for when an allowance runs out."""
        if self._cancel_timer:
            self._cancel_timer()
            self._cancel_timer = None
        if not self._running:
            return
        wait = COUNT_EVERY_S
        for running in self._running:
            left = self.remaining_seconds(running.daily_minutes)
            if left is not None:
                wait = min(wait, left / len(self._running))
        self._cancel_timer = async_call_later(
            self._hass, max(wait, SHORTEST_WAIT_S), self._on_timer
        )

    @callback
    def _on_timer(self, _now: datetime) -> None:
        self._count()
        for running in list(self._running):
            if self.remaining_seconds(running.daily_minutes) == 0:
                running.used_up()
        self._schedule()
