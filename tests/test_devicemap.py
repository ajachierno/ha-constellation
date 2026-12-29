"""What the card draws its sphere from."""

import json
from pathlib import Path

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.constellation import devicemap
from custom_components.constellation.const import DEFAULT_OPTIONS, DOMAIN
from custom_components.constellation.devicemap import device_map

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
        "devices": [[0, -1, 1], [0, 0, 2], [0, 0, 3], [1, -1, 5]]
    }


def test_by_room(hass: HomeAssistant, home):
    assert device_map(hass, "room") == {
        "devices": [[0, -1, 1], [1, 0, 2], [1, 0, 3], [0, -1, 5]]
    }


def test_names_stay_in_home_assistant(hass: HomeAssistant, home):
    for sphere in ("integration", "room"):
        sent = json.dumps(device_map(hass, sphere))
        for name in ("Bridge", "Light", "Speaker", "Kitchen", "lights", "sound"):
            assert name not in sent
        assert all(
            isinstance(number, int)
            for row in device_map(hass, sphere)["devices"]
            for number in row
        )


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
        "devices": [[0, -1, 1], [0, 0, 2], [0, 0, 2]]
    }


def test_a_home_without_devices_has_no_map(hass: HomeAssistant):
    assert device_map(hass, "integration") is None


def test_a_very_large_home_sends_the_devices_with_most_entities(
    hass: HomeAssistant, home, monkeypatch
):
    monkeypatch.setattr(devicemap, "MAX_DEVICES", 2)
    # The bridge is not among them, so the light is no longer reached through it.
    assert device_map(hass, "integration") == {"devices": [[0, -1, 5], [1, -1, 3]]}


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
    }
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
