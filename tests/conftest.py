"""Shared fixtures.

Imports of Home Assistant and aiohttp stay inside the fixtures, so that
tests/tools still runs on a machine without them.
"""

import pytest


@pytest.fixture
def clock():
    """A clock the test moves forward with tick(seconds).

    It also runs on by itself, so that timeouts keep working. Home Assistant's
    timers follow it: one that has become due fires as soon as the loop runs.
    """
    from freezegun import freeze_time

    # The middle of the day in the time zone Home Assistant uses in tests.
    with freeze_time("2026-03-10 19:00:00", tick=True) as frozen:
        yield frozen


@pytest.fixture
async def fake_openrouter(socket_enabled, monkeypatch):
    """A running FakeOpenRouter that the realtime client points at."""
    from custom_components.constellation import realtime
    from tests.fake_openrouter import FakeOpenRouter

    server = FakeOpenRouter()
    await server.start()
    monkeypatch.setattr(realtime, "REALTIME_URL", server.realtime_url)
    monkeypatch.setattr(realtime, "KEY_CHECK_URL", server.key_check_url)
    yield server
    await server.stop()


@pytest.fixture
async def integration(hass, enable_custom_integrations):
    """Let Home Assistant load Constellation from custom_components."""
    from homeassistant.setup import async_setup_component

    # Always running in a real install, and conversation reads its list of
    # exposed entities.
    assert await async_setup_component(hass, "homeassistant", {})
