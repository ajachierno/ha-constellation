"""What the card draws its sphere from, when that is the devices of the home.

Only numbers go to the card: which group a device is in, which device it is
reached through, how many entities it has and how it is connected. A card that
lets people look round the sphere also asks for the names of the devices and
of their groups, to write beside the points. Nothing of this leaves the home.
"""

from __future__ import annotations

import logging
from collections import Counter
from collections.abc import Callable, Mapping
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.loader import async_get_loaded_integration

from .const import SPHERE_INTEGRATION, SPHERE_NETWORK, SPHERE_PATHS, SPHERE_ROOM

_LOGGER = logging.getLogger(__name__)

# The card draws about a thousand points. With more devices than this, the
# ones with the most entities are sent.
MAX_DEVICES = 3000

# How a device is connected. The card has a colour for each number.
OTHER = 0
ZIGBEE = 1
ZWAVE = 2
NETWORK = 3
BLUETOOTH = 4
THREAD = 5

_ZIGBEE_DOMAINS = {"zha", "deconz"}
_THREAD_DOMAINS = {"matter", "thread", "otbr"}
_BLUETOOTH_DOMAINS = {"bluetooth", "ibeacon", "private_ble_device", "bthome"}

# The most extra lines a mesh adds for one device, beside the one to the device
# it is reached through. The strongest are kept.
MAX_SIBLINGS = 2

# The longest name that goes to the card.
MAX_NAME = 60
_NETWORKS = {
    OTHER: "Everything else",
    ZIGBEE: "Zigbee",
    ZWAVE: "Z-Wave",
    NETWORK: "Wi-Fi and Ethernet",
    BLUETOOTH: "Bluetooth",
    THREAD: "Thread and Matter",
}


@callback
def device_map(
    hass: HomeAssistant, sphere: str, names: bool = False
) -> dict[str, Any] | None:
    """Return the devices for the card, or None for a sphere of its own points.

    Each device is [group, device it is reached through or -1, entities, how
    it is connected]. "links" joins devices of a mesh that hear each other.
    With `names` come the name of each device and of each group.

    The sphere of real paths is the one by network with nothing drawn that is
    not known: "bare" tells the card to add no lines of its own. It has every
    partner of a mesh device, and the way from a device on the network through
    its access point and switches to the gateway.
    """
    if sphere not in (SPHERE_INTEGRATION, SPHERE_ROOM, SPHERE_NETWORK, SPHERE_PATHS):
        return None
    real = sphere == SPHERE_PATHS
    entities = Counter(
        entry.device_id
        for entry in er.async_get(hass).entities.values()
        if entry.device_id and not entry.disabled_by
    )
    devices = [device for device in all_devices(hass) if not device.disabled_by]
    if len(devices) > MAX_DEVICES:
        devices.sort(key=lambda device: -entities[device.id])
        del devices[MAX_DEVICES:]
    if not devices:
        return None
    place = {device.id: index for index, device in enumerate(devices)}
    domains = {device.id: _integration(hass, device) for device in devices}
    protocols = {device.id: _protocol(device, domains[device.id]) for device in devices}

    # What a mesh says about the way to a device counts for more than what the
    # device registry says, which only knows the stick or the bridge.
    through: dict[str, str] = {}
    hears: list[tuple[str, str]] = []
    readers: tuple[_Reader, ...] = (_zwave_routes, _zigbee_mesh)
    for read in (*readers, _unifi_uplinks) if real else readers:
        try:
            parents, siblings = read(hass, devices, real)
        except Exception:
            # These read what another integration keeps for itself, which can
            # change with any release. The sphere then shows no mesh for it.
            _LOGGER.debug("Could not read a mesh with %s", read.__name__, exc_info=True)
            continue
        through.update(parents)
        hears.extend(siblings)

    groups: dict[Any, int] = {}
    rows = []
    for device in devices:
        if sphere == SPHERE_ROOM:
            key = device.area_id
        elif sphere in (SPHERE_NETWORK, SPHERE_PATHS):
            key = protocols[device.id]
        else:
            key = domains[device.id]
        group = groups.setdefault(key, len(groups))
        parent = through.get(device.id, device.via_device_id)
        rows.append(
            [
                group,
                place.get(parent, -1) if parent != device.id else -1,
                entities[device.id],
                protocols[device.id],
            ]
        )
    links = sorted(
        {
            (min(place[a], place[b]), max(place[a], place[b]))
            for a, b in hears
            if a in place and b in place and a != b
        }
    )
    result: dict[str, Any] = {
        "devices": rows,
        "links": [list(link) for link in links],
    }
    if real:
        result["bare"] = True
    if names:
        result["names"] = [
            (device.name_by_user or device.name or "")[:MAX_NAME] for device in devices
        ]
        result["groups"] = [_group_name(hass, sphere, key) for key in groups]
    return result


