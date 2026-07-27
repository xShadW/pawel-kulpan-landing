# Landing copy, mobile, privacy and payout counter Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Every behavior change also requires `superpowers:test-driven-development`, and every completion claim requires `superpowers:verification-before-completion`.

**Goal:** Apply the approved landing copy, rebuild the Kamil section for the required mobile order, add the replaying payout counters, and create the working privacy notice without changing the global visual system.

**Architecture:** Keep the static HTML, CSS and vanilla JavaScript stack. Make the mobile reading order the DOM order inside `#dowod`, then restore the two-column desktop composition with named CSS grid areas at `1024px`. Keep the certificate modal global and unchanged. Implement the payout animation as an independent `initPayoutCounters()` module. Serve a separate lightweight `privacy.html` with its own focused stylesheet.

**Tech Stack:** HTML5, CSS Grid, vanilla ES modules, IntersectionObserver, requestAnimationFrame, Node test runner, Playwright, Git.

**Canonical content contract:** The exact approved copy, privacy wording, component order and publication gate are in:

`docs/superpowers/specs/2026-07-27-full-copy-mobile-privacy-payout-counter-design.md`

Every text replacement in this plan must be copied verbatim from that file. Do not paraphrase the approved Polish copy.

---

## Global Constraints

- Back up the active files before the first production-file edit.
- Do not change the global typography system, the five-section page structure, the Tally destination, or the modal implementation unless an existing accessibility regression is proven.
- Inside Sedno, preserve all six cards, six SVG nodes, six generated connectors, the SVG paths, orbit and JavaScript animation. Only `.loop-intro` and the paragraph in `.loop-card[data-step="2"]` may change.
- Do not use `!important`.
- Do not use structural absolute positioning or sticky positioning in the Kamil section.
- `index.html` and `privacy.html` must contain no visible em dash or en dash.
- The animated amounts are `620 USD`, `1 917 USD`, and `4 276 USD`. The `6 813 USD` subtitle and `25 000 zł` helper are static.
- The public preview is intentionally `noindex, nofollow` and is not production-ready while the nine privacy TODO items remain.
- The Tally editor change is handled only after GitHub Pages is live, in the second plan.

## File map

- Modify: `index.html`
- Create: `privacy.html`
- Modify: `assets/styles.css`
- Create: `assets/privacy.css`
- Modify: `assets/app.js`
- Modify: `tests/site.spec.mjs`
- Modify: `scripts/capture.mjs`
- Modify: `WORKLOG.md`
- Modify: `FINAL_REPORT.md`
- Modify: `CODEX_START_HERE.md`
- Modify: `CODEX_HANDOFF_FULL.md`
- Create: `.gitignore`
- Create: `.nojekyll`
- Local-only backup: `archive/pre-copy-counter-2026-07-27/`

---

### Task 1: Capture the baseline, create the safety copy, and initialize local Git

**Files:**

- Copy: `index.html`
- Copy: `assets/styles.css`
- Copy: `assets/app.js`
- Copy: `tests/site.spec.mjs`
- Copy: `scripts/capture.mjs`
- Copy if present: `WORKLOG.md`
- Copy if present: `FINAL_REPORT.md`
- Copy if present: `CODEX_START_HERE.md`
- Copy if present: `CODEX_HANDOFF_FULL.md`
- Create: `.gitignore`
- Create: `.nojekyll`

**Interfaces:**

- Consumes: the unmodified static landing and its 29-test baseline.
- Produces: a verified file backup, local `main` branch, ignored local artifacts and one clean baseline commit used by all later tasks.

- [ ] **Step 1: Confirm the expected baseline**

Run:

```bash
pwd
test ! -d .git
npm test
node --check assets/app.js
```

Expected:

- working directory is `LANDING PAWEŁ`;
- there is no existing Git repository;
- the current suite reports 29 passing tests;
- `assets/app.js` passes syntax validation.

If a baseline test fails, use `superpowers:systematic-debugging` before continuing. Do not hide a pre-existing failure in the new work.

