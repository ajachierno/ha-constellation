"""Keeps voice control away from locks, alarms and garage doors.

Checked before every tool call while the owner has protected devices switched
off. It works from what a call would really touch: entities are matched the way
Home Assistant matches them, and scripts, scenes, automations and groups are
followed to whatever they act on. Anything that can't be worked out is refused.
"""

from __future__ import annotations

import logging
from collections.abc import Iterable, Iterator
from dataclasses import dataclass, field
from typing import Any

from homeassistant.components import automation, script
from homeassistant.components.notify.legacy import NOTIFY_SERVICES
from homeassistant.components.script.llm import ScriptTool
from homeassistant.const import (
    ATTR_AREA_ID,
    ATTR_DEVICE_CLASS,
    ATTR_DEVICE_ID,
    ATTR_ENTITY_ID,
    ATTR_FLOOR_ID,
    ATTR_LABEL_ID,
    ENTITY_MATCH_ALL,
    ENTITY_MATCH_NONE,
    STATE_UNAVAILABLE,
    Platform,
)
from homeassistant.core import HomeAssistant, State, callback, valid_entity_id
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import intent, llm
from homeassistant.helpers.entity import entity_sources
from homeassistant.helpers.group import get_group_entities
from homeassistant.helpers.target import (
    TargetSelection,
    async_extract_referenced_entity_ids,
)
from homeassistant.helpers.template import Template, is_template_string

_LOGGER = logging.getLogger(__name__)

PROTECTED_DOMAINS = {"lock", "alarm_control_panel"}
PROTECTED_COVER_CLASSES = {"garage", "gate", "door"}
REFUSAL = "Locks, alarms and garage doors are switched off for voice control."
# For a call that is wrong or that the guard failed on, so the model doesn't
# blame a lock for its own mistake. Nothing runs in this case either.
UNCHECKED = "This request could not be checked, so it was not run."

# Some integrations release a door or change an alarm with a plain button, switch
# or select. These tables list the ones in Home Assistant 2026.10.4, by
# integration and entity domain. They can't be complete: anything not listed
# here looks like any other button or switch.

# Every entity of these counts.
PROTECTED_PLATFORMS = {
    ("axis", "switch"),  # Relays, which open the door on a door station.
    ("bosch_alarm", "switch"),  # Unlocks doors, and switches panel outputs.
    ("elkm1", "switch"),  # Outputs of the alarm panel.
    ("elmax", "switch"),  # Outputs of the alarm panel.
    ("envisalink", "switch"),  # Bypasses zones of the alarm.
    ("homematicip_cloud", "button"),  # Garage door and door opener buttons only.
    ("ring", "button"),  # Opens the door on an intercom, and nothing else.
    ("risco", "switch"),  # Bypasses zones of the alarm.
    ("satel_integra", "switch"),  # Outputs of the alarm panel.
    ("totalconnect", "button"),  # Bypasses zones of the alarm.
    ("unifi_access", "button"),  # Unlocks a door.
    ("unifi_access", "select"),  # Sets a rule that can keep a door unlocked.
    ("unifi_access", "switch"),  # Unlocks or locks every door in an emergency.
    ("wirelesstag", "switch"),  # Arms and disarms the sensors.
    ("yale_smart_alarm", "button"),  # Sets off the alarm.
}
# Of these, only entities with one of these translation keys count.
PROTECTED_TRANSLATION_KEYS: dict[tuple[str, str], set[str | None]] = {
    # Switches the automations of the alarm system on and off.
    ("abode", "switch"): {"automation"},
    # May open a gate, the integration doesn't say what it moves.
    ("blebox", "button"): {"open", "second_output"},
    # Sets off a smoke detector as a burglar alarm, or takes a door or window
    # contact out of the alarm.
    ("bosch_shc", "switch"): {"bypass", "intrusion_alarm"},
    # The relays have no key, the other buttons do.
    ("doorbird", "button"): {None},
    # Moves a gate or garage door. The plain impulse has no key.
    ("homee", "button"): {
        None,
        "briefly_open",
        "briefly_open_instance",
        "impulse_instance",
        "open_partial",
        "open_partial_instance",
        "permanently_open",
        "permanently_open_instance",
        "ventilate",
        "ventilate_instance",
    },
    # Opens a gate, or sets off an alarm.
    ("microbees", "button"): {"button_gate", "button_panic"},
    # Moves a gate or garage door, or arms zones of an alarm.
    ("overkiz", "select"): {
        "active_zones",
        "open_closed_partial",
        "open_closed_pedestrian",
    },
    # Picks a scene such as "home" or "disarm" on the recorder.
    ("reolink", "select"): {"scene_mode"},
    # Sends the car's garage door signal.
    ("tesla_fleet", "button"): {"homelink"},
    ("teslemetry", "button"): {"homelink"},
    ("tessie", "button"): {"trigger_homelink"},
    # Picks what the alarm watches.
    ("unifiprotect", "select"): {"nvr_arm_profile"},
    # Relay outputs, which can drive a door or a gate.
    ("unifiprotect", "switch"): {"relay_output"},
}
# These have no translation key, but their unique id ends in one of these.
PROTECTED_UNIQUE_ID_ENDINGS = {
    # "Toggle", which moves a garage door that only knows one command.
    ("overkiz", "button"): ("-cycle",),
    # Arms and disarms an alarm that reports no state.
    ("overkiz", "switch"): ("-StatelessAlarmController",),
}

