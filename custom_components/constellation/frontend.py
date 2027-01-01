"""Serve the card and tell the dashboards to load it."""

from __future__ import annotations

import hashlib
import logging
from pathlib import Path

from homeassistant.components.http import StaticPathConfig
from homeassistant.components.lovelace.const import LOVELACE_DATA, MODE_STORAGE
from homeassistant.components.lovelace.resources import ResourceStorageCollection
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_loaded_integration
from homeassistant.util.hass_dict import HassKey

from .const import CARD_URL, DOMAIN

_LOGGER = logging.getLogger(__name__)

# Python would take the folder for this module if it had an __init__.py, so it
# must never get one.
CARD_FILE = Path(__file__).parent / "frontend" / "constellation-card.js"

# A path can only be registered once while Home Assistant runs.
_SERVED: HassKey[bool] = HassKey(f"{DOMAIN}_card_served")


async def async_register_frontend(hass: HomeAssistant) -> None:
    """Serve the card and keep one dashboard resource pointing at this version."""
    if _SERVED not in hass.data:
        await hass.http.async_register_static_paths(
            [StaticPathConfig(CARD_URL, str(CARD_FILE), cache_headers=False)]
        )
        hass.data[_SERVED] = True

    # The card can be added by hand, so a failure here must not stop the setup.
    try:
        await _async_add_resource(hass)
    except Exception:
        _LOGGER.warning(
            "Could not add the card to the dashboard resources. Add %s there as a "
            "JavaScript module",
            CARD_URL,
            exc_info=True,
        )


async def async_unregister_frontend(hass: HomeAssistant) -> None:
    """Take the card out of the dashboard resources."""
    try:
        if resources := await _async_storage_resources(hass):
            for item in _card_items(resources):
                await resources.async_delete_item(item["id"])
    except Exception:
        _LOGGER.warning(
            "Could not remove %s from the dashboard resources", CARD_URL, exc_info=True
        )


async def _async_add_resource(hass: HomeAssistant) -> None:
    resources = await _async_storage_resources(hass)
    if resources is None:
        _LOGGER.info(
            "Dashboard resources are set up in YAML, so add %s there yourself. "
            "See the README",
            CARD_URL,
        )
        return

    url = await async_card_url(hass)
    wanted = {"res_type": "module", "url": url}
    items = _card_items(resources)
    if not items:
        await resources.async_create_item(wanted)
        return

    first, *extra = items
    if first["type"] != "module" or first["url"] != url:
        await resources.async_update_item(first["id"], wanted)
    for item in extra:
        await resources.async_delete_item(item["id"])


async def async_card_url(hass: HomeAssistant) -> str:
    """The address dashboards load the card from.

    A new file needs a new address, or browsers keep the old one. The version
    says so for a release, and the file's own hash for anything in between.
    """
    digest = await hass.async_add_executor_job(
        lambda: hashlib.sha256(CARD_FILE.read_bytes()).hexdigest()[:8]
    )
    version = async_get_loaded_integration(hass, DOMAIN).version
    return f"{CARD_URL}?v={version}-{digest}"


async def _async_storage_resources(
    hass: HomeAssistant,
) -> ResourceStorageCollection | None:
    """Return the loaded resources, or None if they are set up in YAML."""
    lovelace = hass.data[LOVELACE_DATA]
    if lovelace.resource_mode != MODE_STORAGE:
        return None
    # The collection is only read when first needed, and async_items doesn't do
    # that. This does.
    await lovelace.resources.async_get_info()
    return lovelace.resources


def _card_items(resources: ResourceStorageCollection) -> list[dict]:
    return [
        item for item in resources.async_items() if item["url"].startswith(CARD_URL)
    ]