- [ ] **Step 2: Create the backup before changing any active file**

Run explicit, non-recursive copies:

```bash
mkdir -p archive/pre-copy-counter-2026-07-27/assets
mkdir -p archive/pre-copy-counter-2026-07-27/tests
mkdir -p archive/pre-copy-counter-2026-07-27/scripts
cp index.html archive/pre-copy-counter-2026-07-27/index.html
cp assets/styles.css archive/pre-copy-counter-2026-07-27/assets/styles.css
cp assets/app.js archive/pre-copy-counter-2026-07-27/assets/app.js
cp tests/site.spec.mjs archive/pre-copy-counter-2026-07-27/tests/site.spec.mjs
cp scripts/capture.mjs archive/pre-copy-counter-2026-07-27/scripts/capture.mjs
cp WORKLOG.md archive/pre-copy-counter-2026-07-27/WORKLOG.md
cp FINAL_REPORT.md archive/pre-copy-counter-2026-07-27/FINAL_REPORT.md
cp CODEX_START_HERE.md archive/pre-copy-counter-2026-07-27/CODEX_START_HERE.md
cp CODEX_HANDOFF_FULL.md archive/pre-copy-counter-2026-07-27/CODEX_HANDOFF_FULL.md
```

If one of the four documentation files is absent, record that fact and copy the files that exist. Do not invent an empty backup file.

Run:

```bash
shasum index.html assets/styles.css assets/app.js tests/site.spec.mjs scripts/capture.mjs
shasum archive/pre-copy-counter-2026-07-27/index.html archive/pre-copy-counter-2026-07-27/assets/styles.css archive/pre-copy-counter-2026-07-27/assets/app.js archive/pre-copy-counter-2026-07-27/tests/site.spec.mjs archive/pre-copy-counter-2026-07-27/scripts/capture.mjs
```

Expected: each source hash matches the corresponding backup hash.

- [ ] **Step 3: Add repository hygiene files**

Create `.gitignore` with:

```gitignore
.DS_Store
node_modules/
archive/
reports/lighthouse/
reports/screenshots/
```

Create an empty `.nojekyll`.

The backup and generated reports remain local and must not be pushed to the public Pages repository.

- [ ] **Step 4: Initialize the local repository and commit the unchanged baseline**

Run:

```bash
git init -b main
git config --get user.name
git config --get user.email
git status --short
```

If either identity value is missing, pause for the user's Git identity instead of inventing one.

Run:

```bash
git add .gitignore .nojekyll index.html assets tests scripts package.json package-lock.json docs WORKLOG.md FINAL_REPORT.md CODEX_START_HERE.md CODEX_HANDOFF_FULL.md
git commit -m "chore: capture landing baseline"
git status --short
```

Expected: the baseline commit succeeds and the worktree is clean. The ignored backup exists locally but is not staged.

---

### Task 2: Write failing user-visible copy, privacy and component tests

**Files:**

- Modify: `tests/site.spec.mjs`
- Test: `tests/site.spec.mjs`

**Interfaces:**

- Consumes: `baseUrl`, `page`, `consoleErrors` and the existing Playwright test harness in `tests/site.spec.mjs`.
- Produces: failing browser assertions for exact copy, two component-owned `5 osób` values, `privacy.html`, nine privacy TODOs and the two psychotherapy-boundary placements.

- [ ] **Step 1: Replace the broad copy test with the approved visible contract**

Keep this as a browser test. Assert exact, user-visible strings in their owning components rather than searching the JavaScript or CSS source.

At minimum, verify:

```js
assert.equal(
  await page.locator("#hero-title").innerText(),
  "Masz strategię, ale w kluczowym momencie przestajesz się jej trzymać?",
);
assert.match(
  await page.locator(".hero-lead").innerText(),
  /Pomogę Ci rozpoznać moment/,
);
assert.equal(
  await page.locator(".loop-intro").innerText(),
  "Złamanie zasady jest często ostatnim etapem procesu, a nie jego początkiem.",
);
assert.equal(
  await page.locator('.loop-card[data-step="2"] p').innerText(),
  "Może wzrosnąć napięcie w ciele, myśli przyspieszają, a potrzeba natychmiastowej decyzji staje się silniejsza.",
);
assert.equal(
  await page.locator(".pilot-parameters > div").nth(1).locator("strong").innerText(),
  "od 8 do 12 tygodni",
);
```

