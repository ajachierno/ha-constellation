"""The commands the dashboard card uses, on its signed-in connection."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.loader import async_get_loaded_integration

from .access import may_call
from .const import CONF_SPHERE, DOMAIN, SPHERE_RANDOM, SPHERES
from .devicemap import device_map
from .session import Call

if TYPE_CHECKING:
    from . import ConstellationConfigEntry


# The shortest time between two calls of one connection, and of one user on any
# connection. Each one opens a session that the owner pays for.
MIN_BETWEEN_CALLS_S = 2
# How many calls may run at once, whoever they are from.
MAX_CALLS = 3


class _Subscription:
    """What a connection keeps for a call, and calls to let go of it.

    Connections keep these by the id the card uses, so a card can only reach
    calls of its own connection. A card may never let go of a call that is over,
    so this doesn't hold on to it.
    """

    def __init__(
        self,
        hass: HomeAssistant,
        connection: websocket_api.ActiveConnection,
        msg_id: int,
    ) -> None:
        self._hass = hass
        self._connection = connection
        self._msg_id = msg_id
        self.call: Call | None = None

    @callback
    def send(self, message: dict[str, Any]) -> None:
        """Send a message of the call to the card."""
        if message["type"] == "ended":
            self.call = None
        self._connection.send_event(self._msg_id, message)

    @callback
    def __call__(self) -> None:
        """Hang up, because the card unsubscribed or its connection is gone."""
        self.end("user")

    @callback
    def end(self, reason: str) -> None:
        """End the call. All but the wait for its socket happens at once."""
        if self.call:
            self._hass.async_create_task(
                self.call.end(reason), "constellation end of call"
            )


class _LastStart:
    """When a connection last started a call.

    Kept among its subscriptions, under a key no command can name, so that it
    lasts exactly as long as the connection.
    """

    KEY = f"{DOMAIN}_last_start"

    def __init__(self, at: float) -> None:
        self.at = at

    def __call__(self) -> None:
        """The connection is gone, and nothing is left to do."""


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register the commands. They stay when the entry is unloaded."""
    websocket_api.async_register_command(hass, ws_info)
    websocket_api.async_register_command(hass, ws_call)
    websocket_api.async_register_command(hass, ws_audio)


@callback
@websocket_api.websocket_command(
    {
        vol.Required("type"): "constellation/info",
        vol.Optional("names"): bool,
        # A card can ask for another sphere than the one set for all of them.
        vol.Optional("sphere"): vol.In([s for s in SPHERES if s != SPHERE_RANDOM]),
    }
)
def ws_info(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Tell the card whether this user can call."""
    entry = _loaded_entry(hass)
    can_start = entry is not None and may_call(entry, connection.user)
    sphere = None
    if can_start:
        sphere = msg.get("sphere") or entry.options.get(CONF_SPHERE, SPHERE_RANDOM)
    connection.send_result(
        msg["id"],
        {
            "configured": entry is not None,
            "can_start": can_start,
            # What the card draws its sphere from. It goes no further than the card.
            "sphere": (
                device_map(hass, sphere, bool(msg.get("names"))) if sphere else None
            ),
            "version": str(async_get_loaded_integration(hass, DOMAIN).version),
        },
    )


@callback
@websocket_api.websocket_command({vol.Required("type"): "constellation/call"})
def ws_call(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Start a call. Its messages are events, and unsubscribing hangs up."""
    entry = _loaded_entry(hass)
    if entry is None:
        connection.send_error(
            msg["id"], "not_configured", "Constellation is not set up."
        )
        return
    if not may_call(entry, connection.user):
        connection.send_error(
            msg["id"],
            websocket_api.ERR_NOT_ALLOWED,
            "Only administrators can start a call.",
        )
        return
    now = hass.loop.time()
    data = entry.runtime_data
    starts = [data.last_starts.get(connection.user.id)]
    if isinstance(last := connection.subscriptions.get(_LastStart.KEY), _LastStart):
        starts.append(last.at)
    if any(at is not None and now - at < MIN_BETWEEN_CALLS_S for at in starts):
        connection.send_error(
            msg["id"], "too_many_requests", "The last call started just now."
        )
        return
    replaced = _live_subscription(connection)
    # The one that makes room for this call doesn't count.
    if len(data.calls) - (replaced is not None) >= MAX_CALLS:
        connection.send_error(
            msg["id"], "too_many_requests", "Too many calls are running."
        )
        return
    data.last_starts[connection.user.id] = now
    connection.subscriptions[_LastStart.KEY] = _LastStart(now)
    if replaced:
        replaced.end("replaced")
    subscription = _Subscription(hass, connection, msg["id"])
    call = Call(hass, entry, connection.user, subscription.send)
    subscription.call = call
    connection.subscriptions[msg["id"]] = subscription
    connection.send_result(msg["id"])
    hass.async_create_task(call.start(), "constellation start of call")


@callback
@websocket_api.websocket_command(
    {
        vol.Required("type"): "constellation/audio",
        vol.Optional("call"): int,
        vol.Required("data"): str,
    }
)
def ws_audio(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Take microphone audio for a call. Only answers if the message is wrong.

    Without the id of a call it is for the one this connection has.
    """
    if "call" in msg:
        subscription = connection.subscriptions.get(msg["call"])
    else:
        subscription = _live_subscription(connection)
    if isinstance(subscription, _Subscription) and subscription.call:
        subscription.call.append_audio(msg["data"])


def _live_subscription(
    connection: websocket_api.ActiveConnection,
) -> _Subscription | None:
    """Return the one whose call is running. A connection has one at most."""
    return next(
        (
            subscription
            for subscription in connection.subscriptions.values()
            if isinstance(subscription, _Subscription) and subscription.call
        ),
        None,
    )


@callback
def _loaded_entry(hass: HomeAssistant) -> ConstellationConfigEntry | None:
    """The manifest allows one entry."""
    return next(iter(hass.config_entries.async_loaded_entries(DOMAIN)), None)
