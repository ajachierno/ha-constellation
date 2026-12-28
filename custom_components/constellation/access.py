"""The options that keep calls safe, read each time one of them matters.

Nothing keeps a copy, so a change also counts for calls that are running.
"""

from __future__ import annotations

from collections.abc import Mapping
from typing import TYPE_CHECKING, Any

from homeassistant.auth.models import User

from .const import CONF_ADMIN_ONLY, DEFAULT_OPTIONS

if TYPE_CHECKING:
    from . import ConstellationConfigEntry


def current_options(entry: ConstellationConfigEntry) -> Mapping[str, Any]:
    """Return the options as they are now."""
    return DEFAULT_OPTIONS | entry.options


def may_call(entry: ConstellationConfigEntry, user: User) -> bool:
    """Return whether this user may start a call, and use the house in one."""
    return user.is_admin or not current_options(entry)[CONF_ADMIN_ONLY]