# The assistant whose exposed entities a call may use.
ASSISTANT = "conversation"

# Home Assistant's own tools that only read, and the module each has to come
# from. Another integration can give its tool the same name.
READ_ONLY_TOOLS = {
    "homeassistant__GetLiveContext": "homeassistant.components.homeassistant.llm",
    "llm__GetDateTime": "homeassistant.components.llm.llm",
}
TARGET_ARGS = {"name", "area", "floor", "domain", "device_class"}

INTENT_SCRIPT_MODULE = "homeassistant.components.intent_script"

# Intents with a handler of their own that only ever act on one domain. Most
# others share Home Assistant's service intent handler, which says what it
# matches.
SINGLE_DOMAIN_INTENTS = {
    "HassClimateSetTemperature": "climate",
    "HassHumidifierMode": "humidifier",
    "HassHumidifierSetpoint": "humidifier",
    "HassListAddItem": "todo",
    "HassListCompleteItem": "todo",
    "HassListRemoveItem": "todo",
    "HassMediaSearchAndPlay": "media_player",
    "HassSetVolumeRelative": "media_player",
    "HassVacuumCleanArea": "vacuum",
}

# Intents that act on no entity the guard could match, and the module each
# handler has to come from: the owner can replace any intent with their own.
# Read in Home Assistant 2026.10.4. None of these can call an action on a lock,
# an alarm panel or a cover.
_TIMERS = "homeassistant.components.intent.timers"
_SHOPPING_LIST = "homeassistant.components.shopping_list.intent"
UNTARGETED_INTENTS = {
    # Only calls assist_satellite.announce, on satellites.
    "HassBroadcast": "homeassistant.components.assist_satellite.intent",
    # Only removes timers. Skips the ones that carry a command.
    "HassCancelAllTimers": _TIMERS,
    # Only removes a timer. Skips the ones that carry a command.
    "HassCancelTimer": _TIMERS,
    # Only changes a timer's time. Skips the ones that carry a command.
    "HassDecreaseTimer": _TIMERS,
    # Only reads the state of a weather entity.
    "HassGetWeather": "homeassistant.components.weather.intent",
    # Only changes a timer's time. Skips the ones that carry a command.
    "HassIncreaseTimer": _TIMERS,
    # Only pauses a timer. Skips the ones that carry a command.
    "HassPauseTimer": _TIMERS,
    # Only edits the shopping list.
    "HassShoppingListAddItem": _SHOPPING_LIST,
    # Only edits the shopping list.
    "HassShoppingListCompleteItem": _SHOPPING_LIST,
    # Only reads the shopping list.
    "HassShoppingListLastItems": _SHOPPING_LIST,
    # Only notifies the device it runs on, unless it is given a command. That
    # case can do anything a sentence can, and is refused below.
    "HassStartTimer": _TIMERS,
    # Only reads timers.
    "HassTimerStatus": _TIMERS,
    # Only resumes a timer. Skips the ones that carry a command.
    "HassUnpauseTimer": _TIMERS,
}
# The same for tools that aren't intents.
UNTARGETED_TOOLS = {
    # Only calls media_player.play_media, on one media player.
    "media_player__play_media": "homeassistant.components.media_player.llm",
}
# What a timer says to Home Assistant when it ends, such as "unlock the door".
TIMER_COMMAND = "conversation_command"

# Media types that some smart speakers take as an instruction to their own
# assistant: the Alexa Media Player integration runs "custom" as a spoken
# sentence, and the others start something made in the Alexa app.
MEDIA_TYPE = "media_content_type"
# All the fields of play_media that say what to play. A whole "media" field
# holds a type as well.
MEDIA_FIELDS = {"media", "media_content_id", MEDIA_TYPE}
RELAY_MEDIA_TYPES = {"custom", "routine", "sequence", "skill"}

