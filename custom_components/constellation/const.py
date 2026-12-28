"""Constants for Constellation."""

DOMAIN = "constellation"

REALTIME_URL = "wss://openrouter.ai/api/alpha/realtime"
KEY_CHECK_URL = "https://openrouter.ai/api/v1/key"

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

CARD_URL = "/constellation/constellation-card.js"
