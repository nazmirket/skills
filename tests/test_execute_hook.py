"""Exercise the packaged Execute lifecycle event contracts."""

import json
from pathlib import Path
import subprocess
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
HOOKS = ROOT / "hooks"
EXECUTE = ROOT / "plugins/mirket/hooks/execute.py"
EXECUTE_SKILL = ROOT / "skills/execute/SKILL.md"
DESIGN_SKILL = ROOT / "skills/design/SKILL.md"


def invoke(payload):
    result = subprocess.run(
        [sys.executable, "-I", str(EXECUTE)],
        input=payload if isinstance(payload, str) else json.dumps(payload),
        text=True, capture_output=True, check=True,
    )
    return json.loads(result.stdout)


class ExecuteHookTest(unittest.TestCase):
    def test_guidance_runs_at_session_start_only(self):
        hooks = json.loads((HOOKS / "hooks.json").read_text())["hooks"]
        self.assertEqual(set(hooks), {"SessionStart"})
        commands = [hook["command"] for group in hooks["SessionStart"] for hook in group["hooks"]]
        self.assertEqual(len(commands), 1)
        self.assertIn("/hooks/execute.py", commands[0])

    def test_session_context_points_to_installed_guidance(self):
        packaged = EXECUTE.parents[1]
        guidance = (ROOT / "instructions/AGENTS.md").read_text(encoding="utf-8").strip()
        for skill in (EXECUTE_SKILL, DESIGN_SKILL):
            relative = skill.relative_to(ROOT)
            self.assertTrue((packaged / relative).is_file())
            placeholder = f"`{relative.as_posix()}`"
            self.assertIn(placeholder, guidance)
            guidance = guidance.replace(placeholder, f"`{packaged / relative}`")
        for source in ("startup", "resume", "clear", "compact", "fork"):
            with self.subTest(source=source):
                output = invoke({"hook_event_name": "SessionStart", "source": source})["hookSpecificOutput"]
                self.assertEqual(output["hookEventName"], "SessionStart")
                self.assertEqual(output["additionalContext"], guidance)

    def test_unknown_or_invalid_events_have_no_effect(self):
        for payload in ("", "{", [], {"hook_event_name": "Stop"},
                        {"hook_event_name": "UserPromptSubmit", "prompt": "private sample prompt"}):
            with self.subTest(payload=payload):
                self.assertEqual(invoke(payload), {})


if __name__ == "__main__":
    unittest.main()
