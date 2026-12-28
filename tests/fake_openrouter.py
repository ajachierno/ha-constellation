"""A stand-in for OpenRouter on 127.0.0.1.

Tests ask for the ``fake_openrouter`` fixture (in conftest.py). It starts this
server and points ``realtime.REALTIME_URL``, ``realtime.KEY_CHECK_URL`` and
``web.WEB_SEARCH_URL`` at it.

The statuses, codes and event fields that the tests use are the ones in
OpenRouter's realtime guide, read in December 2026.

Set before the request:
    upgrade_status   reject the websocket upgrade with this HTTP status
    upgrade_hang     never answer the websocket upgrade
    deaf             accept sockets, but read nothing from them, not even a close
    key_status       status returned by the key check (default 200)
    key_hang         never answer the key check
    search_status    status returned by a web search (default 200)
    search_reply     the body a web search returns, or a str for one that is no JSON
    search_hang      never answer a web search

Every socket a client opens is a ``FakeSocket`` in ``sockets``, oldest first.

A socket records:
    received         every event the client sent on it, in order
    headers          headers of its upgrade request (case-insensitive)
    model            its ``model`` query parameter
    client_closed    True once the client has closed it (not us)
    closed           True once it is closed, whoever did it

and has these methods:
    await next_event()          the next unread event from the client
    await push(event)           send a dict as JSON, or a str exactly as given
    await close(code=1000, reason="")
                                close from the server side; returns at once
    await wait_client_closed()  until the client closes its end
    await wait_closed()         until it is closed, whoever did it

The server itself has:
    await wait_connected(n=1)   until n sockets have been opened; returns the nth
    await stop()                shut down, after which connections are refused
    upgrades                    how many websocket upgrades were asked for
    ws_headers, model           of the last upgrade request, accepted or not
    key_headers                 headers of the last key check (case-insensitive)
    searches                    the body of every web search asked for, in order
    search_headers              headers of the last web search (case-insensitive)

For tests with one socket, the server also has the names of a socket (except
``headers`` and ``closed``), which mean the most recent one.
"""

import asyncio
import json
from typing import Any

from aiohttp import WSCloseCode, WSMsgType, web
from aiohttp.test_utils import TestServer

WAIT_S = 5

# What a refused upgrade says in error.metadata.realtime_error_code.
REALTIME_ERROR_CODES = {429: "rate_limited", 503: "provider_unavailable"}


def search_reply(text: str, *urls: str) -> dict[str, Any]:
    """What a web search sends back: the search it made, then its answer."""
    notes = [{"type": "url_citation", "url": url} for url in urls]
    answer = {"type": "output_text", "text": text, "annotations": notes}
    return {
        "status": "completed",
        "output": [
            {"type": "web_search_call", "status": "completed"},
            {"type": "message", "role": "assistant", "content": [answer]},
        ],
    }


def response_created(response_id: str = "resp_1") -> dict[str, Any]:
    """The model begins a response."""
    response = {"id": response_id, "status": "in_progress"}
    return {"type": "response.created", "response": response}


def response_done(
    response_id: str = "resp_1", status: str = "completed", **fields: Any
) -> dict[str, Any]:
    """A response is over: completed, cancelled, failed or incomplete."""
    response = {"id": response_id, "status": status, **fields}
    return {"type": "response.done", "response": response}


def tool_call(
    name: str,
    args: dict[str, Any] | str,
    call_id: str = "call_1",
    response_id: str = "resp_1",
) -> dict[str, Any]:
    """The model wants a function run, once the response is completed."""
    return {
        "type": "response.function_call_arguments.done",
        "response_id": response_id,
        "call_id": call_id,
        "name": name,
        "arguments": args if isinstance(args, str) else json.dumps(args),
    }


class FakeSocket:
    """The server's end of one realtime socket."""

    def __init__(self, ws: web.WebSocketResponse, request: web.Request) -> None:
        self.received: list[dict[str, Any]] = []
        self.headers = request.headers.copy()
        self.model = request.query.get("model")
        self.client_closed = False
        self.closing: asyncio.Task | None = None
        self._ws = ws
        self._unread: asyncio.Queue[dict[str, Any]] = asyncio.Queue()
        self._client_closed = asyncio.Event()
        self._closed = asyncio.Event()

    @property
    def closed(self) -> bool:
        return self._closed.is_set()

    async def next_event(self) -> dict[str, Any]:
        return await asyncio.wait_for(self._unread.get(), WAIT_S)

    async def push(self, event: dict[str, Any] | str) -> None:
        await self._ws.send_str(event if isinstance(event, str) else json.dumps(event))

    async def close(self, code: int = WSCloseCode.OK, reason: str = "") -> None:
        # In a task, because close() waits for the client to answer and the
        # test may not read from its socket until this returns.
        closing = self._ws.close(code=code, message=reason.encode())
        self.closing = asyncio.create_task(closing)

    async def wait_client_closed(self) -> None:
        await asyncio.wait_for(self._client_closed.wait(), WAIT_S)

    async def wait_closed(self) -> None:
        await asyncio.wait_for(self._closed.wait(), WAIT_S)

    def cut(self) -> None:
        """Take note that the connection is gone."""
        self._closed.set()

    async def read(self) -> None:
        """Take in what the client sends until the socket closes."""
        async for message in self._ws:
            if message.type is WSMsgType.TEXT:
                event = json.loads(message.data)
                self.received.append(event)
                self._unread.put_nowait(event)
        if self.closing is None:
            self.client_closed = True
            self._client_closed.set()
        self._closed.set()