# A script may only use actions the guard knows. Hundreds of integrations bring
# their own, and some of those open a door without naming it: they pass on a
# command, write to a bus, or run a program. So the lists below say what is
# fine, and an action from anywhere else is refused.

# Domains whose actions only ever act on entities of that same domain, or on
# the ones named in their fields.
ENTITY_DOMAINS = (
    {platform.value for platform in Platform}
    | {
        "automation",
        "counter",
        "input_boolean",
        "input_button",
        "input_datetime",
        "input_number",
        "input_select",
        "input_text",
        "schedule",
        "script",
        "timer",
    }
) - {
    # These take instructions in words, and may have tools of their own.
    "ai_task",
    "conversation",
    # These send raw codes, which also open garage doors.
    "infrared",
    "radio_frequency",
    # No action of these is fine, with or without a target.
    *PROTECTED_DOMAINS,
}

# These act on entities of any domain, so every entity they name counts.
UNDERSTOOD_ACTION_DOMAINS = ENTITY_DOMAINS | {"group", "homeassistant"}

# Also acceptable: these reach no device and pass nothing on.
ACCEPTED_ACTION_DOMAINS = {
    "frontend",  # Only changes the theme of the dashboards.
    "logbook",  # Only adds a line to the logbook.
    "logger",  # Only changes how much is logged.
    "persistent_notification",  # Only shows a message in Home Assistant.
    "recorder",  # Only manages the history database.
    "shopping_list",  # Only edits the shopping list.
    "system_log",  # Only writes to or clears the log.
}
# The same for steps made with the device picker, by domain and type.
ACCEPTED_DEVICE_ACTIONS = {
    # Sends a message to a phone, the same as notify.mobile_app_<name>.
    ("mobile_app", "notify"),
}

# Actions that aren't fine, although the rest of their domain is.
OPAQUE_ACTIONS = {
    # Hands the talking to another assistant, with instructions of its own.
    "assist_satellite.start_conversation",
    # Sends infrared or radio codes, which also open garage doors.
    "remote.send_command",
}
# What can be behind notify.<name> that does more than deliver a message.
OPAQUE_NOTIFIERS = {
    "aws",  # Runs a function or puts the message on a queue.
    "command_line",  # Runs a command with the message as its input.
    "google_assistant_sdk",  # Speaks to Google Assistant.
    "homematic",  # Writes a device value.
    "joaoapps_join",  # Sends commands to a phone.
    "llamalab_automate",  # Starts a flow on a phone.
    "rest",  # Sends a web request.
}
# The same for notify entities, by the integration they come from.
OPAQUE_NOTIFY_PLATFORMS = {
    "knx",  # Writes the message to a group address.
    "mqtt",  # Publishes the message to a topic.
}

# Actions in the script domain that aren't the name of a script.
SCRIPT_ACTIONS = {"reload", "toggle", "turn_off", "turn_on"}

TARGET_FIELDS = {
    ATTR_AREA_ID,
    ATTR_DEVICE_ID,
    ATTR_ENTITY_ID,
    ATTR_FLOOR_ID,
    ATTR_LABEL_ID,
}
# Not targets by name, but they still decide which entities are touched.
ENTITY_LIST_FIELDS = {"target", "entities", "snapshot_entities", "add_entities"}

# Script steps that don't operate anything by themselves.
PASSIVE_STEPS = {
    cv.SCRIPT_ACTION_CHECK_CONDITION,
    cv.SCRIPT_ACTION_DELAY,
    cv.SCRIPT_ACTION_FIRE_EVENT,
    cv.SCRIPT_ACTION_SET_CONVERSATION_RESPONSE,
    cv.SCRIPT_ACTION_STOP,
    cv.SCRIPT_ACTION_VARIABLES,
    cv.SCRIPT_ACTION_WAIT_FOR_TRIGGER,
    cv.SCRIPT_ACTION_WAIT_TEMPLATE,
}


class _CannotWorkOutError(Exception):
    """What something refers to can't be fully worked out."""


class _NothingToMatchError(Exception):
    """The arguments of a call don't say what it is for."""


@dataclass
class _References:
    """What one step refers to, or a whole script or automation."""

    entity_ids: set[str] = field(default_factory=set)
    device_ids: set[str] = field(default_factory=set)
    area_ids: set[str] = field(default_factory=set)
    floor_ids: set[str] = field(default_factory=set)
    label_ids: set[str] = field(default_factory=set)
    # Set if only entities of this domain are touched in the places and devices.
    domain: str | None = None

    def add(self, target_field: str, ids: Iterable[str]) -> None:
        """Add ids found in one of the target fields."""
        # Every target field has a set named after it: entity_id, entity_ids.
        getattr(self, f"{target_field}s").update(ids)

    def discard(self, other: _References) -> None:
        """Drop everything that the other one refers to as well."""
        for target_field in TARGET_FIELDS:
            name = f"{target_field}s"
            getattr(self, name).difference_update(getattr(other, name))


