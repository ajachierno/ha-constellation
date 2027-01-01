"""What the card draws its sphere from."""

import json
from pathlib import Path
from types import SimpleNamespace

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.constellation import devicemap
from custom_components.constellation.const import DEFAULT_OPTIONS, DOMAIN
from custom_components.constellation.devicemap import all_devices, device_map

COMPONENT = Path(devicemap.__file__).parent


@pytest.fixture
def home(hass: HomeAssistant):
    """A bridge with two lights in the kitchen, and a speaker in no room."""
    lights = MockConfigEntry(domain="lights")
    sound = MockConfigEntry(domain="sound")
    lights.add_to_hass(hass)
    sound.add_to_hass(hass)
    kitchen = ar.async_get(hass).async_create("Kitchen")
    devices = dr.async_get(hass)
    entities = er.async_get(hass)

    def add(entry, name, via=None, area=None, count=0):
        device = devices.async_get_or_create(
            config_entry_id=entry.entry_id,
            identifiers={(entry.domain, name)},
            name=name,
            via_device_id=via.id if via else None,
        )
        if area:
            devices.async_update_device(device.id, area_id=area)
        for number in range(count):
            entities.async_get_or_create(
                "sensor", entry.domain, f"{name}-{number}", device_id=device.id
            )
        return device

    bridge = add(lights, "Bridge", count=1)
    return {
        "bridge": bridge,
        "one": add(lights, "Light one", via=bridge, area=kitchen.id, count=2),
        "two": add(lights, "Light two", via=bridge, area=kitchen.id, count=3),
        "speaker": add(sound, "Speaker", count=5),
    }


def test_points_of_its_own_need_no_map(hass: HomeAssistant, home):
    assert device_map(hass, "random") is None
    assert device_map(hass, "something else") is None


def test_by_integration(hass: HomeAssistant, home):
    assert device_map(hass, "integration") == {
        "devices": [[0, -1, 1, 0], [0, 0, 2, 0], [0, 0, 3, 0], [1, -1, 5, 0]],
        "links": [],
    }


def test_by_room(hass: HomeAssistant, home):
    assert device_map(hass, "room") == {
        "devices": [[0, -1, 1, 0], [1, 0, 2, 0], [1, 0, 3, 0], [0, -1, 5, 0]],
        "links": [],
    }


def test_names_stay_in_home_assistant(hass: HomeAssistant, home):
    for sphere in ("integration", "room", "network"):
        sent = json.dumps(device_map(hass, sphere))
        for name in ("Bridge", "Light", "Speaker", "Kitchen", "lights", "sound"):
            assert name not in sent
        assert all(
            isinstance(number, int)
            for row in device_map(hass, sphere)["devices"]
            for number in row
        )


def test_names_come_only_when_asked_for(hass: HomeAssistant, home):
    by_room = device_map(hass, "room", names=True)
    assert by_room["names"] == ["Bridge", "Light one", "Light two", "Speaker"]
    assert by_room["groups"] == ["No room", "Kitchen"]
    by_network = device_map(hass, "network", names=True)
    assert set(by_network["groups"]) <= {
        "Everything else",
        "Zigbee",
        "Z-Wave",
        "Wi-Fi and Ethernet",
        "Bluetooth",
        "Thread and Matter",
    }
    assert device_map(hass, "integration", names=True)["groups"] == ["lights", "sound"]
    assert "names" not in device_map(hass, "room")
    assert "groups" not in device_map(hass, "room")


def test_a_long_name_is_cut(hass: HomeAssistant, home):
    dr.async_get(hass).async_update_device(home["speaker"].id, name_by_user="x" * 200)
    sent = device_map(hass, "room", names=True)
    assert max(len(name) for name in sent["names"]) == devicemap.MAX_NAME


def test_disabled_devices_and_entities_are_left_out(hass: HomeAssistant, home):
    dr.async_get(hass).async_update_device(
        home["speaker"].id, disabled_by=dr.DeviceEntryDisabler.USER
    )
    entities = er.async_get(hass)
    first = er.async_entries_for_device(entities, home["two"].id)[0]
    entities.async_update_entity(
        first.entity_id, disabled_by=er.RegistryEntryDisabler.USER
    )
    assert device_map(hass, "integration") == {
        "devices": [[0, -1, 1, 0], [0, 0, 2, 0], [0, 0, 2, 0]],
        "links": [],
    }


def test_a_home_without_devices_has_no_map(hass: HomeAssistant):
    assert device_map(hass, "integration") is None


