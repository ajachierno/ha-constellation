"""Setup, options, and replacing the key."""

from __future__ import annotations

import logging
import math
from collections.abc import Mapping
from typing import Any

import voluptuous as vol
from homeassistant.components.http import current_request
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.const import CONF_API_KEY
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.selector import (
    BooleanSelector,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
    TextSelectorConfig,
    TextSelectorType,
)
from yarl import URL

from .const import (
    CONF_ADMIN_ONLY,
    CONF_ALLOW_PROTECTED,
    CONF_DAILY_MIN,
    CONF_HISTORY,
    CONF_HOUSE_CONTROL,
    CONF_MAX_CALL_MIN,
    CONF_MODEL,
    CONF_PROMPT,
    CONF_SILENCE_S,
    CONF_SPHERE,
    CONF_VOICE,
    CONF_WEB_SEARCH,
    DEFAULT_OPTIONS,
    DOMAIN,
    MODELS,
    SPHERES,
    VOICES,
)
from .realtime import RealtimeError, validate_key

_LOGGER = logging.getLogger(__name__)

MICROPHONE_HELP = "https://github.com/ajachierno/ha-constellation#microphone"

# Shown above the setup form to someone who opened Home Assistant over plain
# http, where no browser lets the card use the microphone.
_PLAIN_HTTP_NOTE = (
    "**The microphone will not work at the address you are using now.** "
    "Browsers only let a page use the microphone over https, and you opened "
    "Home Assistant over plain http. You can finish the setup here. To make "
    f"calls, open Home Assistant at an https address: [how to get one]"
    f"({MICROPHONE_HELP}).\n\n"
)
_OWN_MACHINE = {"localhost", "127.0.0.1", "::1"}


def _plain_http() -> bool:
    """Whether the browser filling in the form reached Home Assistant over http.

    Taken from what the browser says of its own address, as a proxy can hide
    it from the request. Without that, nothing is said.
    """
    request = current_request.get()
    if request is None:
        return False
    address = request.headers.get("Origin") or request.headers.get("Referer")
    if not address:
        return False
    try:
        url = URL(address)
    except ValueError:
        return False
    host = url.host or ""
    return (
        url.scheme == "http"
        and host not in _OWN_MACHINE
        and not host.endswith(".localhost")
    )


_KEY_SCHEMA = vol.Schema(
    {
        vol.Required(CONF_API_KEY): TextSelector(
            TextSelectorConfig(type=TextSelectorType.PASSWORD)
        )
    }
)

# Not kept: it only stands for having read what leaves the network.
CONF_UNDERSTOOD = "understood"

# Setup also asks for a tick under the list of what is sent, and where.
_SETUP_SCHEMA = _KEY_SCHEMA.extend(
    {vol.Required(CONF_UNDERSTOOD, default=False): BooleanSelector()}
)

# What the form says for each code of RealtimeError. Any other is a problem on
# the way to OpenRouter.
_FORM_ERRORS = {"key_rejected": "invalid_auth", "busy": "busy"}

_NUMBERS = (CONF_MAX_CALL_MIN, CONF_SILENCE_S, CONF_DAILY_MIN)


async def _key_error(hass: HomeAssistant, key: str) -> str | None:
    """Return the form error for a key, or None if OpenRouter accepts it."""
    try:
        await validate_key(async_get_clientsession(hass), key)
    except RealtimeError as err:
        return _FORM_ERRORS.get(err.code, "cannot_connect")
    except Exception as err:
        # Such as a key with a line break in it, which cannot be sent. The
        # exception can quote the key, so only its type is logged.
        _LOGGER.warning("Could not check the OpenRouter key: %s", type(err).__name__)
        return "invalid_auth"
    return None


