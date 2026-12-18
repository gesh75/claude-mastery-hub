# Content inventory — 2026-12-17 currency pass

Date of verification: 2026-12-17. Method: every claim below was checked
against a primary Anthropic source (`platform.claude.com`,
`code.claude.com`, `www.anthropic.com`, `claude.com/changelog`) or an
official benchmark owner, fetched on 2026-12-17. No claim is published
from memory. Status values follow `docs/CONTENT_CURRENCY_POLICY.md`:
`Verified`, `Changed from hypothesis`, `Unable to verify` (omitted from
published prose unless explicitly labelled historical).

Baseline re-measured from the tree on 2026-12-17 (not inherited):
`origin/main` = `6a89bcc987e9adace2c87c41347ae3fddd3a66d7`, clean except
untracked `HANDOFF_GROK.md`. `.master-cb` = 43, `section.sec` = 44,
`.diagram` (`class="diagram"`) = 24, `nav-track` = 6, LAB ids = 25.
Baseline `npm run verify`: 176 passed. Baseline `npm run mutation`:
11/11 killed. `MODEL_FACTS_VERIFIED_AT` was `2026-07-28` (stale),
`WORKFLOW_FACTS_VERIFIED_AT` and `MANAGED_AGENT_FACTS_VERIFIED_AT`
were `2026-08-09` (stale).

## Track A — models, pricing, caching, retirements

| Claim | Verdict | Primary source |
| --- | --- | --- |
| Fable 5.2 `claude-fable-5-2`, Nov 9 2026, 1M/128K, Jun 2026 cutoffs, adaptive always-on, default effort `high`, $8/$40 | Verified | platform.claude.com/docs/en/models/fable-5-2/overview; models/overview |
| Mythos 5.2 `claude-mythos-5-2`, same specs/pricing, verified organisations only | Verified | platform.claude.com/docs/en/models/mythos-5-2/overview |
| Fable/Mythos 5.2 cache read 0.025x = $0.20, 5m $10, 1h $16; Batch $4/$20; Fast $16/$80 | Verified | platform.claude.com/docs/en/about-claude/pricing |
| Fable/Mythos 5.2 require 30-day retention; not Legacy ZDR unless expressly authorised; 400 without it | Verified | platform.claude.com/docs/en/models/fable-5-2/migration-guide |
| Fable/Mythos 5.2 not on Priority Tier | Verified | fable-5-2/migration-guide |
| Forced tool choice 400 on Fable 5.2, Mythos 5.2, Opus 5.5 **and Sonnet 5.5** | Changed from hypothesis | platform.claude.com/docs/en/build-with-claude/thinking |
| Opus 5.5 `claude-opus-5-5`, Sep 22 2026, 1M/128K, Jun 2026, adaptive always-on, default `medium`, $4/$20 | Verified | platform.claude.com/docs/en/models/opus-5-5/overview |
| Opus 5.5 cache 0.05x = $0.20, 5m $5, 1h $8; Batch $2/$10; Fast $8/$40 (API, Google Cloud Anthropic-managed, Foundry Azure-hosted) | Verified | pricing page; opus-5-5/whats-new-opus-5-5 |
| Opus 5.5 thinking cannot be disabled (400) | Verified | opus-5-5/whats-new-opus-5-5 |
| Opus 5.5 Priority Tier not supported | Verified | opus-5-5/migration-guide |
| Opus 5.5 Web Fetch exception carried from Opus 5 | Changed from hypothesis — no Web Fetch exclusion stated for 5.5; omitted | opus-5-5/whats-new-opus-5-5 (Feature support) |
| Sonnet 5.5 `claude-sonnet-5-5`, Sep 28 2026, 1M/128K, Jun 2026, adaptive, default `high`, $2/$10, cache 0.05x=$0.10, Batch $1/$5 | Verified | platform.claude.com/docs/en/models/sonnet-5-5/overview; pricing |
| Sonnet 5 $2/$10 now standard; $3/$15 rise Sep 1 2026 will not occur | Verified | pricing footnote 3 |
| Sonnet 5.5 rejects `thinking: disabled`; use `between_tools` at high or below | Verified | build-with-claude/thinking |
| Haiku 5.5 `claude-haiku-5-5`, Oct 7 2026, 1M/128K, Jun 2026, adaptive, default `medium` | Verified | platform.claude.com/docs/en/models/haiku-5-5/overview |
| Haiku 5.5 tiered: ≤100K prompt $0.10/$0.50 (5m $0.125, 1h $0.20, read $0.01, Batch $0.05/$0.25); >100K $0.50/$2.50 (5m $0.625, 1h $1, read $0.05, Batch $0.25/$1.25), per-request, counts cache tokens | Verified | pricing page |
| Sonnet 4.5 retired Nov 30 2026 → Sonnet 5.5 | Verified | platform.claude.com/docs/en/about-claude/model-deprecations |
| Opus 4.5 deprecated Nov 23 2026, retires Jan 22 2027 → Opus 5.5 | Verified | model-deprecations |
| Models API `line` and `capabilities.thinking.types` (`disabled`/`between_tools`) | Verified (follow-up) | platform.claude.com/docs/en/models/overview (Using the Models API) |
| Plan API credits; Ultra tier details | Unable to verify — omitted | — |
| Opus 5.5 CursorBench 52.5% at default medium vs Fable 5.1 max 51.8%, Opus 5 max 46.6%, GPT-5.6 Sol 41.7% | Verified | www.anthropic.com/claude-opus-5-5 |
| Opus 5.5 Terminal-Bench 4.0 at xhigh matches GPT-6 Astra (high) ~40% cost; SE ±2.6 | Verified | www.anthropic.com/claude-opus-5-5 |
| Opus 5.5 AutomationBench (Zapier, no fallback, safeguards=failures) outscores Opus 5/GPT-5.6 Sol at every effort | Verified (qualitative) | www.anthropic.com/claude-opus-5-5 |
| Full launch image-table exact scores | Unable to verify from text — omitted per policy (no chart-pixel inference) | — |
| ARC-AGI-3 Opus 5 30.16% exact / 30.2% rounded | Verified previously; retained as labelled historical | arcprize.org/results/anthropic-claude-opus-5 |