def _group_name(hass: HomeAssistant, sphere: str, key: Any) -> str:
    """What a hub of the sphere is called."""
    if sphere in (SPHERE_NETWORK, SPHERE_PATHS):
        return _NETWORKS[key]
    if sphere == SPHERE_ROOM:
        area = ar.async_get(hass).async_get_area(key) if key else None
        return area.name[:MAX_NAME] if area else "No room"
    if not key:
        return "No integration"
    try:
        return async_get_loaded_integration(hass, key).name[:MAX_NAME]
    except Exception:
        # One that is set up but did not load.
        return str(key)[:MAX_NAME]


def all_devices(hass: HomeAssistant) -> list[dr.DeviceEntry]:
    """Every device of the registry, in the order it keeps them."""
    devices = dr.async_get(hass).devices
    # Older Home Assistant keeps them in a mapping. Newer ones want it iterated.
    return list(devices.values() if isinstance(devices, Mapping) else devices)


def _integration(hass: HomeAssistant, device: dr.DeviceEntry) -> str | None:
    """The integration a device mainly belongs to."""
    # Newer Home Assistant has one config entry for a device. Older ones have several.
    if hasattr(device, "config_entry_id"):
        entry_id = device.config_entry_id
    else:
        entry_id = device.primary_config_entry or next(
            iter(device.config_entries), None
        )
    entry = hass.config_entries.async_get_entry(entry_id) if entry_id else None
    return entry.domain if entry else None


def _protocol(device: dr.DeviceEntry, domain: str | None) -> int:
    """How a device is connected, as far as the device registry can tell."""
    kinds = {kind for kind, _ in device.connections}
    if domain == "zwave_js":
        return ZWAVE
    # The lights and sensors behind a Hue bridge are Zigbee. The bridge is not.
    if (
        dr.CONNECTION_ZIGBEE in kinds
        or domain in _ZIGBEE_DOMAINS
        or (domain == "hue" and device.via_device_id)
    ):
        return ZIGBEE
    if domain in _THREAD_DOMAINS:
        return THREAD
    if (
        dr.CONNECTION_BLUETOOTH in kinds
        or domain in _BLUETOOTH_DOMAINS
        or (domain or "").endswith("_ble")
    ):
        return BLUETOOTH
    if dr.CONNECTION_NETWORK_MAC in kinds or dr.CONNECTION_UPNP in kinds:
        return NETWORK
    return OTHER


_Mesh = tuple[dict[str, str], list[tuple[str, str]]]
_Reader = Callable[[HomeAssistant, list[dr.DeviceEntry], bool], _Mesh]


def _zwave_routes(
    hass: HomeAssistant, devices: list[dr.DeviceEntry], everything: bool = False
) -> _Mesh:
    """The device each Z-Wave device was last reached through.

    That is the last repeater of the route that last worked, or the controller
    when there was none. With `everything` come all the hops of that route and
    of the one that worked before it, which are the partners Z-Wave names.
    """
    by_node: dict[str, str] = {}
    for device in devices:
        for domain, value in device.identifiers:
            if domain == "zwave_js":
                by_node[str(value)] = device.id
    parents: dict[str, str] = {}
    hops: list[tuple[str, str]] = []
    for entry in hass.config_entries.async_loaded_entries("zwave_js"):
        controller = entry.runtime_data.client.driver.controller
        home = controller.home_id
        stick = by_node.get(f"{home}-{controller.own_node_id}")
        for node in controller.nodes.values():
            device = by_node.get(f"{home}-{node.node_id}")
            if device is None or device == stick:
                continue
            routes = []
            for which in ("lwr", "nlwr") if everything else ("lwr",):
                try:
                    route = getattr(node.statistics, which, None)
                    routes.append(list(route.repeaters) if route else None)
                except Exception:
                    # A route can name a node that has left the network.
                    routes.append(None if everything else [])
            repeaters = routes[0]
            # Without a route nothing is known. The sphere that is not only of
            # real paths then takes the controller, as the likeliest.
            if repeaters is None and not everything:
                repeaters = []
            if repeaters is not None:
                last = repeaters[-1].node_id if repeaters else None
                parent = by_node.get(f"{home}-{last}") if last is not None else stick
                if parent and parent != device:
                    parents[device] = parent
            for route in routes if everything else ():
                if route is None:
                    continue
                way = [stick, *(by_node.get(f"{home}-{n.node_id}") for n in route)]
                way.append(device)
                hops.extend(
                    (a, b) for a, b in zip(way, way[1:], strict=False) if a and b
                )
    return parents, hops