@callback
def is_protected(hass: HomeAssistant, entity_id: str) -> bool:
    """Return True for anything on the device of a lock, alarm or garage door.

    That covers a lock, an alarm panel, and a garage, gate or door cover, and
    also a button on the same device, which may well unlock the door.
    """
    entity_id = entity_id.strip().lower()
    if _is_protected_itself(hass, entity_id):
        return True
    registry = er.async_get(hass)
    entry = registry.async_get(entity_id)
    if entry is None or entry.device_id is None:
        return False
    return any(
        _is_protected_itself(hass, other.entity_id)
        for other in er.async_entries_for_device(
            registry, entry.device_id, include_disabled_entities=True
        )
    )


def _is_protected_itself(hass: HomeAssistant, entity_id: str) -> bool:
    """Return True for a lock, an alarm panel, or a garage, gate or door cover.

    Also for the buttons, switches and selects that do the work of one.
    """
    domain = entity_id.partition(".")[0]
    if domain in PROTECTED_DOMAINS or _is_listed(hass, entity_id):
        return True
    if domain != "cover":
        return False
    return not PROTECTED_COVER_CLASSES.isdisjoint(_cover_classes(hass, entity_id))


def _is_listed(hass: HomeAssistant, entity_id: str) -> bool:
    """Return True for an entity that one of the tables at the top describes."""
    key = (_platform(hass, entity_id), entity_id.partition(".")[0])
    if key in PROTECTED_PLATFORMS:
        return True
    translation_keys = PROTECTED_TRANSLATION_KEYS.get(key, set())
    endings = PROTECTED_UNIQUE_ID_ENDINGS.get(key, ())
    if (entry := er.async_get(hass).async_get(entity_id)) is None:
        # Nothing to tell it apart by, so the whole integration counts.
        return bool(translation_keys or endings)
    return entry.translation_key in translation_keys or str(entry.unique_id).endswith(
        tuple(endings)
    )


def _platform(hass: HomeAssistant, entity_id: str) -> str | None:
    """Return the integration that an entity comes from."""
    if entry := er.async_get(hass).async_get(entity_id):
        return entry.platform
    # Entities without a unique id aren't in the registry.
    source = entity_sources(hass).get(entity_id)
    return source["domain"] if source else None


def _cover_classes(hass: HomeAssistant, entity_id: str) -> set[str]:
    """Return every device class a cover is known by.

    The class can come from the integration, from the owner, or both. Any one
    of them saying it's a garage door is enough.
    """
    classes = set()
    if state := hass.states.get(entity_id):
        classes.add(state.attributes.get(ATTR_DEVICE_CLASS))
    if entry := er.async_get(hass).async_get(entity_id):
        classes |= {entry.device_class, entry.original_device_class}
    return classes - {None}


@callback
def reaches_protected(hass: HomeAssistant, entity_id: str) -> bool:
    """Return True if using this entity could operate a protected one.

    Scripts, scenes, automations and groups are followed to the entities they
    refer to. When that can't be worked out, the answer is True.
    """
    try:
        return _reaches(hass, entity_id, set())
    except Exception as err:
        _LOGGER.warning(
            "Treating an entity as protected, checking it failed: %s",
            type(err).__name__,
        )
        return True


async def refusal_for(
    hass: HomeAssistant,
    llm_context: llm.LLMContext,
    tool: llm.Tool,
    tool_args: dict[str, Any],
) -> str | None:
    """Return why this tool call is refused, or None if it may run.

    REFUSAL means it reaches a protected device, or that this can't be ruled
    out. UNCHECKED means the call itself is wrong, or the check failed.

    Only for use while the owner has not allowed protected devices. Never
    raises: a call that can't be checked is refused.
    """
    try:
        return None if _is_allowed(hass, llm_context, tool, tool_args) else REFUSAL
    except Exception as err:
        _LOGGER.warning(
            "Refused a tool call that could not be checked: %s in %s",
            type(err).__name__,
            getattr(tool, "name", "an unnamed tool"),
        )
        return UNCHECKED


