"""Small helpers shared by the tests."""

import asyncio
from collections.abc import Callable

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.helpers import llm

from custom_components.constellation.const import DOMAIN
from tests.fake_openrouter import response_done, tool_call


def about(seconds: float):
    """A number of seconds, give or take the time the test itself takes."""
    return pytest.approx(seconds, abs=1)


async def settle(hass: HomeAssistant) -> None:
    """Let timers that are due run, and let what they start finish."""
    await asyncio.sleep(0.02)
    await hass.async_block_till_done()


async def until(condition: Callable[[], object]) -> None:
    """Wait for something that happens on its own, but not for long."""
    async with asyncio.timeout(5):
        while True:
            if condition():
                return
            await asyncio.sleep(0.005)


async def use_tool(
    socket, name: str, args: dict | str, call_id: str = "call_1"
) -> None:
    """Have the model call a tool, in a response that is then completed."""
    await socket.push(tool_call(name, args, call_id))
    await socket.push(response_done())


class StubTool(llm.Tool):
    """A tool that only reads, so that the guard lets it through."""

    description = "A test tool"
    annotations = llm.ToolAnnotations(read_only=True)
    integration = DOMAIN

    def __init__(self, name: str, answer) -> None:
        self.name = name
        self.answer = answer
        self.args: list[dict] = []

    async def async_call(self, hass, tool_input, llm_context) -> llm.ToolResult:
        self.args.append(tool_input.tool_args)
        return llm.ToolResult(data=await self.answer())


class SlowTool(StubTool):
    """A tool that answers when the test says so."""

    def __init__(self, name: str) -> None:
        super().__init__(name, self._wait)
        self.go = asyncio.Event()
        self.finished = False

    async def _wait(self) -> dict:
        await self.go.wait()
        self.finished = True
        return {"from": self.name}