def _zigbee_mesh(
    hass: HomeAssistant, devices: list[dr.DeviceEntry], everything: bool = False
) -> _Mesh:
    """The parent of each Zigbee device of ZHA, and the siblings it hears best.

    With `everything` come all the neighbours a device names, and a device
    that names none is joined to nothing.
    """
    by_ieee: dict[str, str] = {}
    for device in devices:
        for kind, value in device.connections:
            if kind == dr.CONNECTION_ZIGBEE:
                by_ieee[str(value).lower()] = device.id
    data = hass.data.get("zha")
    proxy = getattr(data, "gateway_proxy", None)
    if proxy is None or not by_ieee:
        return {}, []
    controller = proxy.gateway.application_controller
    coordinator = by_ieee.get(str(controller.state.node_info.ieee).lower())
    parents: dict[str, str] = {}
    heard: dict[str, list[tuple[int, str]]] = {}
    for ieee, neighbours in controller.topology.neighbors.items():
        device = by_ieee.get(str(ieee).lower())
        if device is None:
            continue
        for neighbour in neighbours:
            other = by_ieee.get(str(neighbour.ieee).lower())
            if other is None or other == device:
                continue
            relationship = getattr(neighbour.relationship, "name", "")
            if relationship == "Parent":
                parents[device] = other
            elif relationship == "Child":
                parents.setdefault(other, device)
            elif relationship == "Sibling" or everything:
                heard.setdefault(device, []).append((int(neighbour.lqi or 0), other))
    if coordinator:
        parents.pop(coordinator, None)
        for device in () if everything else by_ieee.values():
            if device != coordinator:
                parents.setdefault(device, coordinator)
    siblings = [
        (device, other)
        for device, others in heard.items()
        for _, other in sorted(others, reverse=True)[
            : None if everything else MAX_SIBLINGS
        ]
    ]
    return parents, siblings


def _unifi_uplinks(
    hass: HomeAssistant, devices: list[dr.DeviceEntry], everything: bool = True
) -> _Mesh:
    """What each device on a UniFi network is plugged into or joined to.

    An access point or a switch leads to the device its uplink goes to, up to
    the gateway. Anything else leads to its access point, or to its switch
    when it is on a cable.
    """
    by_mac: dict[str, str] = {}
    for device in devices:
        for kind, value in device.connections:
            if kind == dr.CONNECTION_NETWORK_MAC:
                by_mac.setdefault(dr.format_mac(str(value)), device.id)
    parents: dict[str, str] = {}

    def join(mac: Any, to: Any) -> None:
        device = by_mac.get(dr.format_mac(str(mac))) if mac else None
        parent = by_mac.get(dr.format_mac(str(to))) if to else None
        if device and parent and device != parent:
            parents[device] = parent

    for entry in hass.config_entries.async_loaded_entries("unifi") if by_mac else ():
        api = entry.runtime_data.api
        for client in api.clients.values():
            raw = client.raw
            wired = raw.get("is_wired")
            join(raw.get("mac"), raw.get("sw_mac") if wired else raw.get("ap_mac"))
        # After the clients, as a switch can also be listed as one of them.
        for device in api.devices.values():
            raw = device.raw
            join(raw.get("mac"), (raw.get("uplink") or {}).get("uplink_mac"))
    return parents, []
