"""The guard that keeps voice control away from locks, alarms and garage doors.

Tools come from the real Assist API, so the guard sees the same classes and
argument shapes as in a live call.
"""

import logging

import pytest
from homeassistant.components.homeassistant.exposed_entities import async_expose_entity
from homeassistant.components.media_player.llm import MediaPlayTool
from homeassistant.core import Context, HomeAssistant
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import floor_registry as fr
from homeassistant.helpers import intent, llm
from homeassistant.helpers import label_registry as lr
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.constellation import guard
from custom_components.constellation.const import DOMAIN
from custom_components.constellation.guard import (
    REFUSAL,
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
) -> None:
    domain, object_id = entity_id.split(".")
    registry = er.async_get(hass)
    entry = registry.async_get_or_create(
        domain,
        "test",
        object_id,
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
    "integration action with a target": [
        {"action": "some_integration.do_it", "target": {"entity_id": LIGHT}}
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


async def test_hidden_lock_on_a_device_still_counts(hass: HomeAssistant, house: House):
    er.async_get(hass).async_update_entity(LOCK, hidden_by=er.RegistryEntryHider.USER)
    entity_id = await _add_script(
        hass,
        [{"action": "light.turn_on", "target": {"device_id": house.lock_device}}],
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
        # Nothing to match on, or arguments Home Assistant would reject.
        ("HassTurnOn", {}),
        ("HassTurnOn", {"name": "all"}),
        ("HassTurnOn", {"name": ["Front door"]}),
        ("HassTurnOn", {"name": "Kitchen light", "device_class": ["nonsense"]}),
    ],
)
async def test_intent_tools_refused(
    hass: HomeAssistant, house: House, tool: str, args: dict
):
    assert await _refusal(hass, tool, args) == REFUSAL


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


@pytest.mark.parametrize("command", ["unlock the front door", "turn on a light"])
async def test_timer_with_a_command_is_refused(
    hass: HomeAssistant, house: House, command: str
):
    """A timer can say a sentence to Home Assistant when it ends."""
    tool = await _intent_tool(hass, "HassStartTimer")
    for name in ("Pasta", "Kitchen light"):
        args = {"name": name, "seconds": 1, "conversation_command": command}
        assert await refusal_for(hass, _context(), tool, args) == REFUSAL


# Tools that act on no entity the guard could match

UNTARGETED_ARGS = {
    "HassBroadcast": {"message": "Dinner is ready"},
    "HassCancelAllTimers": {},
    "HassCancelTimer": {"start_minutes": 5},
    "HassDecreaseTimer": {"minutes": 1},
    "HassGetWeather": {},
    "HassIncreaseTimer": {"minutes": 1},
    "HassPauseTimer": {},
    "HassShoppingListAddItem": {"item": "Milk"},
    "HassShoppingListCompleteItem": {"item": "Milk"},
    "HassShoppingListLastItems": {},
    "HassStartTimer": {"minutes": 5, "conversation_command": " "},
    "HassTimerStatus": {},
    "HassUnpauseTimer": {},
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
        ({"name": 5}, REFUSAL),
    ],
)
async def test_untargeted_intent_with_targets_is_matched(
    hass: HomeAssistant, house: House, args: dict, expected: str | None
):
    tool = await _intent_tool(hass, "HassCancelTimer")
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
    "name", ["other__GetLiveContext", "GetLiveContextNow", "HassGetState", "get_items"]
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
    assert await _refusal(hass, "HassTurnOn", args) == REFUSAL


async def test_a_failure_is_refused_and_logged(
    hass: HomeAssistant, house: House, monkeypatch, caplog
):
    tool = await _tool(hass, "HassTurnOn")

    def fail(*args, **kwargs):
        raise RuntimeError("secret detail")

    monkeypatch.setattr(guard.intent, "async_match_targets", fail)
    caplog.clear()
    args = {"name": "Kitchen light"}
    assert await refusal_for(hass, _context(), tool, args) == REFUSAL

    records = [r for r in caplog.records if r.name == guard.__name__]
    assert [r.levelno for r in records] == [logging.WARNING]
    message = records[0].getMessage()
    assert "RuntimeError" in message
    assert tool.name in message
    assert "secret detail" not in message
    assert "Kitchen light" not in message


async def test_nothing_at_all_is_refused(hass: HomeAssistant, house: House):
    assert await refusal_for(hass, None, None, None) == REFUSAL
