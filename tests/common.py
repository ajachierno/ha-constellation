"""Small helpers shared by the tests."""

import asyncio
from collections.abc import Callable

import pytest
from homeassistant.core import HomeAssistant


def about(seconds: float):
    """A number of seconds, give or take the time the test itself takes."""
    return pytest.approx(seconds, abs=1)


async def settle(hass: HomeAssistant) -> None:
    """Let timers that are due run, and let what they start finish."""
    await asyncio.sleep(0.02)
    await hass.async_block_till_done()


async def until(condition: Callable[[], object]) -> None:
    """Wait for something that happens on its own, but not for long."""
    async with asyncio.timeout(5):
        while True:
            if condition():
                return
            await asyncio.sleep(0.005)
