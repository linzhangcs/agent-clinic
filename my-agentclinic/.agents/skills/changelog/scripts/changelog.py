#!/usr/bin/env python3
"""Maintain the project CHANGELOG.md from project-scoped Git commits."""

import argparse
import re
import subprocess
import sys
from collections import defaultdict
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, List, Optional


START_MARKER = "<!-- changelog:generated:start -->"
END_MARKER = "<!-- changelog:generated:end -->"
ENTRY_PATTERN = re.compile(r"^- (.*?)\s+<!-- commit: ([0-9a-f]{40}) -->\s*$")
CONVENTIONAL_PREFIX = re.compile(
    r"^(?:build|chore|ci|docs|feat|fix|perf|refactor|style|test)"
    r"(?:\([^)]+\))?!?:\s*",
    re.IGNORECASE,
)


@dataclass(frozen=True)
class Commit:
    hash: str
    date: str
    subject: str


def run_git(project_root: Path, *args: str) -> str:
    result = subprocess.run(
        ["git", *args],
        cwd=project_root,
        capture_output=True,
        text=True,
        check=True,
    )
    return result.stdout


def read_commits(project_root: Path) -> List[Commit]:
    output = run_git(
        project_root,
        "log",
        "--format=%H%x1f%ad%x1f%s",
        "--date=short",
        "--",
        ".",
    )
    commits: List[Commit] = []
    for line in output.splitlines():
        parts = line.split("\x1f", 2)
        if len(parts) == 3:
            commits.append(Commit(*parts))
    return commits


def clean_subject(subject: str) -> str:
    cleaned = CONVENTIONAL_PREFIX.sub("", subject).strip()
    if not cleaned:
        return subject.strip()
    return cleaned[0].upper() + cleaned[1:]


def preserved_bullets(existing: str) -> Dict[str, str]:
    bullets: Dict[str, str] = {}
    for line in existing.splitlines():
        match = ENTRY_PATTERN.match(line)
        if match:
            text, commit_hash = match.groups()
            bullets[commit_hash] = text
    return bullets


def render_generated(commits: List[Commit], preserved: Dict[str, str]) -> str:
    by_date: Dict[str, List[Commit]] = defaultdict(list)
    for commit in commits:
        by_date[commit.date].append(commit)

    lines = [START_MARKER]
    for date in sorted(by_date, reverse=True):
        lines.extend(["", f"## {date}", ""])
        for commit in by_date[date]:
            bullet = preserved.get(commit.hash, clean_subject(commit.subject))
            lines.append(f"- {bullet} <!-- commit: {commit.hash} -->")
    lines.extend(["", END_MARKER])
    return "\n".join(lines)


def update_content(existing: Optional[str], generated: str) -> str:
    if existing is None:
        return f"# Changelog\n\n{generated}\n"

    if START_MARKER in existing or END_MARKER in existing:
        if existing.count(START_MARKER) != 1 or existing.count(END_MARKER) != 1:
            raise ValueError("CHANGELOG.md has invalid generated-section markers.")
        start = existing.index(START_MARKER)
        end = existing.index(END_MARKER, start) + len(END_MARKER)
        return f"{existing[:start]}{generated}{existing[end:]}".rstrip() + "\n"

    lines = existing.splitlines()
    if not lines or lines[0].strip() != "# Changelog":
        raise ValueError("CHANGELOG.md must start with '# Changelog'.")
    remainder = "\n".join(lines[1:]).strip()
    suffix = f"\n\n{remainder}" if remainder else ""
    return f"# Changelog\n\n{generated}{suffix}\n"


def project_default() -> Path:
    return Path(__file__).resolve().parents[4]


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--check",
        action="store_true",
        help="Fail without writing when CHANGELOG.md is not current.",
    )
    parser.add_argument(
        "--root",
        type=Path,
        default=project_default(),
        help=argparse.SUPPRESS,
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    project_root = args.root.resolve()
    changelog = project_root / "CHANGELOG.md"

    try:
        commits = read_commits(project_root)
        existing = changelog.read_text(encoding="utf-8") if changelog.exists() else None
        generated = render_generated(commits, preserved_bullets(existing or ""))
        updated = update_content(existing, generated)
    except (subprocess.CalledProcessError, OSError, ValueError) as error:
        print(f"changelog: {error}", file=sys.stderr)
        return 2

    if existing == updated:
        print("CHANGELOG.md is up to date.")
        return 0

    if args.check:
        print("CHANGELOG.md is not up to date.", file=sys.stderr)
        return 1

    changelog.write_text(updated, encoding="utf-8")
    action = "Created" if existing is None else "Updated"
    print(f"{action} {changelog} with {len(commits)} commit entries.")

    status = run_git(project_root, "status", "--short", "--", ".")
    other_changes = [
        line for line in status.splitlines() if not line.endswith(" CHANGELOG.md")
    ]
    if other_changes:
        print(
            "Warning: uncommitted project changes are not represented in the changelog.",
            file=sys.stderr,
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