Also assert the approved history, pilot, next-step and final CTA strings from the canonical spec and assert that the superseded sentences are absent from their original components.

- [ ] **Step 2: Replace the global `5 osób` count**

Delete:

```js
assert.equal((body.match(/5 osób/gi) ?? []).length, 2);
```

Replace it with two component-specific assertions:

```js
assert.equal(
  await page.locator(".pilot-parameters > div").first().locator("strong").innerText(),
  "5 osób",
);
assert.equal(
  await page.locator(".final-cta .cta-pill").innerText(),
  "PIERWSZY PILOTAŻ · MAKSYMALNIE 5 OSÓB",
);
```

- [ ] **Step 3: Add privacy behavior tests**

Add a test that:

- navigates to `${baseUrl}/privacy.html`;
- receives HTTP 200;
- finds one `h1` with `Robocza informacja o prywatności`;
- finds the approved working-status text;
- finds exactly nine `.privacy-todo-list li` elements and verifies each exact TODO string from the canonical spec;
- finds all six authoritative external links, including `https://tally.so/help/data-processing-agreement`;
- finds `a[href="index.html"]`;
- finds `<meta name="robots" content="noindex, nofollow">`;
- contains no visible em dash or en dash;
- emits no console error.

Add a landing assertion for:

```js
assert.equal(
  await page.locator('.footer-contact a[href="privacy.html"]').innerText(),
  "Polityka prywatności",
);
assert.equal(
  await page.locator('meta[name="robots"]').getAttribute("content"),
  "noindex, nofollow",
);
```

- [ ] **Step 4: Add exact boundary and Kamil content assertions**

Assert:

- navigation text is `Historia Kamila`;
- H2 says `pierwsze trzy wypłaty`;
- subtitle contains `6 813 USD`;
- the section contains `dwóch kont fundowanych 50k`;
- the section does not contain `jednego konta fundowanego 50k`;
- the full Kamil testimonial and consent note are visible;
- `.confidentiality` and `.site-footer` each contain the exact psychotherapy boundary once;
- old dollar-formatted strings `$620`, `$1,917`, `$4,276` are absent.

- [ ] **Step 5: Run the focused tests and observe RED**

Run:

```bash
node --test --test-name-pattern="copy|privacy|Kamil|five-person|long dashes" tests/site.spec.mjs
```

Expected: failures caused by the old landing copy and missing `privacy.html`. Record the failing test names in `WORKLOG.md` only after the implementation reaches GREEN; do not edit production code before observing this RED.

- [ ] **Step 6: Commit the RED tests**

Run:

```bash
git add tests/site.spec.mjs
git commit -m "test: specify approved landing copy and privacy notice"
```

---

### Task 3: Implement the approved global copy and working privacy notice

**Files:**

- Modify: `index.html`
- Create: `privacy.html`
- Modify: `assets/styles.css`
- Create: `assets/privacy.css`
- Test: `tests/site.spec.mjs`

**Interfaces:**

- Consumes: the RED content/privacy tests from Task 2 and exact strings from the canonical specification.
- Produces: updated user-visible landing copy, `privacy.html`, `assets/privacy.css`, footer privacy link and noindex metadata.

- [ ] **Step 1: Apply the approved copy outside the Kamil architecture**

In `index.html`, copy the exact text from the canonical spec into:

- `.desktop-nav a[href="#dowod"]`;
- `#hero-title`, `.hero-lead`, `.service-boundary`, hero `.cta-microcopy`;
- the required paragraphs and panel text in `#historia`;
- `.loop-intro` and only the paragraph inside `.loop-card[data-step="2"]`;
- `.pilot-intro` and the second `.pilot-parameters strong`;
- `.confidentiality`;
- `.next-step h3` and the third `.process-list li p`;
- `.final-cta h3`, `.final-cta-copy`, `.final-cta .cta-microcopy`;
- `.site-footer`.

