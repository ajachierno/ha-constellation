"""The history tool against Home Assistant's own recorder and logbook.

In a file of its own: the recorder has to be there before Home Assistant is.
"""

import json

from homeassistant.components.homeassistant.exposed_entities import async_expose_entity
from homeassistant.core import Context, HomeAssistant
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockUser
from pytest_homeassistant_custom_component.components.recorder.common import (
    async_wait_recording_done,
)

from custom_components.constellation import history

KITCHEN = "light.kitchen_light"
SECRET = "light.secret_light"


async def test_the_real_logbook_tells_a_change_and_who_made_it(
    recorder_mock, hass: HomeAssistant, hass_storage
):
    assert await async_setup_component(hass, "homeassistant", {})
    # The logbook's page needs the frontend, which the tests do not have.
    hass.config.components.add("frontend")
    assert await async_setup_component(hass, "logbook", {})
    await hass.async_block_till_done()
    # The recorder only keeps a user ID that is 32 hex digits.
    user = MockUser(id="0123456789abcdef0123456789abcdef", name="Robin")
    user.add_to_hass(hass)
    for entity_id, name in ((KITCHEN, "Kitchen light"), (SECRET, "Secret light")):
        hass.states.async_set(entity_id, "off", {"friendly_name": name})
        async_expose_entity(hass, "conversation", entity_id, entity_id != SECRET)
    await async_wait_recording_done(hass)
    names = {"friendly_name": "Kitchen light"}
    hass.states.async_set(KITCHEN, "on", names, context=Context(user_id=user.id))
    hass.states.async_set(SECRET, "on", {"friendly_name": "Secret light"})
    await async_wait_recording_done(hass)

    answer = await history.async_get_history(hass, {"name": "Kitchen light"})

    assert [(entry["name"], entry["change"]) for entry in answer["entries"]][-1] == (
        "Kitchen light",
        "on",
    )
    assert answer["entries"][-1]["cause"] == "Robin"
    whole_house = await history.async_get_history(hass, {})
    assert whole_house["entries"]
    assert "ecret" not in json.dumps(whole_house)
