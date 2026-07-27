# Case Study PNG Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild only `section#dowod.case-study` so its semantic HTML, responsive layout, evidence hierarchy, and visual rhythm match `SEKCJA CASE STUDY.png`.

**Architecture:** Replace the current two-button sticky evidence board with a three-area grid containing `.case-copy`, `.evidence-stack`, and `.risk-note`. At 1024 px and above the grid uses `copy/evidence` over `risk/evidence`; at 1023 px and below it becomes `copy → evidence → risk`. The case-study image is static, while the certificate collage is the section’s only modal trigger.

**Tech Stack:** Semantic HTML5, CSS Grid, existing Inter/Inter Tight tokens, vanilla JavaScript modal, Node.js test runner, Playwright, PNG screenshots.

## Global Constraints

- Modify only HTML inside `section#dowod.case-study`, its dedicated CSS, related tests/capture code, and post-verification documentation.
- Use `/Users/pawelkulpan/Downloads/SEKCJA CASE STUDY.png` as the visual source of truth.
- Preserve all approved facts, amounts, caveats, image filenames, global typography tokens, five main sections, CTA funnel, and Sedno contract.
- Use `@media (min-width: 1024px)` for two columns and `@media (max-width: 1023px)` for one column; 980 px is test-only.
- Keep `.risk-note` as the third direct child of `.case-grid`.
- Keep `assets/kamil-case-study.webp` static with no button, `data-modal-open`, or zoom cursor.
- Keep exactly one case-study modal trigger: `.certificate-zoom` wrapping `assets/kamil-certyfikaty.webp`.
- Do not modify `assets/app.js` unless the existing modal fails to return focus to `.certificate-zoom`; any fix must remain limited to modal accessibility.
- Do not use `!important`, fixed section heights, structural absolute positioning, image distortion, synthetic Inter 700, new graphics, or a final override layer.
- The folder is not a Git repository; omit commit steps and record the final state in `WORKLOG.md` and `FINAL_REPORT.md`.

---

### Task 1: Add the semantic and interaction contract

**Files:**
- Modify: `tests/site.spec.mjs`
- Test: `tests/site.spec.mjs`

**Interfaces:**
- Consumes: current `baseUrl`, shared Playwright `page`, and `consoleErrors`.
- Produces: executable selectors required by the new HTML: `.case-copy`, `.evidence-stack`, `.risk-note`, `.route-label`, `.route-column`, `.payout-card`, `.certificate-zoom`, and `.case-art-card`.

- [x] **Step 1: Add the failing semantic structure test**

Insert after the existing Kamil facts test:

```js
test("renders the semantic case study architecture and one certificate trigger", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });

  const caseStudy = page.locator("#dowod");
  const grid = caseStudy.locator(".case-grid");
  assert.equal(await grid.locator(":scope > .case-copy").count(), 1);
  assert.equal(await grid.locator(":scope > .evidence-stack").count(), 1);
  assert.equal(await grid.locator(":scope > .risk-note").count(), 1);

  const routes = caseStudy.locator("article.route-item");
  assert.equal(await routes.count(), 3);
  for (let index = 0; index < 3; index += 1) {
    const route = routes.nth(index);
    assert.equal(await route.locator(":scope > .route-label").count(), 1);
    assert.equal(await route.locator(":scope > .route-column").count(), 2);
  }

  assert.deepEqual(
    await caseStudy.locator(".payout-amount").allInnerTexts(),
    ["$620", "$1,917", "$4,276"],
  );
  assert.equal(await caseStudy.locator(".payout-card").count(), 3);

  const artCard = caseStudy.locator(".case-art-card");
  assert.equal(await artCard.locator("button").count(), 0);
  assert.equal(await artCard.locator("[data-modal-open]").count(), 0);
  assert.equal(
    await artCard.locator("img").getAttribute("src"),
    "assets/kamil-case-study.webp",
  );

  const modalOpeners = caseStudy.locator("[data-modal-open]");
  assert.equal(await modalOpeners.count(), 1);
  assert.equal(
    await caseStudy.locator(".certificate-zoom[data-modal-open]").count(),
    1,
  );
  assert.equal(
    await modalOpeners.first().getAttribute("data-image"),
    "assets/kamil-certyfikaty.webp",
  );
  assert.match(
    await modalOpeners.first().getAttribute("aria-label"),
    /certyfikat/i,
  );

  const certificateImage = modalOpeners.locator("img");
  assert.equal(await certificateImage.getAttribute("width"), "902");
  assert.equal(await certificateImage.getAttribute("height"), "666");
  assert.equal(await artCard.locator("img").getAttribute("width"), "1010");
  assert.equal(await artCard.locator("img").getAttribute("height"), "1252");
});
```

