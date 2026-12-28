"""What happened in the house and what caused it, read from the logbook.

Only for devices that are exposed to Assist, and only while the owner has
turned history on. Nothing here changes the house.
"""

from __future__ import annotations

import re
from datetime import datetime, timedelta
from typing import Any

from homeassistant.components.homeassistant.exposed_entities import async_should_expose
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from .guard import ASSISTANT

TOOL_NAME = "constellation__GetHistory"

DEFAULT_HOURS = 24
# Home Assistant keeps ten days unless it is told otherwise.
MAX_HOURS = 240
# The newest ones are kept. More would crowd out the rest of the call.
MAX_ENTRIES = 40

DEFINITION: dict[str, Any] = {
    "type": "function",
    "name": TOOL_NAME,
    "description": (
        "Look up what happened in the house and what caused it: when devices "
        "changed, and the automation, script, action or person behind each "
        "change. Read only. Give a name or an area when the question is about "
        "one of them. Leave both out for the whole house."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "name": {
                "type": "string",
                "description": "One name of a device, from the overview of devices.",
            },
            "area": {
                "type": "string",
                "description": "The name of an area, for everything in it.",
            },
            "hours": {
                "type": "number",
                "description": (
                    f"How far back to look, in hours before now. {DEFAULT_HOURS} "
                    f"if left out, {MAX_HOURS} at most."
                ),
            },
            "until_hours_ago": {
                "type": "number",
                "description": (
                    "Where the period ends, in hours before now. 0 if left out, "
                    "which is now."
                ),
            },
        },
    },
}

PROMPT = (
    f"You can look into the past of this home with {TOOL_NAME}: what changed, "
    "when, and what caused it. Use it for questions about earlier today or the "
    "last days, and for why something happened. When it shows no cause for a "
    "change, say that the cause was not recorded. Do not guess one."
)

NOT_RECORDED = "This Home Assistant does not keep a logbook, so there is no history."
NOTHING_BY_THAT_NAME = "No device that is exposed to Assist goes by that name."
NOTHING_IN_THAT_AREA = "No area with devices exposed to Assist goes by that name."
BAD_PERIOD = "The period has to be numbers of hours, and end after it starts."


def _plain(text: str) -> str:
    """Make 'Living room' and 'Livingroom' the same."""
    return re.sub(r"[^0-9a-z]", "", text.casefold())


def _exposed(hass: HomeAssistant) -> list[str]:
    return [
        state.entity_id
        for state in hass.states.async_all()
        if async_should_expose(hass, ASSISTANT, state.entity_id)
    ]


def _names(hass: HomeAssistant, entity_id: str) -> set[str]:
    names = set()
    if state := hass.states.get(entity_id):
        names.add(state.name)
    if entry := er.async_get(hass).async_get(entity_id):
        names.update(alias for alias in entry.aliases if isinstance(alias, str))
    return {_plain(name) for name in names}


def _area_id(hass: HomeAssistant, entity_id: str) -> str | None:
    entry = er.async_get(hass).async_get(entity_id)
    if entry is None:
        return None
    if entry.area_id:
        return entry.area_id
    if entry.device_id and (device := dr.async_get(hass).async_get(entry.device_id)):
        return device.area_id
    return None


def _entities(hass: HomeAssistant, args: dict[str, Any]) -> list[str] | str:
    """Return the exposed entities that are asked about, or what is wrong."""
    wanted = _exposed(hass)
    if name := args.get("name"):
        wanted = [e for e in wanted if _plain(str(name)) in _names(hass, e)]
        if not wanted:
            return NOTHING_BY_THAT_NAME
    if area := args.get("area"):
        ids = {
            entry.id
            for entry in ar.async_get(hass).async_list_areas()
            if _plain(str(area))
            in {_plain(n) for n in (entry.name, *entry.aliases) if isinstance(n, str)}
        }
        wanted = [e for e in wanted if _area_id(hass, e) in ids]
        if not wanted:
            return NOTHING_IN_THAT_AREA
    return wanted