Add this exact psychotherapy boundary as one new paragraph inside `.confidentiality` and one new paragraph in the footer:

```text
Ta współpraca nie jest psychoterapią i nie zastępuje pomocy psychologa, psychoterapeuty ani lekarza.
```

Do not create a third copy.

Add exactly:

```html
<a href="privacy.html">Polityka prywatności</a>
```

to `.footer-contact`.

Add to `<head>`:

```html
<meta name="robots" content="noindex, nofollow">
```

Do not alter Tally URLs.

- [ ] **Step 2: Apply the approved Kamil text within the current structure**

Before the structural rewrite, update the text nodes in the existing `#dowod` markup using the exact Kamil strings from the canonical spec:

- label and H2;
- `6 813 USD` subtitle;
- reordered point-of-origin columns;
- working-method and result paragraphs;
- conclusion;
- three final payout values;
- static helper text.

This step changes content only. The structural test will be written in the next task.

- [ ] **Step 3: Create `privacy.html`**

Build one semantic document with:

- `lang="pl"`;
- `<meta name="robots" content="noindex, nofollow">`;
- the same Google Font links already used by the landing;
- `<link rel="stylesheet" href="assets/privacy.css">`;
- a visible back link to `index.html`;
- one `main`;
- one `h1`;
- a visible status callout;
- sections for administrator/contact, landing, Tally, Google Fonts, data requests, the working-document disclaimer, source links, and TODO list;
- exactly nine `.privacy-todo-list li` items.

Use the exact approved paragraphs and link destinations from the canonical spec. The DPA link must be:

```html
<a href="https://tally.so/help/data-processing-agreement">Tally: Data Processing Agreement</a>
```

All external links use `target="_blank"` and `rel="noopener noreferrer"`.

- [ ] **Step 4: Create focused privacy styling**

`assets/privacy.css` must:

- define the same dark palette and use Inter/Inter Tight;
- limit reading width to approximately `760px`;
- provide a visible keyboard focus style;
- visually distinguish the working-status callout and TODO list;
- remain one column at all widths;
- avoid horizontal overflow at `320px`;
- use no `!important`;
- use no structural absolute positioning.

Do not import the entire landing stylesheet.

- [ ] **Step 5: Run focused and full tests**

Run:

```bash
node --test --test-name-pattern="copy|privacy|Kamil|five-person|long dashes" tests/site.spec.mjs
npm test
```

Expected: the new content/privacy tests pass. Existing Kamil structure tests may still reflect the old structure until Task 4 updates them, but no unrelated test may regress.

- [ ] **Step 6: Commit the content and privacy increment**

Run:

```bash
git add index.html privacy.html assets/privacy.css assets/styles.css tests/site.spec.mjs
git commit -m "feat: apply approved copy and add privacy notice"
```

---

### Task 4: Write failing semantic and responsive tests for the Kamil rebuild

**Files:**

- Modify: `tests/site.spec.mjs`
- Test: `tests/site.spec.mjs`

**Interfaces:**

- Consumes: the browser harness and the updated Kamil content from Task 3.
- Produces: failing direct-child, accessibility and geometry contracts for `.case-art-card`, `.case-copy`, `.case-testimonial`, `.evidence-panel` and `.risk-note`.

- [ ] **Step 1: Replace the obsolete `.evidence-stack` assertions**

The new direct child contract is:

```js
const directChildRoles = await page.locator("#dowod .case-grid").evaluate((grid) =>
  [...grid.children].map((node) =>
    ["case-art-card", "case-copy", "case-testimonial", "evidence-panel", "risk-note"]
      .find((className) => node.classList.contains(className)),
  ),
);
assert.deepEqual(directChildRoles, [
  "case-art-card",
  "case-copy",
  "case-testimonial",
  "evidence-panel",
  "risk-note",
]);
```

