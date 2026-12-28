"""Small helpers shared by the tests."""

import asyncio

import pytest
from homeassistant.core import HomeAssistant


def about(seconds: float):
    """A number of seconds, give or take the time the test itself takes."""
    return pytest.approx(seconds, abs=1)


async def settle(hass: HomeAssistant) -> None:
    """Let timers that are due run, and let what they start finish."""
    await asyncio.sleep(0.02)
    await hass.async_block_till_done()