- [x] **Step 2: Update the existing modal test to target certificates explicitly**

Replace:

```js
const opener = page.locator("[data-modal-open]").first();
```

with:

```js
const opener = page.locator("#dowod .certificate-zoom");
assert.equal(await page.locator("#dowod [data-modal-open]").count(), 1);
```

Replace the final focus assertion with:

```js
assert.equal(
  await page.evaluate(() => document.activeElement?.classList.contains("certificate-zoom")),
  true,
);
```

- [x] **Step 3: Run the semantic test to verify RED**

Run:

```bash
node --test --test-name-pattern="semantic case study architecture" tests/site.spec.mjs
```

Expected: FAIL because `.evidence-stack`, `.route-label`, `.route-column`, `.payout-card`, and `.certificate-zoom` do not exist.

### Task 2: Replace the case-study HTML

**Files:**
- Modify: `index.html:293-364`
- Test: `tests/site.spec.mjs`

**Interfaces:**
- Consumes: selectors established in Task 1 and existing global `#proof-modal`.
- Produces: three direct `.case-grid` children, three timeline articles, static artwork, payout evidence, one modal trigger, and the approved risk note.

- [x] **Step 1: Replace the complete `#dowod` section**

Use this structure and exact approved copy:

```html
<section class="case-study section-shell" id="dowod" aria-labelledby="case-title">
  <div class="case-grid">
    <div class="case-copy">
      <p class="section-label reveal">
        <span class="section-number">04</span>
        <span>Jeden udokumentowany przypadek</span>
      </p>
      <h2 class="reveal" id="case-title">Po 15 spalonych kontach fundowanych Kamil po raz pierwszy zlecił trzy wypłaty.</h2>
      <p class="case-subtitle reveal">Łączna wartość wypłat przekroczyła <span class="text-accent">25 000 zł</span> w ciągu trzech miesięcy.</p>

      <div class="case-route reveal">
        <article class="route-item">
          <div class="route-label">01 / Punkt wyjścia</div>
          <div class="route-column">
            <p>Przed rozpoczęciem naszej pracy spalił 15 kont fundowanych pod rząd. Problemem nie był wyłącznie brak wiedzy o rynku. Problem pojawiał się wtedy, gdy emocje zaczynały wpływać na wykonanie planu.</p>
          </div>
          <div class="route-column">
            <p>Kamil łączy trading z pracą na etacie. Miał własną strategię i potrafił czytać rynek, ale pod wpływem FOMO i presji regularnie odchodził od wcześniej ustalonych zasad.</p>
          </div>
        </article>

        <article class="route-item">
          <div class="route-label">02 / Nad czym pracowaliśmy</div>
          <div class="route-column">
            <p>Pracowaliśmy nad rozpoznawaniem momentu, w którym zaczynał odchodzić od planu, reakcjami związanymi z FOMO oraz sposobem oceniania pojedynczych zysków i strat.</p>
          </div>
          <div class="route-column">
            <p>Nie zmienialiśmy jego strategii. Celem było zwiększenie zgodności jego zachowania z zasadami, które sam wcześniej zaakceptował.</p>
          </div>
        </article>

        <article class="route-item route-result">
          <div class="route-label">03 / Rezultat</div>
          <div class="route-column">
            <p>Łączna wartość wypłat przekroczyła 25 000 zł. Wynik został osiągnięty na fundowanym koncie 50k.</p>
          </div>
          <div class="route-column">
            <p>W ciągu trzech miesięcy Kamil zlecił trzy pierwsze wypłaty z rynku. Były to jego pierwsze wypłaty po wcześniejszych 15 spalonych kontach fundowanych.</p>
            <p>To indywidualny rezultat jednej osoby. Nie jest obietnicą podobnego wyniku dla kolejnych uczestników.</p>
          </div>
        </article>
      </div>

      <div class="result-copy reveal">
        <h3>Wniosek</h3>
        <p>Ten przypadek nie dowodzi, że praca nad egzekucją gwarantuje zysk.</p>
        <p>Pokazuje jednak, że trader może posiadać strategię, a mimo to tracić kolejne konta, jeżeli pod wpływem presji regularnie przestaje wykonywać własne zasady.</p>
      </div>
    </div>

    <div class="evidence-stack">
      <figure class="case-art-card reveal">
        <figcaption class="case-art-bar">
          <span>Case study /</span>
          <strong>Kamil</strong>
        </figcaption>
        <img
          src="assets/kamil-case-study.webp"
          width="1010"
          height="1252"
          loading="lazy"
          alt="Grafika case study Kamila dotycząca pracy nad FOMO i łamaniem zasad"
        >
      </figure>

      <section class="evidence-panel reveal" aria-labelledby="payouts-title">
        <div class="evidence-heading">
          <h3 id="payouts-title">Udokumentowane wypłaty</h3>
          <p>3 pierwsze wypłaty z kont fundowanych 50k</p>
        </div>

        <div class="payout-grid">
          <article class="payout-card">
            <strong class="payout-amount">$620</strong>
            <span class="payout-label">Wypłata 1</span>
            <span class="payout-source">Apex Trader Funding</span>
          </article>
          <article class="payout-card">
            <strong class="payout-amount">$1,917</strong>
            <span class="payout-label">Wypłata 2</span>
            <span class="payout-source">Apex Trader Funding</span>
          </article>
          <article class="payout-card">
            <strong class="payout-amount">$4,276</strong>
            <span class="payout-label">Wypłata 3</span>
            <span class="payout-source">Apex Trader Funding</span>
          </article>
        </div>

        <p class="evidence-summary">
          <span class="summary-check" aria-hidden="true">✓</span>
          <span>Łączna wartość wypłat po przeliczeniu przekroczyła <strong>25 000 zł</strong>.</span>
        </p>

        <button
          class="certificate-zoom"
          type="button"
          data-modal-open
          data-image="assets/kamil-certyfikaty.webp"
          data-alt="Zestaw certyfikatów zleconych wypłat Kamila z Apex Trader Funding"
          data-caption="Certyfikaty pierwszych zleconych wypłat Kamila. Apex Trader Funding."
          aria-label="Powiększ certyfikaty pierwszych wypłat Kamila"
        >
          <img
            src="assets/kamil-certyfikaty.webp"
            width="902"
            height="666"
            loading="lazy"
            alt="Certyfikaty zleconych wypłat Kamila z Apex Trader Funding"
          >
        </button>
        <p class="evidence-caption">Certyfikaty pierwszych zleconych wypłat Kamila. Apex Trader Funding.</p>
      </section>
    </div>

    <p class="risk-note reveal">
      <span class="risk-note-label">Nota dotycząca wyniku</span>
      <span>Przedstawiona historia opisuje indywidualny rezultat. Trading wiąże się z ryzykiem, a wcześniejsze wyniki nie gwarantują podobnych rezultatów w przyszłości.</span>
    </p>
  </div>

  <!-- Brak prawdziwego cytatu Kamila: komponent pozostaje celowo niewyrenderowany. -->
</section>
```