def _is_allowed(
    hass: HomeAssistant,
    llm_context: llm.LLMContext,
    tool: llm.Tool,
    tool_args: dict[str, Any],
) -> bool:
    if llm_context.assistant != ASSISTANT:
        # The call would match another assistant's exposed entities.
        return False

    while type(tool) is llm.NamespacedTool:
        tool = tool.tool

    if type(tool) is ScriptTool:
        return not any(
            _reaches(hass, entity_id, set()) for entity_id in _tool_scripts(hass, tool)
        )

    # The tool looks its handler up when it runs, so the one registered now is
    # the one that counts.
    handler = None
    if type(tool) is llm.IntentTool:
        handler = _intent_handler(hass, tool.intent_type)
        if handler is None or _module(handler) == INTENT_SCRIPT_MODULE:
            # An intent script does whatever its owner wrote, even under the
            # name of an intent that Home Assistant marks as read-only.
            return False

    if (
        READ_ONLY_TOOLS.get(tool.name) == _module(tool)
        or tool.annotations.read_only is True
    ):
        # Telling whether the door is locked doesn't operate it. The annotation
        # is taken at its word: it is set in the code of an integration the
        # owner installed, which could reach the lock without any tool. The
        # model has no say in it. A name proves less, so that needs the module.
        return True

    # Home Assistant drops blank values before it matches, so do the same.
    args = {
        key: value
        for key, value in tool_args.items()
        if not intent.is_blank_slot_value(value)
    }
    if _is_untargeted(tool, handler):
        if TIMER_COMMAND in args or _is_relay_type(args.get(MEDIA_TYPE)):
            return False
        if not TARGET_ARGS & args.keys():
            return True
        # A timer's name isn't an entity, but refuse one that sounds like it.
        constraints = _plain_constraints(args)
    elif handler is not None:
        constraints = _intent_constraints(tool.intent_type, handler, args)
    else:
        return False

    if constraints is None:
        return False
    if not constraints.has_constraints:
        raise _NothingToMatchError
    result = intent.async_match_targets(hass, constraints)
    # No match is fine: the call fails in Home Assistant for the same reason,
    # and the model gets to hear why.
    return not any(_reaches(hass, state.entity_id, set()) for state in result.states)


def _module(obj: object) -> str:
    return type(obj).__module__


def _intent_handler(
    hass: HomeAssistant, intent_type: str
) -> intent.IntentHandler | None:
    return next(
        (
            handler
            for handler in intent.async_get(hass)
            if handler.intent_type == intent_type
        ),
        None,
    )


def _is_untargeted(tool: llm.Tool, handler: intent.IntentHandler | None) -> bool:
    """Return True for Home Assistant's own tools on the two lists above."""
    if handler is not None:
        return UNTARGETED_INTENTS.get(handler.intent_type) == _module(handler)
    return UNTARGETED_TOOLS.get(tool.name) == _module(tool)


def _is_relay_type(media_type: Any) -> bool:
    return str(media_type).strip().lower() in RELAY_MEDIA_TYPES


def _tool_scripts(hass: HomeAssistant, tool: ScriptTool) -> set[str]:
    """Return the script a script tool is named after and the one it runs.

    They are the same script, unless it was renamed since the tool was made.
    """
    return {
        f"script.{tool.name.removeprefix('script__')}",
        _script_entity_id(hass, tool._action),
    }


def _script_entity_id(hass: HomeAssistant, action: str) -> str:
    """Return the entity behind script.<action>, which survives a rename."""
    registry = er.async_get(hass)
    return (
        registry.async_get_entity_id(script.DOMAIN, script.DOMAIN, action)
        or f"script.{action}"
    )


# Matching the targets of a call


def _plain_constraints(args: dict[str, Any]) -> intent.MatchTargetsConstraints:
    """Match the target arguments as they are, in every domain."""
    lists = {
        key: {item.strip().lower() for item in cv.ensure_list(args[key])}
        for key in ("domain", "device_class")
        if key in args
    }
    return intent.MatchTargetsConstraints(
        name=args.get("name"),
        area_name=args.get("area"),
        floor_name=args.get("floor"),
        domains=lists.get("domain"),
        device_classes=lists.get("device_class"),
        assistant=ASSISTANT,
        allow_duplicate_names=True,
    )


def _intent_constraints(
    intent_type: str, handler: intent.IntentHandler, args: dict[str, Any]
) -> intent.MatchTargetsConstraints | None:
    """Return what the intent would match, or None if that isn't known.

    This follows DynamicServiceIntentHandler.async_handle, but leaves out the
    limits on features, states and duplicate names. It can match more than the
    real call does, never less.
    """
    module = _module(handler)

    # The handler's own validation, so lists and names end up as it sees them.
    slots = handler.async_validate_slots(
        {key: {"value": value} for key, value in args.items()}
    )
    values = {key: slot["value"] for key, slot in slots.items()}

    if domain := SINGLE_DOMAIN_INTENTS.get(intent_type):
        if module != f"homeassistant.components.{domain}.intent":
            return None
        return intent.MatchTargetsConstraints(
            name=values.get("name"),
            domains={domain},
            assistant=ASSISTANT,
            allow_duplicate_names=True,
        )

    if not isinstance(
        handler, intent.DynamicServiceIntentHandler
    ) or not module.startswith("homeassistant."):
        return None
    if (
        isinstance(handler, intent.ServiceIntentHandler)
        and handler.domain != "homeassistant"
        and handler.required_domains != {handler.domain}
    ):
        # It hands the entity to an action of some other integration.
        return None

    name = values.get("name")
    return intent.MatchTargetsConstraints(
        name=None if name == "all" else name,
        area_name=values.get("area"),
        floor_name=values.get("floor"),
        domains=set(values["domain"])
        if "domain" in values
        else handler.required_domains,
        device_classes=set(values["device_class"])
        if "device_class" in values
        else None,
        assistant=ASSISTANT,
        allow_duplicate_names=True,
    )


