"""The files that strangers and the catalog see: images, README and workflows.

Nothing here imports Home Assistant.
"""

import json
import re
import struct
from pathlib import Path

import pytest

ROOT = Path(__file__).parent.parent
COMPONENT = ROOT / "custom_components" / "constellation"


@pytest.mark.parametrize(
    ("name", "size"),
    [
        ("icon.png", 256),
        ("icon@2x.png", 512),
        ("dark_icon.png", 256),
        ("dark_icon@2x.png", 512),
    ],
)
def test_brand_image(name, size):
    data = (COMPONENT / "brand" / name).read_bytes()

    assert data[:8] == b"\x89PNG\r\n\x1a\n"
    width, height, depth, colour = struct.unpack(">IIBB", data[16:26])
    assert (width, height) == (size, size)
    # 8 bits, red, green, blue and alpha.
    assert (depth, colour) == (8, 6)
    # Nothing that would differ from one run of the generator to the next.
    assert b"tIME" not in data
    assert b"tEXt" not in data


def _anchors(markdown: str) -> set[str]:
    """The anchors GitHub makes of the headings."""
    without_code = re.sub(r"^```.*?^```", "", markdown, flags=re.M | re.S)
    return {
        re.sub(r"[^\w\- ]", "", heading.strip().lower()).replace(" ", "-")
        for heading in re.findall(r"^#{1,6} (.+)$", without_code, flags=re.M)
    }


def test_readme_has_the_headings_the_card_links_to():
    strings = (ROOT / "card" / "src" / "strings.ts").read_text(encoding="utf-8")
    linked = set(re.findall(r"\$\{REPOSITORY\}#([\w-]+)", strings))
    assert "microphone" in linked

    # "readme" is GitHub's own anchor for the README of a repository.
    missing = linked - {"readme"} - _anchors(_readme())

    assert not missing


def test_readme_images_exist():
    targets = re.findall(r"!\[[^\]]*\]\(([^)]+)\)", _readme())
    local = [target for target in targets if not target.startswith("https://")]

    assert local == ["docs/card.png"]
    assert (ROOT / local[0]).is_file()


def test_readme_links_within_itself():
    readme = _readme()

    assert set(re.findall(r"\]\(#([\w-]+)\)", readme)) <= _anchors(readme)


def _readme() -> str:
    return (ROOT / "README.md").read_text(encoding="utf-8")


def test_help_text_covers_the_rest_of_a_protected_device():
    strings = json.loads((COMPONENT / "strings.json").read_text(encoding="utf-8"))
    text = strings["options"]["step"]["init"]["data_description"]["allow_protected"]

    assert "same device" in text


def test_hacs_takes_the_zip_the_release_makes():
    hacs = json.loads((ROOT / "hacs.json").read_text(encoding="utf-8"))

    assert hacs["zip_release"] is True
    assert hacs["filename"] == "constellation.zip"
    # A branch has no release to take the zip from.
    assert hacs["hide_default_branch"] is True


def test_release_workflow():
    yaml = pytest.importorskip("yaml")
    path = ROOT / ".github" / "workflows" / "release.yml"
    workflow = yaml.safe_load(path.read_text(encoding="utf-8"))

    # YAML 1.1 reads the key "on" as true.
    assert workflow[True] == {"release": {"types": ["published"]}}
    assert workflow["permissions"] == {"contents": "read"}
    jobs = workflow["jobs"]
    writers = [name for name, job in jobs.items() if "permissions" in job]
    assert writers == ["attach"]
    assert jobs["attach"]["permissions"] == {"contents": "write"}
    assert jobs["attach"]["needs"] == "check"
    # Packages from npm never run next to a token that can write.
    assert "npm" not in str(jobs["attach"])
