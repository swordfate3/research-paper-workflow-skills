#!/usr/bin/env python3
"""Check whether a paper reproduction repo has the expected artifact skeleton."""

from __future__ import annotations

import argparse
from pathlib import Path


REQUIRED_PATHS = [
    "README.md",
    "docs/paper_to_code_map.md",
    "docs/implementation_gap_checklist.md",
    "docs/usage_guide.md",
    "experiments",
    "tests",
]


EXPLANATION_PATHS = [
    "docs/论文通俗解读.md",
    "docs/paper_plain_language_explanation.md",
]


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("repo", nargs="?", default=".", help="Repository root to check")
    args = parser.parse_args()

    root = Path(args.repo).resolve()
    missing = [path for path in REQUIRED_PATHS if not (root / path).exists()]
    has_explanation = any((root / path).exists() for path in EXPLANATION_PATHS)

    if missing:
        print("Missing required artifacts:")
        for path in missing:
            print(f"- {path}")
    if not has_explanation:
        print("Missing plain-language explanation:")
        for path in EXPLANATION_PATHS:
            print(f"- {path}")

    if missing or not has_explanation:
        return 1

    print("Paper reproduction artifact skeleton looks complete.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
