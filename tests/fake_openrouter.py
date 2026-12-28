"""A stand-in for OpenRouter on 127.0.0.1.

Tests ask for the ``fake_openrouter`` fixture (in conftest.py). It starts this
server and points ``realtime.REALTIME_URL`` and ``realtime.KEY_CHECK_URL`` at it.

Set before the request:
    upgrade_status   reject the websocket upgrade with this HTTP status
    upgrade_hang     never answer the websocket upgrade
    key_status       status returned by the key check (default 200)
    key_hang         never answer the key check

Recorded:
    received         every event the client sent, in order
    ws_headers       headers of the last upgrade request (case-insensitive)
    key_headers      headers of the last key check (case-insensitive)
    model            the ``model`` query parameter of the last upgrade
    client_closed    True once the client has closed a socket (not us)

Methods (all apply to the most recent socket):
    await wait_connected()      until a client has connected
    await next_event()          the next unread event from the client
    await push(event)           send a dict as JSON, or a str exactly as given
    await close(code=1000)      close from the server side; returns at once
    await wait_client_closed()  until the client closes its end
    await stop()                shut down, after which connections are refused
"""

import asyncio
import json
from typing import Any

from aiohttp import WSCloseCode, WSMsgType, web
from aiohttp.test_utils import TestServer

WAIT_S = 5


class FakeOpenRouter:
    """An aiohttp server with the realtime and key check endpoints."""

    def __init__(self) -> None:
        self.upgrade_status: int | None = None
        self.upgrade_hang = False
        self.key_status = 200
        self.key_hang = False
        self.received: list[dict[str, Any]] = []
        self.ws_headers: Any = None
        self.key_headers: Any = None
        self.model: str | None = None
        self.client_closed = False
        self.realtime_url = ""
        self.key_check_url = ""
        self._ws: web.WebSocketResponse | None = None
        self._unread: asyncio.Queue[dict[str, Any]] = asyncio.Queue()
        self._connected = asyncio.Event()
        self._client_closed = asyncio.Event()
        self._stopping = asyncio.Event()
        self._closing: dict[web.WebSocketResponse, asyncio.Task] = {}

        app = web.Application()
        app.router.add_get("/realtime", self._realtime)
        app.router.add_get("/key", self._key)
        self._server = TestServer(app, host="127.0.0.1")

    async def start(self) -> None:
        await self._server.start_server()
        self.realtime_url = str(self._server.make_url("/realtime").with_scheme("ws"))
        self.key_check_url = str(self._server.make_url("/key"))

    async def stop(self) -> None:
        self._stopping.set()
        if self._ws is not None and not self._ws.closed:
            await self.close(WSCloseCode.GOING_AWAY)
        await asyncio.gather(*self._closing.values())
        await self._server.close()

    async def wait_connected(self) -> None:
        await asyncio.wait_for(self._connected.wait(), WAIT_S)

    async def next_event(self) -> dict[str, Any]:
        return await asyncio.wait_for(self._unread.get(), WAIT_S)

    async def push(self, event: dict[str, Any] | str) -> None:
        await self.wait_connected()
        await self._ws.send_str(event if isinstance(event, str) else json.dumps(event))

    async def close(self, code: int = WSCloseCode.OK) -> None:
        await self.wait_connected()
        # In a task, because close() waits for the client to answer and the
        # test may not read from its socket until this returns.
        self._closing[self._ws] = asyncio.create_task(self._ws.close(code=code))

    async def wait_client_closed(self) -> None:
        await asyncio.wait_for(self._client_closed.wait(), WAIT_S)

    async def _realtime(self, request: web.Request) -> web.StreamResponse:
        self.ws_headers = request.headers.copy()
        self.model = request.query.get("model")
        if self.upgrade_hang:
            await self._stopping.wait()
            return web.Response(status=503)
        if self.upgrade_status is not None:
            return web.Response(status=self.upgrade_status)
        ws = web.WebSocketResponse(timeout=1)
        await ws.prepare(request)
        self._ws = ws
        self._connected.set()
        async for message in ws:
            if message.type is WSMsgType.TEXT:
                event = json.loads(message.data)
                self.received.append(event)
                self._unread.put_nowait(event)
        if ws not in self._closing:
            self.client_closed = True
            self._client_closed.set()
        return ws

    async def _key(self, request: web.Request) -> web.Response:
        self.key_headers = request.headers.copy()
        if self.key_hang:
            await self._stopping.wait()
        return web.json_response({"data": {}}, status=self.key_status)
