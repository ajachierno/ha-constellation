"""Check the repository for private strings before it is pushed.

The terms to look for live in a deny-list file kept outside the repository, one
per line. OpenRouter keys and author addresses other than GitHub's no-reply
ones are always reported.
"""

from __future__ import annotations

import argparse
import re
import subprocess
import sys
from pathlib import Path

KEY_PATTERN = re.compile(r"sk-or-[A-Za-z0-9-]{8,}", re.IGNORECASE)
NOREPLY_SUFFIX = "@users.noreply.github.com"
# GitHub commits merges and web edits under this address.
GITHUB_COMMITTER = "noreply@github.com"


def scan(repo: Path, denylist: Path) -> list[str]:
    """Return one "<where>: <matched term>" line for each problem found."""
    terms = _read_terms(denylist)
    hits: list[str] = []

    for path in _git(repo, "ls-files", "-z").split("\0"):
        if not path:
            continue
        hits += _matches(f"path {path}", path, terms)
        # Read from the index, which is what a commit would contain.
        hits += _matches(path, _git(repo, "cat-file", "blob", f":{path}"), terms)

    # A repository with no commits yet prints nothing here.
    fields = "%h%x01%an%x01%ae%x01%cn%x01%ce%x01%B"
    log = _git(repo, "log", "--all", "-z", f"--format={fields}")
    for record in filter(None, log.split("\0")):
        sha, author, email, c_name, c_email, message = record.split("\x01", 5)
        where = f"commit {sha}"
        hits += _matches(f"{where} message", message, terms)
        hits += _matches(f"{where} author", f"{author} <{email}>", terms)
        hits += _matches(f"{where} committer", f"{c_name} <{c_email}>", terms)
        if not email.lower().endswith(NOREPLY_SUFFIX):
            hits.append(f"{where} author: {email}")
        if not c_email.lower().endswith((NOREPLY_SUFFIX, GITHUB_COMMITTER)):
            hits.append(f"{where} committer: {c_email}")

    return hits


def _read_terms(denylist: Path) -> list[str]:
    lines = (line.strip() for line in denylist.read_text("utf-8-sig").splitlines())
    return [line for line in lines if line and not line.startswith("#")]


def _matches(where: str, text: str, terms: list[str]) -> list[str]:
    folded = text.casefold()
    hits = [f"{where}: {term}" for term in terms if term.casefold() in folded]
    if KEY_PATTERN.search(text):
        # Never print the key itself.
        hits.append(f"{where}: OpenRouter key")
    return hits


def _git(repo: Path, *args: str) -> str:
    result = subprocess.run(
        ["git", "-C", str(repo), *args],
        stdin=subprocess.DEVNULL,
        capture_output=True,
        check=True,
    )
    return result.stdout.decode("utf-8", errors="replace")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--denylist", type=Path, required=True)
    parser.add_argument(
        "--repo", type=Path, default=Path(__file__).resolve().parents[1]
    )
    args = parser.parse_args(argv)

    hits = scan(args.repo, args.denylist)
    print("\n".join(hits) if hits else "clean")
    return 1 if hits else 0


if __name__ == "__main__":
    sys.exit(main())
