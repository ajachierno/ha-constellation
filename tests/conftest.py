"""Shared fixtures.

Imports of Home Assistant and aiohttp stay inside the fixtures, so that
tests/tools still runs on a machine without them.
"""

import asyncio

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
    from aiohttp import ClientWebSocketResponse
    from homeassistant.util.async_ import get_scheduled_timer_handles

    from custom_components.constellation import realtime, web
    from tests.fake_openrouter import FakeOpenRouter

    server = FakeOpenRouter()
    await server.start()
    monkeypatch.setattr(realtime, "REALTIME_URL", server.realtime_url)
    monkeypatch.setattr(realtime, "KEY_CHECK_URL", server.key_check_url)
    monkeypatch.setattr(web, "WEB_SEARCH_URL", server.web_search_url)
    yield server
    await server.stop()

    # aiohttp can leave the heartbeat timer of a socket behind that has already
    # been closed. It does nothing any more, but Home Assistant's check for
    # leftover timers doesn't know that. One of an open socket is left to fail.
    for handle in get_scheduled_timer_handles(asyncio.get_running_loop()):
        owner = getattr(handle._callback, "__self__", None)
        if isinstance(owner, ClientWebSocketResponse) and owner.closed:
            handle.cancel()


@pytest.fixture
async def integration(hass, enable_custom_integrations):
    """Let Home Assistant load Constellation from custom_components."""
    from homeassistant.setup import async_setup_component

    # Always running in a real install, and conversation reads its list of
    # exposed entities.
    assert await async_setup_component(hass, "homeassistant", {})


@pytest.fixture
def add_tools(monkeypatch):
    """Add tools to the ones Home Assistant offers."""
    from homeassistant.helpers import llm

    extra: list[llm.Tool] = []
    original = llm.async_get_api

    async def get_api(*args):
        api = await original(*args)
        api.tools.extend(extra)
        return api

    monkeypatch.setattr(llm, "async_get_api", get_api)
    return lambda *new: extra.extend(new)