def test_a_very_large_home_sends_the_devices_with_most_entities(
    hass: HomeAssistant, home, monkeypatch
):
    monkeypatch.setattr(devicemap, "MAX_DEVICES", 2)
    # The bridge is not among them, so the light is no longer reached through it.
    assert device_map(hass, "integration") == {
        "devices": [[0, -1, 5, 0], [1, -1, 3, 0]],
        "links": [],
    }


def test_option_says_on_screen_that_nothing_leaves_the_network():
    strings = json.loads((COMPONENT / "strings.json").read_text(encoding="utf-8"))
    text = strings["options"]["step"]["init"]["data_description"]["sphere"]
    for said in (
        "no names in it",
        "Nothing of it is sent outside your network",
        "about a thousand points",
    ):
        assert said in text
    assert set(strings["selector"]["sphere"]["options"]) == {
        "random",
        "integration",
        "room",
        "network",
        "paths",
    }
    assert "no line is drawn that Home Assistant does not know of" in text
    assert DEFAULT_OPTIONS["sphere"] == "random"


@pytest.mark.usefixtures("integration", "hass_storage")
async def test_card_gets_the_map_only_when_asked_for_and_allowed(
    hass: HomeAssistant, home, hass_ws_client, hass_read_only_access_token
):
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={"api_key": "test-key-good"},
        options=DEFAULT_OPTIONS | {"sphere": "room", "admin_only": True},
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    async def sphere(client):
        await client.send_json_auto_id({"type": "constellation/info"})
        return (await client.receive_json(timeout=5))["result"]["sphere"]

    devices = (await sphere(await hass_ws_client(hass)))["devices"]
    # Constellation has no device of its own, so these are the four of the home.
    assert sorted(row[2] for row in devices) == [1, 2, 3, 5]
    other = await hass_ws_client(hass, hass_read_only_access_token)
    assert await sphere(other) is None
    assert "names" not in await sphere(await hass_ws_client(hass))
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "constellation/info", "names": True})
    named = (await client.receive_json(timeout=5))["result"]["sphere"]
    assert len(named["names"]) == len(named["devices"])
    await other.send_json_auto_id({"type": "constellation/info", "names": True})
    assert (await other.receive_json(timeout=5))["result"]["sphere"] is None

    # A card can ask for another sphere than the one set for all of them.
    await client.send_json_auto_id({"type": "constellation/info", "sphere": "paths"})
    paths = (await client.receive_json(timeout=5))["result"]["sphere"]
    assert paths["bare"] is True
    assert "bare" not in await sphere(client)
    await other.send_json_auto_id({"type": "constellation/info", "sphere": "paths"})
    assert (await other.receive_json(timeout=5))["result"]["sphere"] is None
    for wrong in ("random", "everything"):
        await client.send_json_auto_id({"type": "constellation/info", "sphere": wrong})
        assert not (await client.receive_json(timeout=5))["success"]


def _device(hass, domain, name, connections=(), via=None):
    entry = next(iter(hass.config_entries.async_entries(domain)), None)
    if entry is None:
        entry = MockConfigEntry(domain=domain)
        entry.add_to_hass(hass)
    return dr.async_get(hass).async_get_or_create(
        config_entry_id=entry.entry_id,
        identifiers={(domain, name)},
        connections=set(connections),
        via_device_id=via.id if via else None,
    )


def test_how_each_device_is_connected(hass: HomeAssistant):
    bridge = _device(hass, "hue", "bridge", {(dr.CONNECTION_NETWORK_MAC, "aa:00")})
    made = [
        (_device(hass, "zwave_js", "1-2"), devicemap.ZWAVE),
        (
            _device(hass, "zha", "plug", {(dr.CONNECTION_ZIGBEE, "00:01")}),
            devicemap.ZIGBEE,
        ),
        (_device(hass, "deconz", "lamp"), devicemap.ZIGBEE),
        (bridge, devicemap.NETWORK),
        (_device(hass, "hue", "bulb", via=bridge), devicemap.ZIGBEE),
        (_device(hass, "matter", "blind"), devicemap.THREAD),
        (
            _device(hass, "tag", "tag", {(dr.CONNECTION_BLUETOOTH, "bb:00")}),
            devicemap.BLUETOOTH,
        ),
        (_device(hass, "yalexs_ble", "lock"), devicemap.BLUETOOTH),
        (
            _device(hass, "cast", "tv", {(dr.CONNECTION_UPNP, "uuid")}),
            devicemap.NETWORK,
        ),
        (_device(hass, "weather", "service"), devicemap.OTHER),
    ]
    rows = device_map(hass, "integration")["devices"]
    place = {device.id: n for n, device in enumerate(all_devices(hass))}
    for device, protocol in made:
        assert rows[place[device.id]][3] == protocol


