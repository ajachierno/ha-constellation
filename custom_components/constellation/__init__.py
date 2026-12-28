"""Constellation: live voice calls from a dashboard card, through OpenRouter."""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant


@dataclass
class ConstellationData:
    """What a loaded entry keeps in memory."""

    # Any until the call and usage modules exist: set[Call] and Usage.
    calls: set[Any] = field(default_factory=set)
    usage: Any = None


type ConstellationConfigEntry = ConfigEntry[ConstellationData]


async def async_setup_entry(
    hass: HomeAssistant, entry: ConstellationConfigEntry
) -> bool:
    """Set up Constellation from a config entry."""
    entry.runtime_data = ConstellationData()
    return True


async def async_unload_entry(
    hass: HomeAssistant, entry: ConstellationConfigEntry
) -> bool:
    """Unload a config entry."""
    return True


async def start_reauth(hass: HomeAssistant, entry: ConstellationConfigEntry) -> None:
    """Ask the user for a new key. Does nothing if already asking."""
    entry.async_start_reauth(hass)