class FakeOpenRouter:
    """An aiohttp server with the realtime and key check endpoints."""

    def __init__(self) -> None:
        self.upgrade_status: int | None = None
        self.upgrade_hang = False
        self.deaf = False
        self.key_status = 200
        self.key_hang = False
        self.search_status = 200
        self.search_reply: Any = search_reply("It is sunny.")
        self.search_hang = False
        self.searches: list[dict[str, Any]] = []
        self.search_headers: Any = None
        self.web_search_url = ""
        self.sockets: list[FakeSocket] = []
        self.upgrades = 0
        self.ws_headers: Any = None
        self.key_headers: Any = None
        self.model: str | None = None
        self.realtime_url = ""
        self.key_check_url = ""
        self._opened = asyncio.Condition()
        self._stopping = asyncio.Event()

        app = web.Application()
        app.router.add_get("/realtime", self._realtime)
        app.router.add_get("/key", self._key)
        app.router.add_post("/responses", self._search)
        self._server = TestServer(app, host="127.0.0.1")

    async def start(self) -> None:
        # No access log: it fails while the tests hold the clock.
        await self._server.start_server(access_log=None)
        self.realtime_url = str(self._server.make_url("/realtime").with_scheme("ws"))
        self.key_check_url = str(self._server.make_url("/key"))
        self.web_search_url = str(self._server.make_url("/responses"))

    async def stop(self) -> None:
        self._stopping.set()
        for socket in self.sockets:
            if not socket.closed and socket.closing is None:
                await socket.close(WSCloseCode.GOING_AWAY)
        await asyncio.gather(*(s.closing for s in self.sockets if s.closing))
        await self._server.close()

    async def wait_connected(self, count: int = 1) -> FakeSocket:
        async with asyncio.timeout(WAIT_S), self._opened:
            await self._opened.wait_for(lambda: len(self.sockets) >= count)
        return self.sockets[count - 1]

    @property
    def received(self) -> list[dict[str, Any]]:
        return self.sockets[-1].received if self.sockets else []

    @property
    def client_closed(self) -> bool:
        return bool(self.sockets) and self.sockets[-1].client_closed

    async def next_event(self) -> dict[str, Any]:
        return await (await self._latest()).next_event()

    async def push(self, event: dict[str, Any] | str) -> None:
        await (await self._latest()).push(event)

    async def close(self, code: int = WSCloseCode.OK) -> None:
        await (await self._latest()).close(code)

    async def wait_client_closed(self) -> None:
        await (await self._latest()).wait_client_closed()

    async def _latest(self) -> FakeSocket:
        await self.wait_connected()
        return self.sockets[-1]

    async def _realtime(self, request: web.Request) -> web.StreamResponse:
        self.upgrades += 1
        self.ws_headers = request.headers.copy()
        self.model = request.query.get("model")
        if self.upgrade_hang:
            await self._stopping.wait()
            return web.Response(status=503)
        if self.upgrade_status is not None:
            code = REALTIME_ERROR_CODES.get(self.upgrade_status)
            error = {"code": self.upgrade_status, "message": "Refused"}
            if code:
                error["metadata"] = {"realtime_error_code": code}
            return web.json_response({"error": error}, status=self.upgrade_status)
        ws = web.WebSocketResponse(timeout=1)
        await ws.prepare(request)
        socket = FakeSocket(ws, request)
        async with self._opened:
            self.sockets.append(socket)
            self._opened.notify_all()
        if self.deaf:
            try:
                # Cancelled when the client cuts the connection.
                await self._stopping.wait()
            finally:
                socket.cut()
            return ws
        await socket.read()
        return ws

    async def _key(self, request: web.Request) -> web.Response:
        self.key_headers = request.headers.copy()
        if self.key_hang:
            await self._stopping.wait()
        return web.json_response({"data": {}}, status=self.key_status)

    async def _search(self, request: web.Request) -> web.Response:
        self.search_headers = request.headers.copy()
        self.searches.append(await request.json())
        if self.search_hang:
            await self._stopping.wait()
        if isinstance(self.search_reply, str):
            return web.Response(text=self.search_reply, status=self.search_status)
        return web.json_response(self.search_reply, status=self.search_status)
