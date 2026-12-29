"""What the card draws its sphere from, when that is the devices of the home.

Only numbers go to the card: which group a device is in, which device it is
reached through, and how many entities it has. No names, and nothing of this
leaves the home.
"""

from __future__ import annotations

from collections import Counter
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er

from .const import SPHERE_INTEGRATION, SPHERE_ROOM

# The card draws about a thousand points. With more devices than this, the
# ones with the most entities are sent.
MAX_DEVICES = 3000


@callback
def device_map(hass: HomeAssistant, sphere: str) -> dict[str, Any] | None:
    """Return the devices for the card, or None for a sphere of its own points.

    Each device is [group, device it is reached through or -1, entities].
    """
    if sphere not in (SPHERE_INTEGRATION, SPHERE_ROOM):
        return None
    entities = Counter(
        entry.device_id
        for entry in er.async_get(hass).entities.values()
        if entry.device_id and not entry.disabled_by
    )
    devices = [
        device
        for device in dr.async_get(hass).devices.values()
        if not device.disabled_by
    ]
    if len(devices) > MAX_DEVICES:
        devices.sort(key=lambda device: -entities[device.id])
        del devices[MAX_DEVICES:]
    if not devices:
        return None
    place = {device.id: index for index, device in enumerate(devices)}
    groups: dict[str | None, int] = {}
    rows = []
    for device in devices:
        if sphere == SPHERE_ROOM:
            key = device.area_id
        else:
            key = _integration(hass, device)
        group = groups.setdefault(key, len(groups))
        rows.append([group, place.get(device.via_device_id, -1), entities[device.id]])
    return {"devices": rows}


def _integration(hass: HomeAssistant, device: dr.DeviceEntry) -> str | None:
    """The integration a device mainly belongs to."""
    entry_id = device.primary_config_entry or next(iter(device.config_entries), None)
    entry = hass.config_entries.async_get_entry(entry_id) if entry_id else None
    return entry.domain if entry else None