- [x] **Step 2: Run the semantic and modal tests**

Run:

```bash
node --test --test-name-pattern="semantic case study architecture|opens proof modal" tests/site.spec.mjs
```

Expected: both tests PASS with unchanged `assets/app.js`, including Escape and focus restoration to `.certificate-zoom`.

- [x] **Step 3: Preserve JavaScript when the modal contract passes**

Run:

```bash
shasum -a 256 assets/app.js
```

Expected: `f70e46c2bf59b4e418a3525feb7e2c8b2edb823fe288a509aa50eee98869e70e`, proving the modal required no JavaScript change.

If the focus assertion fails, change only the existing `lastFocused = opener` and `lastFocused?.focus()` path in `initProofModal()`; do not refactor other functions.

### Task 3: Add the responsive browser contract

**Files:**
- Modify: `tests/site.spec.mjs`
- Test: `tests/site.spec.mjs`

**Interfaces:**
- Consumes: semantic HTML from Task 2 and CSS source path derived from `projectRoot`.
- Produces: one multi-width browser contract covering 1055, 1024, 980, 768, 430, 390, and 320 px.

- [x] **Step 1: Add a failing responsive browser contract**

Add:

```js
test("case study follows the approved responsive grid contract", async (t) => {
  t.after(() => context.close());
  const widths = [1055, 1024, 980, 768, 430, 390, 320];

  for (const width of widths) {
    consoleErrors = [];
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    const layout = await page.locator("#dowod").evaluate((section) => {
      const rect = (selector) => {
        const box = section.querySelector(selector).getBoundingClientRect();
        return {
          top: box.top,
          right: box.right,
          bottom: box.bottom,
          left: box.left,
          width: box.width,
        };
      };
      const columns = (selector) =>
        getComputedStyle(section.querySelector(selector)).gridTemplateColumns
          .split(" ")
          .filter(Boolean).length;
      return {
        copy: rect(".case-copy"),
        evidence: rect(".evidence-stack"),
        risk: rect(".risk-note"),
        routeColumns: columns(".route-item"),
        payoutColumns: columns(".payout-grid"),
        overflow:
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      };
    });

    if (width >= 1024) {
      assert.ok(layout.copy.right < layout.evidence.left);
      assert.ok(Math.abs(layout.copy.top - layout.evidence.top) <= 2);
      assert.ok(layout.risk.top >= layout.copy.bottom);
      assert.equal(layout.routeColumns, 3);
    } else {
      assert.ok(layout.copy.bottom <= layout.evidence.top);
      assert.ok(layout.evidence.bottom <= layout.risk.top);
    }

    assert.equal(layout.routeColumns, width < 700 ? 1 : 3);
    assert.equal(layout.payoutColumns, width < 350 ? 1 : 3);
    assert.equal(layout.overflow, 0);
    assert.deepEqual(consoleErrors, []);

    if (width === 1055) {
      const headingLines = await page.locator("#case-title").evaluate((node) => {
        const range = document.createRange();
        range.selectNodeContents(node);
        return new Set(
          [...range.getClientRects()].map((box) => Math.round(box.top)),
        ).size;
      });
      assert.ok(
        headingLines >= 4 && headingLines <= 6,
        `case title should stay visually near 4-5 lines; received ${headingLines}`,
      );
    }
  }
});
```

