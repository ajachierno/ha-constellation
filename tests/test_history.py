"""The tool that reads what happened in the house, and what caused it."""

import json
from datetime import timedelta

import pytest
from homeassistant.components.homeassistant.exposed_entities import async_expose_entity
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry, MockUser

from custom_components.constellation import history
from custom_components.constellation.const import DEFAULT_OPTIONS, DOMAIN
from custom_components.constellation.tools import HouseTools

pytestmark = pytest.mark.usefixtures("integration", "hass_storage")

KITCHEN = "light.kitchen_light"
HALL = "light.hall_light"
SECRET = "light.secret_light"


@pytest.fixture
async def user(hass: HomeAssistant, local_auth) -> MockUser:
    admins = await hass.auth.async_get_group("system-admin")
    user = MockUser(id="test-user", name="Robin", groups=[admins])
    user.add_to_hass(hass)
    return user


@pytest.fixture
async def house(hass: HomeAssistant) -> None:
    """Two lights that voice control may see, and one that it may not."""
    names = {KITCHEN: "Kitchen light", HALL: "Hall light", SECRET: "Secret light"}
    registry = er.async_get(hass)
    kitchen = ar.async_get(hass).async_get_or_create("Kitchen")
    for entity_id, name in names.items():
        entry = registry.async_get_or_create(
            "light", "test", entity_id, suggested_object_id=entity_id.split(".")[1]
        )
        assert entry.entity_id == entity_id
        hass.states.async_set(entity_id, "off", {"friendly_name": name})
        async_expose_entity(hass, "conversation", entity_id, entity_id != SECRET)
    registry.async_update_entity(KITCHEN, area_id=kitchen.id, aliases={"Cooking light"})