# Following references


def _reaches(hass: HomeAssistant, entity_id: str, seen: set[str]) -> bool:
    entity_id = entity_id.strip().lower()
    if is_protected(hass, entity_id):
        return True
    if (
        entity_id.startswith("notify.")
        and _platform(hass, entity_id) in OPAQUE_NOTIFY_PLATFORMS
    ):
        return True
    if entity_id in seen:
        # Already being followed further up, so it adds nothing new here.
        return False
    seen.add(entity_id)
    try:
        references = _referenced_by(hass, entity_id)
    except _CannotWorkOutError:
        return True
    return any(_reaches(hass, reference, seen) for reference in references)


def _referenced_by(hass: HomeAssistant, entity_id: str) -> set[str]:
    """Return the entities that using this entity would act on."""
    state = hass.states.get(entity_id)
    domain = entity_id.partition(".")[0]

    if domain in ("script", "automation", "scene"):
        if state is None or state.state == STATE_UNAVAILABLE:
            raise _CannotWorkOutError
        if domain == "scene":
            # Scenes from other integrations often don't list their entities.
            if not (members := _listed_entities(hass, state)):
                raise _CannotWorkOutError
            return members
        return _referenced_by_actions(hass, entity_id)

    members = _listed_entities(hass, state)
    if group := get_group_entities(hass).get(entity_id):
        members |= _resolve_entities(hass, group.group.member_entity_ids)
    if domain == "group" and not members:
        raise _CannotWorkOutError
    if (
        domain == "cover"
        and (state is None or state.state == STATE_UNAVAILABLE)
        and not _cover_classes(hass, entity_id)
    ):
        # Missing, or a cover group that hides its members while it's away.
        # Either way there's no telling if it's a garage door.
        raise _CannotWorkOutError
    return members


def _listed_entities(hass: HomeAssistant, state: State | None) -> set[str]:
    """Return the members that a scene or group lists in its state."""
    listed = state.attributes.get(ATTR_ENTITY_ID) if state else None
    # Scenes use a list here and groups a tuple.
    return _resolve_entities(
        hass, [listed] if isinstance(listed, str) else listed or ()
    )


def _resolve_entities(hass: HomeAssistant, ids: Iterable[Any]) -> set[str]:
    """Turn entity ids and entity registry ids into entity ids."""
    registry = er.async_get(hass)
    resolved = set()
    for entity_id in ids:
        if not isinstance(entity_id, str):
            raise _CannotWorkOutError
        found = er.async_resolve_entity_id(registry, entity_id.strip().lower())
        if found is None:
            raise _CannotWorkOutError
        resolved.add(found)
    return resolved


def _referenced_by_actions(hass: HomeAssistant, entity_id: str) -> set[str]:
    """Return the entities a script or automation refers to."""
    # Home Assistant's own lists also cover conditions and triggers, but they
    # skip templates, inline scenes and direct script calls. Those come from
    # reading the actions.
    if entity_id.startswith("script."):
        entity = hass.data[script.DOMAIN].get_entity(entity_id)
        if entity is None:
            raise _CannotWorkOutError
        actions = entity.script.sequence
        listed = _References(
            entity_ids=set(script.entities_in_script(hass, entity_id)),
            device_ids=set(script.devices_in_script(hass, entity_id)),
            area_ids=set(script.areas_in_script(hass, entity_id)),
            floor_ids=set(script.floors_in_script(hass, entity_id)),
            label_ids=set(script.labels_in_script(hass, entity_id)),
        )
    else:
        entity = hass.data[automation.DATA_COMPONENT].get_entity(entity_id)
        if entity is None:
            raise _CannotWorkOutError
        actions = entity.action_script.sequence
        listed = _References(
            entity_ids=set(automation.entities_in_automation(hass, entity_id)),
            device_ids=set(automation.devices_in_automation(hass, entity_id)),
            area_ids=set(automation.areas_in_automation(hass, entity_id)),
            floor_ids=set(automation.floors_in_automation(hass, entity_id)),
            label_ids=set(automation.labels_in_automation(hass, entity_id)),
        )
    # These lists hold a comma-separated string or "all" as one item. Reading
    # the actions takes both apart, and knows which domain "all" is limited to.
    listed.entity_ids = {
        item for entity in listed.entity_ids for item in _split_ids(entity)
    } - {ENTITY_MATCH_ALL}

    entity_ids: set[str] = set()
    for step in _steps(actions):
        references = _read_step(hass, step)
        entity_ids |= _expand(hass, references)
        # The lists don't say which action a place belongs to, so what is left
        # in them at the end counts for every domain.
        listed.discard(references)
    return entity_ids | _expand(hass, listed)