- [x] **Step 2: Run the responsive contract to verify RED**

Run:

```bash
node --test --test-name-pattern="approved responsive grid contract" tests/site.spec.mjs
```

Expected: FAIL because the new semantic markup has no dedicated responsive CSS.

### Task 4: Replace the legacy case-study CSS at its source

**Files:**
- Modify: `assets/styles.css:835-1075`
- Modify: `assets/styles.css:1526-1625`
- Modify: `assets/styles.css:1840-2020`
- Modify: `assets/styles.css:2478-2492`
- Test: `tests/site.spec.mjs`

**Interfaces:**
- Consumes: semantic class names from Task 2 and responsive assertions from Task 3.
- Produces: one cohesive case-study style block, explicit 1024/1023 breakpoint ownership, 700 px route collapse, and 350 px payout collapse.

- [x] **Step 1: Delete the complete legacy case-study block**

Remove the old definitions for:

```text
.case-grid
.case-study h2
.case-intro
.case-route
.route-item
.result-copy
.evidence-board
.evidence-index
.proof-button
.proof-button-main
.proof-button-secondary
.evidence-caption
.risk-note
```

Also remove their old case-specific declarations from the 1180, 1080, 720, and 430 px media queries, plus the later duplicate `.case-subtitle` block.

- [x] **Step 2: Add one cohesive replacement block under `/* Case study */`**

Implement these selector responsibilities without `!important`:

```css
.case-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    "copy"
    "evidence"
    "risk";
  align-items: start;
  row-gap: clamp(2rem, 5vw, 3.5rem);
}

.case-copy { grid-area: copy; min-width: 0; }
.evidence-stack { grid-area: evidence; display: grid; min-width: 0; gap: clamp(1.5rem, 3vw, 1.75rem); }
.risk-note { grid-area: risk; }

.case-study .section-label { margin-bottom: clamp(1.5rem, 2.5vw, 1.75rem); }
.case-study h2 {
  width: min(100%, 29.375rem);
  max-width: 29.375rem;
  margin-bottom: 1.125rem;
  font-size: var(--font-size-h2);
  line-height: var(--line-height-h2);
}

.case-subtitle {
  width: min(100%, 26.875rem);
  max-width: 26.875rem;
  margin: 0;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--line-strong);
  color: #c3c1bc;
  font-family: var(--font-body);
  font-size: clamp(1.25rem, 1.1rem + 0.35vw, 1.375rem);
  font-weight: 500;
  line-height: 1.45;
}

.case-subtitle .text-accent {
  font-family: var(--font-heading);
  font-weight: 800;
}

.case-route {
  position: relative;
  margin: 1.25rem 0 2rem;
  padding-left: 1.25rem;
}

.case-route::before {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 1px;
  content: "";
  background: rgba(255, 38, 66, 0.75);
}

.route-item {
  position: relative;
  display: grid;
  grid-template-columns:
    minmax(5.625rem, 6.875rem)
    minmax(0, 1fr)
    minmax(0, 1fr);
  align-items: start;
  gap: 0 1.375rem;
  padding: 1.25rem 0 1.375rem;
  border-top: 1px solid rgba(255, 255, 255, 0.16);
}

.route-item::before {
  position: absolute;
  top: 1.25rem;
  left: -1.5rem;
  width: 0.5rem;
  height: 0.5rem;
  content: "";
  border-radius: 50%;
  background: #ff2642;
  box-shadow: 0 0 12px rgba(255, 38, 66, 0.75);
}

.route-label {
  color: #ff7188;
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.45;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.route-column { min-width: 0; }
.route-column p {
  margin: 0;
  color: var(--gray);
  font-size: 0.96875rem;
  font-weight: 400;
  line-height: 1.6;
}
.route-column p + p { margin-top: 0.8rem; }

.result-copy {
  width: 100%;
  padding: clamp(1.125rem, 2vw, 1.375rem);
  border: 1px solid var(--line-strong);
  border-radius: 0.625rem;
  background: var(--surface);
}
.result-copy h3 { margin-bottom: 0.625rem; font-size: var(--font-size-h3); }
.result-copy p {
  color: #b6b4b0;
  font-size: var(--font-size-card);
  font-weight: 400;
  line-height: 1.6;
}
.result-copy p:last-child { margin-bottom: 0; }

.case-art-card {
  margin: 0;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 0.75rem;
  background: #050506;
}
.case-art-bar {
  display: flex;
  min-height: 2.875rem;
  align-items: center;
  gap: 0.5rem;
  padding-inline: clamp(1.25rem, 3vw, 1.5rem);
  border-bottom: 1px solid var(--line-strong);
  color: #d4d2ce;
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.case-art-bar strong { color: #ff3048; font-weight: 600; }
.case-art-card img { width: 100%; height: auto; }

.evidence-panel {
  padding: clamp(1.25rem, 2.5vw, 1.5rem) clamp(1rem, 2vw, 1.125rem) 1.25rem;
  border: 2px solid #ff3048;
  border-radius: 0.75rem;
  background:
    radial-gradient(circle at 50% 20%, rgba(255, 24, 54, 0.07), transparent 45%),
    #080809;
  box-shadow:
    0 0 5px rgba(255, 38, 66, 0.95),
    0 0 16px rgba(255, 38, 66, 0.55),
    inset 0 0 16px rgba(255, 38, 66, 0.08);
}
.evidence-heading { margin-bottom: 1rem; text-align: center; }
.evidence-heading h3 {
  margin-bottom: 0.35rem;
  font-size: clamp(1.4375rem, 1.35rem + 0.2vw, 1.5rem);
  text-transform: uppercase;
}
.evidence-heading p {
  margin: 0;
  color: #b7b5b1;
  font-size: clamp(0.9375rem, 0.9rem + 0.15vw, 1.0625rem);
  line-height: 1.45;
}

.payout-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(0.75rem, 1.3vw, 0.875rem);
}
.payout-card {
  display: grid;
  min-width: 0;
  padding: 0.9rem 0.55rem;
  place-items: center;
  gap: 0.35rem;
  border: 1px solid var(--line-strong);
  border-radius: 0.5rem;
  background: rgba(17, 19, 23, 0.82);
  text-align: center;
}
.payout-amount {
  color: #ff3048;
  font-family: var(--font-heading);
  font-size: clamp(1.5625rem, 1.4rem + 0.4vw, 1.875rem);
  font-weight: 900;
  line-height: 1;
  white-space: nowrap;
}
.payout-label {
  color: var(--white);
  font-size: 0.6875rem;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.payout-source {
  color: var(--gray);
  font-size: 0.75rem;
  line-height: 1.3;
}

.evidence-summary {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin: 1rem 0;
  color: #b7b5b1;
  font-size: 0.875rem;
  line-height: 1.45;
}
.summary-check {
  display: inline-grid;
  flex: 0 0 auto;
  width: 1.5rem;
  height: 1.5rem;
  place-items: center;
  border: 1px solid #ff3048;
  border-radius: 50%;
  color: #ff3048;
}
.evidence-summary strong {
  color: #ff3048;
  font-family: var(--font-body);
  font-weight: 600;
}

.certificate-zoom {
  display: block;
  width: 100%;
  overflow: hidden;
  padding: 0;
  border: 1px solid var(--line-strong);
  border-radius: 0.4375rem;
  background: #050506;
  cursor: zoom-in;
}
.certificate-zoom img { width: 100%; height: auto; }
.certificate-zoom:hover { border-color: rgba(255, 48, 72, 0.78); }
.certificate-zoom:focus-visible { outline: 3px solid var(--white); outline-offset: 4px; }
.evidence-caption {
  margin: 0.875rem 0 0;
  color: var(--gray);
  font-size: 0.8125rem;
  line-height: 1.5;
  text-align: center;
}

.risk-note {
  display: grid;
  margin: 0;
  padding-top: 0.875rem;
  grid-template-columns: minmax(8.5rem, 10rem) minmax(0, 1fr);
  gap: 1rem;
  border-top: 1px solid var(--line);
  color: var(--gray);
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.5;
}
.risk-note-label {
  color: #ff7188;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

@media (min-width: 1024px) {
  .case-grid {
    grid-template-columns:
      minmax(0, 0.82fr)
      minmax(30rem, 1.18fr);
    grid-template-areas:
      "copy evidence"
      "risk evidence";
    gap: 0 clamp(2.25rem, 4vw, 3.5rem);
  }
}

@media (max-width: 1023px) {
  .case-grid {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      "copy"
      "evidence"
      "risk";
  }
}

@media (max-width: 699px) {
  .route-item {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 0.625rem;
  }
  .risk-note {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.5rem;
  }
}

@media (max-width: 430px) {
  .payout-grid { gap: 0.5rem; }
  .payout-card { padding-inline: 0.35rem; }
  .payout-amount { font-size: clamp(1.3125rem, 5.5vw, 1.5rem); }
  .payout-source { font-size: 0.6875rem; }
}

@media (max-width: 349px) {
  .payout-grid { grid-template-columns: minmax(0, 1fr); }
}
```

