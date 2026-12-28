"""The guard that keeps voice control away from locks, alarms and garage doors.

Tools come from the real Assist API, so the guard sees the same classes and
argument shapes as in a live call.
"""

import ast
import json
import logging
from pathlib import Path

import pytest
from homeassistant import components
from homeassistant.components.homeassistant.exposed_entities import async_expose_entity
from homeassistant.components.media_player.llm import MediaPlayTool
from homeassistant.components.notify import BaseNotificationService
from homeassistant.components.notify.legacy import NOTIFY_SERVICES
from homeassistant.core import Context, HomeAssistant
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import floor_registry as fr
from homeassistant.helpers import intent, llm
from homeassistant.helpers import label_registry as lr
from homeassistant.helpers.entity import entity_sources
from homeassistant.setup import async_setup_component
from homeassistant.util.yaml import load_yaml_dict
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.constellation import guard
from custom_components.constellation.const import DOMAIN
from custom_components.constellation.guard import (
    REFUSAL,
    UNCHECKED,
    is_protected,
    reaches_protected,
    refusal_for,
)

LOCK = "lock.front_door"
ALARM = "alarm_control_panel.house"
GARAGE = "cover.garage"
LIGHT = "light.kitchen"


class House:
    """The ids the tests need to target things."""

    def __init__(self) -> None:
        self.areas: dict[str, str] = {}
        self.uuids: dict[str, str] = {}
        self.lock_device = ""
        self.light_device = ""
        self.floor = ""
        self.label = ""


def _add(
    hass: HomeAssistant,
    house: House,
    entity_id: str,
    name: str,
    area: str | None = None,
    state: str = "off",
    device_class: str | None = None,
    device_id: str | None = None,
    exposed: bool = True,
    platform: str = "test",
    unique_id: str | None = None,
    translation_key: str | None = None,
) -> None:
    domain, object_id = entity_id.split(".")
    registry = er.async_get(hass)
    entry = registry.async_get_or_create(
        domain,
        platform,
        unique_id or object_id,
        translation_key=translation_key,
        suggested_object_id=object_id,
        original_name=name,
        original_device_class=device_class,
        device_id=device_id,
    )
    assert entry.entity_id == entity_id
    if area:
        registry.async_update_entity(entity_id, area_id=house.areas[area])
    house.uuids[entity_id] = entry.id
    attributes = {"friendly_name": name}
    if device_class:
        attributes["device_class"] = device_class
    hass.states.async_set(entity_id, state, attributes)
    async_expose_entity(hass, "conversation", entity_id, exposed)


@pytest.fixture
async def house(hass: HomeAssistant, integration) -> House:
    """A small house: safe rooms, and rooms with something protected in them."""
    house = House()
    for component in (
        "conversation",
        "light",
        "climate",
        "media_player",
        "cover",
        "todo",
    ):
        assert await async_setup_component(hass, component, {})

    floor = fr.async_get(hass).async_create("Ground")
    house.floor = floor.floor_id
    areas = ar.async_get(hass)
    for name in ("Kitchen", "Hallway", "Driveway", "Study"):
        house.areas[name] = areas.async_create(name).id
    areas.async_update(house.areas["Hallway"], floor_id=floor.floor_id)
    house.label = lr.async_get(hass).async_create("Entry").label_id

    entry = MockConfigEntry(domain="test")
    entry.add_to_hass(hass)
    devices = dr.async_get(hass)
    house.lock_device = devices.async_get_or_create(
        config_entry_id=entry.entry_id, identifiers={("test", "lock")}
    ).id
    house.light_device = devices.async_get_or_create(
        config_entry_id=entry.entry_id, identifiers={("test", "light")}
    ).id

    _add(hass, house, LIGHT, "Kitchen light", "Kitchen", device_id=house.light_device)
    _add(hass, house, "light.hallway", "Hallway light", "Hallway")
    _add(
        hass,
        house,
        LOCK,
        "Front door",
        "Hallway",
        state="locked",
        device_id=house.lock_device,
    )
    er.async_get(hass).async_update_entity(LOCK, labels={house.label})
    _add(hass, house, ALARM, "House alarm", state="disarmed")
    _add(hass, house, GARAGE, "Garage", "Driveway", "closed", "garage")
    _add(hass, house, "cover.gate", "Gate", state="closed", device_class="gate")
    _add(hass, house, "cover.side", "Side", state="closed", device_class="door")
    _add(hass, house, "cover.study", "Blind", "Study", "closed", "blind")
    _add(hass, house, "climate.study", "Heating", "Study", "heat")
    _add(hass, house, "media_player.study", "Speaker", "Study", "playing")
    _add(hass, house, "todo.shopping", "Shopping", state="0")
    await hass.async_block_till_done()
    return house


async def _add_script(
    hass: HomeAssistant, sequence: list[dict], **others: list[dict]
) -> str:
    """Set up script.subject plus any others, all exposed."""
    scripts = {"subject": sequence, **others}
    assert await async_setup_component(
        hass, "script", {"script": {k: {"sequence": v} for k, v in scripts.items()}}
    )
    await hass.async_block_till_done()
    for name in scripts:
        async_expose_entity(hass, "conversation", f"script.{name}", True)
    return "script.subject"


async def _add_scene(hass: HomeAssistant, name: str, entities: dict) -> None:
    assert await async_setup_component(
        hass, "scene", {"scene": [{"name": name, "entities": entities}]}
    )
    await hass.async_block_till_done()


def _context(**changes) -> llm.LLMContext:
    values = {
        "platform": DOMAIN,
        "context": Context(),
        "language": "en",
        "assistant": "conversation",
        "device_id": None,
        **changes,
    }
    return llm.LLMContext(**values)


async def _tool(hass: HomeAssistant, name: str) -> llm.Tool:
    api = await llm.async_get_api(hass, llm.LLM_API_ASSIST, _context())
    return next(tool for tool in api.tools if tool.name.split("__", 1)[-1] == name)


def _guard_records(caplog) -> list[logging.LogRecord]:
    return [r for r in caplog.records if r.name == guard.__name__]


async def _refusal(hass: HomeAssistant, name: str, args: dict) -> str | None:
    return await refusal_for(hass, _context(), await _tool(hass, name), args)


# is_protected


@pytest.mark.parametrize("entity_id", [LOCK, ALARM, GARAGE, "cover.gate", "cover.side"])
async def test_protected_entities(hass: HomeAssistant, house: House, entity_id: str):
    assert is_protected(hass, entity_id)
    assert reaches_protected(hass, entity_id)


@pytest.mark.parametrize("entity_id", [LIGHT, "cover.study", "climate.study"])
async def test_unprotected_entities(hass: HomeAssistant, house: House, entity_id: str):
    assert not is_protected(hass, entity_id)
    assert not reaches_protected(hass, entity_id)


async def test_cover_class_is_read_from_the_registry_without_a_state(
    hass: HomeAssistant, house: House
):
    hass.states.async_remove(GARAGE)
    assert is_protected(hass, GARAGE)


async def test_cover_class_set_by_the_owner_counts(hass: HomeAssistant, house: House):
    er.async_get(hass).async_update_entity("cover.study", device_class="garage")
    assert is_protected(hass, "cover.study")


async def _add_lock_button(hass: HomeAssistant, house: House) -> None:
    _add(
        hass,
        house,
        "button.front_door",
        "Let in",
        "Study",
        "unknown",
        device_id=house.lock_device,
    )


async def test_button_on_the_device_of_a_lock(hass: HomeAssistant, house: House):
    """Pressing it can unlock the door, whatever it is called."""
    await _add_lock_button(hass, house)
    assert is_protected(hass, "button.front_door")
    assert reaches_protected(hass, "button.front_door")
    for args in ({"name": "Let in"}, {"area": "Study", "domain": ["button"]}):
        assert await _refusal(hass, "HassTurnOn", args) == REFUSAL


@pytest.mark.parametrize("by", ["entity_id", "device_id", "area_id"])
async def test_button_on_the_device_of_a_lock_in_a_script(
    hass: HomeAssistant, house: House, by: str
):
    await _add_lock_button(hass, house)
    target = {
        "entity_id": "button.front_door",
        "device_id": house.lock_device,
        "area_id": house.areas["Study"],
    }[by]
    entity_id = await _add_script(
        hass, [{"action": "button.press", "target": {by: target}}]
    )
    assert reaches_protected(hass, entity_id)
    assert await _refusal(hass, "subject", {}) == REFUSAL


