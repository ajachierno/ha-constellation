"""What the model can do with the house, through Home Assistant's Assist API."""

from __future__ import annotations

import json
import logging
from typing import Any

import probatio
from homeassistant.core import Context, HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import llm
from homeassistant.helpers.json import json_dumps

from .const import DOMAIN
from .guard import ASSISTANT, refusal_for

_LOGGER = logging.getLogger(__name__)

# Not accepted by OpenAI at the top level of a tool's parameters.
_NOT_AT_TOP_LEVEL = {"oneOf", "anyOf", "allOf", "enum", "not"}


class HouseTools:
    """The Assist API for one call. Has no tools until it is loaded."""

    def __init__(
        self, hass: HomeAssistant, user_id: str, allow_protected: bool
    ) -> None:
        self.prompt = ""
        self.definitions: list[dict[str, Any]] = []
        self._hass = hass
        self._allow_protected = allow_protected
        self._api: llm.APIInstance | None = None
        # One for the whole call: the guard has to see the same context that
        # the tools were made for.
        self._context = llm.LLMContext(
            platform=DOMAIN,
            context=Context(user_id=user_id),
            language=hass.config.language,
            assistant=ASSISTANT,
            device_id=None,
        )

    async def async_load(self) -> None:
        """Get the tools. Without them, a call is still good for a chat."""
        try:
            api = await llm.async_get_api(self._hass, llm.LLM_API_ASSIST, self._context)
        except Exception as err:
            _LOGGER.warning(
                "This call can't control the house, Assist is not available: %s",
                type(err).__name__,
            )
            return
        self._api = api
        self.prompt = api.api_prompt
        for tool in api.tools:
            try:
                self.definitions.append(_definition(tool, api))
            except Exception as err:
                _LOGGER.warning(
                    "Left out the tool %s, its parameters can't be described: %s",
                    tool.name,
                    type(err).__name__,
                )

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
        if tool is None:
            return {"error": "There is no such tool."}
        try:
            args = json.loads(arguments or "{}")
        except ValueError:
            args = None
        if not isinstance(args, dict):
            return {"error": "The arguments have to be a JSON object."}

        if not self._allow_protected:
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
