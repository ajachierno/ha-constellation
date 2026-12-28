"""Counting and limiting the call time of a day."""

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from custom_components.constellation.usage import Usage
from tests.common import about, settle

KEY = "constellation.usage"


@pytest.fixture
async def usage(hass: HomeAssistant, clock, hass_storage) -> Usage:
    usage = Usage(hass)
    await usage.async_load()
    return usage


class Limited:
    """A call that stops being counted when its allowance is used up."""

    def __init__(self, usage: Usage, daily_minutes: int) -> None:
        self.used_up = 0
        self._usage = usage
        self.stop = usage.track(daily_minutes, self._on_used_up)

    def _on_used_up(self) -> None:
        self.used_up += 1
        self.stop()


async def test_seconds_add_up(usage: Usage):
    assert usage.seconds_today() == 0
    usage.add(10)
    usage.add(2.5)
    assert usage.seconds_today() == 12.5


async def test_new_day_starts_at_zero(usage: Usage, clock):
    usage.add(100)
    clock.tick(24 * 3600)
    assert usage.seconds_today() == 0
    usage.add(5)
    assert usage.seconds_today() == 5


async def test_day_is_the_local_one(hass: HomeAssistant, usage: Usage, clock):
    await hass.config.async_set_time_zone("America/New_York")
    clock.move_to("2026-03-11 03:00:00")  # 23:00 on the 10th in New York.
    usage.add(100)
    clock.move_to("2026-03-11 03:59:00")
    assert usage.seconds_today() == 100
    clock.move_to("2026-03-11 04:01:00")
    assert usage.seconds_today() == 0


async def test_remaining_seconds(usage: Usage):
    usage.add(59 * 60)
    assert usage.remaining_seconds(60) == 60.0
    assert usage.remaining_seconds(0) is None
    usage.add(120)
    assert usage.remaining_seconds(60) == 0


async def test_value_survives_a_reload(hass: HomeAssistant, usage: Usage, hass_storage):
    usage.add(42)
    await settle(hass)

    day = dt_util.now().date().isoformat()
    assert hass_storage[KEY]["data"] == {"day": day, "seconds": 42}
    assert hass_storage[KEY]["version"] == 1
    again = Usage(hass)
    await again.async_load()
    assert again.seconds_today() == 42


async def test_stored_value_of_another_day_is_dropped(
    hass: HomeAssistant, clock, hass_storage
):
    hass_storage[KEY] = {"version": 1, "data": {"day": "2026-03-09", "seconds": 900}}
    usage = Usage(hass)
    await usage.async_load()
    assert usage.seconds_today() == 0


async def test_save_writes_at_once(hass: HomeAssistant, usage: Usage, hass_storage):
    usage.add(7)
    await usage.async_save()
    assert hass_storage[KEY]["data"]["seconds"] == 7


async def test_running_call_is_counted_every_30_seconds(
    hass: HomeAssistant, usage: Usage, clock, hass_storage
):
    stop = usage.track(0, lambda: None)
    clock.tick(31)
    await settle(hass)
    assert hass_storage[KEY]["data"]["seconds"] == about(31)
    clock.tick(31)
    await settle(hass)
    assert hass_storage[KEY]["data"]["seconds"] == about(62)

    clock.tick(10)
    stop()
    stop()
    assert usage.seconds_today() == about(72)
    clock.tick(100)
    await settle(hass)
    assert usage.seconds_today() == about(72)


async def test_limit_is_reported_when_it_is_reached(
    hass: HomeAssistant, usage: Usage, clock
):
    usage.add(59 * 60 + 50)
    call = Limited(usage, 60)
    clock.tick(9)
    await settle(hass)
    assert not call.used_up
    # Long before the next 30 second count.
    clock.tick(1.1)
    await settle(hass)
    assert call.used_up == 1
    assert usage.remaining_seconds(60) == 0


async def test_two_calls_use_the_allowance_twice_as_fast(
    hass: HomeAssistant, usage: Usage, clock
):
    usage.add(59 * 60 + 40)
    first = Limited(usage, 60)
    clock.tick(4)
    second = Limited(usage, 60)  # 16 seconds are left, for the two of them.
    clock.tick(7)
    await settle(hass)
    assert not first.used_up
    clock.tick(1.1)
    await settle(hass)
    assert (first.used_up, second.used_up) == (1, 1)


async def test_each_call_keeps_its_own_limit(hass: HomeAssistant, usage: Usage, clock):
    usage.add(55)
    short = Limited(usage, 1)
    unlimited = Limited(usage, 0)
    clock.tick(6)
    await settle(hass)
    assert (short.used_up, unlimited.used_up) == (1, 0)
    unlimited.stop()


async def test_midnight_gives_a_running_call_a_new_allowance(
    hass: HomeAssistant, usage: Usage, clock
):
    clock.tick((dt_util.start_of_local_day() - dt_util.now()).total_seconds() + 86390)
    usage.add(59 * 60 + 45)
    call = Limited(usage, 60)
    clock.tick(15.1)
    await settle(hass)
    assert not call.used_up
    assert usage.remaining_seconds(60) == about(3600 - 15)
    call.stop()