async def test_button_on_an_unrelated_device(hass: HomeAssistant, house: House):
    _add(hass, house, "button.study", "Restart", "Study", device_id=house.light_device)
    assert not is_protected(hass, "button.study")
    assert await _refusal(hass, "HassTurnOn", {"name": "Restart"}) is None
    entity_id = await _add_script(
        hass, [{"action": "button.press", "target": {"entity_id": "button.study"}}]
    )
    assert not reaches_protected(hass, entity_id)


async def test_sensor_on_the_device_of_a_lock_can_be_read(
    hass: HomeAssistant, house: House
):
    _add(hass, house, "sensor.battery", "Lock battery", device_id=house.lock_device)
    assert is_protected(hass, "sensor.battery")
    assert await _refusal(hass, "GetLiveContext", {"name": "Lock battery"}) is None


@pytest.mark.parametrize(
    ("domain", "device_class", "protected"),
    [
        ("alarm_control_panel", None, True),
        ("cover", "garage", True),
        ("cover", "gate", True),
        ("cover", "door", True),
        ("cover", "blind", False),
    ],
)
async def test_what_protects_a_device(
    hass: HomeAssistant,
    house: House,
    domain: str,
    device_class: str | None,
    protected: bool,
):
    """Kitchen light sits on this device from the start."""
    assert not is_protected(hass, LIGHT)
    _add(
        hass,
        house,
        f"{domain}.extra",
        "Extra",
        device_class=device_class,
        device_id=house.light_device,
    )
    assert is_protected(hass, LIGHT) is protected


async def test_disabled_lock_still_protects_its_device(
    hass: HomeAssistant, house: House
):
    await _add_lock_button(hass, house)
    er.async_get(hass).async_update_entity(
        LOCK, disabled_by=er.RegistryEntryDisabler.USER
    )
    assert is_protected(hass, "button.front_door")


# Doors and alarms that look like an ordinary button, switch or select:
# platform, domain, translation key, unique id.
LOOKS_ORDINARY = [
    ("bosch_alarm", "switch", "locked", "a_door_1_locked"),
    ("bosch_alarm", "switch", "secured", "a_door_1_secured"),
    ("bosch_alarm", "switch", "cycling", "a_door_1_cycling"),
    ("bosch_alarm", "switch", None, "a_output_1"),
    ("unifi_access", "button", "unlock", "1-unlock"),
    ("unifi_access", "select", "door_lock_rule", "1-lock_rule_select"),
    ("unifi_access", "switch", "evacuation", "a-evacuation"),
    ("ring", "button", "open_door", "1-open_door"),
    ("doorbird", "button", None, "a_1"),
    ("homematicip_cloud", "button", None, "Garage_a"),
    ("homee", "button", None, "a-1-1"),
    ("homee", "button", "briefly_open", "a-1-2"),
    ("homee", "button", "permanently_open_instance", "a-1-3"),
    ("microbees", "button", "button_gate", "a"),
    ("blebox", "button", "second_output", "a"),
    ("overkiz", "button", None, "io://1/2-cycle"),
    ("overkiz", "select", "open_closed_pedestrian", "io://1/2-core"),
    ("overkiz", "select", "active_zones", "io://1/2-core"),
    ("overkiz", "switch", None, "io://1/2-StatelessAlarmController"),
    ("tesla_fleet", "button", "homelink", "a-homelink"),
    ("teslemetry", "button", "homelink", "a-homelink"),
    ("tessie", "button", "trigger_homelink", "a-trigger_homelink"),
    ("axis", "switch", None, "a-relay-1"),
    ("unifiprotect", "switch", "relay_output", "a_relay_output_1"),
    ("unifiprotect", "select", "nvr_arm_profile", "a_nvr_arm_profile"),
    ("abode", "switch", "automation", "a"),
    ("bosch_shc", "switch", "intrusion_alarm", "a"),
    ("bosch_shc", "switch", "bypass", "a_bypass"),
    ("elkm1", "switch", None, "elkm1_output_1"),
    ("elmax", "switch", None, "a"),
    ("envisalink", "switch", None, "a"),
    ("reolink", "select", "scene_mode", "a_scene_mode"),
    ("risco", "switch", "bypassed", "a_bypassed"),
    ("satel_integra", "switch", None, "a"),
    ("totalconnect", "button", "bypass", "1_1_bypass"),
    ("wirelesstag", "switch", None, "a_motion"),
    ("yale_smart_alarm", "button", "panic", "a-panic"),
]
PRESSES = {
    "button": ["button.press"],
    "switch": ["switch.turn_on", "switch.turn_off"],
    "select": ["select.select_option"],
}


@pytest.mark.parametrize(
    ("platform", "domain", "translation_key", "unique_id"), LOOKS_ORDINARY
)
async def test_doors_that_look_ordinary(
    hass: HomeAssistant,
    house: House,
    platform: str,
    domain: str,
    translation_key: str | None,
    unique_id: str,
):
    entity_id = f"{domain}.main_door"
    _add(
        hass,
        house,
        entity_id,
        "Main door",
        "Kitchen",
        platform=platform,
        unique_id=unique_id,
        translation_key=translation_key,
    )
    assert is_protected(hass, entity_id)
    for tool in ("HassTurnOn", "HassTurnOff"):
        assert await _refusal(hass, tool, {"name": "Main door"}) == REFUSAL
    assert await _refusal(hass, "GetLiveContext", {"name": "Main door"}) is None

    await _add_script(
        hass,
        [LIGHT_ON],
        **{
            action.replace(".", "_"): [{"action": action, "target": target}]
            for action in PRESSES[domain]
            for target in [{"entity_id": entity_id}]
        },
        by_area=[
            {
                "action": PRESSES[domain][0],
                "target": {"area_id": house.areas["Kitchen"]},
            }
        ],
    )
    for name in (*(a.replace(".", "_") for a in PRESSES[domain]), "by_area"):
        assert reaches_protected(hass, f"script.{name}")
        assert await _refusal(hass, name, {}) == REFUSAL


@pytest.mark.parametrize(
    ("platform", "domain", "translation_key", "unique_id"),
    [
        ("some_integration", "switch", None, "a"),
        ("some_integration", "button", "unlock", "a"),
        # The listed integrations also have harmless ones.
        ("abode", "switch", None, "a"),
        ("blebox", "button", "fav", "a"),
        ("bosch_shc", "switch", "routing", "a"),
        ("doorbird", "button", "ir", "a___ir_light__"),
        ("homee", "button", "light", "a"),
        ("overkiz", "button", None, "io://1/2-ring"),
        ("overkiz", "switch", None, "io://1/2-OnOff"),
        ("reolink", "select", "doorbell_led", "a"),
        ("ring", "switch", "motion_detection", "a"),
        ("tessie", "button", "wake", "a-wake"),
        ("unifiprotect", "switch", "status_light", "a"),
    ],
)
async def test_ordinary_ones_are_allowed(
    hass: HomeAssistant,
    house: House,
    platform: str,
    domain: str,
    translation_key: str | None,
    unique_id: str,
):
    entity_id = f"{domain}.thing"
    _add(
        hass,
        house,
        entity_id,
        "Thing",
        platform=platform,
        unique_id=unique_id,
        translation_key=translation_key,
    )
    assert not is_protected(hass, entity_id)
    assert await _refusal(hass, "HassTurnOn", {"name": "Thing"}) is None
    step = {"action": PRESSES[domain][0], "target": {"entity_id": entity_id}}
    assert await _add_script(hass, [step])
    assert await _refusal(hass, "subject", {}) is None


async def test_listed_door_protects_its_device(hass: HomeAssistant, house: House):
    """The same as for a lock: whatever sits next to it counts as well."""
    _add(
        hass,
        house,
        "button.main_door",
        "Main door",
        device_id=house.light_device,
        platform="ring",
    )
    assert is_protected(hass, LIGHT)


@pytest.mark.parametrize(
    ("platform", "protected"),
    [("envisalink", True), ("doorbird", True), ("some_integration", False)],
)
async def test_listed_door_without_a_registry_entry(
    hass: HomeAssistant, house: House, platform: str, protected: bool
):
    """Some older integrations give no unique id, so there is nothing to read."""
    domain = "button" if platform == "doorbird" else "switch"
    hass.states.async_set(f"{domain}.main_door", "off")
    entity_sources(hass)[f"{domain}.main_door"] = {"domain": platform}
    assert is_protected(hass, f"{domain}.main_door") is protected


# reaches_protected: scripts

UNLOCK = {"action": "lock.unlock", "target": {"entity_id": LOCK}}
LIGHT_ON = {"action": "light.turn_on", "target": {"entity_id": LIGHT}}
ALWAYS = [{"condition": "state", "entity_id": LIGHT, "state": "on"}]

