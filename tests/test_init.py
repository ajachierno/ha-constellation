"""Loading and unloading the config entry."""

import pytest
from homeassistant.config_entries import SOURCE_REAUTH, ConfigEntryState
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.constellation import ConstellationData, start_reauth
from custom_components.constellation.const import DOMAIN

pytestmark = pytest.mark.usefixtures("integration", "hass_storage")


async def _loaded_entry(hass: HomeAssistant) -> MockConfigEntry:
    entry = MockConfigEntry(domain=DOMAIN, data={"api_key": "test-key-good"})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def test_setup_and_unload(hass: HomeAssistant):
    entry = await _loaded_entry(hass)
    assert entry.state is ConfigEntryState.LOADED
    assert isinstance(entry.runtime_data, ConstellationData)
    assert entry.runtime_data.calls == set()
    assert entry.runtime_data.usage.seconds_today() == 0

    assert await hass.config_entries.async_unload(entry.entry_id)

    assert entry.state is ConfigEntryState.NOT_LOADED


async def test_removal_deletes_the_count_of_call_time(
    hass: HomeAssistant, hass_storage
):
    entry = await _loaded_entry(hass)
    entry.runtime_data.usage.add(60)

    assert await hass.config_entries.async_unload(entry.entry_id)
    assert "constellation.usage" in hass_storage

    await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()

    assert "constellation.usage" not in hass_storage


async def test_start_reauth_opens_one_flow(hass: HomeAssistant):
    entry = await _loaded_entry(hass)

    await start_reauth(hass, entry)
    await start_reauth(hass, entry)
    await hass.async_block_till_done()

    flows = hass.config_entries.flow.async_progress_by_handler(DOMAIN)
    assert [flow["context"]["source"] for flow in flows] == [SOURCE_REAUTH]
    assert flows[0]["step_id"] == "reauth_confirm"
