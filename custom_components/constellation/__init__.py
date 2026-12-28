"""Constellation: live voice calls from a dashboard card, through OpenRouter."""

from __future__ import annotations

import asyncio
from dataclasses import dataclass, field
from typing import TYPE_CHECKING

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_HOMEASSISTANT_STOP
from homeassistant.core import Event, HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from .const import DOMAIN
from .frontend import async_register_frontend, async_unregister_frontend
from .usage import Usage
from .websocket_api import async_register

if TYPE_CHECKING:
    from .session import Call

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


@dataclass
class ConstellationData:
    """What a loaded entry keeps in memory."""

    usage: Usage
    calls: set[Call] = field(default_factory=set)
    # When each user last started a call, by their id.
    last_starts: dict[str, float] = field(default_factory=dict)

    async def async_end_calls(self) -> None:
        """End every call and wait until their sockets are closed."""
        await asyncio.gather(*(call.end("stopped") for call in list(self.calls)))


type ConstellationConfigEntry = ConfigEntry[ConstellationData]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Set up what doesn't depend on the config entry."""
    async_register(hass)
    return True


async def async_setup_entry(
    hass: HomeAssistant, entry: ConstellationConfigEntry
) -> bool:
    """Set up Constellation from a config entry."""
    usage = Usage(hass)
    await usage.async_load()
    data = entry.runtime_data = ConstellationData(usage)

    async def on_stop(_event: Event) -> None:
        await data.async_end_calls()

    entry.async_on_unload(hass.bus.async_listen(EVENT_HOMEASSISTANT_STOP, on_stop))
    await async_register_frontend(hass)
    return True


async def async_unload_entry(
    hass: HomeAssistant, entry: ConstellationConfigEntry
) -> bool:
    """Unload a config entry."""
    await entry.runtime_data.async_end_calls()
    # A reload reads it again right away.
    await entry.runtime_data.usage.async_save()
    return True


async def async_remove_entry(
    hass: HomeAssistant, entry: ConstellationConfigEntry
) -> None:
    """Clean up when the integration is deleted. A reload doesn't get here."""
    await async_unregister_frontend(hass)
    # Not the one of the entry, which there is only if it has been loaded.
    await Usage(hass).async_remove()


async def start_reauth(hass: HomeAssistant, entry: ConstellationConfigEntry) -> None:
    """Ask the user for a new key. Does nothing if already asking."""
    entry.async_start_reauth(hass)