async def make_tools(hass: HomeAssistant, user: MockUser, **options) -> HouseTools:
    entry = MockConfigEntry(
        domain=DOMAIN, data={"api_key": "none"}, options=DEFAULT_OPTIONS | options
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    tools = HouseTools(hass, entry, user)
    await tools.async_load()
    tools.entry = entry
    return tools


def logbook_is_loaded(hass: HomeAssistant) -> None:
    hass.config.components.add("logbook")


def canned(monkeypatch, entries: list[dict]) -> list:
    """Stand in for the logbook. Returns the questions it was asked."""
    asked = []

    async def fetch(hass, entity_ids, start, end):
        asked.append((entity_ids, start, end))
        return [entry for entry in entries if entry["entity_id"] in entity_ids]

    monkeypatch.setattr(history, "_fetch", fetch)
    return asked


def change(entity_id: str, state: str, minutes_ago: float = 5, **context) -> dict:
    when = dt_util.utcnow() - timedelta(minutes=minutes_ago)
    name = entity_id.split(".")[1].replace("_", " ").capitalize()
    return {
        "when": when.isoformat(),
        "name": name,
        "entity_id": entity_id,
        "state": state,
    } | context


# The switch


async def test_history_is_off_until_the_owner_turns_it_on(
    hass: HomeAssistant, user, house, monkeypatch
):
    asked = canned(monkeypatch, [change(KITCHEN, "on")])
    logbook_is_loaded(hass)
    tools = await make_tools(hass, user)

    assert DEFAULT_OPTIONS["history"] is False
    assert history.TOOL_NAME not in [d["name"] for d in tools.definitions]
    assert history.PROMPT not in tools.prompt
    answer = json.loads(await tools.async_call(history.TOOL_NAME, "{}"))
    assert answer == {"error": "History has been switched off."}
    assert asked == []


async def test_history_on_offers_the_tool_and_says_so(hass: HomeAssistant, user, house):
    tools = await make_tools(hass, user, history=True)

    assert history.DEFINITION in tools.definitions
    assert tools.prompt.endswith(history.PROMPT)
    properties = history.DEFINITION["parameters"]["properties"]
    assert set(properties) == {"name", "area", "hours", "until_hours_ago"}


async def test_turning_history_off_counts_for_a_running_call(
    hass: HomeAssistant, user, house, monkeypatch
):
    asked = canned(monkeypatch, [change(KITCHEN, "on")])
    logbook_is_loaded(hass)
    tools = await make_tools(hass, user, history=True)
    assert "entries" in json.loads(await tools.async_call(history.TOOL_NAME, "{}"))

    hass.config_entries.async_update_entry(
        tools.entry, options=tools.entry.options | {"history": False}
    )
    answer = json.loads(await tools.async_call(history.TOOL_NAME, "{}"))

    assert answer == {"error": "History has been switched off."}
    assert len(asked) == 1


@pytest.mark.parametrize(
    ("options", "error"),
    [
        ({"house_control": False}, "House control has been switched off."),
        ({"admin_only": True}, "Only administrators can use this now."),
    ],
)
async def test_history_obeys_the_other_switches(
    hass: HomeAssistant, house, monkeypatch, local_auth, options, error
):
    asked = canned(monkeypatch, [change(KITCHEN, "on")])
    logbook_is_loaded(hass)
    guest = MockUser(id="guest", name="Guest")
    guest.add_to_hass(hass)
    tools = await make_tools(hass, guest, history=True, **options)

    answer = json.loads(await tools.async_call(history.TOOL_NAME, "{}"))

    assert answer == {"error": error}
    assert asked == []


# What it tells


async def test_only_exposed_devices_are_asked_about_and_told(
    hass: HomeAssistant, house, monkeypatch
):
    asked = canned(
        monkeypatch,
        [change(KITCHEN, "on", 9), change(SECRET, "on", 8), change(HALL, "on", 7)],
    )
    logbook_is_loaded(hass)

    answer = await history.async_get_history(hass, {})

    assert sorted(asked[0][0]) == [HALL, KITCHEN]
    assert [entry["name"] for entry in answer["entries"]] == [
        "Kitchen light",
        "Hall light",
    ]
    assert "ecret" not in json.dumps(answer)


@pytest.mark.parametrize("name", ["Kitchen light", "kitchenlight", "COOKING LIGHT"])
async def test_a_device_is_found_by_any_of_its_names(
    hass: HomeAssistant, house, monkeypatch, name
):
    asked = canned(monkeypatch, [change(KITCHEN, "on"), change(HALL, "on")])
    logbook_is_loaded(hass)

    answer = await history.async_get_history(hass, {"name": name})

    assert asked[0][0] == [KITCHEN]
    assert [entry["change"] for entry in answer["entries"]] == ["on"]


async def test_an_area_means_the_exposed_devices_in_it(
    hass: HomeAssistant, house, monkeypatch
):
    asked = canned(monkeypatch, [])
    logbook_is_loaded(hass)
    er.async_get(hass).async_update_entity(
        SECRET, area_id=ar.async_get(hass).async_get_area_by_name("Kitchen").id
    )

    await history.async_get_history(hass, {"area": "kitchen"})

    assert asked[0][0] == [KITCHEN]


@pytest.mark.parametrize(
    ("args", "error"),
    [
        ({"name": "Secret light"}, history.NOTHING_BY_THAT_NAME),
        ({"name": "Garden gnome"}, history.NOTHING_BY_THAT_NAME),
        ({"area": "Attic"}, history.NOTHING_IN_THAT_AREA),
        ({"hours": "a while"}, history.BAD_PERIOD),
        ({"hours": 2, "until_hours_ago": 3}, history.BAD_PERIOD),
        ({"hours": True}, history.BAD_PERIOD),
        ({"hours": -1}, history.BAD_PERIOD),
    ],
)
async def test_what_cannot_be_answered_is_an_error(
    hass: HomeAssistant, house, monkeypatch, args, error
):
    asked = canned(monkeypatch, [change(SECRET, "on")])
    logbook_is_loaded(hass)

    assert await history.async_get_history(hass, args) == {"error": error}
    assert asked == []


async def test_no_logbook_is_said_plainly(hass: HomeAssistant, house, monkeypatch):
    asked = canned(monkeypatch, [])

    assert await history.async_get_history(hass, {}) == {"error": history.NOT_RECORDED}
    assert asked == []


async def test_nothing_exposed_asks_the_logbook_nothing(
    hass: HomeAssistant, monkeypatch
):
    """With no entities to ask about, the logbook would answer for all of them."""
    asked = canned(monkeypatch, [])
    logbook_is_loaded(hass)
    hass.states.async_set(SECRET, "on")
    async_expose_entity(hass, "conversation", SECRET, False)

    answer = await history.async_get_history(hass, {})

    assert answer["entries"] == []
    assert asked == []


async def test_the_period_is_a_day_unless_asked_and_ten_days_at_most(
    hass: HomeAssistant, house, monkeypatch
):
    asked = canned(monkeypatch, [])
    logbook_is_loaded(hass)

    await history.async_get_history(hass, {})
    await history.async_get_history(hass, {"hours": 48, "until_hours_ago": 24})
    await history.async_get_history(hass, {"hours": 5000})

    hours = [round((end - start).total_seconds() / 3600) for _, start, end in asked]
    assert hours == [24, 24, 240]
    ends = [round((dt_util.utcnow() - end).total_seconds() / 3600) for *_, end in asked]
    assert ends == [0, 24, 0]


async def test_only_the_newest_entries_are_told_and_the_rest_counted(
    hass: HomeAssistant, house, monkeypatch
):
    many = [change(KITCHEN, f"{n}", minutes_ago=100 - n) for n in range(50)]
    canned(monkeypatch, many)
    logbook_is_loaded(hass)

    answer = await history.async_get_history(hass, {})

    assert [entry["change"] for entry in answer["entries"]] == [
        f"{n}" for n in range(10, 50)
    ]
    assert answer["older_entries_left_out"] == 10


@pytest.mark.parametrize(
    ("context", "cause"),
    [
        (
            {"context_event_type": "automation_triggered", "context_name": "Dusk"},
            "the automation Dusk",
        ),
        (
            {"context_event_type": "script_started", "context_name": "Bedtime"},
            "the script Bedtime",
        ),
        (
            {
                "context_event_type": "call_service",
                "context_domain": "light",
                "context_service": "turn_on",
                "context_user_id": "test-user",
            },
            "the action light.turn_on, started by Robin",
        ),
        ({"context_user_id": "test-user"}, "Robin"),
        (
            {
                "context_entity_id": HALL,
                "context_entity_id_name": "Hall light",
                "context_state": "on",
            },
            "Hall light changing to on",
        ),
        # A device that is not exposed is not named as a cause either.
        (
            {
                "context_entity_id": SECRET,
                "context_entity_id_name": "Secret light",
                "context_state": "on",
            },
            None,
        ),
        # The trigger's own words can name any entity, so they are left out.
        (
            {
                "context_event_type": "automation_triggered",
                "context_name": "Dusk",
                "context_source": "state of light.secret_light",
            },
            "the automation Dusk",
        ),
        ({}, None),
    ],
)
async def test_the_cause_is_told_as_far_as_it_is_known(
    hass: HomeAssistant, house, user, monkeypatch, context, cause
):
    canned(monkeypatch, [change(KITCHEN, "on", **context)])
    logbook_is_loaded(hass)

    (entry,) = (await history.async_get_history(hass, {}))["entries"]

    assert entry.get("cause") == cause
    assert "ecret" not in json.dumps(entry)
    assert set(entry) <= {"when", "name", "change", "cause"}


async def test_times_are_told_in_the_time_of_the_house(
    hass: HomeAssistant, house, monkeypatch
):
    await hass.config.async_set_time_zone("America/Chicago")
    canned(monkeypatch, [change(KITCHEN, "on")])
    logbook_is_loaded(hass)

    answer = await history.async_get_history(hass, {})

    times = (answer["from"], answer["to"], answer["entries"][0]["when"])
    offsets = {time[-6:] for time in times}
    assert offsets <= {"-06:00", "-05:00"}
