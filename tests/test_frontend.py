"""Serving the card and registering it with the dashboards."""

import hashlib
import logging

import pytest
from homeassistant.components.lovelace.const import LOVELACE_DATA
from homeassistant.components.lovelace.resources import ResourceStorageCollection
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_loaded_integration
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.constellation import frontend
from custom_components.constellation.const import CARD_URL, DOMAIN

pytestmark = pytest.mark.usefixtures("integration")

OTHER = {"id": "other", "type": "module", "url": "/local/other-card.js"}


async def _add_entry(hass: HomeAssistant) -> MockConfigEntry:
    entry = MockConfigEntry(domain=DOMAIN, data={"api_key": "test-key-good"})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.LOADED
    return entry


def _saved_resources(hass_storage, *items: dict) -> None:
    """Resources a user already has, which nothing has read yet."""
    hass_storage["lovelace_resources"] = {
        "version": 1,
        "key": "lovelace_resources",
        "data": {"items": [dict(item) for item in items]},
    }


def _resources(hass: HomeAssistant) -> list[dict]:
    return hass.data[LOVELACE_DATA].resources.async_items()


def _card_hash() -> str:
    return hashlib.sha256(frontend.CARD_FILE.read_bytes()).hexdigest()[:8]


def _current_url(hass: HomeAssistant) -> str:
    version = async_get_loaded_integration(hass, DOMAIN).version
    return f"{CARD_URL}?v={version}-{_card_hash()}"


def _our_records(caplog, level: int) -> list[logging.LogRecord]:
    return [
        record
        for record in caplog.records
        if record.name == "custom_components.constellation.frontend"
        and record.levelno >= level
    ]


async def _assert_card_is_served(hass_client) -> None:
    client = await hass_client()
    response = await client.get(CARD_URL)
    assert response.status == 200
    assert response.content_type in ("text/javascript", "application/javascript")
    assert "max-age" not in response.headers.get("Cache-Control", "")


async def test_card_is_served(hass: HomeAssistant, hass_storage, hass_client):
    await _add_entry(hass)

    await _assert_card_is_served(hass_client)


async def test_one_resource_with_the_version(hass: HomeAssistant, hass_storage):
    await _add_entry(hass)

    (resource,) = _resources(hass)
    assert resource["type"] == "module"
    assert resource["url"] == _current_url(hass)


async def test_reload_after_an_update(
    hass: HomeAssistant, hass_storage, hass_client, monkeypatch
):
    entry = await _add_entry(hass)
    (before,) = _resources(hass)

    manifest = async_get_loaded_integration(hass, DOMAIN).manifest
    monkeypatch.setitem(manifest, "version", "99.0.0")
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()

    assert entry.state is ConfigEntryState.LOADED
    (after,) = _resources(hass)
    assert after["id"] == before["id"]
    assert after["url"] == f"{CARD_URL}?v=99.0.0-{_card_hash()}"
    await _assert_card_is_served(hass_client)


async def test_a_changed_card_file_gets_a_new_address(
    hass: HomeAssistant, tmp_path, monkeypatch
):
    entry = await _add_entry(hass)
    (before,) = _resources(hass)

    changed = tmp_path / "constellation-card.js"
    changed.write_text("// another build of the card")
    monkeypatch.setattr(frontend, "CARD_FILE", changed)
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()

    (after,) = _resources(hass)
    assert after["id"] == before["id"]
    assert after["url"] != before["url"]
    assert after["url"] == _current_url(hass)


@pytest.mark.parametrize("url", [CARD_URL, f"{CARD_URL}?v=0.0.1"])
async def test_resource_added_by_hand_is_updated(
    hass: HomeAssistant, hass_storage, url
):
    _saved_resources(hass_storage, OTHER, {"id": "mine", "type": "js", "url": url})

    await _add_entry(hass)

    assert _resources(hass) == [
        OTHER,
        {"id": "mine", "type": "module", "url": _current_url(hass)},
    ]


async def test_extra_resources_for_the_card_are_removed(
    hass: HomeAssistant, hass_storage
):
    _saved_resources(
        hass_storage,
        {"id": "first", "type": "module", "url": CARD_URL},
        {"id": "second", "type": "module", "url": f"{CARD_URL}?v=2"},
        OTHER,
    )

    await _add_entry(hass)

    assert [item["id"] for item in _resources(hass)] == ["first", "other"]


async def test_removing_the_entry_removes_the_resource(
    hass: HomeAssistant, hass_storage
):
    _saved_resources(hass_storage, OTHER)
    entry = await _add_entry(hass)

    assert await hass.config_entries.async_unload(entry.entry_id)
    assert len(_resources(hass)) == 2

    await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()

    assert _resources(hass) == [OTHER]


async def test_adding_the_integration_again(
    hass: HomeAssistant, hass_storage, hass_client
):
    entry = await _add_entry(hass)
    await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()

    await _add_entry(hass)

    assert [item["url"] for item in _resources(hass)] == [_current_url(hass)]
    await _assert_card_is_served(hass_client)


async def test_yaml_mode_leaves_resources_alone(
    hass: HomeAssistant, hass_storage, hass_client, caplog
):
    caplog.set_level(logging.INFO)
    assert await async_setup_component(
        hass,
        "lovelace",
        {"lovelace": {"resource_mode": "yaml", "resources": []}},
    )

    entry = await _add_entry(hass)

    (record,) = _our_records(caplog, logging.INFO)
    assert record.levelno == logging.INFO
    assert "README" in record.getMessage()
    assert _resources(hass) == []
    await _assert_card_is_served(hass_client)

    await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert _resources(hass) == []
    assert not _our_records(caplog, logging.WARNING)


async def test_without_dashboards(
    hass: HomeAssistant, hass_storage, hass_client, caplog
):
    assert await async_setup_component(hass, "lovelace", {})
    del hass.data[LOVELACE_DATA]

    entry = await _add_entry(hass)

    assert len(_our_records(caplog, logging.WARNING)) == 1
    await _assert_card_is_served(hass_client)
    await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert not hass.config_entries.async_entries(DOMAIN)


async def test_resources_that_cannot_be_read(
    hass: HomeAssistant, hass_storage, hass_client, caplog, monkeypatch
):
    async def broken(self):
        raise ValueError("unreadable")

    monkeypatch.setattr(ResourceStorageCollection, "async_get_info", broken)

    entry = await _add_entry(hass)

    assert len(_our_records(caplog, logging.WARNING)) == 1
    await _assert_card_is_served(hass_client)

    caplog.clear()
    await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert len(_our_records(caplog, logging.WARNING)) == 1
