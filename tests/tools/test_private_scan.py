"""Tests for the private string scan.

Every term and key here is invented.
"""

import os
import subprocess
import sys
from pathlib import Path

import pytest

from tools.private_scan import scan

SCRIPT = Path(__file__).resolve().parents[2] / "tools" / "private_scan.py"
NOREPLY = "1+tester@users.noreply.github.com"
# Built in two pieces so the scan does not flag this file.
FAKE_KEY = "sk-or-" + "v1-abcdefgh1234"


def git(repo: Path, *args: str, email: str = NOREPLY) -> None:
    """Run git in the temporary repository, ignoring the machine's own config."""
    env = os.environ | {
        "GIT_CONFIG_GLOBAL": os.devnull,
        "GIT_CONFIG_NOSYSTEM": "1",
        "GIT_AUTHOR_NAME": "tester",
        "GIT_AUTHOR_EMAIL": email,
        "GIT_COMMITTER_NAME": "tester",
        "GIT_COMMITTER_EMAIL": NOREPLY,
    }
    subprocess.run(
        ["git", "-C", str(repo), *args],
        stdin=subprocess.DEVNULL,
        capture_output=True,
        check=True,
        env=env,
    )


def commit(
    repo: Path,
    name: str,
    text: str,
    message: str = "Add a file",
    email: str = NOREPLY,
) -> None:
    path = repo / name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")
    git(repo, "add", name)
    git(repo, "commit", "-q", "-m", message, email=email)


@pytest.fixture
def repo(tmp_path: Path) -> Path:
    path = tmp_path / "repo"
    path.mkdir()
    git(path, "init", "-q", "-b", "main")
    return path


@pytest.fixture
def denylist(tmp_path: Path) -> Path:
    path = tmp_path / "denylist.txt"
    path.write_text("# comment line\n\nzebra-secret\n", encoding="utf-8")
    return path


def test_clean_repository(repo, denylist):
    commit(repo, "readme.txt", "nothing to see\n")
    assert scan(repo, denylist) == []


def test_term_in_file_contents(repo, denylist):
    commit(repo, "docs/notes.txt", "the host is zebra-secret\n")
    assert scan(repo, denylist) == ["docs/notes.txt: zebra-secret"]


def test_term_in_file_path(repo, denylist):
    commit(repo, "zebra-secret.txt", "nothing\n")
    assert scan(repo, denylist) == ["path zebra-secret.txt: zebra-secret"]


def test_match_ignores_case(repo, denylist):
    commit(repo, "notes.txt", "Zebra-SECRET\n")
    assert scan(repo, denylist) == ["notes.txt: zebra-secret"]


def test_staged_file_is_scanned_before_its_first_commit(repo, denylist):
    commit(repo, "readme.txt", "nothing\n")
    (repo / "new.txt").write_text("zebra-secret\n", encoding="utf-8")
    git(repo, "add", "new.txt")
    assert scan(repo, denylist) == ["new.txt: zebra-secret"]


def test_term_in_commit_message(repo, denylist):
    commit(repo, "readme.txt", "nothing\n", message="Point at zebra-secret")
    [hit] = scan(repo, denylist)
    assert hit.startswith("commit ")
    assert hit.endswith(" message: zebra-secret")


def test_key_in_file_is_reported_without_echoing_it(repo, denylist):
    commit(repo, "config.txt", f"key={FAKE_KEY}\n")
    assert scan(repo, denylist) == ["config.txt: OpenRouter key"]


def test_author_email_outside_noreply(repo, denylist):
    commit(repo, "readme.txt", "nothing\n", email="tester@example.org")
    [hit] = scan(repo, denylist)
    assert hit.endswith(" author: tester@example.org")


def run_cli(repo: Path, denylist: Path) -> subprocess.CompletedProcess:
    return subprocess.run(
        [sys.executable, str(SCRIPT), "--repo", str(repo), "--denylist", str(denylist)],
        stdin=subprocess.DEVNULL,
        capture_output=True,
        text=True,
        check=False,
    )


def test_cli_prints_clean(repo, denylist):
    commit(repo, "readme.txt", "nothing\n")
    result = run_cli(repo, denylist)
    assert (result.returncode, result.stdout) == (0, "clean\n")


def test_cli_prints_hits_and_fails(repo, denylist):
    commit(repo, "notes.txt", "zebra-secret\n")
    result = run_cli(repo, denylist)
    assert (result.returncode, result.stdout) == (1, "notes.txt: zebra-secret\n")


def test_cli_does_not_report_clean_without_a_denylist(repo, tmp_path):
    commit(repo, "readme.txt", "nothing\n")
    result = run_cli(repo, tmp_path / "missing.txt")
    assert result.returncode != 0
    assert "clean" not in result.stdout