## Track B — API `2026-10-21`, SDKs, primitives

| Claim | Verdict | Primary source |
| --- | --- | --- |
| API `2026-10-21` upgrade from `2023-06-01` | Verified | platform.claude.com/docs/en/api/migration-2026-10-21 |
| `temperature`/`top_p`/`top_k` → 400 even at defaults | Verified | migration-2026-10-21 |
| Assistant `document` block → 400; user text `citations` → 400 | Verified | migration-2026-10-21 |
| Admin `workspace_id` removed → `scope`; other renames in table | Verified | migration-2026-10-21 |
| SDK majors Python 2.0.0, TS 1.0.0, Go 2.0.0 (`/v2`), Java 3.0.0, C# 13.0.0, PHP 1.0.0, Ruby 2.0.0, ant CLI 2.0.0 | Verified | migration-2026-10-21 upgrade steps |
| `Authorization: Bearer` replaces `X-Api-Key`; one credential per client | Verified | migration-2026-10-21 |
| Apache 2.0 licence (was MIT) | Verified | migration-2026-10-21 |
| Client-side `compactionControl` removed | Verified | migration-2026-10-21 |
| Compact on demand beta `compact-2026-09-04` on Opus 5.5 | Verified | opus-5-5/whats-new-opus-5-5 |
| User profiles + `enforcement_status` + `webhooks-2026-10-07` | Verified | platform.claude.com API reference (beta user_profiles) |
| Rust SDK beta | Unable to verify — omitted | — |
| Advisor tool beta (`advisor-tool-2026-03-01`), `advisor_redacted_result` | Verified | platform.claude.com/docs/en/agents-and-tools/tool-use/advisor-tool |
| Per-message effort beta | Verified | opus-5-5 whats-new feature support |
| OpenTelemetry export out of beta | Verified | platform.claude.com release notes |
| Inference hooks GA; org Web Fetch toggle; project tags | Unable to verify — omitted | — |

## Track C — Claude Code, Managed Agents, apps

