# Tool and format fit

## Compare fit

Start with the hardest required case. Turn “supports export” into observable criteria such as offline operation, stable identifiers and successful import into both consumers. Separate requirements from preferences. A failed requirement rules out a candidate; an unverified one remains open regardless of price or speed.

Check supported settings and existing tools first. If a gap remains, compare the smallest working adjustment with one credible alternative. Verify versions and capabilities against [primary evidence](../../search/SKILL.md). Include a custom implementation only if someone can maintain it.

| Cost that could change the decision | Check |
| --- | --- |
| Compatibility | Adverse inputs, consumer formats, runtime versions and offline behavior |
| [Security, privacy and licensing](../../audit/SKILL.md#security-and-privacy-review) | Permissions, data destinations, retention, trust and distribution terms |
| Ownership | Integration, wrapper upkeep, upgrades, support horizon and realistic operating volume |
| [Exit](../../migrate/SKILL.md) | Export state, restore the incumbent, revoke temporary access and verify the result |

## Define a pilot

For advice, propose the comparison and expected effort. Run an [isolated trial](../../execute/references/Prototype.md) only within authority. Pin versions, workload, correctness requirements, [benefit threshold](../../execute/references/MeasuredImprovement.md), time limit, stop conditions and cleanup. Report which requirements passed, failed or remain unknown. A pilot alone cannot authorize a switch.

### Worked pilot

Allow half a day to compare two offline PDF renderers on synthetic short and peak reports using the hardest font and layout. Require tagged headings, reading order and no new permissions. The largest report takes a median 44 seconds; the team would switch at 30 seconds or less. Repeat under matched conditions and inspect the output in the actual reader. A 26-second render that loses heading tags fails. If both fidelity and speed pass, weigh integration and recovery before [recommending replacement](../SKILL.md#recommend-the-next-step). Remove the isolated candidate.

## Recognize recurring mismatches

| Symptom | Discriminating check |
| --- | --- |
| XLSX transports a flat table | Round-trip CSV with explicit encoding, schema and nulls. Check leading zeros, dates, delimiters and missing values in both consumers. Preserve required sheets, formulas and approvals; a separate structured export can serve automation. |
| UI kit overrides break after upgrades | Compare a supported extension and a lower-level primitive on the hardest component. For an authorized [design](../../design/SKILL.md) pilot, check keyboard behavior, focus and maintenance effort. |
| Selective query loads an entire file | Tune column projection and filtering first. Compare identical records, peak memory and elapsed time before switching engines. |
| A codemod loses comments | Try a syntax-preserving representation on real project syntax. Check the diff as well as behavior. |
| ORM queries grow with row count | Try eager loading. Compare query counts and rows with pagination and repeated relationships. |
| CSV splitting loses fields | Exercise escaped quotes, quoted delimiters and embedded newlines using the producer’s dialect. |
| Layout changes break scheduled exports | Compare an authorized API’s fields, filters, pagination and limits with the UI’s actual export. |
| A static site runs an application server | Check request-time authentication, redirects and content needs. Verify exported routes, assets, caching and real 404s. |
| A faster library needs a migration | Compare saved time at actual frequency with switching and upkeep costs. Identify the workload that would reverse the decision. |

For missing capabilities, [verify setup](../../preflight/SKILL.md) in the target runtime. An HTTP response establishes reachability; keyboard operation needs an interaction check.
