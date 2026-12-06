#!/usr/bin/env python3
"""Point the session to the installed workflow and design guidance."""

import json
from pathlib import Path
import sys

SKILLS = Path(__file__).resolve().parents[1] / "skills"
EXECUTE = SKILLS / "execute" / "SKILL.md"
DESIGN = SKILLS / "design" / "SKILL.md"


def handle(payload):
    if not isinstance(payload, dict) or payload.get("hook_event_name") != "SessionStart":
        return {}
    return {"hookSpecificOutput": {
        "hookEventName": "SessionStart",
        "additionalContext": (
            f"The root agent owns the task. Use Mirket Execute ({EXECUTE}) for general guidance. "
            f"Before visual work or UI changes, load Design ({DESIGN}) and read the applicable guide before editing."
        ),
    }}


if __name__ == "__main__":
    try:
        payload = json.load(sys.stdin)
    except (ValueError, OSError):
        payload = None
    print(json.dumps(handle(payload)))
