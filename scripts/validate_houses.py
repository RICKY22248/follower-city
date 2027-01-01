#!/usr/bin/env python3
"""Validate data/houses.json for Follower City.

Checks every house entry for the rules described in README.md and fails with
a clear, contributor-friendly message. Used locally and in CI on every
pull request. Python 3 standard library only.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "houses.json"
ID_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
HEX_RE = re.compile(r"^#[0-9a-fA-F]{6}$")
GARDENS = {"tree", "flowers", "none"}


def main() -> int:
    try:
        data = json.loads(DATA.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"ERROR: could not read {DATA}: {exc}")
        return 1

    grid = data.get("grid", {})
    width, height = grid.get("width"), grid.get("height")
    houses = data.get("houses")
    errors = []
    if not isinstance(width, int) or not isinstance(height, int):
        errors.append("grid.width and grid.height must be integers")
        width = height = 0
    if not isinstance(houses, list):
        print("ERROR: 'houses' must be a list")
        return 1

    seen_ids, seen_plots = set(), set()
    for i, h in enumerate(houses):
        label = h.get("id", f"entry {i}") if isinstance(h, dict) else f"entry {i}"
        if not isinstance(h, dict):
            errors.append(f"{label}: house must be an object")
            continue
        if not ID_RE.match(str(h.get("id", ""))):
            errors.append(f"{label}: id must be lowercase letters, numbers and hyphens")
        if h.get("id") in seen_ids:
            errors.append(f"{label}: duplicate id")
        seen_ids.add(h.get("id"))
        for field in ("owner", "name"):
            value = h.get(field)
            if not isinstance(value, str) or not value.strip() or len(value) > 40:
                errors.append(f"{label}: {field} must be 1-40 characters")
        plot = h.get("plot", {})
        x, y = plot.get("x"), plot.get("y")
        if not (isinstance(x, int) and isinstance(y, int) and 0 <= x < width and 0 <= y < height):
            errors.append(f"{label}: plot x/y must be inside the {width}x{height} grid")
        elif (x, y) in seen_plots:
            errors.append(f"{label}: plot ({x}, {y}) is already taken - pick an empty plot")
        seen_plots.add((x, y))
        for field in ("wall", "roof"):
            if not HEX_RE.match(str(h.get(field, ""))):
                errors.append(f"{label}: {field} must be a hex colour like #f6c177")
        if h.get("floors") not in (1, 2, 3):
            errors.append(f"{label}: floors must be 1, 2 or 3")
        if h.get("garden") not in GARDENS:
            errors.append(f"{label}: garden must be one of {sorted(GARDENS)}")

    if errors:
        print("House validation failed:")
        for error in errors:
            print(f"  - {error}")
        return 1
    print(f"OK: {len(houses)} houses validated, {width * height - len(houses)} plots still empty.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