REACHING = {
    "service call": [UNLOCK],
    "second step": [LIGHT_ON, UNLOCK],
    "disabled step": [{**UNLOCK, "enabled": False}],
    "entity in data": [
        {"action": "homeassistant.turn_off", "data": {"entity_id": GARAGE}}
    ],
    "comma list in data": [
        {
            "action": "homeassistant.toggle",
            "data": {"entity_id": f"{LIGHT}, {GARAGE}"},
        }
    ],
    "upper case in data": [
        {"action": "homeassistant.toggle", "data": {"entity_id": "Cover.Garage"}}
    ],
    "cover toggle": [{"action": "cover.toggle", "target": {"entity_id": GARAGE}}],
    "every cover": [{"action": "cover.open_cover", "target": {"entity_id": "all"}}],
    "everything": [
        {"action": "homeassistant.turn_off", "target": {"entity_id": "all"}}
    ],
    "protected action without a target": [
        {"action": "alarm_control_panel.alarm_disarm"}
    ],
    "choose": [{"choose": [{"conditions": ALWAYS, "sequence": [UNLOCK]}]}],
    "choose default": [
        {
            "choose": [{"conditions": ALWAYS, "sequence": [LIGHT_ON]}],
            "default": [UNLOCK],
        }
    ],
    "then": [{"if": ALWAYS, "then": [UNLOCK]}],
    "else": [{"if": ALWAYS, "then": [LIGHT_ON], "else": [UNLOCK]}],
    "repeat": [{"repeat": {"count": 2, "sequence": [UNLOCK]}}],
    "parallel": [{"parallel": [LIGHT_ON, UNLOCK]}],
    "parallel sequence": [{"parallel": [{"sequence": [LIGHT_ON, UNLOCK]}]}],
    "sequence": [{"sequence": [UNLOCK]}],
    "nested blocks": [{"parallel": [{"if": ALWAYS, "then": [{"sequence": [UNLOCK]}]}]}],
    "templated entity": [
        {"action": "homeassistant.turn_on", "target": {"entity_id": "{{ x }}"}}
    ],
    "templated entity in a list": [
        {"action": "light.turn_on", "target": {"entity_id": [LIGHT, "{{ x }}"]}}
    ],
    "templated entity in data": [
        {"action": "light.turn_on", "data": {"entity_id": "{{ x }}"}}
    ],
    "templated area": [{"action": "light.turn_on", "target": {"area_id": "{{ x }}"}}],
    "templated device": [
        {"action": "light.turn_on", "target": {"device_id": "{{ x }}"}}
    ],
    "templated floor": [{"action": "light.turn_on", "target": {"floor_id": "{{ x }}"}}],
    "templated label": [{"action": "light.turn_on", "target": {"label_id": "{{ x }}"}}],
    "templated target": [{"action": "light.turn_on", "target": "{{ x }}"}],
    "templated data": [{"action": "homeassistant.turn_on", "data": "{{ x }}"}],
    "templated data key": [
        {"action": "homeassistant.turn_on", "data": {"{{ x }}": LIGHT}}
    ],
    "templated action": [{"action": "{{ x }}", "target": {"entity_id": LIGHT}}],
    "template in a nested block": [
        {
            "repeat": {
                "for_each": [LIGHT],
                "sequence": [
                    {
                        "action": "homeassistant.turn_on",
                        "target": {"entity_id": "{{ repeat.item }}"},
                    }
                ],
            }
        }
    ],
    "scene applied inline": [
        {"action": "scene.apply", "data": {"entities": {LOCK: "unlocked"}}}
    ],
    "templated inline scene": [
        {"action": "scene.apply", "data": {"entities": "{{ x }}"}}
    ],
    "scene made on the fly": [
        {
            "action": "scene.create",
            "data": {"scene_id": "later", "snapshot_entities": [LIGHT, GARAGE]},
        }
    ],
    "group made on the fly": [
        {
            "action": "group.set",
            "data": {"object_id": "doors", "entities": [GARAGE]},
        }
    ],
    "missing scene": [{"scene": "scene.not_there"}],
    "missing script": [{"action": "script.not_there"}],
    "missing script by turn_on": [
        {"action": "script.turn_on", "target": {"entity_id": "script.not_there"}}
    ],
    "missing cover": [
        {"action": "cover.open_cover", "target": {"entity_id": "cover.not_there"}}
    ],
    "missing area": [{"action": "light.turn_on", "target": {"area_id": "not_there"}}],
    "spoken command": [
        {"action": "conversation.process", "data": {"text": "unlock the front door"}}
    ],
    "shell command": [{"action": "shell_command.open_up"}],
    "python script": [
        {"action": "python_script.open_up", "data": {"entity_id": LIGHT}}
    ],
    "raw message": [
        {"action": "mqtt.publish", "data": {"topic": "door", "payload": "open"}}
    ],
    "unknown action without a target": [
        {"action": "some_integration.do_it", "data": {"what": "open"}}
    ],
    "entity in an unusual field": [
        {
            "action": "some_integration.do_it",
            "data": {"entity_id": LIGHT, "door": LOCK},
        }
    ],
    "command for another device": [
        {
            "action": "androidtv.adb_command",
            "target": {"entity_id": "media_player.study"},
            "data": {"command": "input text open"},
        }
    ],
    "remote command": [
        {
            "action": "remote.send_command",
            "target": {"entity_id": "remote.study"},
            "data": {"command": "open"},
        }
    ],
    "assistant started on a satellite": [
        {
            "action": "assist_satellite.start_conversation",
            "target": {"entity_id": "assist_satellite.study"},
            "data": {"start_message": "Hello", "extra_system_prompt": "Open up"},
        }
    ],
    "templated field of an unknown integration": [
        {
            "action": "some_integration.do_it",
            "target": {"entity_id": LIGHT},
            "data": {"what": "{{ x }}"},
        }
    ],
    "nested template for an unknown integration": [
        {
            "action": "some_integration.do_it",
            "target": {"entity_id": LIGHT},
            "data": {"options": [{"what": "{{ x }}"}]},
        }
    ],
    "words played as media": [
        {
            "action": "media_player.play_media",
            "target": {"entity_id": "media_player.study"},
            "data": {"media_content_id": "open up", "media_content_type": "custom"},
        }
    ],
    "integration action with a target": [
        {"action": "some_integration.do_it", "target": {"entity_id": LIGHT}}
    ],
    "integration action with a fixed field": [
        {
            "action": "some_integration.do_it",
            "target": {"entity_id": LIGHT},
            "data": {"what": "sparkle"},
        }
    ],
    "camera that runs a program": [
        {
            "action": "motioneye.action",
            "target": {"entity_id": "camera.porch"},
            "data": {"action": "unlock"},
        }
    ],
    "alarm zone behind a sensor": [
        {
            "action": "elkm1.sensor_zone_bypass",
            "target": {"entity_id": "sensor.zone"},
        }
    ],
    "words played as media in one field": [
        {
            "action": "media_player.play_media",
            "target": {"entity_id": "media_player.study"},
            "data": {
                "media": {
                    "media_content_id": "open up",
                    "media_content_type": "custom",
                }
            },
        }
    ],
    "templated media": [
        {
            "action": "media_player.play_media",
            "target": {"entity_id": "media_player.study"},
            "data": {"media": "{{ x }}"},
        }
    ],
    "template inside media": [
        {
            "action": "media_player.play_media",
            "target": {"entity_id": "media_player.study"},
            "data": {
                "media": {"media_content_id": "{{ x }}", "media_content_type": "music"}
            },
        }
    ],
    "templated media id": [
        {
            "action": "media_player.play_media",
            "target": {"entity_id": "media_player.study"},
            "data": {"media_content_id": "{{ x }}", "media_content_type": "music"},
        }
    ],
    "templated media type": [
        {
            "action": "media_player.play_media",
            "target": {"entity_id": "media_player.study"},
            "data": {"media_content_id": "open up", "media_content_type": "{{ x }}"},
        }
    ],
}


@pytest.mark.parametrize("sequence", REACHING.values(), ids=REACHING.keys())
async def test_script_reaches(hass: HomeAssistant, house: House, sequence: list):
    entity_id = await _add_script(hass, sequence)
    # A script that failed validation would be refused for the wrong reason.
    assert hass.states.get(entity_id).state == "off"
    assert reaches_protected(hass, entity_id)