def _expand(hass: HomeAssistant, references: _References) -> set[str]:
    """Return every entity the references stand for.

    An action such as light.turn_on only touches the lights in an area or on a
    device. Entities that are named themselves always count.
    """
    entity_ids: set[str] = set()
    selected = async_extract_referenced_entity_ids(
        hass,
        TargetSelection(
            {
                ATTR_DEVICE_ID: list(references.device_ids),
                ATTR_AREA_ID: list(references.area_ids),
                ATTR_FLOOR_ID: list(references.floor_ids),
                ATTR_LABEL_ID: list(references.label_ids),
            }
        ),
        primary_entities_only=False,
    )
    if (
        selected.missing_devices
        or selected.missing_areas
        or selected.missing_floors
        or selected.missing_labels
    ):
        raise _CannotWorkOutError
    entity_ids |= selected.indirectly_referenced

    # Hidden and disabled entities are left out above, but an action on the
    # device can still operate them.
    registry = er.async_get(hass)
    for device_id in selected.referenced_devices:
        entity_ids |= {
            entry.entity_id
            for entry in er.async_entries_for_device(
                registry, device_id, include_disabled_entities=True
            )
        }
    areas = ar.async_get(hass)
    for area_id in selected.referenced_areas:
        if areas.async_get_area(area_id) is None:
            raise _CannotWorkOutError
        entity_ids |= {
            entry.entity_id for entry in er.async_entries_for_area(registry, area_id)
        }
    for label_id in references.label_ids:
        entity_ids |= {
            entry.entity_id for entry in er.async_entries_for_label(registry, label_id)
        }
    if references.domain:
        entity_ids = {
            entity_id
            for entity_id in entity_ids
            if entity_id.partition(".")[0] == references.domain
        }
    return entity_ids | _resolve_entities(hass, references.entity_ids)


# Reading the actions of a script or automation


def _steps(sequence: Iterable[dict[str, Any]]) -> Iterator[dict[str, Any]]:
    """Yield every step that isn't a block, with blocks opened up.

    Disabled steps count too: a template can switch them on.
    """
    for step in sequence:
        kind = _step_kind(step)
        if kind == cv.SCRIPT_ACTION_CHOOSE:
            for choice in step["choose"]:
                yield from _steps(choice["sequence"])
            yield from _steps(step.get("default") or [])
        elif kind == cv.SCRIPT_ACTION_IF:
            yield from _steps(step["then"])
            yield from _steps(step.get("else") or [])
        elif kind == cv.SCRIPT_ACTION_REPEAT:
            yield from _steps(step["repeat"]["sequence"])
        elif kind == cv.SCRIPT_ACTION_PARALLEL:
            for branch in step["parallel"]:
                yield from _steps(branch["sequence"])
        elif kind == cv.SCRIPT_ACTION_SEQUENCE:
            yield from _steps(step["sequence"])
        else:
            yield step


def _step_kind(step: dict[str, Any]) -> str:
    try:
        return cv.determine_script_action(step)
    except ValueError as err:
        raise _CannotWorkOutError from err


def _read_step(hass: HomeAssistant, step: dict[str, Any]) -> _References:
    """Return what one step refers to."""
    kind = _step_kind(step)
    if kind == cv.SCRIPT_ACTION_CALL_SERVICE:
        return _read_action(hass, step)
    references = _References()
    if kind == cv.SCRIPT_ACTION_DEVICE_AUTOMATION:
        domain = str(step.get("domain"))
        if (
            domain not in UNDERSTOOD_ACTION_DOMAINS
            and (domain, step.get("type")) not in ACCEPTED_DEVICE_ACTIONS
        ):
            raise _CannotWorkOutError
        _read_fields(hass, step, domain, references)
    elif kind == cv.SCRIPT_ACTION_ACTIVATE_SCENE:
        references.entity_ids.add(step["scene"])
    elif kind not in PASSIVE_STEPS:
        raise _CannotWorkOutError
    return references