Assert each direct child occurs exactly once.

- [ ] **Step 2: Update semantic amount and accessibility assertions**

For every `.payout-card`, assert:

- one `[data-payout-counter][data-target][aria-hidden="true"]`;
- one `.sr-only` final value;
- no `aria-live`.

Assert `data-target` values are exactly `620`, `1917`, and `4276`.

Normalize whitespace before comparing visible final values because `Intl.NumberFormat("pl-PL")` may use a non-breaking separator:

```js
const normalizeAmount = (value) => value.replace(/\s+/gu, " ").trim();
```

Keep the existing assertions proving:

- three routes with two content columns each;
- the art contains no button and no modal opener;
- exactly one modal trigger exists and it is `.certificate-zoom`;
- image sources, intrinsic dimensions, accessible label and focus return are unchanged.

- [ ] **Step 3: Rewrite the responsive geometry test**

At each width `1055, 1024, 980, 768, 430, 390, 320`, measure:

- `.case-art-card`;
- `.case-copy`;
- `.case-testimonial`;
- `.evidence-panel`;
- `.risk-note`;
- route and payout grid column counts;
- document overflow.

At `>= 1024px`, assert:

- copy is left of art;
- testimonial is left of art;
- risk is left of evidence;
- copy and art start within two pixels;
- testimonial starts below copy;
- risk and evidence start within two pixels;
- evidence starts after the art’s occupied rows;
- route items have three grid columns.

At `<= 1023px`, assert the visual order:

```text
art
copy
testimonial
evidence
risk
```

At `< 700px`, assert route items have one column. At `< 350px`, assert the payout grid has one column. At all widths, assert zero overflow and no console errors.

Keep `await page.evaluate(() => document.fonts.ready)` before the 1055px heading-line measurement and retain the `4..6` line tolerance.

- [ ] **Step 4: Run the focused tests and observe RED**

Run:

```bash
node --test --test-name-pattern="semantic case|responsive grid" tests/site.spec.mjs
```

Expected: RED because `.case-testimonial` does not exist, `.evidence-stack` still owns the right column, and the DOM order is not mobile-first.

- [ ] **Step 5: Commit the RED tests**

Run:

```bash
git add tests/site.spec.mjs
git commit -m "test: define mobile-first Kamil section architecture"
```

---

### Task 5: Implement the mobile-first Kamil DOM and desktop grid

**Files:**

- Modify: `index.html`
- Modify: `assets/styles.css`
- Test: `tests/site.spec.mjs`

**Interfaces:**

- Consumes: the exact Kamil strings and complete current `.case-art-card`, `.case-copy`, `.evidence-panel` and `.risk-note` nodes from Task 3.
- Produces: the direct-child DOM order `art → copy → testimonial → evidence → risk`, accessible counter markup, and the desktop grid-area contract consumed by the counter initializer.

- [ ] **Step 1: Rebuild only the direct contents of `.case-grid`**

Perform these exact moves without changing the already approved inner content:

1. Move the complete `.case-art-card` node out of `.evidence-stack` and make it the first direct child of `.case-grid`.
2. Keep the complete `.case-copy` node and make it the second direct child.
3. Insert the new complete `.case-testimonial` figure as the third direct child.
4. Move the complete `.evidence-panel` node out of `.evidence-stack` and make it the fourth direct child.
5. Keep `.risk-note` as the fifth direct child.
6. Delete the now-empty `.evidence-stack` wrapper.

Do not duplicate the art or evidence panel for desktop.

Place the exact approved Kamil testimonial in `.case-testimonial`, followed by:

```html
<figcaption>
  <strong>Kamil</strong>
  <span>Trader, łączy trading z pracą na etacie</span>
  <small>Opinia opublikowana za zgodą Kamila.</small>
</figcaption>
```

Preserve the testimonial’s original paragraph breaks and informal language exactly as approved.

- [ ] **Step 2: Add accessible final-value counter markup**

