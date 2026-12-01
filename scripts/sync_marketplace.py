"""Build or check the self-contained Codex and Claude Code installation directory."""

import argparse
from pathlib import Path
import shutil
import sys

ROOT = Path(__file__).resolve().parents[1]
PACKAGE = ROOT / "plugins/mirket"
FILES = (
    ".claude-plugin/plugin.json", ".codex-plugin/plugin.json", "LICENSE", "README.md",
    "assets/mirket.png", "hooks/hooks.json", "hooks/execute.py", "hooks/cleanup.py",
    "instructions/AGENTS.md", "instructions/CLAUDE.md", "skills/execute/LICENSE",
    "skills/design/LICENSE", "skills/design/assets/content-stress.json", "skills/design/scripts/full-page.mjs",
)
PATTERNS = ("references/*.md", "skills/*/SKILL.md", "skills/*/agents/openai.yaml",
            "skills/*/references/*.md", "skills/design/references/*/*.md")


def sync(check):
    files = {Path(name) for name in FILES}
    for pattern in PATTERNS:
        files.update(path.relative_to(ROOT) for path in ROOT.glob(pattern))
    directories = {parent for file in files for parent in file.parents}

    if PACKAGE.resolve() != PACKAGE:
        raise ValueError("Marketplace destination must not use symlinks")
    for path in PACKAGE.rglob("*"):
        relative = path.relative_to(PACKAGE)
        if path.is_symlink() or relative not in (directories if path.is_dir() else files):
            raise ValueError(f"Unexpected package path: {relative}. Review and remove it before syncing.")

    for relative in sorted(files):
        source = ROOT / relative
        if source.resolve() != source or not source.is_file():
            raise ValueError(f"Expected a regular runtime source: {relative}")
        target = PACKAGE / relative
        if target.is_file() and source.read_bytes() == target.read_bytes():
            continue
        if check:
            raise ValueError(f"Missing or stale package file: {relative}. Run python3 scripts/sync_marketplace.py.")
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, target)
    print(f"Verified {len(files)} marketplace files." if check else f"Synced {len(files)} marketplace files.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="verify without writing")
    try:
        sync(parser.parse_args().check)
    except (OSError, ValueError) as error:
        sys.exit(str(error))