def test_by_network_groups_devices_by_how_they_are_connected(hass: HomeAssistant):
    _device(hass, "zha", "plug", {(dr.CONNECTION_ZIGBEE, "00:01")})
    _device(hass, "cast", "tv", {(dr.CONNECTION_NETWORK_MAC, "aa:01")})
    _device(hass, "deconz", "lamp")
    _device(hass, "weather", "service")
    assert [row[0] for row in device_map(hass, "network")["devices"]] == [0, 1, 0, 2]


def _loaded(hass, monkeypatch, runtime_data):
    """Make Home Assistant say that Z-Wave is set up and running."""
    monkeypatch.setattr(
        hass.config_entries,
        "async_loaded_entries",
        lambda domain: (
            [SimpleNamespace(runtime_data=runtime_data)] if domain == "zwave_js" else []
        ),
    )


def _zwave(hass, monkeypatch, routes, before=None):
    """A Z-Wave network: node number -> the nodes its last route went through.

    `before` has the route that worked before that one, for the nodes with one.
    """
    nodes = {}
    for number in routes:
        nodes[number] = SimpleNamespace(node_id=number, statistics=None)
    for number, through in routes.items():
        nodes[number].statistics = SimpleNamespace(
            lwr=SimpleNamespace(repeaters=[nodes[n] for n in through])
            if through is not None
            else None,
            nlwr=SimpleNamespace(repeaters=[nodes[n] for n in before[number]])
            if before and number in before
            else None,
        )
    _loaded(
        hass,
        monkeypatch,
        SimpleNamespace(
            client=SimpleNamespace(
                driver=SimpleNamespace(
                    controller=SimpleNamespace(home_id=77, own_node_id=1, nodes=nodes)
                )
            )
        ),
    )
    return {number: _device(hass, "zwave_js", f"77-{number}") for number in routes}


def test_a_z_wave_device_is_joined_to_the_last_repeater_of_its_route(
    hass: HomeAssistant, monkeypatch
):
    _zwave(hass, monkeypatch, {1: None, 2: [], 3: [2], 4: [2, 3], 5: None})
    rows = device_map(hass, "network")["devices"]
    assert [row[1] for row in rows] == [-1, 0, 1, 2, 0]
    assert {row[3] for row in rows} == {devicemap.ZWAVE}


def test_real_paths_have_every_hop_of_the_last_two_z_wave_routes(
    hass: HomeAssistant, monkeypatch
):
    _zwave(
        hass,
        monkeypatch,
        {1: None, 2: [], 3: [2], 4: [2, 3], 5: None},
        before={4: [5], 3: []},
    )
    sent = device_map(hass, "paths")
    # Nothing is known of the way to 5, so it is joined to nothing.
    assert [row[1] for row in sent["devices"]] == [-1, 0, 1, 2, -1]
    assert sent["bare"] is True
    # Last routes: 1-2, 1-2-3, 1-2-3-4. The ones before: 1-3 and 1-5-4.
    assert sent["links"] == [[0, 1], [0, 2], [0, 4], [1, 2], [2, 3], [3, 4]]
    assert "bare" not in device_map(hass, "network")


def _zigbee(hass, neighbours):
    """A ZHA network: address -> [(address, relationship, lqi)]."""
    hass.data["zha"] = SimpleNamespace(
        gateway_proxy=SimpleNamespace(
            gateway=SimpleNamespace(
                application_controller=SimpleNamespace(
                    state=SimpleNamespace(node_info=SimpleNamespace(ieee="00:00")),
                    topology=SimpleNamespace(
                        neighbors={
                            ieee: [
                                SimpleNamespace(
                                    ieee=other,
                                    lqi=lqi,
                                    relationship=SimpleNamespace(name=kind),
                                )
                                for other, kind, lqi in heard
                            ]
                            for ieee, heard in neighbours.items()
                        }
                    ),
                )
            )
        )
    )


def test_a_zigbee_device_is_joined_to_its_parent_and_the_siblings_it_hears_best(
    hass: HomeAssistant,
):
    for address in ("00:00", "00:01", "00:02", "00:03", "00:04", "00:05"):
        _device(hass, "zha", address, {(dr.CONNECTION_ZIGBEE, address)})
    _zigbee(
        hass,
        {
            "00:00": [("00:01", "Child", 200)],
            "00:02": [("00:01", "Parent", 180)],
            "00:03": [
                ("00:01", "Sibling", 90),
                ("00:02", "Sibling", 250),
                ("00:04", "Sibling", 120),
                ("ff:ff", "Sibling", 255),
            ],
        },
    )
    sent = device_map(hass, "integration")
    # 00:01 is a child of the coordinator, 00:02 of 00:01. Nothing is known of
    # the rest, so they are joined to the coordinator.
    assert [row[1] for row in sent["devices"]] == [-1, 0, 1, 0, 0, 0]
    assert sent["links"] == [[2, 3], [3, 4]]


