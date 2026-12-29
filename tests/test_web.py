"""The tool that looks something up on the web, through OpenRouter."""

import json

import pytest
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry, MockUser

from custom_components.constellation import web
from custom_components.constellation.const import (
    DEFAULT_OPTIONS,
    DOMAIN,
    WEB_SEARCH_MODEL,
)
from custom_components.constellation.tools import HouseTools
from tests.fake_openrouter import search_reply

pytestmark = pytest.mark.usefixtures("integration", "hass_storage")

KEY = "test-key-not-a-real-one"
QUESTION = "who won the race on Sunday"


@pytest.fixture
async def user(hass: HomeAssistant, local_auth) -> MockUser:
    admins = await hass.auth.async_get_group("system-admin")
    user = MockUser(id="test-user", name="Robin", groups=[admins])
    user.add_to_hass(hass)
    return user


async def make_tools(hass: HomeAssistant, user: MockUser, **options) -> HouseTools:
    entry = MockConfigEntry(
        domain=DOMAIN, data={"api_key": KEY}, options=DEFAULT_OPTIONS | options
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    tools = HouseTools(hass, entry, user)
    await tools.async_load()
    tools.entry = entry
    return tools


async def search(tools: HouseTools, args: dict | None = None) -> dict:
    query = {"query": QUESTION} if args is None else args
    return json.loads(await tools.async_call(web.TOOL_NAME, json.dumps(query)))


async def test_it_is_off_until_it_is_turned_on(hass, user, fake_openrouter):
    tools = await make_tools(hass, user)

    assert web.TOOL_NAME not in [tool["name"] for tool in tools.definitions]
    assert web.TOOL_NAME not in tools.prompt
    assert await search(tools) == {"error": "Web search has been switched off."}
    assert fake_openrouter.searches == []


async def test_it_does_not_need_house_control(hass, user, fake_openrouter):
    tools = await make_tools(hass, user, house_control=False, web_search=True)

    assert tools.definitions == [web.DEFINITION]
    assert tools.prompt == web.PROMPT
    assert await search(tools) == {"answer": "It is sunny.", "sources": []}


async def test_with_house_control_it_comes_after_the_house(hass, user):
    tools = await make_tools(hass, user, web_search=True)

    assert tools.definitions[-1] == web.DEFINITION
    assert len(tools.definitions) > 1
    assert tools.prompt.endswith(web.PROMPT)
    assert tools.prompt != web.PROMPT


async def test_a_search_sends_the_words_and_nothing_about_the_home(
    hass, user, fake_openrouter
):
    tools = await make_tools(hass, user, web_search=True)

    await search(tools, {"query": f"  {QUESTION} \n", "area": "Kitchen"})

    # Everything that goes out, in full.
    assert fake_openrouter.searches == [
        {
            "model": WEB_SEARCH_MODEL,
            "input": QUESTION,
            "instructions": web._INSTRUCTIONS,
            "tools": [
                {
                    "type": "openrouter:web_search",
                    "parameters": {"engine": "native", "max_results": 3},
                }
            ],
            "max_tool_calls": 2,
            "max_output_tokens": 400,
        }
    ]
    headers = fake_openrouter.search_headers
    assert headers["Authorization"] == f"Bearer {KEY}"
    assert headers["X-OpenRouter-Title"] == "Constellation"


async def test_a_long_question_is_cut(hass, user, fake_openrouter):
    tools = await make_tools(hass, user, web_search=True)

    await search(tools, {"query": "word " * 200})

    assert len(fake_openrouter.searches[0]["input"]) == web.MAX_QUERY


async def test_the_answer_comes_back_without_links(hass, user, fake_openrouter):
    fake_openrouter.search_reply = search_reply(
        "Max won.  ([formula1.com](https://www.formula1.com/r?utm_source=openai))\n"
        "More on [the site](https://a.example/b).",
        "https://www.formula1.com/r?utm_source=openai",
        "https://a.example/b",
        "https://www.formula1.com/other",
        "https://b.example/",
        "https://c.example/",
    )
    tools = await make_tools(hass, user, web_search=True)

    assert await search(tools) == {
        "answer": "Max won. More on the site.",
        "sources": ["formula1.com", "a.example", "b.example"],
    }


@pytest.mark.parametrize(
    ("status", "reply", "error"),
    [
        (402, {}, web.NO_BALANCE),
        (429, {}, web.BUSY),
        (503, {}, web.BUSY),
        (500, {}, web.FAILED),
        (401, {}, web.FAILED),
        (200, "<html>not what was asked for</html>", web.FAILED),
        (200, {}, web.NOTHING_FOUND),
        (200, {"output": "none"}, web.NOTHING_FOUND),
        (200, search_reply("  "), web.NOTHING_FOUND),
    ],
)
async def test_a_search_that_fails_says_so(
    hass, user, fake_openrouter, caplog, status, reply, error
):
    fake_openrouter.search_status = status
    fake_openrouter.search_reply = reply
    tools = await make_tools(hass, user, web_search=True)

    assert await search(tools) == {"error": error}
    # Neither the key nor what was asked is written down.
    assert KEY not in caplog.text
    assert QUESTION not in caplog.text


async def test_a_search_that_hangs_is_given_up(
    hass, user, fake_openrouter, monkeypatch
):
    fake_openrouter.search_hang = True
    monkeypatch.setattr(web, "TIMEOUT_S", 0.05)
    tools = await make_tools(hass, user, web_search=True)

    assert await search(tools) == {"error": web.TOO_SLOW}


async def test_openrouter_out_of_reach_is_a_failed_search(hass, user, fake_openrouter):
    tools = await make_tools(hass, user, web_search=True)
    await fake_openrouter.stop()

    assert await search(tools) == {"error": web.FAILED}


@pytest.mark.parametrize("args", [{}, {"query": "   "}, {"query": 5}])
async def test_a_search_needs_words(hass, user, fake_openrouter, args):
    tools = await make_tools(hass, user, web_search=True)

    assert await search(tools, args) == {"error": web.NO_QUERY}
    assert fake_openrouter.searches == []


async def test_turning_it_off_stops_a_running_call(hass, user, fake_openrouter):
    tools = await make_tools(hass, user, web_search=True)
    hass.config_entries.async_update_entry(
        tools.entry, options=tools.entry.options | {"web_search": False}
    )

    assert await search(tools) == {"error": "Web search has been switched off."}
    assert fake_openrouter.searches == []


async def test_only_administrators_search_while_that_is_set(
    hass, fake_openrouter, local_auth
):
    guest = MockUser(id="guest-user", name="Guest")
    guest.add_to_hass(hass)
    tools = await make_tools(hass, guest, web_search=True, admin_only=True)

    assert await search(tools) == {"error": "Only administrators can use this now."}
    assert fake_openrouter.searches == []
