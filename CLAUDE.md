# CLAUDE.md — Project memory for Claude Mastery Hub

> **Checkpoint: December 2026 currency pass** · last updated 2026-12-17
> Read this first. It's the durable brief so any new session starts grounded.

## Session protocol (read this first)

**Every coding session must read `docs/CURRENT_STATE.md` first and update it last.**
It is the single source of truth for branch, HEAD, active PR, CI run, test count,
branch protection, and the one current next action. If it disagrees with memory or
an older document, it wins. Supporting documents:
`docs/PROJECT_ROADMAP.md` (plan and invariants) ·
`docs/DECISION_LOG.md` (why, and what it rules out) ·
`docs/CHANGELOG_EXECUTION.md` (what shipped, with evidence) ·
`docs/roadmap/index.html` (offline visual dashboard) ·
`docs/audits/CONTENT_INVENTORY_2026-12-17.md` (latest claim inventory).

**`main` is protected** (`enforce_admins: true`). Every change — including a
one-line documentation fix — goes through a PR with a green `Quality gate`.
Direct pushes are rejected server-side.

## What this is
An interactive, **single-file** educational guide to mastering Claude (the app,
Claude Code, the API & Agent SDK, MCP, skills, subagents, hooks, plugins,
multi-agent workflows, Managed Agents) plus an "AI Foundations 101" track.

- **Live page:** https://gesh75.github.io/claude-mastery-hub/ (GitHub Pages)
- **Repo:** `gesh75/claude-mastery-hub` (owner: `@gesh75`)
- **Everything ships in `index.html`** — inline CSS + JS, **zero dependencies,
  fully offline**. No build step. `open index.html` just works.

## Architecture (all inside `index.html`)
- **Layout:** CSS grid `.layout{grid-template-columns:288px 1fr}`; collapsible
  sidebar via `html.nav-hidden`; mobile breakpoint `@media(max-width:920px)`.
- **Sections:** `<section class="sec" id="..." data-id="...">`. Six nav tracks:
  Foundations · Claude Code Core · Power Features · Mastery · **Practice** ·
  AI Foundations. Reveal-on-scroll via IntersectionObserver (`.sec`→`.sec.in`).
  Advertised counts are derived from the DOM at branch time and guarded by
  `tests/e2e/content-counts.spec.js`; never inherit a count from a document.
- **Data-driven learning engines** (near end of file):
  - `QUIZ` — per-section quizzes keyed by section id.
  - `EXAM` — the 20-question final exam (`#exam`), ranked tiers.
  - `LAB` — the **Practice Lab** (`#lab`): hands-on scenario challenges,
    two types (`type:"cmd"` typed answer with `accept`/`startsWith` matching,
    or `type:"choice"`); each has `hint`, `sol`/`solText`, and a `why` note.
    "Show solution" unlocks only after an attempt.
- **Volatile facts registry:** `MODEL_FACTS`, `MODEL_SOURCES`,
  `BENCHMARK_EVIDENCE` (+ `WORKFLOW_FACTS`, `MANAGED_AGENT_FACTS`) are pure
  top-level literal `var`s rendered into the DOM by `renderRegistry()`.
  `scripts/registry-schema.json` closes every object
  (`additionalProperties: false`); the renderer must consume every field.
- **localStorage keys:** `claude_hub_quiz_v1`, `claude_hub_exam_v1`,
  `claude_hub_mastery_v1`, `claude_hub_nav_v1`, `claude_hub_lab_v1`.

## Conventions & hard-won gotchas
- **NEVER name a JS variable `top`.** It collides with the read-only
  `window.top` global (enforced via AST by `check-static.mjs`). Use `topBtn`.
- **Never emit raw `\U0001...` escapes in JS strings** — they leak literally.
  `check-static.mjs` fails on leaked escape artifacts.
- **Never use locale-dependent formatters.** Dates use deterministic
  `longDate()`; numbers use `groupDigits()`.
- **Verify every change** with `npm run verify` and `npm run mutation`
  (100% of mutants killed, zero exceptions) before shipping. Keep
  `retries: 0`; never add `continue-on-error` or `|| true` to workflows.
  Raise `scripts/expected-tests.json` whenever tests are added.
- **Facts must be verified before writing** against primary sources
  (`platform.claude.com`, `code.claude.com`, `www.anthropic.com`,
  `claude.com/changelog`). Registry sources stay on the
  `check-citations.mjs` host allowlist; mark anything unverifiable
  "Unable to verify" and omit it (`docs/CONTENT_CURRENCY_POLICY.md`).
- The dated `#changelog` block is history: never rewrite prior entries to
  match live counts. Append a new dated entry at the top instead.

## Current model lineup (verified 2026-12-17 — re-verify before editing)
| Model | ID | Role |
|---|---|---|
| Fable 5.2 | `claude-fable-5-2` | Highest-capability widely released ($8/$40; cache read 0.025x) |
| Opus 5.5 | `claude-opus-5-5` | Recommended start for most workloads ($4/$20; cache read 0.05x) |
| Sonnet 5.5 | `claude-sonnet-5-5` | Speed/intelligence balance ($2/$10; cache read 0.05x) |
| Haiku 5.5 | `claude-haiku-5-5` | Fastest; tiered pricing by prompt length (from $0.10/$0.50) |
| Mythos 5.2 | `claude-mythos-5-2` | Fable 5.2 for verified organizations only |

All current models: 1M context, 128K max output, Jun 2026 cutoffs.
Fable/Mythos 5.2 require 30-day retention (no Legacy ZDR without express
authorization) and are not on Priority Tier. Opus 5.5 thinking cannot be
disabled and forced `tool_choice` returns 400 (also Fable/Mythos 5.2 and
Sonnet 5.5); Opus 5.5 is not on Priority Tier. API version `2026-10-21`
rejects `temperature`/`top_p`/`top_k` even at defaults; SDKs send
`Authorization: Bearer` and are Apache 2.0. Sonnet 4.5 retired
2026-11-30; Opus 4.5 retires 2027-01-22 (Anthropic-operated platforms).

## Ship flow
1. Branch from `origin/main` (`git fetch origin && git checkout -B <branch> origin/main`).
2. Edit (atomic, `assert count == 1` for targeted `index.html` edits) → verify.
3. Conventional Commits (lowercase imperative, no trailing period, no
   `Co-authored-by` trailers), one concern per PR.
4. Push, open a PR, merge only with a green strict `Quality gate`.
5. Confirm the deploy via the Pages build for the squash commit.

## History (merged PRs, condensed)
#13 P0 responsive/nav a11y · #14 Opus 5 currency + model registry ·
#15 Copilot instructions · #16 enforced CI gate + branch protection ·
#17 docs system + roadmap dashboard · #18 persisted-state integrity ·
#19 Practice Lab validation · #20 final programme state · #21 external-audit
findings · #22 advertised counts reconciled · #23 CURRENT_STATE stops pinning
HEAD · #24 email removed · #27 LICENSE · #28 model registry rendering +
citation gate · #29 derive Lab count · #30 cookbook-tracks plan ·
#31 workflow orchestration spine · #32–33 Managed Agents · #34 section-header
a11y · #35 evals track · #36 context engineering · #37 nav-icon a11y ·
#38–39 reconciliation closeout · #40 mutation harness · #41 upload-artifact
pin · #42 Buildkite diff range · #43 incomplete push payload · #44 gap scan.
The December 2026 currency pass (5.5/Fable 5.2, API 2026-10-21, Code Mode,
self-hosted Managed Agents) is on branch `currency/dec-2026-update` pending PR.

Merged branches are normally retained; don't delete one without being asked.