def _read_action(hass: HomeAssistant, step: dict[str, Any]) -> _References:
    """Return what a step that calls an action refers to."""
    name = step.get("action") or step.get("service") or step.get("service_template")
    if not isinstance(name, str) or is_template_string(name):
        raise _CannotWorkOutError
    name = name.strip().lower()
    domain, _, action = name.partition(".")
    if (
        domain not in UNDERSTOOD_ACTION_DOMAINS | ACCEPTED_ACTION_DOMAINS
        or name in OPAQUE_ACTIONS
        or (domain == "notify" and _is_opaque_notifier(hass, action))
    ):
        raise _CannotWorkOutError
    references = _References(domain=domain if domain in ENTITY_DOMAINS else None)
    if domain == script.DOMAIN and action not in SCRIPT_ACTIONS:
        references.entity_ids.add(_script_entity_id(hass, action))

    for part in (
        {ATTR_ENTITY_ID: step.get(ATTR_ENTITY_ID)},
        step.get("target"),
        step.get("data"),
        step.get("data_template"),
    ):
        if part is None:
            continue
        if not isinstance(part, dict):
            # A template for the whole part can name any entity.
            raise _CannotWorkOutError
        _read_fields(hass, part, domain, references)
    return references


def _is_opaque_notifier(
    hass: HomeAssistant, action: str, seen: frozenset[str] = frozenset()
) -> bool:
    """Return True if notify.<action> does more than deliver a message."""
    if action in seen:
        return False
    seen |= {action}
    for platform, notifiers in hass.data.get(NOTIFY_SERVICES, {}).items():
        for notifier in notifiers:
            if (
                action != notifier._service_name
                and action not in notifier.registered_targets
            ):
                continue
            if platform in OPAQUE_NOTIFIERS:
                return True
            if platform == "group" and any(
                _is_opaque_notifier(hass, member["action"], seen)
                for member in notifier.entities
            ):
                return True
    return False


def _read_fields(
    hass: HomeAssistant, value: Any, domain: str, references: _References
) -> None:
    """Add what the fields of an action refer to, at any depth."""
    if isinstance(value, dict):
        for key, item in value.items():
            if _has_template(key):
                raise _CannotWorkOutError
            if key in TARGET_FIELDS | ENTITY_LIST_FIELDS and _has_template(item):
                raise _CannotWorkOutError
            if domain == "media_player" and key in MEDIA_FIELDS and _has_template(item):
                # The model may be able to fill it in.
                raise _CannotWorkOutError
            if key == MEDIA_TYPE and _is_relay_type(item):
                raise _CannotWorkOutError
            if key in TARGET_FIELDS:
                references.add(key, _target_ids(hass, key, item, domain))
            else:
                _read_fields(hass, key, domain, references)
                _read_fields(hass, item, domain, references)
    elif isinstance(value, (list, tuple, set)):
        for item in value:
            _read_fields(hass, item, domain, references)
    elif isinstance(value, str):
        # An entity named in any other field, such as the ones in a scene.
        references.entity_ids |= {
            item
            for item in _split_ids(value)
            if valid_entity_id(item) and (hass.states.get(item) or _is_guarded(item))
        }


def _is_guarded(entity_id: str) -> bool:
    """Return True for entities that matter even when they don't exist yet."""
    return entity_id.partition(".")[0] in PROTECTED_DOMAINS | {"cover"}


def _target_ids(hass: HomeAssistant, key: str, value: Any, domain: str) -> set[str]:
    """Return the ids in a target field."""
    ids: set[str] = set()
    for item in cv.ensure_list(value):
        if not isinstance(item, str):
            raise _CannotWorkOutError
        # Only entity ids may be written as "light.a, light.b".
        ids.update(_split_ids(item) if key == ATTR_ENTITY_ID else {item})
    ids.discard(ENTITY_MATCH_NONE)
    if key == ATTR_ENTITY_ID and ENTITY_MATCH_ALL in ids:
        ids.remove(ENTITY_MATCH_ALL)
        ids.update(
            hass.states.async_entity_ids(domain if domain in ENTITY_DOMAINS else None)
        )
    return ids


def _split_ids(value: str) -> set[str]:
    return {item.strip().lower() for item in value.split(",") if item.strip()}


def _has_template(value: Any) -> bool:
    if isinstance(value, dict):
        return any(_has_template(key) or _has_template(value[key]) for key in value)
    if isinstance(value, (list, tuple, set)):
        return any(_has_template(item) for item in value)
    return isinstance(value, Template) or (
        isinstance(value, str) and is_template_string(value)
    )