- [x] **Step 3: Run the focused case-study tests**

Run:

```bash
node --test --test-name-pattern="semantic case study architecture|opens proof modal|approved responsive grid contract" tests/site.spec.mjs
```

Expected: 3 tests PASS, 0 fail.

- [x] **Step 4: Run the complete test suite**

Run:

```bash
npm test
```

Expected: 29 tests PASS, 0 fail.

### Task 5: Capture and visually tune the 1055 px section

**Files:**
- Modify: `scripts/capture.mjs`
- Create: `reports/screenshots/case-study-1055.png`
- Reference: `/Users/pawelkulpan/Downloads/SEKCJA CASE STUDY.png`

**Interfaces:**
- Consumes: local server at `http://127.0.0.1:8000`, final CSS, and Playwright.
- Produces: a repeatable section-only screenshot after fonts and images are ready.

- [x] **Step 1: Add the section capture after the existing full-page loop**

Insert before `await browser.close()`:

```js
const caseStudyContext = await browser.newContext({
  viewport: { width: 1055, height: 1000 },
  reducedMotion: "reduce",
});
const caseStudyPage = await caseStudyContext.newPage();
await caseStudyPage.goto("http://127.0.0.1:8000/", { waitUntil: "networkidle" });
await caseStudyPage.evaluate(() => document.fonts.ready);
await caseStudyPage.locator("#dowod").screenshot({
  path: fileURLToPath(new URL("case-study-1055.png", outputDirectory)),
});
await caseStudyContext.close();
```

- [x] **Step 2: Start the local server**

Run:

```bash
python3 -m http.server 8000
```

Expected: server listens on `127.0.0.1:8000` or `0.0.0.0:8000` without errors.

- [x] **Step 3: Generate screenshots**

Run in another session:

```bash
npm run capture
```

Expected: `reports/screenshots/case-study-1055.png` exists and has width matching the rendered `#dowod` section within a 1055 px viewport.

- [x] **Step 4: Compare the screenshot with the reference**

Inspect both:

```text
/Users/pawelkulpan/Downloads/SEKCJA CASE STUDY.png
reports/screenshots/case-study-1055.png
```

