# 0008: Let the host control delegation by default

**Status:** Accepted. Supersedes the default in [0007](0007-OpenCodeRootDelegation.md).

OpenCode controls worker depth and permissions. Mirket used to query session ancestry for every subagent permission and deny even a host-approved call when lookup failed. Shared Plan text also imposed that policy on other hosts, including when the adapter check was disabled.

Keep integration and verification with the task owner. Use host policy by default and preserve the optional root-only restriction for installations that require it. Those installations should set `rootDelegation: true` before upgrading. The option never grants access, and it fails closed when ancestry is unknown. Test default and explicit behavior independently of startup instructions and design-path checks.
