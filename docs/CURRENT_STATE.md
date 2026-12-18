# Current State

> **Read this file first at the start of every coding session, and update it last.**
> It is the single source of truth for where this project actually is. If it
> disagrees with memory, assumption, or an older document, this file wins.

| Field | Value |
| --- | --- |
| Last updated | 2026-12-18 |
| Repository | [`gesh75/claude-mastery-hub`](https://github.com/gesh75/claude-mastery-hub) |
| Local path | `/Users/georgigaydarov/Projects/claude-mastery-hub` |
| Branch | `fix/dec-2026-cleanup` |
| Last merged PR | [#46](https://github.com/gesh75/claude-mastery-hub/pull/46) — December 2026 currency refresh |
| Open PRs | none yet — stale-reference cleanup is on `fix/dec-2026-cleanup`, pending PR |
| Latest CI on `main` | run [`50325997245`](https://github.com/gesh75/claude-mastery-hub/actions/runs/50325997245) — workflow `CI`, check `Quality gate`, event `push`, **success** |
| Tests | **184** — content-currency 18 · p0-responsive-navigation 16 · roadmap-dashboard 9 · persisted-state 20 · practice-lab-validation 21 · gate-hardening 13 · content-counts 5 · model-registry-rendering 13 · workflow-orchestration 8 · managed-agents 30 · evals 19 · context-engineering 12 |
| Branch protection | **active and verified** on `main` (see below) |
| Deployment | GitHub Pages serving `main`, live page byte-identical to the repo |
| Unresolved Critical/Important | none |

## Reading the current HEAD

This file deliberately does **not** record `main`'s commit SHA. A documentation
commit cannot contain its own squash SHA, so any recorded HEAD is already stale
the moment the PR merges — which happened twice before this was fixed.

A PR **number**, unlike its squash SHA, *is* knowable while the PR is being
written, so the row above names the PR that last touched this file and stays
accurate through its own merge. Read the live HEAD instead of recording it:

```bash
git rev-parse origin/main
```

A regression test enforces this: the header must not pin a 40-hex SHA, must name
the last merged PR, and must advertise a test count equal to the committed
anti-vacuity baseline.

## Branch protection on `main`

Applied and read back 2026-07-30; a direct push was rejected with
`protected branch hook declined`.

- pull request required before merging
- required status check: **`Quality gate`** (strict — branch must be up to date)
- `enforce_admins`: **true** (applies to the sole maintainer too)
- required approving reviews: 0 (sole-maintainer operation)
- force pushes blocked · branch deletion blocked
- conversation resolution required · no push-restriction bypass list

**Consequence:** every change to `main`, including documentation, goes through a
pull request with a green `Quality gate`.

## Quality gate

`.github/workflows/ci.yml` runs on `pull_request` → `main`, `push` → `main`, and
`workflow_dispatch`:

| Step | Enforces |
| --- | --- |
| `npm ci` | lockfile integrity |
| `scripts/check-diff.mjs` | whitespace/conflict errors over an **exact per-event commit range** |
| `npm audit --audit-level=high` | no high/critical advisories |
| `scripts/check-static.mjs` | YAML + JS AST + CSS structural integrity, offline guarantee, workflow self-check |
| `scripts/check-citations.mjs` | registry schema, two-way citations, host allowlist (zero network) |
| `npm test` (`CI=true`) | the Playwright suite; `forbidOnly` active |
| `scripts/check-test-results.mjs` | the suite actually ran what it claims, from a credible report |

Artifacts upload **only on failure** (7-day retention).

## Milestones

| # | Milestone | State |
| --- | --- | --- |
| #13 | P0 responsive containment + mobile nav a11y | merged `8e6f8fb` |
| #14 | Opus 5 currency + content-currency controls | merged `9924a6b` |
| #15 | Copilot custom instructions | merged `11cd194` |
| #16 | Enforced CI quality gate | merged `7f7f24f` |
| #17 | Documentation system + visual roadmap | merged `7be4ce3` |
| #18 | Persisted-state integrity | merged `7049355` |
| #19 | Practice Lab validation | merged `dc20627` |
| #20 | Final programme state + Notion sync | merged `59086b8` |
| #21 | External-audit findings closed | merged `f830158` |
| #22 | Advertised counts reconciled | merged `aae8d25` |
| #23 | CURRENT_STATE stops recording a volatile HEAD | merged `a44b472` |
| #24 | Personal email removed from public docs | merged `36df225` |
| #27 | MIT LICENSE added | merged `70bfd68` |
| #28 | Model registry rendering + citation gate | merged `fe53eb6` |
| #40 | Mutation harness (out-of-band, no exceptions) | merged `47e9ef1` |
| #41 | upload-artifact pin for Buildkite | merged `8c42e9f` |
| #42 | Buildkite first-parent diff range | merged `62b392d` |
| #43 | Buildkite incomplete push payload | merged `b4f7af6` |
| #44 | Gap scan + three CI pins | merged `6a89bcc` |
| #46 | December 2026 currency refresh (5.5/Fable 5.2, API 2026-10-21, Code Mode) | merged `a0d5353` |

## Deferred

**Maintainability consolidation.** Keep the app single-file unless extraction
produces a measurable maintenance benefit; never mix that with a behaviour fix.
Carried in `PROJECT_ROADMAP.md`; recorded here too so neither file undercounts.

## Next action

**Open and merge the stale-reference cleanup PR** (`fix/dec-2026-cleanup`),
then confirm the Pages deploy against its squash commit. After that, re-verify
`MODEL_FACTS` within 14 days of 2026-12-17 (`docs/CONTENT_CURRENCY_POLICY.md`
cadence); see `docs/audits/CONTENT_INVENTORY_2026-12-17.md` for the claims
marked Unable to verify that still need a primary source before publishing.

Do not inherit a section, diagram, Lab or test count from any document; derive it
at branch time, and exclude the dated `#changelog` block from every count guard
(`DECISION_LOG.md`, 2026-08-09).

The Notion page was last appended 2026-08-10 through the MCP connector.
It has not been re-synced for #40–#44 or the December 2026 currency pass;
see the divergence note in `docs/NOTION_SYNC.md`.