def _period(args: dict[str, Any]) -> tuple[datetime, datetime] | None:
    hours = args.get("hours", DEFAULT_HOURS)
    until = args.get("until_hours_ago", 0)
    numbers = all(
        isinstance(value, int | float) and not isinstance(value, bool)
        for value in (hours, until)
    )
    if not numbers or not 0 <= until < hours:
        return None
    now = dt_util.utcnow()
    return now - timedelta(hours=min(hours, MAX_HOURS)), now - timedelta(hours=until)


async def _fetch(
    hass: HomeAssistant, entity_ids: list[str], start: datetime, end: datetime
) -> list[dict[str, Any]]:
    """Read the logbook the way its own page does."""
    # Imported here: the integration also has to load where there is no logbook.
    from homeassistant.components.logbook.helpers import (  # noqa: PLC0415
        async_determine_event_types,
    )
    from homeassistant.components.logbook.processor import (  # noqa: PLC0415
        EventProcessor,
    )
    from homeassistant.components.recorder import get_instance  # noqa: PLC0415

    processor = EventProcessor(
        hass,
        async_determine_event_types(hass, entity_ids, None),
        entity_ids,
        None,
        None,
        timestamp=False,
        include_entity_name=True,
    )
    return await get_instance(hass).async_add_executor_job(
        processor.get_events, start, end
    )


async def _cause(
    hass: HomeAssistant, entry: dict[str, Any], exposed: set[str]
) -> str | None:
    """Say what was behind a change, as far as the logbook knows."""
    kind = entry.get("context_event_type")
    name = entry.get("context_name")
    cause = None
    if kind == "automation_triggered" and name:
        cause = f"the automation {name}"
    elif kind == "script_started" and name:
        cause = f"the script {name}"
    elif kind == "call_service" and entry.get("context_service"):
        cause = f"the action {entry.get('context_domain')}.{entry['context_service']}"
    elif (
        entry.get("context_entity_id") in exposed
        and entry.get("context_entity_id") != entry.get("entity_id")
        and entry.get("context_entity_id_name")
    ):
        # A device that is not exposed is never named, also not as a cause.
        cause = f"{entry['context_entity_id_name']} changing"
        if state := entry.get("context_state"):
            cause += f" to {state}"
    if (user_id := entry.get("context_user_id")) and (
        user := await hass.auth.async_get_user(user_id)
    ):
        cause = f"{cause}, started by {user.name}" if cause else str(user.name)
    return cause


async def async_get_history(hass: HomeAssistant, args: dict[str, Any]) -> dict:
    """Answer the tool. Returns entries, oldest first, or an error."""
    if "logbook" not in hass.config.components:
        return {"error": NOT_RECORDED}
    period = _period(args)
    if period is None:
        return {"error": BAD_PERIOD}
    entities = _entities(hass, args)
    if isinstance(entities, str):
        return {"error": entities}
    start, end = period
    exposed = set(_exposed(hass))
    # Asked about no entities, the logbook would answer for all of them.
    fetched = await _fetch(hass, entities, start, end) if entities else []
    found = [entry for entry in fetched if entry.get("entity_id") in entities]
    entries = []
    for entry in found[-MAX_ENTRIES:]:
        when = dt_util.parse_datetime(str(entry.get("when")))
        line = {
            "when": dt_util.as_local(when).isoformat(timespec="seconds")
            if when
            else None,
            "name": entry.get("name"),
            "change": entry.get("state") or entry.get("message"),
        }
        if cause := await _cause(hass, entry, exposed):
            line["cause"] = cause
        entries.append(line)
    result: dict[str, Any] = {
        "from": dt_util.as_local(start).isoformat(timespec="seconds"),
        "to": dt_util.as_local(end).isoformat(timespec="seconds"),
        "entries": entries,
    }
    if len(found) > MAX_ENTRIES:
        result["older_entries_left_out"] = len(found) - MAX_ENTRIES
    return result