def test_real_paths_have_every_zigbee_neighbour_and_guess_no_parent(
    hass: HomeAssistant,
):
    for address in ("00:00", "00:01", "00:02", "00:03", "00:04"):
        _device(hass, "zha", address, {(dr.CONNECTION_ZIGBEE, address)})
    _zigbee(
        hass,
        {
            "00:00": [("00:01", "Child", 200)],
            "00:02": [("00:01", "Parent", 180)],
            "00:03": [
                ("00:00", "Sibling", 90),
                ("00:01", "Sibling", 80),
                ("00:02", "None_of_the_above", 70),
            ],
        },
    )
    sent = device_map(hass, "paths")
    assert [row[1] for row in sent["devices"]] == [-1, 0, 1, -1, -1]
    assert sent["links"] == [[0, 3], [1, 3], [2, 3]]


def _unifi(hass, monkeypatch, devices, clients):
    """A UniFi network.

    `devices` is address -> address of its uplink. `clients` is address ->
    (on a cable, its switch, its access point).
    """
    api = SimpleNamespace(
        devices={
            mac: SimpleNamespace(
                raw={"mac": mac, "uplink": {"uplink_mac": up} if up else {}}
            )
            for mac, up in devices.items()
        },
        clients={
            mac: SimpleNamespace(
                raw={"mac": mac, "is_wired": wired, "sw_mac": switch, "ap_mac": ap}
            )
            for mac, (wired, switch, ap) in clients.items()
        },
    )
    monkeypatch.setattr(
        hass.config_entries,
        "async_loaded_entries",
        lambda domain: (
            [SimpleNamespace(runtime_data=SimpleNamespace(api=api))]
            if domain == "unifi"
            else []
        ),
    )


def test_real_paths_lead_from_a_device_to_its_access_point_switch_and_gateway(
    hass: HomeAssistant, monkeypatch
):
    def mac(name, address):
        return _device(hass, "unifi", name, {(dr.CONNECTION_NETWORK_MAC, address)})

    for name, address in (
        ("gateway", "aa:00:00:00:00:01"),
        ("switch", "aa:00:00:00:00:02"),
        ("access point", "aa:00:00:00:00:03"),
        ("phone", "bb:00:00:00:00:01"),
        ("printer", "bb:00:00:00:00:02"),
        ("stranger", "bb:00:00:00:00:03"),
    ):
        mac(name, address)
    _unifi(
        hass,
        monkeypatch,
        {
            "aa:00:00:00:00:01": None,
            "aa:00:00:00:00:02": "aa:00:00:00:00:01",
            "aa:00:00:00:00:03": "AA:00:00:00:00:02",
            "aa:00:00:00:00:09": "aa:00:00:00:00:01",
        },
        {
            # A phone on the access point, which also names the switch behind it.
            "bb:00:00:00:00:01": (False, "aa:00:00:00:00:02", "aa:00:00:00:00:03"),
            "bb:00:00:00:00:02": (True, "aa:00:00:00:00:02", ""),
            "bb:00:00:00:00:09": (True, "aa:00:00:00:00:02", ""),
        },
    )
    sent = device_map(hass, "paths")
    assert [row[1] for row in sent["devices"]] == [-1, 0, 1, 2, 1, -1]
    assert sent["links"] == []
    # The other spheres leave UniFi alone.
    assert [row[1] for row in device_map(hass, "network")["devices"]] == [-1] * 6


def test_real_paths_without_a_network_that_can_be_read(
    hass: HomeAssistant, home, monkeypatch
):
    monkeypatch.setattr(
        hass.config_entries,
        "async_loaded_entries",
        lambda domain: [SimpleNamespace(runtime_data=None)],
    )
    sent = device_map(hass, "paths", names=True)
    assert [row[1] for row in sent["devices"]] == [-1, 0, 0, -1]
    assert sent["groups"] == ["Everything else"]
    assert sent["bare"] is True


def test_a_mesh_that_cannot_be_read_leaves_the_rest_as_it_was(
    hass: HomeAssistant, home, monkeypatch
):
    hass.data["zha"] = SimpleNamespace(gateway_proxy=SimpleNamespace())
    _device(hass, "zha", "plug", {(dr.CONNECTION_ZIGBEE, "00:01")})
    _loaded(hass, monkeypatch, None)
    sent = device_map(hass, "integration")
    assert [row[1] for row in sent["devices"]] == [-1, 0, 0, -1, -1]
    assert sent["links"] == []