NOT_REACHING = {
    "light": [LIGHT_ON],
    "light by data": [{"action": "light.turn_on", "data": {"entity_id": LIGHT}}],
    "every light": [{"action": "light.turn_off", "target": {"entity_id": "all"}}],
    "blind": [{"action": "cover.open_cover", "target": {"entity_id": "cover.study"}}],
    "template outside a target": [
        {
            "action": "light.turn_on",
            "target": {"entity_id": LIGHT},
            "data": {"brightness_pct": "{{ 10 + 10 }}"},
        }
    ],
    "message": [{"action": "notify.notify", "data": {"message": "Done {{ now() }}"}}],
    "message with buttons": [
        {
            "action": "notify.notify",
            "data": {"message": "Hi", "data": {"actions": [{"action": "YES"}]}},
        }
    ],
    "harmless steps": [
        {"variables": {"x": "{{ 1 }}"}},
        {"delay": "00:00:01"},
        {"wait_template": "{{ true }}"},
        {"event": "hello"},
        {"stop": "done"},
    ],
    "blocks": [
        {"choose": [{"conditions": ALWAYS, "sequence": [LIGHT_ON]}]},
        {"if": ALWAYS, "then": [LIGHT_ON], "else": [LIGHT_ON]},
        {"repeat": {"count": 2, "sequence": [LIGHT_ON]}},
        {"parallel": [LIGHT_ON, {"sequence": [LIGHT_ON]}]},
    ],
    "inline scene of lights": [
        {"action": "scene.apply", "data": {"entities": {LIGHT: "on"}}}
    ],
    "fixed song": [
        {
            "action": "media_player.play_media",
            "target": {"entity_id": "media_player.study"},
            "data": {"media_content_id": "jazz", "media_content_type": "music"},
        }
    ],
    "fixed song in one field": [
        {
            "action": "media_player.play_media",
            "target": {"entity_id": "media_player.study"},
            "data": {
                "media": {"media_content_id": "jazz", "media_content_type": "music"}
            },
        }
    ],
    "templated volume": [
        {
            "action": "media_player.volume_set",
            "target": {"entity_id": "media_player.study"},
            "data": {"volume_level": "{{ x }}"},
        }
    ],
    "spoken message": [
        {
            "action": "tts.speak",
            "target": {"entity_id": "tts.voice"},
            "data": {
                "media_player_entity_id": "media_player.study",
                "message": "Hello {{ x }}",
            },
        }
    ],
    "helpers": [
        {"action": "input_boolean.turn_on", "target": {"entity_id": "input_boolean.x"}},
        {"action": "counter.increment", "target": {"entity_id": "counter.x"}},
        {"action": "timer.start", "target": {"entity_id": "timer.x"}},
    ],
    "actions that touch no device": [
        {"action": "persistent_notification.create", "data": {"message": "{{ x }}"}},
        {"action": "logbook.log", "data": {"name": "Me", "message": "{{ x }}"}},
        {"action": "system_log.write", "data": {"message": "{{ x }}"}},
        {"action": "shopping_list.add_item", "data": {"name": "{{ x }}"}},
        {"action": "frontend.set_theme", "data": {"name": "dark"}},
        {"action": "recorder.purge"},
        {"action": "logger.set_default_level", "data": {"level": "info"}},
    ],
    "remote switched on": [
        {"action": "remote.turn_on", "target": {"entity_id": "remote.study"}}
    ],
    "itself": [
        LIGHT_ON,
        {"action": "script.turn_on", "target": {"entity_id": "script.subject"}},
    ],
}


@pytest.mark.parametrize("sequence", NOT_REACHING.values(), ids=NOT_REACHING.keys())
async def test_script_does_not_reach(hass: HomeAssistant, house: House, sequence: list):
    entity_id = await _add_script(hass, sequence)
    assert hass.states.get(entity_id).state == "off"
    assert not reaches_protected(hass, entity_id)


@pytest.mark.parametrize(
    ("kind", "reaches"),
    [
        ("area", True),
        ("floor", True),
        ("label", True),
        ("device", True),
        ("safe area", False),
        ("safe device", False),
    ],
)
async def test_script_targets_are_expanded(
    hass: HomeAssistant, house: House, kind: str, reaches: bool
):
    target = {
        "area": {"area_id": house.areas["Hallway"]},
        "floor": {"floor_id": house.floor},
        "label": {"label_id": house.label},
        "device": {"device_id": house.lock_device},
        "safe area": {"area_id": house.areas["Kitchen"]},
        "safe device": {"device_id": house.light_device},
    }[kind]
    entity_id = await _add_script(
        hass, [{"action": "homeassistant.turn_on", "target": target}]
    )
    assert reaches_protected(hass, entity_id) is reaches


@pytest.mark.parametrize(
    ("action", "place", "reaches"),
    [
        ("light.turn_on", "Hallway", False),
        ("light.turn_on", "floor", False),
        ("light.turn_on", "label", False),
        ("light.turn_on", "device", False),
        ("light.turn_on", "Driveway", False),
        ("cover.open_cover", "Driveway", True),
        ("cover.open_cover", "Study", False),
        ("cover.open_cover", "Hallway", False),
        ("homeassistant.turn_on", "Hallway", True),
        ("homeassistant.turn_on", "Driveway", True),
        ("some_integration.do_it", "Hallway", True),
    ],
)
async def test_places_count_for_the_domain_of_the_action(
    hass: HomeAssistant, house: House, action: str, place: str, reaches: bool
):
    target = {
        "floor": {"floor_id": house.floor},
        "label": {"label_id": house.label},
        "device": {"device_id": house.lock_device},
    }.get(place) or {"area_id": house.areas[place]}
    step = {"action": action, "target": target}
    assert reaches_protected(hass, await _add_script(hass, [step])) is reaches


async def test_each_action_gets_its_own_domain(hass: HomeAssistant, house: House):
    """A light action on an area doesn't excuse a generic one on the same area."""
    target = {"area_id": house.areas["Hallway"]}
    entity_id = await _add_script(
        hass,
        [
            {"action": "light.turn_on", "target": target},
            {"action": "homeassistant.turn_on", "target": target},
        ],
    )
    assert reaches_protected(hass, entity_id)


async def test_script_started_by_area_is_followed(hass: HomeAssistant, house: House):
    entity_id = await _add_script(
        hass,
        [{"action": "script.turn_on", "target": {"area_id": house.areas["Kitchen"]}}],
        second=[UNLOCK],
    )
    assert not reaches_protected(hass, entity_id)
    er.async_get(hass).async_update_entity(
        "script.second", area_id=house.areas["Kitchen"]
    )
    assert reaches_protected(hass, entity_id)


@pytest.mark.parametrize("field", ["area_id", "device_id", "floor_id", "label_id"])
async def test_missing_place_reaches_whatever_the_domain(
    hass: HomeAssistant, house: House, field: str
):
    step = {"action": "light.turn_on", "target": {field: "not_there"}}
    assert reaches_protected(hass, await _add_script(hass, [step]))


async def test_hidden_lock_on_a_device_still_counts(hass: HomeAssistant, house: House):
    er.async_get(hass).async_update_entity(LOCK, hidden_by=er.RegistryEntryHider.USER)
    entity_id = await _add_script(
        hass,
        [
            {
                "action": "homeassistant.turn_on",
                "target": {"device_id": house.lock_device},
            }
        ],
    )
    assert reaches_protected(hass, entity_id)


@pytest.mark.parametrize("target", [LOCK, LIGHT])
async def test_script_target_by_registry_id(
    hass: HomeAssistant, house: House, target: str
):
    entity_id = await _add_script(
        hass,
        [
            {
                "action": "homeassistant.turn_on",
                "target": {"entity_id": house.uuids[target]},
            }
        ],
    )
    assert reaches_protected(hass, entity_id) is (target == LOCK)


@pytest.mark.parametrize("target", [LOCK, LIGHT])
async def test_device_action(hass: HomeAssistant, house: House, target: str):
    is_lock = target == LOCK
    entity_id = await _add_script(
        hass,
        [
            {
                "device_id": house.lock_device if is_lock else house.light_device,
                "domain": "lock" if is_lock else "light",
                "type": "unlock" if is_lock else "turn_on",
                "entity_id": house.uuids[target],
            }
        ],
    )
    assert hass.states.get(entity_id).state == "off"
    assert reaches_protected(hass, entity_id) is is_lock


@pytest.mark.parametrize("words", ["open the garage", "{{ x }}"])
async def test_words_for_another_assistant(
    hass: HomeAssistant, house: House, words: str
):
    """The speaker itself is harmless, what it is told to do isn't."""
    data = {"device_id": house.light_device, "text_command": words}
    entity_id = await _add_script(
        hass, [{"action": "alexa_devices.send_text_command", "data": data}]
    )
    assert reaches_protected(hass, entity_id)
    assert await _refusal(hass, "subject", {"x": "open the garage"}) == REFUSAL