| Claim | Verdict | Primary source |
| --- | --- | --- |
| Code Mode experimental, `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE=1`, v2.1.323+ (cloud v2.1.331+), JS-batched tool calls, Ctrl+O, resume only with it on | Verified | code.claude.com/docs/en/code-mode |
| Code Mode models Opus/Sonnet/Haiku 5.5 + Fable 5.2; not HIPAA/gateway/Government | Verified | code.claude.com/docs/en/code-mode |
| Code Mode sandbox: shell follows sandbox settings; JS + file/web/MCP calls run **outside** sandbox | Changed from hypothesis | code.claude.com/docs/en/code-mode |
| `/skill-doctor` v2.1.252+; `claude plugin eval`/`eval init` v2.1.269+ | Verified | code.claude.com/docs/en/commands; plugins/cli-reference |
| `maxEffortLevel` v2.1.267+ | Verified | code.claude.com/docs/en/settings-reference |
| Claude Ship beta (Code Review GA + PR Steward + Claude Approvals beta) | Verified | claude.com/changelog/claude-ship-unblocks-pull-requests; code.claude.com/docs/en/claude-ship |
| `/design`, `/diff`, Desktop `/resume`, `--restricted`, fork/cross-session/auto defaults, Agent SDK versions | Unable to verify individually — omitted | — |
| Self-hosted sandboxes: `self_hosted` queue, environment worker, prebuilt workers (ant/Python/TS/Go), memory sync to `/mnt/memory/` not a live mount | Verified | platform.claude.com/docs/en/managed-agents/self-hosted-sandboxes; managed-agents/memory |
| Self-hosted Managed Agents (whole service, Helm, Compose dev-only) | Verified | platform.claude.com/docs/en/managed-agents/self-hosted |
| `web_search`/`web_fetch` `allowed_domains`/`blocked_domains`; tools run on Anthropic servers | Verified | platform.claude.com/docs/en/managed-agents/tools-web-restrictions |
| Multiagent web-tool domain combination (`allowed_domains` intersect, `blocked_domains` union) | Verified (follow-up) | platform.claude.com/docs/en/managed-agents/tools-web-restrictions (settings combine table) |
| 1000-agent dynamic workflows re-check; permission policies; Terraform/Bedrock betas; Console redesign | Unable to verify individually — omitted | — |
| Unified Claude (Chat+Cowork), default-on Nov/Dec 2026, Team separate experience deprecated Feb 1 2027 | Verified | claude.com/changelog/unified-claude-team-plans |
| Cowork task migration; Duet; Sheets etc GA; Model Router; Smart Reports; MCP Tunnels GA | Unable to verify — omitted | — |
| Existing 12 `MANAGED_AGENT_FACTS` entries | Sources still resolve; entries retained, date bumped, 2 added. Not individually re-certified beyond source resolution | existing managedAgents* sources |

## Decisions forced by verification

1. No `claude.com` in `MODEL_SOURCES` — registry stays on the existing
   allowlist; changelog facts are prose links only. Allowlist files unchanged.
2. Opus 5.5 exceptions are not Opus 5's: Web Fetch omitted; thinking-disabled,
   forced tool choice, Priority Tier stated.
3. Benchmark numbers published only where launch text states them (CursorBench
   numeric; Terminal-Bench conditions; AutomationBench qualitative).

## Independent audit follow-up fixes (2026-12-17, same branch)

Re-verified against the plain HTML table on
`https://www.anthropic.com/claude-opus-5-5` and the fast-mode, Sonnet 5.5
migration, service-tier, multiagent, and models-overview pages:

- Terminal-Bench 4.0 exact scores now published (Opus 5.5 66.4% at `xhigh`
  vs GPT-6 Astra 57.9%, Fable 5.1 55.8%, Opus 5 52.3%); the ~40%-of-cost and
  ~1/5-of-cost statements are accuracy-vs-cost-curve claims, now separated.
- CursorBench 4.0: 57.8% at `max` and 52.5% at default (`medium`) both published.
- AutomationBench: Zapier 40.0% (no fallbacks) vs Opus 5 26.9%, GPT-5.6 Sol
  28.8%, GPT-6 Astra 41.4% (public leaderboard); no-fallback limitation kept.
- Fast mode: per-model platform tables corrected (Opus 5.5 adds Managed
  Agents and Claude Code usage credits; not on Google-managed, Bedrock,
  Platform on AWS, Batch, or Priority Tier. Fable/Mythos 5.2 fast mode is
  not in Managed Agents. Claude Code `/fast` excludes Bedrock, Foundry,
  and Platform on AWS).
- Sonnet 5.5 `featureExceptions` added with the migration-guide citation:
  `disabled` 400, `between_tools` at low/medium/high (400 at xhigh/max),
  forced tool choice 400, Legacy Priority Tier unsupported.
- Priority Tier is Legacy (existing commitments only, no longer for
  purchase) and unsupported across the 5.x models, including Haiku 5.5.
- Fable/Mythos 5.2: thinking-disabled 400 added; CMEK structured-outputs
  restriction taught in `#api-sdk`.
- Managed Agents: `multiagentRosterCap` note now `subagents.predefined_agents`
  (workflows list capped separately; inline agents on by default);
  `threadCap` note now exempts advisor **and** workflow run threads.
  Remaining entries re-verified 2026-12-17 (beta headers, `cloud`, budget
  `limit`, 500-skill cap, 3 webhook attempts, session statuses,
  `parent_thread_id`); two corrections found and fixed: Skills API is GA
  (`skills-2025-10-02` legacy/optional) and vaults gained the `wag`
  credential type.
- `modelsOverview` source URL canonicalised to
  `https://platform.claude.com/docs/en/models/overview`.
