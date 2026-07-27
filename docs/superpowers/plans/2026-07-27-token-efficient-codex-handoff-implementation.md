# Token-Efficient Codex Handoff Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a two-layer, source-linked handoff that lets a new Codex continue work on the landing page with minimal up-front context.

**Architecture:** `CODEX_START_HERE.md` is the complete short bootstrap layer. `CODEX_HANDOFF_FULL.md` is the selectively read operational reference; both point to existing canonical files instead of duplicating HTML, CSS, JavaScript, audit data, or the knowledge ledger.

**Tech Stack:** Markdown, static HTML/CSS/JavaScript, Node.js test runner, Playwright-driven browser checks.

## Global Constraints

- The project root is `/Users/pawelkulpan/Desktop/GPT WORK/SANDBOX/LANDING PAWEŁ`.
- Do not create `AGENTS.md`.
- Do not use the archived HTML as visual inspiration.
- Keep the landing funnel as landing page → `https://tally.so/r/obv7zX` → Calendly after the survey.
- Keep Calendly off the landing page.
- Keep the five-person limit in exactly two approved places.
- Do not publish unverified quotes, legal links, claims, counters, or results.
- Preserve the verified Sedno component contract unless a real readability or functional defect requires a minimal correction.
- Keep Inter at weights 400, 500, and 600; do not synthesize Inter 700.
- Use selective reads and source links instead of copying large project files.
- The folder is not a Git repository, so no commit step is possible.

---

### Task 1: Create the short bootstrap handoff

**Files:**
- Create: `CODEX_START_HERE.md`
- Read: `FINAL_REPORT.md`
- Read: `WORKLOG.md`
- Read: `knowledge-base/landing-summary-2026-07-27/knowledge-ledger.jsonl`
- Read: `docs/superpowers/specs/2026-07-27-token-efficient-codex-handoff-design.md`

**Interfaces:**
- Consumes: current verified state, business funnel, safety constraints, six portable knowledge-ledger interpretations, and canonical file paths.
- Produces: a self-contained first document for a new Codex task and a link to `CODEX_HANDOFF_FULL.md`.

- [x] **Step 1: Write the complete start document**

Include the absolute project path, current result, latest test state, business objective, conversion path, non-negotiable constraints, six portable lessons, minimal read order, token-saving rules, before/after-change procedures, and a copy-ready startup prompt.

- [x] **Step 2: Check the bootstrap contract**

Run:

```bash
test -f CODEX_START_HERE.md
rg -n "Ścieżka projektu|Aktualny stan|Cel biznesowy|Sześć wniosków|Minimalna kolejność|Oszczędzanie tokenów|Przed zmianą|Po zmianie|Prompt startowy|CODEX_HANDOFF_FULL.md" CODEX_START_HERE.md
```

Expected: the file exists and every required area is matched.

### Task 2: Create the selective full handoff

**Files:**
- Create: `CODEX_HANDOFF_FULL.md`
- Read: `index.html`
- Read: `assets/styles.css`
- Read: `assets/app.js`
- Read: `tests/site.spec.mjs`
- Read: `FINAL_REPORT.md`
- Read: `WORKLOG.md`
- Read: `SEKCJA_SEDNO_dla_Codex.md`
- Read: `reports/typography-audit.json`
- Read selectively: `knowledge-base/landing-summary-2026-07-27/generated/KNOWLEDGE_BASE.md`

**Interfaces:**
- Consumes: active implementation and the latest verified reports.
- Produces: a heading-addressable reference for copy, layout, CSS, JavaScript, animation, performance, and QA work.

- [x] **Step 1: Write project state and file map**

Record the five-section architecture, footer and modal, active source files, documentation sources, report locations, archive exclusions, Tally URL, email address, and Calendly rule.

- [x] **Step 2: Write content, evidence, and service guardrails**

Record truth-first rules, the single-case-study hierarchy, hypnosis boundaries, hidden quote and privacy-link status, the exact two five-person-limit locations, and the prohibition on invented scarcity or performance claims.

- [x] **Step 3: Write technical contracts**

Record the Sedno HTML/SVG/animation/reduced-motion contract, typography families and maximum values, active CSS breakpoints, app.js responsibilities, asset rules, and live browser expectations.

- [x] **Step 4: Write task-specific procedures**

Add selective procedures for copy, HTML/layout, CSS/typography, JavaScript/interactions, Sedno/animation, performance, and final verification. Add maintenance rules for updating both handoff files only after accepted, verified changes.

- [x] **Step 5: Add commands and deeper-reading routes**

Include `npm test`, `npm run capture`, the local server command, both Lighthouse commands, and a task-to-source map that prevents loading unrelated files.

- [x] **Step 6: Check the full-handoff contract**

Run:

```bash
test -f CODEX_HANDOFF_FULL.md
rg -n "Mapa projektu|Architektura strony|Tally|Calendly|pawel.kulpan123@gmail.com|Prawda i dowody|Sedno|Typografia|Breakpoint|Copy|JavaScript|Animac|Wydajność|Weryfikacja|Aktualizowanie handoffu|Dokumentacja pogłębiona" CODEX_HANDOFF_FULL.md
```

Expected: the file exists and all required domains are represented.

### Task 3: Verify the handoff against the live project

**Files:**
- Verify: `CODEX_START_HERE.md`
- Verify: `CODEX_HANDOFF_FULL.md`
- Test: `tests/site.spec.mjs`

**Interfaces:**
- Consumes: both completed handoff documents and all current canonical sources.
- Produces: a validated handoff with no placeholders, broken local references, stale critical values, or failing project tests.

- [x] **Step 1: Scan for placeholders and accidental archive guidance**

Run:

```bash
rg -n "[T]BD|[T]ODO|[P]LACEHOLDER|[U]ZUPEŁNIJ|do uzupełnienia" CODEX_START_HERE.md CODEX_HANDOFF_FULL.md
rg -n "(Przeczytaj|Czytaj|Wczytaj) (całe|cały) (repo|repozytorium|ledger)|Traktuj .*strona-pawel-kulpan-v2-kopia\.html.*(jako )?inspir" CODEX_START_HERE.md CODEX_HANDOFF_FULL.md
```

Expected: both commands return no matches.

- [x] **Step 2: Validate every backticked local path**

Extract backticked paths from both documents, ignore commands, URLs, selectors, and symbolic labels, then confirm every remaining project-relative or absolute path exists under the project root.

- [x] **Step 3: Cross-check critical facts**

Run:

```bash
rg -n "https://tally.so/r/obv7zX|pawel.kulpan123@gmail.com|5 osób|Calendly" index.html WORKLOG.md CODEX_START_HERE.md CODEX_HANDOFF_FULL.md
rg -n "27/27|320|375|390|430|768|1024|1280|1440|Inter Tight|maximumWeight" FINAL_REPORT.md reports/typography-audit.json CODEX_START_HERE.md CODEX_HANDOFF_FULL.md
```

Expected: the handoff values agree with the active page and latest reports.

- [x] **Step 4: Run the full current test suite**

Run:

```bash
npm test
```

Expected: 27 tests pass, 0 fail.

- [x] **Step 5: Review the final diff without Git**

Run:

```bash
wc -l CODEX_START_HERE.md CODEX_HANDOFF_FULL.md
sed -n '1,260p' CODEX_START_HERE.md
rg -n '^#|^##|^###' CODEX_HANDOFF_FULL.md
```

Expected: the start file remains short enough to read in full, while the full handoff is navigable by headings.