Compare column ratio, H2 wrapping, timeline density, artwork scale, neon evidence panel, payout cards, certificate readability, empty space, and column endings.

- [x] **Step 5: Apply only evidence-driven CSS corrections**

If the comparison exposes a mismatch, adjust the responsible declaration in the cohesive case-study block, regenerate the screenshot, and repeat until:

- H2 is visually near 4–5 lines;
- both columns begin together;
- right artwork is full size;
- timeline paragraphs have usable measure;
- evidence glow matches the reference hierarchy;
- neither column leaves a large unexplained void.

### Task 6: Run full acceptance verification

**Files:**
- Verify: `index.html`
- Verify: `assets/styles.css`
- Verify: `assets/app.js`
- Verify: `tests/site.spec.mjs`
- Verify: `reports/screenshots/case-study-1055.png`

**Interfaces:**
- Consumes: completed implementation and screenshot.
- Produces: fresh evidence for the final report.

- [x] **Step 1: Run the full suite**

Run:

```bash
npm test
```

Expected: 29 tests PASS, 0 fail.

- [x] **Step 2: Verify the modal JavaScript hash when unchanged**

Run:

```bash
shasum -a 256 assets/app.js
```

Expected when no modal fix was needed:

```text
f70e46c2bf59b4e418a3525feb7e2c8b2edb823fe288a509aa50eee98869e70e
```

- [x] **Step 3: Verify legacy selectors and interaction count**

Run:

```bash
rg -n "evidence-board|evidence-index|proof-button-main|proof-button-secondary|case-intro" index.html assets/styles.css
rg -n "data-modal-open|certificate-zoom|case-art-card|grid-template-areas|@media \\(min-width: 1024px\\)|@media \\(max-width: 1023px\\)" index.html assets/styles.css
```

Expected: the first command has no matches; the second shows one HTML trigger and the approved selectors/media queries.

- [x] **Step 4: Confirm the screenshot artifact**

Run:

```bash
sips -g pixelWidth -g pixelHeight reports/screenshots/case-study-1055.png
```

Expected: a valid PNG with no zero dimension.

### Task 7: Update the verified project documentation

**Files:**
- Modify: `WORKLOG.md`
- Modify: `FINAL_REPORT.md`
- Modify: `CODEX_START_HERE.md`
- Modify: `CODEX_HANDOFF_FULL.md`
- Modify: `docs/superpowers/plans/2026-07-27-case-study-png-rebuild-implementation.md`

**Interfaces:**
- Consumes: exact final test output, screenshot path, final selectors, and whether `assets/app.js` changed.
- Produces: current handoff state for the next Codex task.

- [x] **Step 1: Append the verified case-study change to `WORKLOG.md`**

Record:

- semantic three-area grid;
- exact 1024/1023 breakpoint;
- horizontal timeline rows and 700 px collapse;
- static case-study artwork;
- single certificate modal trigger;
- removal of sticky/absolute legacy selectors;
- final test count;
- screenshot path;
- whether JavaScript remained unchanged.

- [x] **Step 2: Update `FINAL_REPORT.md`**

Make the case-study rebuild the latest result. List changed files, responsive widths, visual outcome, modal behavior, legacy cleanup, screenshot path, and the exact fresh test result.

- [x] **Step 3: Update both handoff layers**

In `CODEX_START_HERE.md`, replace the stale test count and add one concise bullet describing the verified case-study architecture.

In `CODEX_HANDOFF_FULL.md`, update:

- project state and test count;
- section 04 architecture;
- case-study interaction contract;
- active breakpoint details;
- JavaScript note;
- screenshot/report map;
- current risk state only if verification revealed a new risk.

- [x] **Step 4: Mark every implementation-plan checkbox complete**

Replace every remaining `- [ ]` with `- [x]` only after the corresponding command or artifact has been verified.

- [x] **Step 5: Run final documentation checks**

Run:

```bash
rg -n "[T]BD|[T]ODO|[P]LACEHOLDER|do uzupełnienia" WORKLOG.md FINAL_REPORT.md CODEX_START_HERE.md CODEX_HANDOFF_FULL.md
rg -n "^- \\[ \\]" docs/superpowers/plans/2026-07-27-case-study-png-rebuild-implementation.md
npm test
```

Expected: the two `rg` commands return no matches and `npm test` reports the same fully passing count recorded in the documentation.
