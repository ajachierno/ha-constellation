"""What the model can do with the house, through Home Assistant's Assist API."""

from __future__ import annotations

import json
import logging
from typing import TYPE_CHECKING, Any

import probatio
from homeassistant.auth.models import User
from homeassistant.const import CONF_API_KEY
from homeassistant.core import Context, HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import llm
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.json import json_dumps

from . import history, web
from .access import current_options, may_call
from .const import (
    CONF_ALLOW_PROTECTED,
    CONF_HISTORY,
    CONF_HOUSE_CONTROL,
    CONF_WEB_SEARCH,
    DOMAIN,
    NAMED_DEVICE_PROMPT,
)
from .guard import ASSISTANT, refusal_for

if TYPE_CHECKING:
    from . import ConstellationConfigEntry

_LOGGER = logging.getLogger(__name__)

# Not accepted by OpenAI at the top level of a tool's parameters.
_NOT_AT_TOP_LEVEL = {"oneOf", "anyOf", "allOf", "enum", "not"}


class HouseTools:
    """What the model can use during one call. Has no tools until it is loaded.

    The Assist API with house control on, and the web search with that on.
    """

    def __init__(
        self, hass: HomeAssistant, entry: ConstellationConfigEntry, user: User
    ) -> None:
        self.prompt = ""
        self.definitions: list[dict[str, Any]] = []
        self._hass = hass
        self._entry = entry
        self._user = user
        self._api: llm.APIInstance | None = None
        # One for the whole call: the guard has to see the same context that
        # the tools were made for.
        self._context = llm.LLMContext(
            platform=DOMAIN,
            context=Context(user_id=user.id),
            language=hass.config.language,
            assistant=ASSISTANT,
            device_id=None,
        )

    async def async_load(self) -> None:
        """Get the tools. Without them, a call is still good for a chat."""
        options = current_options(self._entry)
        if options[CONF_HOUSE_CONTROL]:
            await self._async_load_house(options[CONF_HISTORY])
        if options[CONF_WEB_SEARCH]:
            self.prompt = f"{self.prompt}\n\n{web.PROMPT}".strip()
            self.definitions.append(web.DEFINITION)

    async def _async_load_house(self, with_history: bool) -> None:
        try:
            api = await llm.async_get_api(self._hass, llm.LLM_API_ASSIST, self._context)
        except Exception as err:
            _LOGGER.warning(
                "This call can't control the house, Assist is not available: %s",
                type(err).__name__,
            )
            return
        self._api = api
        self.prompt = f"{api.api_prompt}\n\n{NAMED_DEVICE_PROMPT}"
        for tool in api.tools:
            try:
                self.definitions.append(_definition(tool, api))
            except Exception as err:
                _LOGGER.warning(
                    "Left out the tool %s, its parameters can't be described: %s",
                    tool.name,
                    type(err).__name__,
                )
        if with_history:
            self.prompt += f"\n\n{history.PROMPT}"
            self.definitions.append(history.DEFINITION)

    async def async_call(self, name: str, arguments: str) -> str:
        """Run a tool for the model. Returns its output, or an error, as JSON."""
        try:
            return json_dumps(await self._async_call(name, arguments))
        except (HomeAssistantError, probatio.Invalid) as err:
            error = str(err) or type(err).__name__
        except Exception as err:
            # Its text could quote the arguments, so only the type is logged.
            _LOGGER.error("The tool %s failed: %s", name, type(err).__name__)
            error = "The tool failed."
        return json_dumps({"error": error})

    async def _async_call(self, name: str, arguments: str) -> Any:
        tools = self._api.tools if self._api else []
        tool = next((tool for tool in tools if tool.name == name), None)
        if tool is None and name not in (history.TOOL_NAME, web.TOOL_NAME):
            return {"error": "There is no such tool."}
        try:
            args = json.loads(arguments or "{}")
        except ValueError:
            args = None
        if not isinstance(args, dict):
            return {"error": "The arguments have to be a JSON object."}

        options = current_options(self._entry)
        if name == web.TOOL_NAME:
            # Read at use, like history. It does not need house control.
            if not options[CONF_WEB_SEARCH]:
                return {"error": "Web search has been switched off."}
            if not may_call(self._entry, self._user):
                return {"error": "Only administrators can use this now."}
            return await web.async_search(
                async_get_clientsession(self._hass),
                self._entry.data[CONF_API_KEY],
                args,
            )
        if not options[CONF_HOUSE_CONTROL]:
            return {"error": "House control has been switched off."}
        if not may_call(self._entry, self._user):
            return {"error": "Only administrators can use this now."}
        if tool is None:
            # Read at use, so that turning history off also counts for a call
            # that is running.
            if not options[CONF_HISTORY]:
                return {"error": "History has been switched off."}
            return await history.async_get_history(self._hass, args)
        if not options[CONF_ALLOW_PROTECTED]:
            refusal = await refusal_for(self._hass, self._context, tool, args)
            if refusal is not None:
                return {"error": refusal}
        result = await self._api.async_call_tool(llm.ToolInput(name, args))
        return result.data


def _definition(tool: llm.Tool, api: llm.APIInstance) -> dict[str, Any]:
    """Describe a tool the way the Realtime API wants it."""
    parameters = probatio.to_openapi(
        tool.parameters,
        custom_serializer=api.custom_serializer,
        openapi_version="3.1.0",
    )
    return {
        "type": "function",
        "name": tool.name,
        "description": tool.description or "",
        "parameters": {
            key: value
            for key, value in parameters.items()
            if key not in _NOT_AT_TOP_LEVEL
        },
    }
