"""The commands the dashboard card uses, on its signed-in connection."""

from __future__ import annotations

from functools import partial
from typing import TYPE_CHECKING, Any

import voluptuous as vol
from homeassistant.auth.models import User
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.loader import async_get_loaded_integration

from .const import CONF_ADMIN_ONLY, DEFAULT_OPTIONS, DOMAIN
from .session import Call

if TYPE_CHECKING:
    from . import ConstellationConfigEntry


class _Subscription:
    """What a connection keeps for a call, and calls to let go of it.

    Connections keep these by the id the card uses, so a card can only reach
    calls of its own connection.
    """

    def __init__(self, hass: HomeAssistant, call: Call) -> None:
        self._hass = hass
        self.call = call

    @callback
    def __call__(self) -> None:
        """Hang up, because the card unsubscribed or its connection is gone."""
        self.end("user")

    @callback
    def end(self, reason: str) -> None:
        """End the call. All but the wait for its socket happens at once."""
        self._hass.async_create_task(self.call.end(reason), "constellation end of call")


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register the commands. They stay when the entry is unloaded."""
    websocket_api.async_register_command(hass, ws_info)
    websocket_api.async_register_command(hass, ws_call)
    websocket_api.async_register_command(hass, ws_audio)


@callback
@websocket_api.websocket_command({vol.Required("type"): "constellation/info"})
def ws_info(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Tell the card whether this user can call."""
    entry = _loaded_entry(hass)
    connection.send_result(
        msg["id"],
        {
            "configured": entry is not None,
            "can_start": entry is not None and _may_call(entry, connection.user),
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
    if not _may_call(entry, connection.user):
        connection.send_error(
            msg["id"],
            websocket_api.ERR_NOT_ALLOWED,
            "Only administrators can start a call.",
        )
        return
    for subscription in connection.subscriptions.values():
        if isinstance(subscription, _Subscription):
            subscription.end("replaced")
    call = Call(hass, entry, connection.user, partial(connection.send_event, msg["id"]))
    connection.subscriptions[msg["id"]] = _Subscription(hass, call)
    connection.send_result(msg["id"])
    hass.async_create_task(call.start(), "constellation start of call")


@callback
@websocket_api.websocket_command(
    {
        vol.Required("type"): "constellation/audio",
        vol.Required("call"): int,
        vol.Required("data"): str,
    }
)
def ws_audio(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Take microphone audio for a call. Only answers if the message is wrong."""
    subscription = connection.subscriptions.get(msg["call"])
    if isinstance(subscription, _Subscription):
        subscription.call.append_audio(msg["data"])


@callback
def _loaded_entry(hass: HomeAssistant) -> ConstellationConfigEntry | None:
    """The manifest allows one entry."""
    return next(iter(hass.config_entries.async_loaded_entries(DOMAIN)), None)


def _may_call(entry: ConstellationConfigEntry, user: User) -> bool:
    options = DEFAULT_OPTIONS | entry.options
    return user.is_admin or not options[CONF_ADMIN_ONLY]