Each amount follows this pattern:

```html
<strong class="payout-amount">
  <span class="sr-only">620 USD</span>
  <span data-payout-counter data-target="620" aria-hidden="true">620 USD</span>
</strong>
```

Use corresponding final text and integer targets for `1917` and `4276`. Do not add `aria-live`.

- [ ] **Step 3: Replace the Kamil layout rules at their source**

Default/mobile areas:

```css
.case-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    "art"
    "copy"
    "testimonial"
    "evidence"
    "risk";
}

.case-art-card { grid-area: art; }
.case-copy { grid-area: copy; }
.case-testimonial { grid-area: testimonial; }
.evidence-panel { grid-area: evidence; }
.risk-note { grid-area: risk; }
```

Desktop:

```css
@media (min-width: 1024px) {
  .case-grid {
    grid-template-columns:
      minmax(0, 0.86fr)
      minmax(30rem, 1.14fr);
    grid-template-areas:
      "copy art"
      "testimonial art"
      "risk evidence";
    gap: clamp(1.75rem, 3vw, 2.5rem) clamp(2.5rem, 4.5vw, 3.75rem);
  }
}
```

Below `1024px`, the default one-column areas remain authoritative. Keep the exact breakpoint contract:

```css
@media (max-width: 1023px) {
  .case-grid {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      "art"
      "copy"
      "testimonial"
      "evidence"
      "risk";
  }
}
```

Use `700px` only for route-item stacking and `350px` only for payout-card stacking.

Delete `.evidence-stack` rules and any old Kamil sticky or absolute thumbnail rules at their source. Do not override them later.

- [ ] **Step 4: Style the testimonial and screen-reader text**

Add:

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

Style `.case-testimonial` as a restrained dark card aligned with the current dossier visual language. Use existing variables, normal document flow, visible text contrast and no new animation.

Keep `.case-art-card` static: no button, no `data-modal-open`, no click listener, and no zoom cursor.

Keep `.certificate-zoom` as the only trigger with `cursor: zoom-in`, its existing `aria-label`, and visible `:focus-visible`.

- [ ] **Step 5: Run focused and full tests**

Run:

```bash
node --test --test-name-pattern="semantic case|responsive grid|proof modal" tests/site.spec.mjs
npm test
```

Expected: semantic, responsive and modal tests are GREEN; all unrelated tests remain GREEN.

- [ ] **Step 6: Commit the structural increment**

Run:

```bash
git add index.html assets/styles.css tests/site.spec.mjs
git commit -m "feat: rebuild Kamil section for mobile reading order"
```

---

### Task 6: Write failing real-scroll tests for the payout counters

**Files:**

- Modify: `tests/site.spec.mjs`
- Test: `tests/site.spec.mjs`

**Interfaces:**

- Consumes: the three `[data-payout-counter]` elements and `.evidence-panel` produced by Task 5.
- Produces: failing real-scroll normal-motion and reduced-motion tests for `initPayoutCounters()`.

- [ ] **Step 1: Add a normal-motion replay test**

Use the real browser IntersectionObserver. Do not mock it and do not inspect source code.

Add a helper:

```js
const normalizedCounterTexts = async () =>
  page.locator("[data-payout-counter]").allInnerTexts()
    .then((values) => values.map((value) => value.replace(/\s+/gu, " ").trim()));
```

The test must:

1. use a `390 x 600` viewport and normal motion;
2. navigate to the top;
3. wait until all visual counters show `0 USD`;
4. scroll `.evidence-panel` into view;
5. observe an intermediate first-counter value that is neither `0 USD` nor `620 USD`;
6. wait for final values `620 USD`, `1 917 USD`, `4 276 USD`;
7. scroll to the top and wait for all values to reset to `0 USD`;
8. scroll the panel into view again;
9. observe another intermediate value;
10. wait for all three final values again.

Use `page.waitForFunction` with DOM predicates, not fixed multi-second sleeps.

- [ ] **Step 2: Add a reduced-motion test**

Create a separate test that calls:

