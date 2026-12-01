# 0006: Install a runtime-only marketplace package

**Status:** Accepted

The maintainer chose to keep plans, briefs and raw evidence local. The public architecture decisions live in `docs/decisions/`. This repository ignores its entire `.work/` directory. This changes the current source tree, not old Git revisions or previously distributed copies.

Both marketplaces install `plugins/mirket/`. Hosts may copy a local plugin directory wholesale, including ignored files, so Git ignore rules or archive filters alone do not isolate a root install. The package contains regular files generated from the canonical root catalog, compatibility manifests, hooks, supporting references, instructions, artwork and license. The package check compares its full inventory and contents with the sources. Keep development files outside it.

This narrows the installation source from [decision 0004](0004-RootSkillsCatalog.md) while preserving the existing install ID, resource layout and skills-only consumers. Copying costs one generated directory, but avoids the broken external symlinks observed in earlier host trials. OpenCode retains its npm allowlist. Revisit the generated copy if both marketplaces support a verified install-time file allowlist.
