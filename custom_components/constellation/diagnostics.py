"""The diagnostics download, for bug reports."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.config_entries import ConfigEntryState
from homeassistant.const import CONF_API_KEY, __version__
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_loaded_integration

from .const import DOMAIN

if TYPE_CHECKING:
    from . import ConstellationConfigEntry

_REDACT = {CONF_API_KEY}


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: ConstellationConfigEntry
) -> dict[str, Any]:
    """Return what helps with a bug report, without the key."""
    loaded = entry.state is ConfigEntryState.LOADED
    return {
        "home_assistant_version": __version__,
        "integration_version": str(async_get_loaded_integration(hass, DOMAIN).version),
        "usage_seconds_today": (
            entry.runtime_data.usage.seconds_today() if loaded else None
        ),
        "data": async_redact_data(dict(entry.data), _REDACT),
        "options": async_redact_data(dict(entry.options), _REDACT),
    }
