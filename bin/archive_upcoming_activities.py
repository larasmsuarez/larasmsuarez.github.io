#!/usr/bin/env python3
"""Move completed upcoming activities into their configured data files."""

from datetime import date, datetime
from pathlib import Path
import argparse
import re

import yaml


ROOT = Path(__file__).resolve().parents[1]
UPCOMING_PATH = ROOT / "_data/upcoming_activities.yml"
DESTINATIONS = {
    "conferences": ROOT / "_data/conferences.yaml",
    "seminar_talks": ROOT / "_data/seminar_talks.yml",
}
DATE_PATTERN = re.compile(
    r"^(?P<month>[A-Za-z]+)\s+(?P<start>\d{1,2})"
    r"(?:-(?P<end>\d{1,2}))?,\s*(?P<year>\d{4})$"
)


def activity_end_date(value):
    match = DATE_PATTERN.fullmatch(value.strip())
    if not match:
        raise ValueError(f"Unsupported activity date format: {value!r}")
    end_day = match.group("end") or match.group("start")
    return datetime.strptime(
        f"{match.group('month')} {end_day} {match.group('year')}", "%B %d %Y"
    ).date()


def read_entries(path):
    entries = yaml.safe_load(path.read_text())
    if entries is None:
        return []
    if not isinstance(entries, list):
        raise ValueError(f"Expected a YAML list in {path}")
    return entries


def write_entries(path, entries):
    path.write_text(
        yaml.safe_dump(entries, allow_unicode=True, sort_keys=False, width=1000)
    )


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--today", type=date.fromisoformat, default=date.today())
    today = parser.parse_args().today

    upcoming = read_entries(UPCOMING_PATH)
    remaining = []
    moved = {name: [] for name in DESTINATIONS}

    for entry in upcoming:
        destination = entry.get("destination")
        if destination not in DESTINATIONS:
            remaining.append(entry)
            continue
        if activity_end_date(entry["date"]) >= today:
            remaining.append(entry)
            continue

        archived = {key: value for key, value in entry.items() if key != "destination"}
        moved[destination].append(archived)

    for name, entries in moved.items():
        if entries:
            existing = read_entries(DESTINATIONS[name])
            write_entries(DESTINATIONS[name], entries + existing)

    if len(remaining) != len(upcoming):
        write_entries(UPCOMING_PATH, remaining)

    for name, entries in moved.items():
        if entries:
            print(f"Archived {len(entries)} activity item(s) to {DESTINATIONS[name].name}")


if __name__ == "__main__":
    main()