class ConstellationConfigFlow(ConfigFlow, domain=DOMAIN):
    """Take the OpenRouter key, at setup and whenever it has to be replaced."""

    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        """Return the options flow."""
        return ConstellationOptionsFlow()

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Set up the integration."""
        errors = {}
        if user_input is not None:
            key = user_input[CONF_API_KEY].strip()
            if not user_input[CONF_UNDERSTOOD]:
                # Before the key check, which is the first thing to be sent.
                errors[CONF_UNDERSTOOD] = "must_confirm"
            elif error := await _key_error(self.hass, key):
                errors["base"] = error
            else:
                return self.async_create_entry(
                    title="Constellation",
                    data={CONF_API_KEY: key},
                    options=dict(DEFAULT_OPTIONS),
                )
        return self.async_show_form(
            step_id="user",
            data_schema=_SETUP_SCHEMA,
            errors=errors,
            description_placeholders={
                "microphone": _PLAIN_HTTP_NOTE if _plain_http() else ""
            },
        )

    async def async_step_reauth(
        self, entry_data: Mapping[str, Any]
    ) -> ConfigFlowResult:
        """Start over with a new key."""
        return await self.async_step_reauth_confirm()

    async def async_step_reauth_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Replace a key that doesn't work."""
        return await self._replace_key(
            "reauth_confirm", self._get_reauth_entry(), user_input
        )

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Replace the key because the user wants to."""
        return await self._replace_key(
            "reconfigure", self._get_reconfigure_entry(), user_input
        )

    async def _replace_key(
        self, step_id: str, entry: ConfigEntry, user_input: dict[str, Any] | None
    ) -> ConfigFlowResult:
        """Ask for a new key and save it. The options stay as they are."""
        errors = {}
        if user_input is not None:
            key = user_input[CONF_API_KEY].strip()
            if error := await _key_error(self.hass, key):
                errors["base"] = error
            else:
                return self.async_update_reload_and_abort(
                    entry, data_updates={CONF_API_KEY: key}
                )
        return self.async_show_form(
            step_id=step_id, data_schema=_KEY_SCHEMA, errors=errors
        )


class ConstellationOptionsFlow(OptionsFlow):
    """Change how calls behave.

    Each call reads the options when it starts, except for the ones in access.py.
    """

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Show and save the options."""
        if user_input is not None:
            # The number boxes send floats. Round up, so that a fraction of a
            # minute never becomes 0, which means no daily limit.
            numbers = {name: math.ceil(user_input[name]) for name in _NUMBERS}
            return self.async_create_entry(data=user_input | numbers)
        current = DEFAULT_OPTIONS | self.config_entry.options
        return self.async_show_form(step_id="init", data_schema=_options(current))


def _options(current: Mapping[str, Any]) -> vol.Schema:
    """The options form, filled with the current values."""

    def required(name: str) -> vol.Required:
        return vol.Required(name, default=current[name])

    return vol.Schema(
        {
            required(CONF_MODEL): _dropdown(MODELS),
            required(CONF_VOICE): _dropdown(VOICES),
            # A suggested value, not a default: an emptied box is left out of
            # the input, and must stay empty.
            vol.Optional(
                CONF_PROMPT,
                default="",
                description={"suggested_value": current[CONF_PROMPT]},
            ): TextSelector(TextSelectorConfig(multiline=True)),
            required(CONF_HOUSE_CONTROL): BooleanSelector(),
            required(CONF_ALLOW_PROTECTED): BooleanSelector(),
            required(CONF_HISTORY): BooleanSelector(),
            required(CONF_WEB_SEARCH): BooleanSelector(),
            required(CONF_SPHERE): SelectSelector(
                SelectSelectorConfig(
                    options=SPHERES,
                    mode=SelectSelectorMode.DROPDOWN,
                    translation_key=CONF_SPHERE,
                )
            ),
            required(CONF_MAX_CALL_MIN): _number("minutes", 1, 30),
            required(CONF_SILENCE_S): _number("seconds", 30, 600),
            required(CONF_DAILY_MIN): _number("minutes", 0),
            required(CONF_ADMIN_ONLY): BooleanSelector(),
        }
    )


def _dropdown(options: list[str]) -> SelectSelector:
    return SelectSelector(
        SelectSelectorConfig(options=options, mode=SelectSelectorMode.DROPDOWN)
    )


def _number(unit: str, minimum: int, maximum: int | None = None) -> NumberSelector:
    config = NumberSelectorConfig(
        min=minimum, step=1, unit_of_measurement=unit, mode=NumberSelectorMode.BOX
    )
    if maximum is not None:
        config["max"] = maximum
    return NumberSelector(config)
