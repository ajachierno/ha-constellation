"""Constants for Constellation."""

DOMAIN = "constellation"

REALTIME_URL = "wss://openrouter.ai/api/alpha/realtime"
KEY_CHECK_URL = "https://openrouter.ai/api/v1/key"
WEB_SEARCH_URL = "https://openrouter.ai/api/v1/responses"

# Searches the web for the voice and sums up what it finds. A model of OpenAI
# with OpenAI's own search, so that a search reaches no company that a call
# does not reach already.
WEB_SEARCH_MODEL = "openai/gpt-5.4-mini"

MODELS = ["openai/gpt-realtime-2.1", "openai/gpt-realtime-2.1-mini"]
DEFAULT_MODEL = MODELS[0]

# 16-bit little-endian PCM, mono, in both directions.
AUDIO_RATE = 24000

CONF_MODEL = "model"
CONF_VOICE = "voice"
CONF_PROMPT = "prompt"
CONF_HOUSE_CONTROL = "house_control"  # default True
CONF_ALLOW_PROTECTED = "allow_protected"  # default False
CONF_MAX_CALL_MIN = "max_call_minutes"  # default 10, range 1-30
CONF_SILENCE_S = "silence_seconds"  # default 120, range 30-600
CONF_DAILY_MIN = "daily_minutes"  # default 60, 0 = no limit
CONF_ADMIN_ONLY = "admin_only"  # default False
CONF_HISTORY = "history"  # default False
CONF_WEB_SEARCH = "web_search"  # default False
CONF_SPHERE = "sphere"  # default SPHERE_RANDOM

# What the card draws its sphere from: points of its own that stand for
# nothing, or the devices of the home, grouped one way or the other.
SPHERE_RANDOM = "random"
SPHERE_INTEGRATION = "integration"
SPHERE_ROOM = "room"
SPHERE_NETWORK = "network"
# By network, with only the lines that Home Assistant knows to be real.
SPHERE_PATHS = "paths"
SPHERES = [
    SPHERE_RANDOM,
    SPHERE_INTEGRATION,
    SPHERE_ROOM,
    SPHERE_NETWORK,
    SPHERE_PATHS,
]

DEFAULT_VOICE = "marin"
# The model's OpenRouter page lists no voices (only "marin" appears, in the
# realtime guide), so these are OpenAI's documented realtime voices. Check them
# against the model page when changing models.
VOICES = [
    "alloy",
    "ash",
    "ballad",
    "cedar",
    "coral",
    "echo",
    "marin",
    "sage",
    "shimmer",
    "verse",
]

DEFAULT_PROMPT = (
    "You are a friendly voice assistant for this home. "
    "Keep your answers short and natural. "
    "After you do something, say briefly what you did."
)

# Added after Home Assistant's own rules for the house. Those list a device as
# "names: First name, Second name", and a model has been seen to pass the whole
# list as one name, or to switch a whole room when asked for one light in it.
NAMED_DEVICE_PROMPT = (
    "In the overview of devices, 'names' lists every name that one device goes "
    "by, separated by commas. In a tool call, pass exactly one of those names "
    "as 'name', never the whole list. "
    "When the user's words fit a device's name, even loosely, pass that "
    "device's name and no area. "
    "Pass an area without a name only when the user asks for every device of a "
    "kind in a room and no single device goes by that name. "
    "If a tool call fails, do not try again with an area in place of the name. "
    "Say what went wrong."
)

# What a new entry starts with.
DEFAULT_OPTIONS = {
    CONF_MODEL: DEFAULT_MODEL,
    CONF_VOICE: DEFAULT_VOICE,
    CONF_PROMPT: DEFAULT_PROMPT,
    CONF_HOUSE_CONTROL: True,
    CONF_ALLOW_PROTECTED: False,
    CONF_MAX_CALL_MIN: 10,
    CONF_SILENCE_S: 120,
    CONF_DAILY_MIN: 60,
    CONF_ADMIN_ONLY: False,
    CONF_HISTORY: False,
    CONF_WEB_SEARCH: False,
    CONF_SPHERE: SPHERE_RANDOM,
}

CARD_URL = "/constellation/constellation-card.js"
