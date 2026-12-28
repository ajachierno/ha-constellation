"""What waits to go to OpenRouter, and how much microphone audio may."""

from __future__ import annotations

import asyncio
import base64
from collections import deque
from typing import Any

from homeassistant.core import HomeAssistant, callback

from .const import AUDIO_RATE
from .realtime import EVENTS

BYTES_PER_S = AUDIO_RATE * 2
MAX_FRAME_BYTES = 64 * 1024
# How far the microphone may run ahead of the clock.
BURST_BYTES = 2 * BYTES_PER_S
# How much audio may wait for a slow connection. The oldest is dropped first.
MAX_WAITING_BYTES = 2 * BYTES_PER_S


class Outbox:
    """The events of one call on their way upstream."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._events: deque[dict[str, Any]] = deque()
        # Audio is kept apart, with its size.
        self._audio: deque[tuple[int, str]] = deque()
        self._audio_bytes = 0
        self._has_mail = asyncio.Event()
        # Microphone bytes that may still come in, refilled as time passes.
        self._credit: float = BURST_BYTES
        self._refilled_at = hass.loop.time()

    @callback
    def add(self, event: dict[str, Any]) -> None:
        """Add an event. These go before audio, and are never dropped."""
        self._events.append(event)
        self._has_mail.set()

    @callback
    def add_audio(self, data: str) -> bool:
        """Add microphone audio, base64 PCM16. Returns False if it is unusable.

        Good audio is dropped as well when there is too much of it.
        """
        # The first check saves decoding something huge: base64 adds a third.
        if len(data) > MAX_FRAME_BYTES * 3 // 2:
            return False
        try:
            size = len(base64.b64decode(data, validate=True))
        except ValueError:
            return False
        if not 0 < size <= MAX_FRAME_BYTES or size % 2:
            return False
        if self._within_budget(size):
            self._audio.append((size, data))
            self._audio_bytes += size
            while self._audio_bytes > MAX_WAITING_BYTES:
                self._audio_bytes -= self._audio.popleft()[0]
            self._has_mail.set()
        return True

    async def next(self) -> dict[str, Any]:
        """Wait for the next event to send."""
        while True:
            if self._events:
                return self._events.popleft()
            if self._audio:
                size, data = self._audio.popleft()
                self._audio_bytes -= size
                return {"type": EVENTS["audioAppend"], "audio": data}
            self._has_mail.clear()
            await self._has_mail.wait()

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
