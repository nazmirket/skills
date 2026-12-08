#!/usr/bin/env python3
"""Point the session to the installed workflow and design guidance."""

import json
from pathlib import Path
import sys

PACKAGE = Path(__file__).resolve().parents[1]


def handle(payload):
    if not isinstance(payload, dict) or payload.get("hook_event_name") != "SessionStart":
        return {}
    guidance = (PACKAGE / "instructions/AGENTS.md").read_text(encoding="utf-8").strip()
    for name in ("execute", "design"):
        path = f"skills/{name}/SKILL.md"
        guidance = guidance.replace(f"`{path}`", f"`{PACKAGE / path}`")
    return {"hookSpecificOutput": {
        "hookEventName": "SessionStart",
        "additionalContext": guidance,
    }}


if __name__ == "__main__":
    try:
        payload = json.load(sys.stdin)
    except (ValueError, OSError):
        payload = None
    print(json.dumps(handle(payload)))
