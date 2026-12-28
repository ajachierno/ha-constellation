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
    targets += re.findall(r'<img src="([^"]+)"', _readme())
    local = [target for target in targets if not target.startswith("https://")]

    assert local == [
        "docs/card.png",
        "docs/demo.gif",
        "docs/idle.png",
        "docs/listening.png",
        "docs/speaking.png",
        "docs/light-theme.png",
        "docs/bmc_button.png",
        "docs/buymeacoffee_qr.png",
    ]
    for target in local:
        data = (ROOT / target).read_bytes()
        start = b"GIF89a" if target.endswith(".gif") else b"\x89PNG\r\n\x1a\n"
        assert data.startswith(start), target
        # No notes from the program or the computer that made the picture.
        for chunk in (b"tEXt", b"iTXt", b"zTXt", b"eXIf", b"tIME"):
            assert chunk not in data, target


def test_readme_asks_for_a_coffee_last():
    readme = _readme()

    assert readme.count("https://www.buymeacoffee.com/") == 2
    assert readme.rstrip().endswith("</a>")
    assert readme.rindex("## Buy me a coffee") > readme.rindex("## Licence")


def test_readme_links_within_itself():
    readme = _readme()

    linked = set(re.findall(r"\]\(#([\w-]+)\)", readme))
    assert {"cost-and-limits", "locks-alarms-and-garage-doors"} <= linked
    assert linked <= _anchors(readme)


def _readme() -> str:
    return (ROOT / "README.md").read_text(encoding="utf-8")


def test_help_text_covers_the_rest_of_a_protected_device():
    strings = json.loads((COMPONENT / "strings.json").read_text(encoding="utf-8"))
    text = strings["options"]["step"]["init"]["data_description"]["allow_protected"]

    assert "same device" in text


def test_hacs_installs_from_the_tag():
    hacs = json.loads((ROOT / "hacs.json").read_text(encoding="utf-8"))

    # The built card is committed, so there is no release file to wait for.
    assert set(hacs) == {"name", "homeassistant"}


def _workflow() -> str:
    path = ROOT / ".github" / "workflows" / "release.yml"
    text = path.read_text(encoding="utf-8")
    return "\n".join(
        line for line in text.splitlines() if not line.lstrip().startswith("#")
    )


def _step(name: str) -> str:
    """The text of one step of the release workflow."""
    steps = re.split(r"^ {6}- ", _workflow(), flags=re.M)
    found = [step for step in steps if step.startswith(f"name: {name}\n")]
    assert len(found) == 1, name
    return found[0]


def test_release_workflow_only_reads():
    workflow = _workflow()

    assert "on:\n  release:\n    types: [published]\n" in workflow
    assert "permissions:\n  contents: read\n" in workflow
    assert workflow.count("permissions:") == 1
    assert "write" not in workflow
    # Nothing that would let a failed or skipped check pass.
    assert "continue-on-error" not in workflow
    assert not re.search(r"^\s*(- )?if:", workflow, flags=re.M)


def test_release_workflow_checks_the_tag():
    step = _step("Check the tag against the manifest")

    assert "TAG: ${{ github.event.release.tag_name }}" in step
    assert "jq -r .version custom_components/constellation/manifest.json" in step
    assert re.search(
        r'if \[ "\$\{TAG#v\}" != "\$version" \]; then[^\n]*\n.*\n\s*exit 1', step
    )


def test_release_workflow_checks_the_built_card():
    build = "- run: npm run build\n        working-directory: card\n"
    step = _step("Check that the committed card is the one this source builds")

    workflow = _workflow()
    assert "- run: npm ci\n        working-directory: card\n" in workflow
    assert workflow.index("npm ci") < workflow.index(build) < workflow.index(step)
    assert "git status --porcelain -- custom_components/constellation/frontend/" in step
    assert re.search(r'if \[ -n "\$changed" \]; then(\n.*){2}\n\s*exit 1', step)
