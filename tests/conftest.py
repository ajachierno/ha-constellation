"""Shared fixtures.

Imports of Home Assistant and aiohttp stay inside the fixtures, so that
tests/tools still runs on a machine without them.
"""

import pytest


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