```js
await page.emulateMedia({ reducedMotion: "reduce" });
```

Then verify the three final values are visible immediately, remain final after scrolling away, and remain final after scrolling back.

- [ ] **Step 3: Run the focused tests and observe RED**

Run:

```bash
node --test --test-name-pattern="payout counter" tests/site.spec.mjs
```

Expected: RED because no counter initializer exists and normal motion never resets to zero.

- [ ] **Step 4: Commit the RED tests**

Run:

```bash
git add tests/site.spec.mjs
git commit -m "test: specify replaying accessible payout counters"
```

---

### Task 7: Implement `initPayoutCounters()` independently

**Files:**

- Modify: `assets/app.js`
- Test: `tests/site.spec.mjs`

**Interfaces:**

- Consumes: `.evidence-panel`, `[data-payout-counter]`, integer `data-target` values and global `motionQuery`.
- Produces: `initPayoutCounters(): void`, called once by `init()` and exported for consistency with the other initializers.

- [ ] **Step 1: Add the independent initializer**

Add after `initRevealObserver()` and before `initSednoLoop()`:

```js
function initPayoutCounters() {
  const panel = document.querySelector("#dowod .evidence-panel");
  const counters = [...(panel?.querySelectorAll("[data-payout-counter]") ?? [])];
  if (!panel || counters.length === 0) return;

  const formatter = new Intl.NumberFormat("pl-PL");
  const values = counters.map((counter) => Number.parseInt(counter.dataset.target, 10));
  const duration = 1200;
  let frameId = 0;

  const render = (progress) => {
    counters.forEach((counter, index) => {
      const value = Math.round(values[index] * progress);
      counter.textContent = `${formatter.format(value)} USD`;
    });
  };

  const cancel = () => {
    cancelAnimationFrame(frameId);
    frameId = 0;
  };

  const showFinal = () => {
    cancel();
    render(1);
  };

  if (motionQuery.matches || !("IntersectionObserver" in window)) {
    showFinal();
    return;
  }

  const reset = () => {
    cancel();
    render(0);
  };

  const start = () => {
    reset();
    let startedAt = null;

    const tick = (time) => {
      startedAt ??= time;
      const elapsed = Math.min((time - startedAt) / duration, 1);
      const eased = 1 - (1 - elapsed) ** 3;
      render(eased);

      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        frameId = 0;
      }
    };

    frameId = requestAnimationFrame(tick);
  };

  reset();

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
        start();
      } else {
        reset();
      }
    },
    { threshold: [0, 0.25] },
  );

  observer.observe(panel);
}
```

Do not merge this into reveal or Sedno logic. The call to `cancelAnimationFrame` before every reset/start prevents parallel animation loops.

- [ ] **Step 2: Wire and export it**

In `init()` add:

```js
initPayoutCounters();
```

Add `initPayoutCounters` to the existing export block.

Do not otherwise change `initSednoLoop()`.

- [ ] **Step 3: Run syntax, focused and full tests**

Run:

```bash
node --check assets/app.js
node --test --test-name-pattern="payout counter|reduced motion" tests/site.spec.mjs
npm test
```

Expected: all counter tests and all existing tests pass.

- [ ] **Step 4: Commit the behavior**

Run:

```bash
git add assets/app.js tests/site.spec.mjs
git commit -m "feat: replay payout counters on evidence visibility"
```

---

### Task 8: Extend screenshots, visually verify, and update local handoff documents

**Files:**

- Modify: `scripts/capture.mjs`
- Modify: `WORKLOG.md`
- Modify: `FINAL_REPORT.md`
- Modify: `CODEX_START_HERE.md`
- Modify: `CODEX_HANDOFF_FULL.md`
- Generate locally: `reports/screenshots/case-study-1055.png`
- Generate locally: `reports/screenshots/mobile-390.png`
- Generate locally: `reports/screenshots/privacy-390.png`
- Generate locally: `reports/screenshots/privacy-1280.png`

**Interfaces:**

