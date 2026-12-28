"""Constellation: live voice calls from a dashboard card, through OpenRouter."""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import TYPE_CHECKING

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .usage import Usage

if TYPE_CHECKING:
    from .session import Call


@dataclass
class ConstellationData:
    """What a loaded entry keeps in memory."""

    usage: Usage
    calls: set[Call] = field(default_factory=set)


type ConstellationConfigEntry = ConfigEntry[ConstellationData]


async def async_setup_entry(
    hass: HomeAssistant, entry: ConstellationConfigEntry
) -> bool:
    """Set up Constellation from a config entry."""
    usage = Usage(hass)
    await usage.async_load()
    entry.runtime_data = ConstellationData(usage)
    return True


async def async_unload_entry(
    hass: HomeAssistant, entry: ConstellationConfigEntry
) -> bool:
    """Unload a config entry."""
    return True


async def start_reauth(hass: HomeAssistant, entry: ConstellationConfigEntry) -> None:
    """Ask the user for a new key. Does nothing if already asking."""
    entry.async_start_reauth(hass)
