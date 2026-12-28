"""The diagnostics download."""

import json

import pytest
from homeassistant.const import __version__ as ha_version
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_loaded_integration
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.components.diagnostics import (
    get_diagnostics_for_config_entry,
)

from custom_components.constellation.const import DEFAULT_OPTIONS, DOMAIN
from custom_components.constellation.diagnostics import (
    async_get_config_entry_diagnostics,
)

pytestmark = pytest.mark.usefixtures("integration", "hass_storage")

# Looks like nothing else, so that any piece of it in the output is a leak.
KEY = "zQ7kX9vW-2mPf4Jd8sLtR6yHb3nGc5"


async def _loaded_entry(hass: HomeAssistant) -> MockConfigEntry:
    entry = MockConfigEntry(
        domain=DOMAIN,
        title=f"Renamed to {KEY}",
        data={"api_key": KEY},
        options=DEFAULT_OPTIONS | {"api_key": KEY},
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


def _assert_no_key(diagnostics: dict) -> None:
    output = json.dumps(diagnostics)
    for start in range(len(KEY) - 5):
        assert KEY[start : start + 6] not in output


async def test_diagnostics(hass: HomeAssistant, hass_client):
    entry = await _loaded_entry(hass)
    entry.runtime_data.usage.add(90)

    diagnostics = await get_diagnostics_for_config_entry(hass, hass_client, entry)

    assert diagnostics == {
        "home_assistant_version": ha_version,
        "integration_version": str(async_get_loaded_integration(hass, DOMAIN).version),
        "usage_seconds_today": 90,
        "data": {"api_key": "**REDACTED**"},
        "options": DEFAULT_OPTIONS | {"api_key": "**REDACTED**"},
    }
    _assert_no_key(diagnostics)


async def test_diagnostics_of_an_entry_that_is_not_loaded(hass: HomeAssistant):
    entry = await _loaded_entry(hass)
    assert await hass.config_entries.async_unload(entry.entry_id)

    diagnostics = await async_get_config_entry_diagnostics(hass, entry)

    assert diagnostics["usage_seconds_today"] is None
    _assert_no_key(diagnostics)