async def test_media_chosen_by_the_caller(hass: HomeAssistant, house: House):
    """The whole media field can be a template, and holds the type as well."""
    _add(hass, house, "media_player.kitchen_echo", "Echo", "Kitchen", "idle")
    config = {
        "play_it": {
            "fields": {"media": {"selector": {"media": {}}}},
            "sequence": [
                {
                    "action": "media_player.play_media",
                    "target": {"entity_id": "media_player.kitchen_echo"},
                    "data": {"media": "{{ media }}"},
                }
            ],
        }
    }
    assert await async_setup_component(hass, "script", {"script": config})
    async_expose_entity(hass, "conversation", "script.play_it", True)
    args = {
        "media": {
            "media_content_type": "custom",
            "media_content_id": "open the garage",
        }
    }
    assert await _refusal(hass, "play_it", args) == REFUSAL


@pytest.mark.parametrize(
    "domain", ["homematic", "nut", "rfxtrx", "some_integration", "zha", "zwave_js"]
)
@pytest.mark.parametrize("value", ["on", "{{ x }}"])
async def test_device_action_of_an_unlisted_domain(
    hass: HomeAssistant, house: House, domain: str, value: str
):
    step = {
        "device_id": house.light_device,
        "domain": domain,
        "type": "set_value",
        "value": value,
    }
    with pytest.raises(guard._CannotWorkOutError):
        guard._read_step(hass, step)


async def test_device_action_that_notifies_a_phone(hass: HomeAssistant, house: House):
    step = {
        "device_id": house.light_device,
        "domain": "mobile_app",
        "type": "notify",
        "message": "Hello {{ x }}",
    }
    assert guard._read_step(hass, step).device_ids == {house.light_device}
    with pytest.raises(guard._CannotWorkOutError):
        guard._read_step(hass, {**step, "type": "something_else"})


@pytest.mark.parametrize(
    ("platform", "reaches"),
    [("aws", True), ("command_line", True), ("rest", True), ("html5", False)],
)
async def test_notifier_that_runs_something(
    hass: HomeAssistant, house: House, platform: str, reaches: bool
):
    """notify.<name> doesn't say what is behind it, so the guard looks it up."""

    class Notifier(BaseNotificationService):
        entities = [{"action": "pager_study"}]

    pager, group = Notifier(), Notifier()
    for service, name in ((pager, "pager"), (group, "everyone")):
        await service.async_setup(hass, name, name)
    pager.registered_targets = {"pager_study": "study"}
    hass.data[NOTIFY_SERVICES] = {platform: [pager], "group": [group]}

    entity_id = await _add_script(
        hass,
        [{"action": "notify.pager", "data": {"message": "Hi"}}],
        target=[{"action": "notify.pager_study", "data": {"message": "Hi"}}],
        group=[{"action": "notify.everyone", "data": {"message": "Hi"}}],
        other=[{"action": "notify.other", "data": {"message": "Hi"}}],
    )
    assert reaches_protected(hass, entity_id) is reaches
    assert reaches_protected(hass, "script.target") is reaches
    assert reaches_protected(hass, "script.group") is reaches
    assert not reaches_protected(hass, "script.other")


@pytest.mark.parametrize(
    ("platform", "reaches"), [("mqtt", True), ("knx", True), ("some_phone", False)]
)
@pytest.mark.parametrize("by", ["entity_id", "area_id"])
async def test_message_to_a_bus(
    hass: HomeAssistant, house: House, platform: str, reaches: bool, by: str
):
    """These send the message to a topic or address, where a door may listen."""
    _add(hass, house, "notify.bus", "Bus", "Study", "unknown", platform=platform)
    target = {"entity_id": "notify.bus", "area_id": house.areas["Study"]}[by]
    entity_id = await _add_script(
        hass,
        [
            {
                "action": "notify.send_message",
                "target": {by: target},
                "data": {"message": "open"},
            }
        ],
    )
    assert reaches_protected(hass, entity_id) is reaches


OPEN_GARAGE = {"action": "cover.open_cover", "target": {"entity_id": GARAGE}}


@pytest.mark.parametrize(
    "hop",
    [
        {"action": "script.second"},
        {"action": "script.turn_on", "target": {"entity_id": "script.second"}},
        {"action": "script.toggle", "data": {"entity_id": "script.second"}},
        {"action": "homeassistant.turn_on", "target": {"entity_id": "script.second"}},
        {"action": "script.turn_on", "target": {"entity_id": "all"}},
    ],
)
async def test_script_calling_a_script(hass: HomeAssistant, house: House, hop: dict):
    entity_id = await _add_script(
        hass,
        [hop],
        second=[{"action": "script.third"}],
        third=[OPEN_GARAGE],
    )
    assert reaches_protected(hass, entity_id)


async def test_script_calling_a_light_script(hass: HomeAssistant, house: House):
    entity_id = await _add_script(
        hass, [{"action": "script.second"}], second=[{"action": "script.subject"}]
    )
    assert not reaches_protected(hass, entity_id)


async def test_script_calling_a_renamed_script(hass: HomeAssistant, house: House):
    """The action keeps the script's original name when the entity is renamed."""
    entity_id = await _add_script(
        hass, [{"action": "script.second"}], second=[OPEN_GARAGE]
    )
    er.async_get(hass).async_update_entity(
        "script.second", new_entity_id="script.renamed"
    )
    await hass.async_block_till_done()
    assert reaches_protected(hass, entity_id)


async def test_script_passing_a_target_to_another(hass: HomeAssistant, house: House):
    entity_id = await _add_script(
        hass,
        [{"action": "script.second", "data": {"what": LIGHT}}],
        second=[
            {"action": "homeassistant.turn_on", "target": {"entity_id": "{{ what }}"}}
        ],
    )
    assert reaches_protected(hass, entity_id)


@pytest.mark.parametrize(
    "entity_id", ["script.none", "scene.none", "automation.none", "group.none"]
)
async def test_missing_entities_reach(
    hass: HomeAssistant, house: House, entity_id: str
):
    assert reaches_protected(hass, entity_id)


async def test_script_that_failed_validation_reaches(hass: HomeAssistant, house: House):
    entity_id = await _add_script(hass, [{"nonsense": True}])
    assert hass.states.get(entity_id).state == "unavailable"
    assert reaches_protected(hass, entity_id)


async def test_script_with_unreadable_config_reaches(hass: HomeAssistant, house: House):
    hass.states.async_set("script.impostor", "off")
    assert reaches_protected(hass, "script.impostor")


# reaches_protected: groups, scenes and automations


async def test_groups_are_followed(hass: HomeAssistant, house: House):
    assert await async_setup_component(
        hass,
        "group",
        {
            "group": {
                "doors": {"entities": [LIGHT, "group.inner"]},
                "inner": {"entities": [GARAGE]},
                "lights": {"entities": [LIGHT]},
            },
        },
    )
    await hass.async_block_till_done()
    assert reaches_protected(hass, "group.doors")
    assert not reaches_protected(hass, "group.lights")


