"""Check the repository for private strings before it is pushed.

The terms to look for live in a deny-list file kept outside the repository, one
per line. A short term made only of letters and digits matches as a whole word;
any other term matches anywhere. OpenRouter keys and email addresses other than
GitHub's no-reply ones are always reported.

Tracked files, the index, everything reachable from any ref and the commit and
tag details are all checked.
"""

from __future__ import annotations

import argparse
import re
import subprocess
import sys
from pathlib import Path

KEY_PATTERN = re.compile(r"sk-or-[A-Za-z0-9-]{8,}", re.IGNORECASE)
NOREPLY_SUFFIX = "@users.noreply.github.com"
# Longer plain words are matched even when glued inside other text.
WHOLE_WORD_MAX = 5
# GitHub commits merges and web edits under this address.
GITHUB_COMMITTER = "noreply@github.com"


def scan(repo: Path, denylist: Path) -> list[str]:
    """Return one "<where>: <matched term>" line for each problem found."""
    terms = _read_terms(denylist)
    index = _index(repo)
    hits = _scan_files(repo, index, terms)
    hits += _scan_commits(repo, terms)
    hits += _scan_old_paths(repo, set(index), terms)
    hits += _scan_objects(repo, set(index.values()), terms)
    # A key can sit in a file name, which is part of "<where>".
    return list(dict.fromkeys(KEY_PATTERN.sub("[key]", hit) for hit in hits))


def _read_terms(denylist: Path) -> dict[str, re.Pattern[str]]:
    lines = (line.strip() for line in denylist.read_text("utf-8-sig").splitlines())
    terms = {}
    for line in lines:
        if not line or line.startswith("#"):
            continue
        pattern = re.escape(line.casefold())
        if line.isalnum() and len(line) <= WHOLE_WORD_MAX:
            # A short name must not match inside a longer word.
            pattern = rf"(?<![^\W_]){pattern}(?![^\W_])"
        terms[line] = re.compile(pattern)
    if not terms:
        raise ValueError(f"no terms in the deny-list {denylist}")
    return terms


def _matches(where: str, text: str, terms: dict[str, re.Pattern[str]]) -> list[str]:
    folded = text.casefold()
    hits = [f"{where}: {term}" for term, rx in terms.items() if rx.search(folded)]
    if KEY_PATTERN.search(text):
        # Never print the key itself.
        hits.append(f"{where}: OpenRouter key")
    return hits


def _index(repo: Path) -> dict[str, str]:
    """Map each tracked path to the blob staged for it."""
    entries = _git(repo, "ls-files", "-s", "-z").split("\0")
    index = {}
    for entry in filter(None, entries):
        details, path = entry.split("\t", 1)
        index[path] = details.split()[1]
    return index


def _scan_files(repo: Path, index: dict[str, str], terms) -> list[str]:
    hits = []
    for path in index:
        hits += _matches(f"path {path}", path, terms)
        # The staged copy is what a commit would contain.
        hits += _matches(path, _git(repo, "cat-file", "blob", f":{path}"), terms)
        working = repo / path
        if working.is_file():
            hits += _matches(path, working.read_text("utf-8", "replace"), terms)
    return hits


def _scan_commits(repo: Path, terms) -> list[str]:
    hits = []
    fields = "%h%x01%an%x01%ae%x01%cn%x01%ce%x01%B"
    # A repository with no commits yet prints nothing here.
    log = _git(repo, "log", "--all", "-z", f"--format={fields}")
    for record in filter(None, log.split("\0")):
        sha, author, email, c_name, c_email, message = record.split("\x01", 5)
        where = f"commit {sha}"
        hits += _matches(f"{where} message", message, terms)
        hits += _matches(f"{where} author", f"{author} <{email}>", terms)
        hits += _matches(f"{where} committer", f"{c_name} <{c_email}>", terms)
        if not email.lower().endswith(NOREPLY_SUFFIX):
            hits.append(f"{where} author: {email}")
        if c_email.lower() != GITHUB_COMMITTER and not c_email.lower().endswith(
            NOREPLY_SUFFIX
        ):
            hits.append(f"{where} committer: {c_email}")
    return hits


def _scan_old_paths(repo: Path, current: set[str], terms) -> list[str]:
    """Check paths that commits touched and the index no longer has."""
    # Object listings name each blob once, so renames need the commit diffs.
    log = _git(
        repo,
        *("-c", "log.showRoot=true", "log", "--all", "-z", "-m"),
        *("--no-renames", "--name-only", "--format=%x01%h"),
    )
    hits = []
    seen = set(current)
    sha = ""
    for token in log.split("\0"):
        token = token.lstrip("\n")
        if token.startswith("\x01"):
            sha = token[1:]
        elif token and token not in seen:
            seen.add(token)
            hits += [
                f"history path {token} (commit {sha}): {hit.rsplit(': ', 1)[1]}"
                for hit in _matches("", token, terms)
            ]
    return hits


def _scan_objects(repo: Path, staged: set[str], terms) -> list[str]:
    """Check every blob and annotated tag reachable from any ref."""
    paths = {}
    for line in _git(repo, "rev-list", "--all", "--objects").splitlines():
        sha, _, path = line.partition(" ")
        paths[sha] = path
    if not paths:
        return []

    output = _git_bytes(repo, "cat-file", "--batch", stdin="\n".join(paths).encode())
    hits = []
    position = 0
    while position < len(output):
        end = output.index(b"\n", position)
        sha, kind, size = output[position:end].decode().split()
        start = end + 1
        position = start + int(size) + 1
        if kind not in ("blob", "tag") or sha in staged:
            continue
        text = output[start : start + int(size)].decode("utf-8", errors="replace")
        if kind == "blob":
            where = f"history {paths[sha]} (blob {sha[:7]})"
            hits += _matches(where, text, terms)
        else:
            hits += _scan_tag(sha[:7], text, terms)
    return hits


def _scan_tag(sha: str, text: str, terms) -> list[str]:
    header, _, message = text.partition("\n\n")
    fields = dict(line.split(" ", 1) for line in header.splitlines())
    name = fields.get("tag", "")
    where = f"tag {name} ({sha})"
    hits = _matches(f"{where} name", name, terms)
    hits += _matches(f"{where} message", message, terms)
    if "tagger" in fields:
        # "Name <email> timestamp zone"
        tagger = fields["tagger"].rsplit(">", 1)[0]
        email = tagger.rpartition("<")[2]
        hits += _matches(f"{where} tagger", f"{tagger}>", terms)
        if not email.lower().endswith(NOREPLY_SUFFIX):
            hits.append(f"{where} tagger: {email}")
    return hits


def _git(repo: Path, *args: str) -> str:
    return _git_bytes(repo, *args).decode("utf-8", errors="replace")


def _git_bytes(repo: Path, *args: str, stdin: bytes = b"") -> bytes:
    # An explicit stdin avoids inheriting an unusable handle on Windows.
    result = subprocess.run(
        ["git", "-C", str(repo), *args],
        input=stdin,
        capture_output=True,
        check=True,
    )
    return result.stdout


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--denylist", type=Path, required=True)
    parser.add_argument(
        "--repo", type=Path, default=Path(__file__).resolve().parents[1]
    )
    args = parser.parse_args(argv)

    try:
        hits = scan(args.repo, args.denylist)
    except ValueError as error:
        print(error, file=sys.stderr)
        return 1
    print("\n".join(hits) if hits else "clean")
    return 1 if hits else 0


if __name__ == "__main__":
    sys.exit(main())