- Consumes: the fully GREEN local landing, `http://127.0.0.1:8000/` and the existing screenshot output directory.
- Produces: four inspected acceptance screenshots, updated handoff documents and a clean verified local release candidate for the GitHub/Tally plan.

- [ ] **Step 1: Extend the capture script**

Retain the existing full-page targets and Kamil 1055px capture. Add a loop that captures:

```js
const privacyTargets = [
  { width: 390, height: 844, name: "privacy-390.png" },
  { width: 1280, height: 900, name: "privacy-1280.png" },
];
```

For each privacy target, navigate to:

```js
"http://127.0.0.1:8000/privacy.html"
```

wait for `networkidle` and `document.fonts.ready`, then take a full-page screenshot.

- [ ] **Step 2: Generate the approved screenshots**

Start the local server in one terminal/session:

```bash
python3 -m http.server 8000
```

Run in another:

```bash
npm run capture
```

Expected: the four required files exist and have non-zero size.

- [ ] **Step 3: Inspect the four screenshots visually**

Use the image viewer on:

- `reports/screenshots/case-study-1055.png`;
- `reports/screenshots/mobile-390.png`;
- `reports/screenshots/privacy-390.png`;
- `reports/screenshots/privacy-1280.png`.

Verify:

- 1055px has copy/art on the first row, testimonial beneath copy, and risk/evidence beneath;
- 390px order is art, full story, testimonial, payout cards, certificates, risk;
- no clipped text or horizontal overflow;
- certificate focus/zoom affordance is visually credible;
- privacy status and nine TODOs are clearly visible;
- no content is obscured by the sticky header.

If any image shows a defect, write a failing browser/geometry test where feasible before changing production code, then rerun the affected screenshots.

- [ ] **Step 4: Run the final local verification matrix**

Run:

```bash
npm test
node --check assets/app.js
rg -n '[—–]' index.html privacy.html
rg -n '\\$620|\\$1,917|\\$4,276|jednego konta fundowanego 50k' index.html
rg -n 'TODO:' privacy.html
git diff --check
git status --short
```

Expected:

- full test suite passes;
- JavaScript syntax passes;
- dash and superseded-copy scans return no match;
- `TODO:` returns exactly the nine intentional privacy items;
- no whitespace errors.

The final TODO scan is an audit, not a failure. The browser test must already prove the exact nine-item list.

- [ ] **Step 5: Update the four handoff documents**

Record:

- backup location and matching hashes;
- RED test names and subsequent GREEN results;
- final test command and pass count;
- screenshot paths and inspected widths;
- new mobile/desktop Kamil architecture;
- replaying counter behavior and reduced-motion behavior;
- privacy page and its six sources;
- exactly nine unresolved privacy TODOs;
- GitHub/Tally work still pending in the next plan.

`FINAL_REPORT.md` must use this exact publication status:

```text
Publiczny podgląd techniczny. Niegotowe do produkcyjnego uruchomienia.
```

It must not say the site is production-ready.

- [ ] **Step 6: Commit the verified local implementation**

Run:

```bash
git add scripts/capture.mjs WORKLOG.md FINAL_REPORT.md CODEX_START_HERE.md CODEX_HANDOFF_FULL.md
git commit -m "docs: record verified local landing implementation"
git status --short
git log --oneline --decorate -8
```

Expected: clean worktree and a readable sequence of baseline, RED test, implementation, counter and documentation commits.

---

## Local completion criteria

This plan is complete only when:

- backup hashes match the original active files;
- all browser tests pass;
- normal-motion counters visibly animate, reset, and replay through real scrolling;
- reduced-motion counters always show final values;
- mobile and desktop Kamil order matches the approved grid contract;
- the certificate image is the only modal trigger;
- the privacy page contains the working status, six source links and exactly nine TODOs;
- required screenshots are generated and visually inspected;
- local Git worktree is clean;
- handoff documents call the result a technical preview, not a production launch.

After these criteria are met, continue with:

`docs/superpowers/plans/2026-07-27-github-pages-and-tally-integration.md`
