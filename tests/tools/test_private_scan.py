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


def git(
    repo: Path,
    *args: str,
    email: str = NOREPLY,
    committer: str = NOREPLY,
    author: str = "tester",
) -> None:
    """Run git in the temporary repository, ignoring the machine's own config."""
    env = os.environ | {
        "GIT_CONFIG_GLOBAL": os.devnull,
        "GIT_CONFIG_NOSYSTEM": "1",
        "GIT_AUTHOR_NAME": author,
        "GIT_AUTHOR_EMAIL": email,
        "GIT_COMMITTER_NAME": "tester",
        "GIT_COMMITTER_EMAIL": committer,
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
    **identity: str,
) -> None:
    path = repo / name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")
    git(repo, "add", name)
    git(repo, "commit", "-q", "-m", message, **identity)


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


def test_term_removed_in_a_later_commit(repo, denylist):
    commit(repo, "notes.txt", "zebra-secret\n")
    commit(repo, "notes.txt", "nothing\n", message="Remove it")
    [hit] = scan(repo, denylist)
    assert hit.startswith("history notes.txt (blob ")
    assert hit.endswith("): zebra-secret")


def test_term_in_a_file_path_renamed_later(repo, denylist):
    commit(repo, "zebra-secret.txt", "nothing\n")
    git(repo, "mv", "zebra-secret.txt", "plain.txt")
    git(repo, "commit", "-q", "-m", "Rename")
    [hit] = scan(repo, denylist)
    assert hit.startswith("history path zebra-secret.txt (commit ")
    assert hit.endswith("): zebra-secret")


def test_term_on_another_branch(repo, denylist):
    commit(repo, "readme.txt", "nothing\n")
    git(repo, "checkout", "-q", "-b", "side")
    commit(repo, "side.txt", "zebra-secret\n")
    git(repo, "checkout", "-q", "main")
    [hit] = scan(repo, denylist)
    assert hit.startswith("history side.txt (blob ")


def test_unstaged_change_to_a_tracked_file(repo, denylist):
    commit(repo, "notes.txt", "nothing\n")
    (repo / "notes.txt").write_text("zebra-secret\n", encoding="utf-8")
    assert scan(repo, denylist) == ["notes.txt: zebra-secret"]


@pytest.mark.parametrize("text", ["by Zeb.", "zeb", "ZEB_office", "(zeb)"])
def test_plain_word_matches_as_a_whole_word(repo, denylist, text):
    denylist.write_text("zeb\n", encoding="utf-8")
    commit(repo, "notes.txt", text)
    assert scan(repo, denylist) == ["notes.txt: zeb"]


@pytest.mark.parametrize("text", ["zebra", "ozeb", "zeb2"])
def test_plain_word_does_not_match_inside_another_word(repo, denylist, text):
    denylist.write_text("zeb\n", encoding="utf-8")
    commit(repo, "notes.txt", text)
    assert scan(repo, denylist) == []


@pytest.mark.parametrize(
    ("term", "text"),
    [("zebrasecret", "myzebrasecretfile"), ("zebras", "Zebrasecret")],
)
def test_long_plain_word_matches_inside_another_word(repo, denylist, term, text):
    denylist.write_text(f"{term}\n", encoding="utf-8")
    commit(repo, "notes.txt", text)
    assert scan(repo, denylist) == [f"notes.txt: {term}"]


def test_five_character_word_matches_only_as_a_whole_word(repo, denylist):
    denylist.write_text("zebra\n", encoding="utf-8")
    commit(repo, "notes.txt", "zebras")
    assert scan(repo, denylist) == []


def test_term_with_punctuation_matches_inside_other_text(repo, denylist):
    denylist.write_text("zeb.\n", encoding="utf-8")
    commit(repo, "notes.txt", "ozeb.example")
    assert scan(repo, denylist) == ["notes.txt: zeb."]


def test_key_in_a_file_name_is_redacted(repo, denylist):
    commit(repo, f"{FAKE_KEY}.txt", f"{FAKE_KEY}\n")
    commit(repo, f"{FAKE_KEY}.txt", "nothing\n")
    hits = scan(repo, denylist)
    assert hits
    assert not any(FAKE_KEY in hit for hit in hits)


def test_key_in_commit_message_is_not_printed(repo, denylist):
    commit(repo, "readme.txt", "nothing\n", message=f"Use {FAKE_KEY}")
    [hit] = scan(repo, denylist)
    assert hit.endswith(" message: OpenRouter key")
    assert FAKE_KEY not in hit


def test_term_in_author_name(repo, denylist):
    commit(repo, "readme.txt", "nothing\n", author="zebra-secret")
    [hit] = scan(repo, denylist)
    assert " author: zebra-secret" in hit


@pytest.mark.parametrize("email", ["tester@example.org", "xnoreply@github.com"])
def test_committer_email_outside_noreply(repo, denylist, email):
    commit(repo, "readme.txt", "nothing\n", committer=email)
    [hit] = scan(repo, denylist)
    assert hit.endswith(f" committer: {email}")


def test_github_may_be_the_committer(repo, denylist):
    commit(repo, "readme.txt", "nothing\n", committer="noreply@github.com")
    assert scan(repo, denylist) == []


def test_term_in_annotated_tag_message(repo, denylist):
    commit(repo, "readme.txt", "nothing\n")
    git(repo, "tag", "-a", "v1", "-m", "Built on zebra-secret")
    [hit] = scan(repo, denylist)
    assert hit.startswith("tag v1 ")
    assert hit.endswith(" message: zebra-secret")


def test_tagger_email_outside_noreply(repo, denylist):
    commit(repo, "readme.txt", "nothing\n")
    git(repo, "tag", "-a", "v1", "-m", "First", committer="tester@example.org")
    [hit] = scan(repo, denylist)
    assert hit.startswith("tag v1 ")
    assert hit.endswith(" tagger: tester@example.org")


@pytest.mark.parametrize("contents", ["", "# only a comment\n\n"])
def test_cli_fails_with_an_empty_denylist(repo, denylist, contents):
    denylist.write_text(contents, encoding="utf-8")
    commit(repo, "readme.txt", "nothing\n")
    result = run_cli(repo, denylist)
    assert result.returncode == 1
    assert "clean" not in result.stdout
    assert "no terms" in result.stderr
