"""Looking something up on the web, through OpenRouter.

Only while the owner has turned web search on. The search words go to
OpenRouter, which has a model of OpenAI search the web and answer in a few
sentences. No other company is contacted from here.
"""

from __future__ import annotations

import asyncio
import re
from typing import Any
from urllib.parse import urlsplit

import aiohttp

from .const import WEB_SEARCH_MODEL, WEB_SEARCH_URL
from .realtime import app_headers

TOOL_NAME = "constellation__SearchWeb"

# A search and an answer take two or three seconds. A caller is waiting.
TIMEOUT_S = 25
# Long enough for any question, too short to carry much else along.
MAX_QUERY = 300
MAX_SOURCES = 3

DEFINITION: dict[str, Any] = {
    "type": "function",
    "name": TOOL_NAME,
    "description": (
        "Look something up on the web: news, facts, prices, opening hours, "
        "sports results, anything that is not about this home. Returns a short "
        "answer and the sites it came from."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "query": {
                "type": "string",
                "description": (
                    "What to search for, as a full question or a few words. "
                    f"{MAX_QUERY} characters at most."
                ),
            },
        },
        "required": ["query"],
    },
}

PROMPT = (
    f"You can look things up on the web with {TOOL_NAME}. Use it when the "
    "answer depends on something recent or something you do not know, and not "
    "for questions about this home. The search words leave the home, so put "
    "nothing about the home, its devices or the people in it into them unless "
    "the user asked you to search for exactly that. When you answer from a "
    "search, say that you looked it up."
)

# For the model that searches. Its answer is read out by the voice.
_INSTRUCTIONS = (
    "Search the web and answer in at most three short sentences, in plain "
    "words that can be read aloud. No links, no lists, no headings."
)

NO_QUERY = "Give the words to search for."
FAILED = "The web search failed."
TOO_SLOW = "The web search took too long."
NO_BALANCE = "The OpenRouter account has no credit left for a web search."
BUSY = "OpenRouter is busy. Try the search again in a moment."
NOTHING_FOUND = "The search came back without an answer."

_ERRORS = {402: NO_BALANCE, 429: BUSY, 503: BUSY}

# The model marks its sources as "([site](address))". A voice cannot read that.
_CITATION = re.compile(r"\s*\(\[[^\]]*\]\([^)]*\)\)")
_LINK = re.compile(r"\[([^\]]*)\]\([^)]*\)")


async def async_search(
    session: aiohttp.ClientSession, key: str, args: dict[str, Any]
) -> dict[str, Any]:
    """Search the web for the model. Returns an answer, or an error to say."""
    query = args.get("query")
    if not isinstance(query, str) or not query.strip():
        return {"error": NO_QUERY}
    body = {
        "model": WEB_SEARCH_MODEL,
        "input": query.strip()[:MAX_QUERY],
        "instructions": _INSTRUCTIONS,
        # OpenAI's own search, so that the words go to no further company.
        "tools": [
            {
                "type": "openrouter:web_search",
                "parameters": {"engine": "native", "max_results": 3},
            }
        ],
        "max_tool_calls": 2,
        "max_output_tokens": 400,
    }
    # Raised "from None" nowhere here, because nothing is raised: aiohttp's
    # exceptions keep the request headers, and those include the key.
    try:
        async with (
            asyncio.timeout(TIMEOUT_S),
            session.post(WEB_SEARCH_URL, headers=app_headers(key), json=body) as reply,
        ):
            if reply.status != 200:
                return {"error": _ERRORS.get(reply.status, FAILED)}
            data = await reply.json()
    except TimeoutError:
        return {"error": TOO_SLOW}
    except aiohttp.ClientError, ValueError:
        return {"error": FAILED}

    answer, sources = _read(data)
    if not answer:
        return {"error": NOTHING_FOUND}
    return {"answer": answer, "sources": sources}


def _read(data: Any) -> tuple[str, list[str]]:
    """Take the words and the names of the sites out of a reply."""
    texts: list[str] = []
    sources: list[str] = []
    output = data.get("output") if isinstance(data, dict) else None
    for item in output if isinstance(output, list) else []:
        if not isinstance(item, dict) or item.get("type") != "message":
            continue
        for part in item.get("content") or []:
            if not isinstance(part, dict) or not isinstance(part.get("text"), str):
                continue
            texts.append(part["text"])
            for note in part.get("annotations") or []:
                site = _site(note.get("url") if isinstance(note, dict) else None)
                if site and site not in sources:
                    sources.append(site)
    text = _LINK.sub(r"\1", _CITATION.sub("", " ".join(texts)))
    return " ".join(text.split()), sources[:MAX_SOURCES]


def _site(url: Any) -> str | None:
    """The name of the site an address is on, without the address itself."""
    if not isinstance(url, str):
        return None
    host = urlsplit(url).hostname or ""
    return host.removeprefix("www.") or None
