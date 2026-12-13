#!/usr/bin/env python3
"""Point the session to the installed workflow and design guidance."""

import json
import os
import sys

PACKAGE = os.path.dirname(os.path.dirname(os.path.realpath(__file__)))


def handle(payload):
    if not isinstance(payload, dict) or payload.get("hook_event_name") != "SessionStart":
        return {}
    with open(os.path.join(PACKAGE, "instructions", "AGENTS.md"), encoding="utf-8") as source:
        guidance = source.read().strip()
    for name in ("execute", "design"):
        path = f"skills/{name}/SKILL.md"
        installed = os.path.join(PACKAGE, "skills", name, "SKILL.md")
        guidance = guidance.replace(f"`{path}`", f"`{installed}`")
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
