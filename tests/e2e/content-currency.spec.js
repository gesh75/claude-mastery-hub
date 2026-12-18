import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

const ROOT = new URL('../../', import.meta.url);

test.describe('5.5 / Fable 5.2 content currency', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('central model registry contains the verified current lineup', async ({ page }) => {
    const facts = await page.evaluate(() => ({
      verifiedAt: window.MODEL_FACTS_VERIFIED_AT,
      models: window.MODEL_FACTS,
      sources: window.MODEL_SOURCES
    }));

    expect(facts.verifiedAt).toBe('2026-12-17');
    expect(facts.models.opus).toMatchObject({
      name: 'Claude Opus 5.5',
      id: 'claude-opus-5-5',
      context: '1M tokens',
      maxOutput: '128K tokens',
      inputPrice: 4,
      outputPrice: 20,
      reliableKnowledgeCutoff: 'Jun 2026',
      trainingDataCutoff: 'Jun 2026'
    });
    expect(facts.models.opus.sources).toContain('opusSystemCard');
    expect(facts.models.opus.sources).toContain('opus55Launch');
    expect(facts.models.fable).toMatchObject({ id: 'claude-fable-5-2', inputPrice: 8, outputPrice: 40, cacheReadMultiplier: 0.025, cacheReadPrice: 0.2 });
    expect(facts.models.haiku.tierThresholdTokens).toBe(100000);
    expect(facts.models.haiku.overThresholdInputPrice).toBe(0.5);
    expect(facts.models.haiku.overThresholdOutputPrice).toBe(2.5);
    expect(facts.models.fable.positioning).toContain('most capable widely released');
    expect(facts.models.sonnet.positioning).toContain('speed and intelligence');
    expect(facts.models.haiku.positioning).toContain('Fastest');
    expect(facts.models.mythos.availability).toContain('verified');
    expect(facts.sources.opus55Launch.url).toBe(
      'https://www.anthropic.com/claude-opus-5-5'
    );
    expect(facts.sources.opusSystemCard.url).toBe(
      'https://www.anthropic.com/claude-opus-5-5-system-card'
    );
  });

  test('visible guidance distinguishes Fable, Opus, Sonnet, Haiku, and Mythos', async ({
    page
  }) => {
    const models = page.locator('#models');
    await expect(models).toContainText(
      "Fable 5.2 is Anthropic's highest-capability widely released model"
    );
    await expect(models).toContainText(
      'Opus 5.5 is the recommended starting model for most workloads'
    );
    await expect(models).toContainText('Sonnet 5.5 balances speed and intelligence');
    await expect(models).toContainText('Haiku 5.5 is the fastest current model');
    await expect(models).toContainText(
      'Mythos 5.2 is invitation-only for organizations verified'
    );
    await expect(models.locator('[data-model-rows="comparison"] tr')).toHaveCount(5);
    await expect(models).not.toContainText(
      "Opus 5.5 is Anthropic's most capable model"
    );
  });

  test('Opus 5.5 lesson covers specifications, behavior, migration, and availability', async ({
    page
  }) => {
    const lesson = page.locator('#whats-new');
    await expect(lesson).toContainText('September 22, 2026');
    await expect(lesson).toContainText('claude-opus-5-5');
    await expect(lesson).toContainText('1M-token context window');
    await expect(lesson).toContainText('128K maximum output');
    await expect(lesson).toContainText('$4 input / $20 output per MTok');
    await expect(lesson).toContainText('512-token prompt-cache minimum');
    await expect(lesson).toContainText('cannot be disabled');
    await expect(lesson).toContainText('low, medium, high, xhigh, and max');
    await expect(lesson).toContainText('returns a 400 error at every level');
    await expect(lesson).toContainText('Jun 2026 knowledge and training cutoff');
    await expect(lesson).toContainText('Fast mode');
    await expect(lesson).toContainText('$8 input / $40 output per MTok');
    await expect(lesson).toContainText('Claude API');
    await expect(lesson).toContainText('Amazon Bedrock');
    await expect(lesson).toContainText('Google Cloud');
    await expect(lesson).toContainText('Microsoft Foundry');
    await expect(lesson).toContainText('Opus 5 remains available');
    await expect(lesson).toContainText('effort sweep');
  });

  test('Opus 5.5 migration exceptions are taught without overstating them', async ({
    page
  }) => {
    const lesson = page.locator('#whats-new');

    // The documented Opus 5.5 exceptions must be visible to a learner. The
    // Opus 5 Web Fetch exception is NOT carried over: no Web Fetch exclusion
    // is stated for Opus 5.5 in its feature-support list.
    await expect(lesson).toContainText('Thinking cannot be turned off');
    await expect(lesson).toContainText('Forced tool choice');
    await expect(lesson).toContainText('Priority Tier does not support Opus 5.5');

    // Web Fetch must never be conflated with Web Search, and the tier limit
    // must never be presented as a limit on ordinary Opus 5 availability.
    await expect(lesson).not.toContainText('Web Fetch tool is not available on Opus 5.5');
    await expect(lesson).toContainText(
      'does not limit ordinary Opus 5.5 availability'
    );

    // Normal platform availability stays intact alongside the exceptions.
    const glance = lesson.locator('table').first();
    await expect(glance).toContainText('Amazon Bedrock');
    await expect(glance).toContainText('Google Cloud');
    await expect(glance).toContainText('Microsoft Foundry');
  });

  test('Fast mode scope is distinct from model platform availability', async ({
    page
  }) => {
    const lesson = page.locator('#whats-new');
    const cost = page.locator('#cost');

    // Fast mode is API + Claude Code (usage credits), not the cloud platforms.
    await expect(lesson).toContainText('Claude API (first-party)');
    await expect(cost).toContainText('not available with the Batch API');
    await expect(cost).toContainText('$16 / $80');
    await expect(cost).toContainText('Fable 5.2');

    // The restriction must be scoped to fast mode, not to the model.
    await expect(cost).toContainText(
      'that restriction is on fast mode, not on the models themselves'
    );

    // Throughput claim must not read as a latency guarantee.
    await expect(cost).toContainText('higher output tokens per second');
    await expect(cost).toContainText('not a guaranteed latency SLA');
    await expect(cost).not.toContainText('2.5× faster');
    await expect(cost).toContainText('$8 / $40');
  });

  test('extended output is scoped to the Message Batches API', async ({ page }) => {
    const api = page.locator('#api-sdk');
    await expect(api).toContainText('output-300k-2026-03-24');
    await expect(api).toContainText('on the Message Batches API only');
    await expect(api).toContainText('not the synchronous Messages API');
    await expect(api).toContainText('Opus 5.5 stays at 128K');
  });

  test('registry records the Opus 5 exceptions and fast-mode scope', async ({
    page
  }) => {
    const opus = await page.evaluate(() => window.MODEL_FACTS.opus);

    expect(opus.featureExceptions.join(' | ')).toContain('Thinking cannot be disabled');
    expect(opus.featureExceptions.join(' | ')).toContain('Forced tool choice');
    expect(opus.featureExceptions.join(' | ')).toContain('Priority Tier');
    expect(opus.fastMode.inputPrice).toBe(8);
    expect(opus.fastMode.outputPrice).toBe(40);
    expect(opus.fastMode.unavailableOn).toEqual(
      expect.arrayContaining([
        'Batch API',
        'Priority Tier',
        'Amazon Bedrock',
        'Claude Platform on AWS',
        'Google Cloud (Google managed)'
      ])
    );
    expect(opus.fastMode.availableOn).toContain('Managed Agents');
    expect(opus.fastMode.availableOn).toContain('claude-opus-5-5-fast');
    // Fast-mode exclusions must not leak into normal model availability.
    expect(opus.availability).toContain('Amazon Bedrock');
    expect(opus.availability).toContain('Google Cloud');
    expect(opus.availability).toContain('Microsoft Foundry');
    expect(opus.sources).toContain('migration');
    expect(opus.sources).toContain('opus55Launch');
    expect(opus.sources).toContain('apiMigration2026');
    expect(opus.sources).toContain('serviceTiers');
    expect(opus.sources).toContain('fastMode');
  });

  test('ARC-AGI-3 exact and rounded scores are shown as one labeled result', async ({
    page
  }) => {
    const benchmarks = page.locator('#opus-5-benchmarks');
    const row = benchmarks.locator('tr', { hasText: 'ARC-AGI-3' });

    // Both representations appear, and neither is left unexplained.
    await expect(row).toContainText('30.2%');
    await expect(row).toContainText('30.16%');
    await expect(row).toContainText('rounded');
    await expect(row).toContainText('exact');

    // They must read as one evaluation, not two competing results.
    await expect(row).toContainText('Same single result, two representations');

    // Effort and provenance stay attached to the number.
    await expect(row).toContainText('High');
    await expect(row).toContainText('ARC Prize-verified');
    await expect(row).toContainText('short testing window');

    // The registry keeps the exact value as the numeric field, and the
    // rounded value must genuinely be the rounding of it.
    const arc = await page.evaluate(() => window.BENCHMARK_EVIDENCE.arcAgi);
    expect(arc.exactScore).toBe(30.16);
    expect(arc.roundedScore).toBe(30.2);
    expect(Number(arc.exactScore.toFixed(1))).toBe(arc.roundedScore);
    expect(arc.effort).toBe('High');
    expect(arc.provenance).toBe('ARC Prize-verified');
    expect(arc.result).toContain('30.16%');
  });

  test('audit record does not claim the exact ARC score was unreproducible', async () => {
    const audit = await readFile(
      new URL('docs/audits/OPUS_5_CONTENT_INVENTORY_2026-07-28.md', ROOT),
      'utf8'
    );

    // The "unreproducible" claim may be quoted as withdrawn history, but must
    // never stand as an assertion. Every occurrence needs a nearby retraction
    // marker - this catches a live claim without banning the historical record.
    const claimPattern = /could not be reproduced|unreproducible|not reproducible/gi;
    const unretracted = [...audit.matchAll(claimPattern)].filter((match) => {
      const context = audit.slice(
        Math.max(0, match.index - 400),
        match.index + 400
      );
      return !/withdrawn|was wrong|revision note/i.test(context);
    });
    expect(
      unretracted.map((m) => m[0]),
      'every "unreproducible" mention must be marked as withdrawn'
    ).toEqual([]);

    // The document must record the corrected, sourced relationship...
    expect(audit).toContain('30.16%');
    expect(audit).toContain('30.2%');
    expect(audit).toMatch(/exact verified/i);
    expect(audit).toMatch(/rounded headline/i);

    // ...and must retain the revision history rather than erase it.
    expect(audit).toMatch(/withdrawn/i);
    expect(audit).toMatch(/Revision note/i);
  });

  test('benchmark claims expose provenance and limitations', async ({ page }) => {
    const benchmarks = page.locator('#opus-5-benchmarks');
    await expect(benchmarks).toContainText('Terminal-Bench 4.0');
    await expect(benchmarks).toContainText('Anthropic-reported');
    await expect(benchmarks).toContainText('CursorBench 4.0');
    await expect(benchmarks).toContainText('52.5%');
    await expect(benchmarks).toContainText('66.4%');
    await expect(benchmarks).toContainText('57.8%');
    await expect(benchmarks).toContainText('40.0%');
    await expect(benchmarks).toContainText('ARC-AGI-3');
    await expect(benchmarks).toContainText('ARC Prize-verified');
    await expect(benchmarks).toContainText('30.2%');
    await expect(benchmarks).toContainText('AutomationBench');
    await expect(benchmarks).toContainText('Zapier-reported');
    await expect(benchmarks).not.toContainText('26.2%');
    await expect(benchmarks).toContainText(
      'These results do not establish superiority for every workload'
    );
  });

  test('assessments teach current selection and Opus 5.5 migration', async ({ page }) => {
    const assessmentFacts = await page.evaluate(() => {
      const quizzes = window.QUIZ.models;
      const exam = window.EXAM;
      return {
        quizQuestions: quizzes.map((item) => item.q),
        quizOptions: quizzes.flatMap((item) => item.o),
        examQuestions: exam.map((item) => item.q),
        examOptions: exam.flatMap((item) => item.o),
        quizCount: quizzes.length,
        examCount: exam.length,
        labCount: window.LAB.length
      };
    });

    expect(assessmentFacts.quizCount).toBe(3);
    expect(assessmentFacts.examCount).toBe(20);
    // The Practice Lab count is asserted against what the project ADVERTISES,
    // not against a literal. Comparing LAB.length to itself would be vacuous;
    // comparing it to the visible claim is the drift this repo keeps hitting
    // (PR #22 existed to clean up exactly that class of stale number).
    const labClaimPattern = /(\d+)\s+hands[-\u2011]on\s+scenario\s+challenges/gi;

    // The "Recently updated" panel is DATED HISTORY, not a live claim: its entry
    // reads "Jul 2026 — New Practice Lab: 12 hands-on scenario challenges", which
    // records what shipped then. Binding it to the current count would force
    // rewriting the changelog every time a challenge is added. Strip it first.
    const indexHtml = await readFile(new URL('index.html', ROOT), 'utf8');
    const logStart = indexHtml.indexOf('<details class="anim-x" id="changelog"');
    expect(logStart, 'the changelog block must still be findable to be excluded').toBeGreaterThan(0);
    const logEnd = indexHtml.indexOf('</details>', logStart);
    expect(logEnd, 'the changelog block must be closed').toBeGreaterThan(logStart);
    const liveIndexHtml = indexHtml.slice(0, logStart) + indexHtml.slice(logEnd);

    const claimSources = {
      'index.html': liveIndexHtml,
      'README.md': await readFile(new URL('README.md', ROOT), 'utf8')
    };
    let labClaims = 0;
    for (const [file, text] of Object.entries(claimSources)) {
      for (const match of text.matchAll(labClaimPattern)) {
        labClaims += 1;
        expect(
          Number(match[1]),
          `${file} advertises ${match[1]} Practice Lab challenges, but LAB holds ${assessmentFacts.labCount}`
        ).toBe(assessmentFacts.labCount);
      }
    }
    expect(labClaims, 'the challenge count must be advertised somewhere').toBeGreaterThan(0);
    expect(assessmentFacts.labCount).toBeGreaterThan(0);
    expect(assessmentFacts.quizOptions).toContain('Opus 5.5');
    expect(assessmentFacts.examOptions).toContain('Opus 5.5');
    expect(
      [...assessmentFacts.quizQuestions, ...assessmentFacts.examQuestions].some(
        (question) => question.includes('Opus 5') && question.includes('Opus 5.5')
      )
    ).toBe(true);
  });

  test('currency policy records owner, cadence, triggers, and source rules', async () => {
    const policy = await readFile(
      new URL('docs/CONTENT_CURRENCY_POLICY.md', ROOT),
      'utf8'
    );

    expect(policy).toContain('Content owner');
    expect(policy).toContain('Verification cadence');
    expect(policy).toContain('Release-triggered review');
    expect(policy).toContain('Primary sources');
    expect(policy).toContain('MODEL_FACTS_VERIFIED_AT');
    expect(policy).toContain('Pricing');
    expect(policy).toContain('Benchmark');
  });

  test('runtime remains offline-capable and error-free', async ({ page }) => {
    const externalRequests = [];
    const errors = [];
    page.on('request', (request) => {
      if (!request.url().startsWith('http://127.0.0.1:4173')) {
        externalRequests.push(request.url());
      }
    });
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('requestfailed', (request) =>
      errors.push(`requestfailed: ${request.url()}`)
    );

    // The shared beforeEach already navigated, so a plain reload would only
    // ever observe a warm load with localStorage already populated. Clear the
    // persisted learning-engine state first so this covers a cold first visit,
    // which is where first-run-only errors would surface.
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
    await page.reload();
    await expect(page.locator('#models')).toBeVisible();
    expect(externalRequests).toEqual([]);
    expect(errors).toEqual([]);
  });

  test('5.5 pricing tiers, cache multipliers, and Fable retention render from the registry', async ({ page }) => {
    const facts = await page.evaluate(() => window.MODEL_FACTS);
    expect(facts.fable.cacheReadMultiplier).toBe(0.025);
    expect(facts.fable.retentionNote).toContain('30-day');
    expect(facts.mythos.retentionNote).toContain('30-day');
    expect(facts.sonnet.priceNote).toBeUndefined();
    expect(facts.sonnet.standardInputPrice).toBeUndefined();
    const models = page.locator('#models');
    await expect(models).toContainText('over 100,000');
    await expect(models).toContainText('0.025x');
    await expect(page.locator('[data-model-fact="fable.retentionNote"]')).toContainText('Legacy ZDR');
    const indexHtml = await readFile(new URL('index.html', ROOT), 'utf8');
    const live = indexHtml.slice(0, indexHtml.indexOf('id="changelog"'));
    expect(live).not.toContain('intro through Aug 31');
    expect(live).not.toContain('then $3 / $15');
  });

  test('API 2026-10-21 guidance replaces sampling parameters in current guidance', async ({ page }) => {
    const api = page.locator('#api-sdk');
    await expect(api).toContainText('2026-10-21');
    await expect(api).toContainText('Authorization');
    await expect(api).toContainText('Bearer');
    await expect(api).toContainText('Apache 2.0');
    await expect(api).toContainText('compactionControl');
    await expect(api).toContainText('400 error even at default');
    await expect(page.locator('#prompting')).toContainText('2026-10-21');
    await expect(page.locator('#evals')).toContainText('rejects with a 400');
    const indexHtml = await readFile(new URL('index.html', ROOT), 'utf8');
    expect(indexHtml).not.toContain('anthropic-version</code></td><td><code>2023-06-01');
  });

  test('Code Mode, Claude Ship, self-hosted sandboxes, and Unified Claude are taught', async ({ page }) => {
    await expect(page.locator('#cli')).toContainText('CLAUDE_CODE_EXPERIMENTAL_CODE_MODE=1');
    await expect(page.locator('#cli')).toContainText('outside');
    await expect(page.locator('#slash')).toContainText('/skill-doctor');
    await expect(page.locator('#slash')).toContainText('plugin eval');
    await expect(page.locator('#slash')).toContainText('Claude Ship');
    await expect(page.locator('#managed-agents')).toContainText('allowed_domains');
    await expect(page.locator('#managed-agents')).toContainText('environment worker');
    await expect(page.locator('#managed-agents')).toContainText('/mnt/memory/');
    await expect(page.locator('#webapp')).toContainText('February 1, 2027');
    await expect(page.locator('#security')).toContainText('Code Mode');
  });

  test('independent audit fixes: exact benchmarks, fast-mode scope, Sonnet exceptions, tiered cache', async ({ page }) => {
    const facts = await page.evaluate(() => window.MODEL_FACTS);
    // Sonnet 5.5 exceptions cite the migration guide and teach between_tools.
    expect(facts.sonnet.sources).toContain('sonnet55Migration');
    expect(facts.sonnet.featureExceptions.join(' | ')).toContain('between_tools');
    expect(facts.sonnet.featureExceptions.join(' | ')).toContain('400 at xhigh/max');
    expect(facts.sonnet.featureExceptionsNote).toContain('Legacy');
    expect(facts.haiku.featureExceptions.join(' | ')).toContain('Priority Tier');
    // Fable/Mythos thinking cannot be disabled, like Opus.
    expect(facts.fable.featureExceptions.join(' | ')).toContain('Thinking cannot be disabled');
    expect(facts.mythos.featureExceptions.join(' | ')).toContain('Thinking cannot be disabled');
    // Fast-mode platform scoping per model.
    expect(facts.fable.fastMode.unavailableOn).toEqual(
      expect.arrayContaining(['Batch API', 'Priority Tier', 'Managed Agents', 'Amazon Bedrock', 'Claude Platform on AWS'])
    );
    expect(facts.mythos.fastMode.unavailableOn).toContain('Managed Agents');
    expect(facts.opus.fastMode.availableOn).toContain('Claude Code via usage credits');

    const lesson = page.locator('#whats-new');
    await expect(lesson).toContainText('between_tools');
    await expect(lesson).toContainText('no longer available for purchase');
    await expect(page.locator('#api-sdk')).toContainText('capabilities.thinking.types.between_tools.supported');
    await expect(page.locator('#api-sdk')).toContainText('customer-managed encryption keys');
    await expect(page.locator('#cost')).toContainText('not available on Amazon Bedrock, Microsoft Foundry, or Claude Platform on AWS');
    await expect(page.locator('#managed-agents')).toContainText('never widen');

    // Haiku 5.5 over-100K cache read ($0.05/MTok) and batch ($0.25 / $1.25) render in #models.
    const cacheTable = page.locator('#models table').filter({ hasText: '$0.20 / MTok' });
    await expect(cacheTable).toContainText('over 100,000 batch $0.25 / $1.25');
    await expect(cacheTable).toContainText('cache read $0.05 / MTok');
  });

  test('Dec 2026 cleanup: no stale cheatsheet caption, SVG labels, or subagent prices', async ({ page }) => {
    // #cheatsheet caption renders the registry date; the retired Sonnet 5
    // introductory-price note must never come back.
    const cheat = page.locator('#cheatsheet');
    await expect(cheat).not.toContainText('July 28, 2026');
    await expect(cheat).not.toContainText('temporary introductory price');
    await expect(cheat.locator('[data-model-fact="verifiedAt"]')).toHaveText('December 17, 2026');
    await expect(cheat).toContainText('over 100,000 prompt tokens');
    await expect(cheat).toContainText('restricted to verified organizations');

    // #models routing SVG: current tier names and Fable pricing only.
    const svgText = await page.evaluate(() => {
      const svg = document.querySelector('#models svg[aria-label*="four model lanes"]');
      return svg ? [...svg.querySelectorAll('text')].map((t) => t.textContent).join(' ') : '';
    });
    expect(svgText).toMatch(/Sonnet 5\.5/);
    expect(svgText).not.toMatch(/Sonnet 5(?!\.5)/);
    expect(svgText).not.toContain('$10/$50');
    expect(svgText).toContain('$8/$40');

    // #subagents routing table: current Haiku tier and full Opus 5.5 id.
    const sub = page.locator('#subagents');
    await expect(sub).not.toContainText('$1/$5');
    await expect(sub).toContainText('claude-opus-5-5');
    await expect(sub).toContainText('from $0.10/$0.50 per MTok');
  });
});