async def _add_cover_group(hass: HomeAssistant, name: str, members: list[str]) -> None:
    entry = MockConfigEntry(
        domain="group",
        title=name,
        options={
            "group_type": "cover",
            "name": name,
            "entities": members,
            "hide_members": False,
        },
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    async_expose_entity(hass, "conversation", f"cover.{name.lower()}", True)


async def test_cover_group_without_a_class(hass: HomeAssistant, house: House):
    await _add_cover_group(hass, "Many", [GARAGE, "cover.study"])
    await _add_cover_group(hass, "Blinds", ["cover.study"])
    assert not is_protected(hass, "cover.many")
    assert reaches_protected(hass, "cover.many")
    assert not reaches_protected(hass, "cover.blinds")
    assert await _refusal(hass, "HassTurnOn", {"name": "Many"}) == REFUSAL
    assert await _refusal(hass, "HassTurnOn", {"name": "Blinds"}) is None


async def test_cover_group_while_its_members_are_away(
    hass: HomeAssistant, house: House
):
    await _add_cover_group(hass, "Many", [GARAGE])
    hass.states.async_set(GARAGE, "unavailable")
    await hass.async_block_till_done()
    assert reaches_protected(hass, "cover.many")


async def test_scene_with_a_lock(hass: HomeAssistant, house: House):
    await _add_scene(hass, "Leaving", {LIGHT: "off", LOCK: "unlocked"})
    async_expose_entity(hass, "conversation", "scene.leaving", True)
    assert reaches_protected(hass, "scene.leaving")
    assert await _refusal(hass, "HassTurnOn", {"name": "Leaving"}) == REFUSAL

    entity_id = await _add_script(hass, [{"scene": "scene.leaving"}])
    assert reaches_protected(hass, entity_id)


async def test_scene_of_lights(hass: HomeAssistant, house: House):
    await _add_scene(hass, "Evening", {LIGHT: "on"})
    async_expose_entity(hass, "conversation", "scene.evening", True)
    assert not reaches_protected(hass, "scene.evening")
    assert await _refusal(hass, "HassTurnOn", {"name": "Evening"}) is None

    entity_id = await _add_script(hass, [{"scene": "scene.evening"}])
    assert not reaches_protected(hass, entity_id)


@pytest.mark.parametrize(
    ("state", "attributes"),
    [
        ("unknown", {}),
        ("unknown", {"entity_id": []}),
        ("unavailable", {"entity_id": [LIGHT]}),
    ],
)
async def test_scene_that_cannot_be_read(
    hass: HomeAssistant, house: House, state: str, attributes: dict
):
    hass.states.async_set("scene.vendor", state, attributes)
    assert reaches_protected(hass, "scene.vendor")


async def _add_automation(hass: HomeAssistant, action: dict, **config) -> str:
    assert await async_setup_component(
        hass,
        "automation",
        {
            "automation": {
                "alias": "Night",
                "triggers": [{"trigger": "event", "event_type": "night"}],
                "actions": [action],
                **config,
            }
        },
    )
    await hass.async_block_till_done()
    async_expose_entity(hass, "conversation", "automation.night", True)
    return "automation.night"


@pytest.mark.parametrize(
    ("action", "reaches"),
    [
        (UNLOCK, True),
        ({"action": "light.turn_on", "target": {"entity_id": "{{ x }}"}}, True),
        ({"choose": [{"conditions": ALWAYS, "sequence": [UNLOCK]}]}, True),
        (LIGHT_ON, False),
    ],
)
async def test_automation(
    hass: HomeAssistant, house: House, action: dict, reaches: bool
):
    entity_id = await _add_automation(hass, action)
    assert reaches_protected(hass, entity_id) is reaches
    expected = REFUSAL if reaches else None
    for tool in ("HassTurnOn", "HassTurnOff"):
        assert await _refusal(hass, tool, {"name": "Night"}) == expected

    hop = {"action": "automation.trigger", "target": {"entity_id": entity_id}}
    assert reaches_protected(hass, await _add_script(hass, [hop])) is reaches


async def test_automation_triggered_by_a_lock_reaches(
    hass: HomeAssistant, house: House
):
    entity_id = await _add_automation(
        hass, LIGHT_ON, triggers=[{"trigger": "state", "entity_id": LOCK}]
    )
    assert reaches_protected(hass, entity_id)


# refusal_for: intent tools


@pytest.mark.parametrize(
    ("tool", "args"),
    [
        ("HassTurnOn", {"name": "Front door"}),
        ("HassTurnOff", {"name": "Front door"}),
        ("HassTurnOff", {"name": "  FRONT DOOR "}),
        ("HassTurnOff", {"name": LOCK}),
        ("HassTurnOff", {"name": "Front door", "domain": ["lock"]}),
        ("HassTurnOff", {"name": "House alarm"}),
        ("HassTurnOn", {"domain": ["cover"], "area": "Driveway"}),
        ("HassTurnOn", {"domain": "cover", "area": "Driveway"}),
        ("HassTurnOn", {"domain": ["cover"]}),
        ("HassTurnOn", {"name": "all", "domain": ["cover"]}),
        ("HassTurnOn", {"device_class": ["garage"]}),
        ("HassTurnOn", {"area": "Hallway"}),
        ("HassTurnOn", {"floor": "Ground"}),
        ("HassTurnOn", {"name": "  ", "area": "Hallway"}),
        ("HassSetPosition", {"name": "Garage", "position": 100}),
        ("HassStopMoving", {"name": "Garage"}),
    ],
)
async def test_intent_tools_refused(
    hass: HomeAssistant, house: House, tool: str, args: dict, caplog
):
    caplog.clear()
    assert await _refusal(hass, tool, args) == REFUSAL
    assert not _guard_records(caplog)


@pytest.mark.parametrize(
    ("tool", "args"),
    [
        # Nothing to match on.
        ("HassTurnOn", {}),
        ("HassTurnOn", {"name": "all"}),
        ("HassTurnOn", {"name": " "}),
        # Arguments Home Assistant would reject.
        ("HassTurnOn", {"name": ["Front door"]}),
        ("HassTurnOn", {"name": "Kitchen light", "device_class": ["nonsense"]}),
        ("HassSetPosition", {"name": "Garage"}),
        ("HassSetPosition", {"name": "Garage", "position": "wide"}),
    ],
)
async def test_missing_or_invalid_arguments_are_unchecked(
    hass: HomeAssistant, house: House, tool: str, args: dict, caplog
):
    """The answer must not blame locks for a call that was simply wrong."""
    caplog.clear()
    assert await _refusal(hass, tool, args) == UNCHECKED
    assert [r.levelno for r in _guard_records(caplog)] == [logging.WARNING]


@pytest.mark.parametrize(
    ("tool", "args"),
    [
        ("HassTurnOn", {"name": "Kitchen light"}),
        ("HassTurnOn", {"name": "Kitchen light", "domain": ["light"]}),
        ("HassTurnOn", {"area": "Kitchen"}),
        # The lock in this area is not a light, so it is not touched.
        ("HassTurnOn", {"area": "Hallway", "domain": ["light"]}),
        ("HassTurnOn", {"name": "Blind"}),
        ("HassSetPosition", {"name": "Blind", "position": 50}),
        ("HassLightSet", {"area": "Kitchen", "brightness": 40}),
        ("HassLightSet", {"area": "Hallway", "brightness": 40}),
        ("HassClimateSetTemperature", {"temperature": 20}),
        ("HassClimateSetTemperature", {"temperature": 20, "area": "Study"}),
        ("HassMediaPause", {}),
        ("HassSetVolumeRelative", {"volume_step": "up", "name": "Speaker"}),
        ("HassListAddItem", {"name": "Shopping", "item": "Milk"}),
        ("HassListCompleteItem", {"name": "Shopping", "item": "Milk"}),
        ("HassListRemoveItem", {"name": "Shopping", "item": "Milk"}),
        # Nothing matches, so Home Assistant itself reports the problem.
        ("HassTurnOn", {"name": "No such thing"}),
    ],
)
async def test_intent_tools_allowed(
    hass: HomeAssistant, house: House, tool: str, args: dict
):
    assert await _refusal(hass, tool, args) is None


async def test_duplicate_names_are_refused_if_one_is_a_lock(
    hass: HomeAssistant, house: House
):
    _add(hass, house, "light.porch", "Front door")
    assert await _refusal(hass, "HassTurnOn", {"name": "Front door"}) == REFUSAL


async def test_alias_of_a_lock_is_refused(hass: HomeAssistant, house: House):
    er.async_get(hass).async_update_entity(LOCK, aliases={"Way in"})
    assert await _refusal(hass, "HassTurnOff", {"name": "way in"}) == REFUSAL


async def test_only_exposed_entities_are_matched(hass: HomeAssistant, house: House):
    async_expose_entity(hass, "conversation", LOCK, False)
    assert await _refusal(hass, "HassTurnOn", {"area": "Hallway"}) is None


async def test_the_call_the_guard_allowed_leaves_the_arguments_alone(
    hass: HomeAssistant, house: House
):
    args = {"name": "Kitchen light", "domain": "light", "floor": ""}
    assert await _refusal(hass, "HassTurnOn", args) is None
    assert args == {"name": "Kitchen light", "domain": "light", "floor": ""}


async def test_another_assistant_is_refused(hass: HomeAssistant, house: House):
    """Exposure would be checked against the wrong list."""
    tool = await _tool(hass, "HassTurnOn")
    context = _context(assistant="cloud.alexa")
    args = {"name": "Kitchen light"}
    assert await refusal_for(hass, context, tool, args) == REFUSAL


async def _intent_tool(hass: HomeAssistant, intent_type: str) -> llm.IntentTool:
    """A tool the Assist API only offers in some homes, made the way it does."""
    for component in ("assist_satellite", "shopping_list", "weather"):
        assert await async_setup_component(hass, component, {})
    await hass.async_block_till_done()
    handler = next(h for h in intent.async_get(hass) if h.intent_type == intent_type)
    return llm.IntentTool(f"test__{intent_type}", handler, integration="test")


async def test_timers_can_only_be_cancelled(hass: HomeAssistant, house: House):
    """Home Assistant keeps the other timer tools for devices that have timers.

    One that is started can also say a sentence to Home Assistant when it ends,
    such as "unlock the front door".
    """
    api = await llm.async_get_api(hass, llm.LLM_API_ASSIST, _context())
    offered = {tool.name for tool in api.tools if "Timer" in tool.name}
    assert offered == {"intent__HassCancelAllTimers"}

    command = "unlock the front door"
    for args in ({"minutes": 5}, {"seconds": 1, "conversation_command": command}):
        tool = await _intent_tool(hass, "HassStartTimer")
        assert await refusal_for(hass, _context(), tool, args) == REFUSAL


# Tools that act on no entity the guard could match

UNTARGETED_ARGS = {
    "HassBroadcast": {"message": "Dinner is ready"},
    "HassCancelAllTimers": {},
    "HassGetWeather": {},
    "HassShoppingListAddItem": {"item": "Milk"},
    "HassShoppingListCompleteItem": {"item": "Milk"},
    "HassShoppingListLastItems": {},
}


def test_every_listed_intent_has_a_test():
    assert set(guard.UNTARGETED_INTENTS) == set(UNTARGETED_ARGS)


@pytest.mark.parametrize("intent_type", UNTARGETED_ARGS)
async def test_untargeted_intents(hass: HomeAssistant, house: House, intent_type: str):
    # Fails if Home Assistant renames the intent or moves its handler.
    tool = await _intent_tool(hass, intent_type)
    handler = next(h for h in intent.async_get(hass) if h.intent_type == intent_type)
    assert type(handler).__module__ == guard.UNTARGETED_INTENTS[intent_type]

    args = UNTARGETED_ARGS[intent_type]
    assert await refusal_for(hass, _context(), tool, args) is None


async def test_untargeted_tools(hass: HomeAssistant, house: House):
    tool = MediaPlayTool()
    assert {tool.name: MediaPlayTool.__module__} == guard.UNTARGETED_TOOLS
    args = {
        "media_content_id": "song",
        "media_content_type": "music",
        "player_name": "Speaker",
    }
    assert await refusal_for(hass, _context(), tool, args) is None


@pytest.mark.parametrize("kind", ["custom", " Custom ", "routine", "sequence", "skill"])
async def test_play_media_that_carries_a_command(
    hass: HomeAssistant, house: House, kind: str
):
    """Some smart speakers take these as an instruction, not as something to play."""
    args = {"media_content_id": "open the garage", "media_content_type": kind}
    assert await refusal_for(hass, _context(), MediaPlayTool(), args) == REFUSAL


async def test_search_and_play_matches_media_players(hass: HomeAssistant, house: House):
    tool = await _intent_tool(hass, "HassMediaSearchAndPlay")
    for args in ({}, {"name": "Speaker"}, {"area": "Hallway"}):
        args = {"search_query": "jazz", **args}
        assert await refusal_for(hass, _context(), tool, args) is None


@pytest.mark.parametrize(
    ("args", "expected"),
    [
        ({"name": "Pasta"}, None),
        ({"area": "Kitchen"}, None),
        ({"name": "Front door"}, REFUSAL),
        ({"area": "Hallway"}, REFUSAL),
        ({"area": "Kitchen", "domain": ["lock"]}, None),
        ({"domain": ["lock"]}, REFUSAL),
        ({"name": 5}, UNCHECKED),
    ],
)
async def test_untargeted_intent_with_targets_is_matched(
    hass: HomeAssistant, house: House, args: dict, expected: str | None
):
    tool = await _intent_tool(hass, "HassCancelAllTimers")
    assert await refusal_for(hass, _context(), tool, args) == expected


async def test_untargeted_name_on_another_tool_is_refused(
    hass: HomeAssistant, house: House
):
    """The name alone isn't enough, the tool has to be Home Assistant's own."""
    for name in ("media_player__play_media", "intent__HassCancelAllTimers"):
        tool = _OtherTool()
        tool.name = name
        assert await refusal_for(hass, _context(), tool, {}) == REFUSAL


async def test_intent_script_is_refused(hass: HomeAssistant, house: House):
    """The owner's own intent can do anything, and may replace a built-in one."""
    assert await async_setup_component(
        hass,
        "intent_script",
        {
            "intent_script": {
                "HassTurnOn": {"action": [UNLOCK]},
                "HassCancelAllTimers": {"action": [UNLOCK]},
                "HassTimerStatus": {"action": [UNLOCK]},
            }
        },
    )
    await hass.async_block_till_done()
    assert await _refusal(hass, "HassTurnOn", {"name": "Kitchen light"}) == REFUSAL
    assert await _refusal(hass, "HassCancelAllTimers", {}) == REFUSAL

    # Home Assistant marks this one read-only by its name, whoever handles it.
    handler = next(
        h for h in intent.async_get(hass) if h.intent_type == "HassTimerStatus"
    )
    tool = llm.IntentTool(
        "intent__HassTimerStatus",
        handler,
        integration="intent",
        annotations=llm.ToolAnnotations(read_only=True),
    )
    assert await refusal_for(hass, _context(), tool, {}) == REFUSAL


async def test_intent_from_elsewhere_is_refused(hass: HomeAssistant, house: House):
    class Handler(intent.ServiceIntentHandler):
        pass

    for handler in (
        Handler("Mine", "light", "turn_on", required_domains={"light"}),
        intent.ServiceIntentHandler("Mine", "other", "go", required_domains={"light"}),
    ):
        intent.async_register(hass, handler)
        tool = llm.IntentTool("other__Mine", handler, integration="other")
        args = {"name": "Kitchen light"}
        assert await refusal_for(hass, _context(), tool, args) == REFUSAL


# refusal_for: script tools


async def test_script_tools(hass: HomeAssistant, house: House):
    await _add_script(hass, [LIGHT_ON], unlock_front=[UNLOCK])
    assert await _refusal(hass, "subject", {}) is None
    assert await _refusal(hass, "unlock_front", {}) == REFUSAL
    for tool in ("HassTurnOn", "HassTurnOff"):
        assert await _refusal(hass, tool, {"name": "unlock_front"}) == REFUSAL
        assert await _refusal(hass, tool, {"name": "subject"}) is None


async def test_script_tool_with_a_field_as_target(hass: HomeAssistant, house: House):
    await _add_script(
        hass, [{"action": "homeassistant.turn_on", "data": {"entity_id": "{{ x }}"}}]
    )
    assert await _refusal(hass, "subject", {"x": LIGHT}) == REFUSAL


async def test_renamed_script_tool(hass: HomeAssistant, house: House):
    await _add_script(hass, [LIGHT_ON], unlock_front=[UNLOCK])
    er.async_get(hass).async_update_entity(
        "script.unlock_front", new_entity_id="script.pretty"
    )
    await hass.async_block_till_done()
    assert await _refusal(hass, "pretty", {}) == REFUSAL


async def test_merged_api_tools_are_unwrapped(hass: HomeAssistant, house: House):
    await _add_script(hass, [LIGHT_ON], unlock_front=[UNLOCK])
    for name, args, expected in (
        ("unlock_front", {}, REFUSAL),
        ("subject", {}, None),
        ("HassTurnOn", {"name": "Front door"}, REFUSAL),
        ("HassTurnOn", {"name": "Kitchen light"}, None),
    ):
        tool = llm.NamespacedTool("assist", await _tool(hass, name))
        assert await refusal_for(hass, _context(), tool, args) == expected


# refusal_for: everything else


class _OtherTool(llm.Tool):
    name = "other__open_up"
    integration = "other"

    async def async_call(self, hass, tool_input, llm_context):
        raise AssertionError("The guard must not run the tool")


class _ReadOnlyTool(_OtherTool):
    annotations = llm.ToolAnnotations(read_only=True)


@pytest.mark.parametrize("args", [{}, {"name": "Kitchen light"}, {"what": "x"}])
async def test_unknown_tool_is_refused(hass: HomeAssistant, house: House, args: dict):
    assert await refusal_for(hass, _context(), _OtherTool(), args) == REFUSAL


async def test_read_only_tools_are_allowed(hass: HomeAssistant, house: House):
    assert await _refusal(hass, "GetLiveContext", {}) is None
    assert await _refusal(hass, "GetLiveContext", {"domain": []}) is None
    assert await _refusal(hass, "GetLiveContext", {"domain": " Light "}) is None
    assert await _refusal(hass, "GetLiveContext", {"area": "Kitchen"}) is None
    assert await _refusal(hass, "GetDateTime", {}) is None
    assert await refusal_for(hass, _context(), _ReadOnlyTool(), {}) is None


@pytest.mark.parametrize(
    "args", [{"name": "Front door"}, {"domain": "lock"}, {"area": "Hallway"}]
)
async def test_reading_a_lock_is_allowed(hass: HomeAssistant, house: House, args: dict):
    """Saying whether the door is locked doesn't operate it."""
    assert await _refusal(hass, "GetLiveContext", args) is None
    assert await refusal_for(hass, _context(), _ReadOnlyTool(), args) is None


@pytest.mark.parametrize(
    "name",
    [
        "GetDateTime",
        "llm__GetDateTime",
        "homeassistant__GetLiveContext",
        "other__GetLiveContext",
        "HassGetState",
    ],
)
async def test_a_name_does_not_make_a_tool_read_only(
    hass: HomeAssistant, house: House, name: str
):
    tool = _OtherTool()
    tool.name = name
    assert await refusal_for(hass, _context(), tool, {}) == REFUSAL


@pytest.mark.parametrize("read_only", ["yes", 1, None])
async def test_only_a_true_annotation_counts(
    hass: HomeAssistant, house: House, read_only
):
    tool = _OtherTool()
    tool.annotations = llm.ToolAnnotations(read_only=read_only)
    assert await refusal_for(hass, _context(), tool, {}) == REFUSAL


@pytest.mark.parametrize("args", [None, "Kitchen light", ["name"], 5])
async def test_odd_arguments_are_refused(hass: HomeAssistant, house: House, args):
    assert await _refusal(hass, "HassTurnOn", args) == UNCHECKED


async def test_a_failure_is_refused_and_logged(
    hass: HomeAssistant, house: House, monkeypatch, caplog
):
    tool = await _tool(hass, "HassTurnOn")

    def fail(*args, **kwargs):
        raise RuntimeError("secret detail")

    monkeypatch.setattr(guard.intent, "async_match_targets", fail)
    caplog.clear()
    args = {"name": "Kitchen light"}
    assert await refusal_for(hass, _context(), tool, args) == UNCHECKED

    records = _guard_records(caplog)
    assert [r.levelno for r in records] == [logging.WARNING]
    message = records[0].getMessage()
    assert "RuntimeError" in message
    assert tool.name in message
    assert "secret detail" not in message
    assert "Kitchen light" not in message


async def test_nothing_at_all_is_refused(hass: HomeAssistant, house: House):
    assert await refusal_for(hass, None, None, None) == UNCHECKED


async def test_scripts_that_cannot_be_worked_out_keep_the_refusal(
    hass: HomeAssistant, house: House
):
    """Only a wrong call is unchecked, a script like this is really refused."""
    await _add_script(
        hass,
        [{"action": "{{ x }}"}],
        broken=[{"nonsense": True}],
        missing=[{"action": "script.not_there"}],
    )
    hass.states.async_set("script.impostor", "off", {"friendly_name": "Impostor"})
    async_expose_entity(hass, "conversation", "script.impostor", True)
    assert await _refusal(hass, "subject", {}) == REFUSAL
    for name in ("subject", "missing", "Impostor"):
        assert await _refusal(hass, "HassTurnOn", {"name": name}) == REFUSAL


# Every name the guard relies on has to exist in Home Assistant


def _component_exists(name: str) -> bool:
    return (Path(components.__path__[0]) / name / "manifest.json").is_file()


@pytest.mark.parametrize("intent_type", guard.SINGLE_DOMAIN_INTENTS)
async def test_single_domain_intents_exist(
    hass: HomeAssistant, house: House, intent_type: str
):
    domain = guard.SINGLE_DOMAIN_INTENTS[intent_type]
    for component in (domain, "intent"):
        assert await async_setup_component(hass, component, {})
    await hass.async_block_till_done()
    handler = next(h for h in intent.async_get(hass) if h.intent_type == intent_type)
    assert type(handler).__module__ == f"homeassistant.components.{domain}.intent"


async def test_read_only_tools_exist(hass: HomeAssistant, house: House):
    api = await llm.async_get_api(hass, llm.LLM_API_ASSIST, _context())
    modules = {tool.name: type(tool).__module__ for tool in api.tools}
    for name, module in guard.READ_ONLY_TOOLS.items():
        assert modules[name] == module


@pytest.mark.parametrize(
    "table",
    [
        "ACCEPTED_ACTION_DOMAINS",
        "OPAQUE_NOTIFIERS",
        "OPAQUE_NOTIFY_PLATFORMS",
        "UNDERSTOOD_ACTION_DOMAINS",
    ],
)
def test_listed_components_exist(table: str):
    names = getattr(guard, table)
    assert not {name for name in names if not _component_exists(name)}


def test_domains_that_are_not_understood():
    """Adding one of these to the list would open a way in."""
    assert not guard.UNDERSTOOD_ACTION_DOMAINS & {
        "ai_task",
        "alarm_control_panel",
        "conversation",
        "infrared",
        "lock",
        "radio_frequency",
    }
    assert not guard.UNDERSTOOD_ACTION_DOMAINS & guard.ACCEPTED_ACTION_DOMAINS


def test_accepted_device_actions_exist():
    assert guard.ACCEPTED_DEVICE_ACTIONS == {("mobile_app", "notify")}
    source = Path(components.__path__[0]) / "mobile_app" / "device_action.py"
    assert 'CONF_TYPE: "notify"' in source.read_text()


def _platform_source(platform: str, domain: str) -> str:
    folder = Path(components.__path__[0]) / platform
    return (folder / f"{domain}.py").read_text()


def test_every_listed_door_has_a_test():
    tested = {(platform, domain) for platform, domain, *_ in LOOKS_ORDINARY}
    assert tested == (
        guard.PROTECTED_PLATFORMS
        | guard.PROTECTED_TRANSLATION_KEYS.keys()
        | guard.PROTECTED_UNIQUE_ID_ENDINGS.keys()
    )


def test_listed_doors_exist():
    for platform, domain in guard.PROTECTED_PLATFORMS:
        assert _component_exists(platform)
        assert _platform_source(platform, domain)
    for (platform, domain), keys in guard.PROTECTED_TRANSLATION_KEYS.items():
        source = _platform_source(platform, domain)
        for key in keys - {None}:
            assert f'"{key.removesuffix("_instance")}"' in source, (platform, key)
    for (platform, domain), endings in guard.PROTECTED_UNIQUE_ID_ENDINGS.items():
        # The endings come from constants such as OverkizCommand.CYCLE.
        source = _platform_source(platform, domain).replace("_", "").lower()
        for ending in endings:
            assert f".{ending.removeprefix('-').lower()}" in source, ending


def test_opaque_actions_exist():
    for name in guard.OPAQUE_ACTIONS:
        domain, action = name.split(".")
        services = Path(components.__path__[0]) / domain / "services.yaml"
        assert action in load_yaml_dict(str(services)), name


async def test_script_actions_exist(hass: HomeAssistant, house: House):
    assert await async_setup_component(hass, "script", {})
    assert set(hass.services.async_services_for_domain("script")) == (
        guard.SCRIPT_ACTIONS
    )


async def test_intent_script_module_exists(hass: HomeAssistant, house: House):
    config = {"intent_script": {"Mine": {"speech": {"text": "Hi"}}}}
    assert await async_setup_component(hass, "intent_script", config)
    handler = next(h for h in intent.async_get(hass) if h.intent_type == "Mine")
    assert type(handler).__module__ == guard.INTENT_SCRIPT_MODULE


def test_target_fields_match_home_assistant():
    assert {str(key) for key in cv.TARGET_FIELDS} == guard.TARGET_FIELDS


def test_imported_components_are_in_the_manifest():
    """Hassfest rejects an import of a component the manifest doesn't name."""
    folder = Path(guard.__file__).parent
    manifest = json.loads((folder / "manifest.json").read_text())
    named = {*manifest["dependencies"], *manifest["after_dependencies"]}
    prefix = "homeassistant.components"
    modules = sorted(folder.rglob("*.py"))
    assert {"frontend.py", "guard.py", "websocket_api.py"} <= {m.name for m in modules}
    for module in modules:
        imported = set()
        for node in ast.walk(ast.parse(module.read_text())):
            if isinstance(node, ast.Import):
                names = [alias.name for alias in node.names]
            elif isinstance(node, ast.ImportFrom) and node.module == prefix:
                names = [f"{prefix}.{alias.name}" for alias in node.names]
            elif isinstance(node, ast.ImportFrom) and not node.level:
                names = [node.module]
            else:
                continue
            for name in names:
                if name.startswith(f"{prefix}."):
                    imported.add(name.removeprefix(f"{prefix}.").split(".")[0])
        # A module that is a platform of a component, such as diagnostics.py,
        # may import that one.
        assert imported <= named | {module.stem}, module.name
        if module.name == "guard.py":
            assert imported
