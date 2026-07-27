# Decision Dossier Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Zbudować i zweryfikować statyczną, pięciosekcyjną wizytówkę Pawła Kulpana prowadzącą wszystkie CTA do ankiety Tally.

**Architecture:** Semantyczny `index.html` korzysta z jednego arkusza design systemu i jednego modułu JavaScript odpowiedzialnego wyłącznie za interakcje. Assety są kopiami z bezpiecznymi nazwami, a grafiki mają zoptymalizowane warianty WebP. Testy Playwright uruchamiają prawdziwą stronę przez lokalny serwer.

**Tech Stack:** HTML5, CSS3, ES2022 JavaScript, Node.js test runner, Playwright, Python static server.

## Global Constraints

- Dokładnie pięć głównych sekcji plus stopka.
- Wszystkie CTA prowadzą do `https://tally.so/r/obv7zX`.
- Calendly nie jest linkowany na stronie.
- Cena nie pojawia się w treści oferty poza odpowiedzią FAQ, że warunki są omawiane podczas rozmowy.
- Bez Reacta, frameworka, stocków i nowych wygenerowanych dowodów.
- Cytat Kamila i polityka prywatności pozostają ukryte do czasu dostarczenia prawdziwych danych.
- Mobile: tekst minimum 17 px, CTA minimum 52 px, brak poziomego scrollowania.
- Dostępność: jeden H1, focus visible, akordeon z `aria-expanded`, modal z focus trap i Escape, reduced motion.

---

### Task 1: Test harness, backup and asset pipeline

**Files:**
- Create: `package.json`
- Create: `tests/site.spec.mjs`
- Create: `assets/`
- Preserve: `strona-pawel-kulpan-v2-kopia.html`

**Interfaces:**
- Consumes: Node module path supplied by the Codex workspace runtime.
- Produces: `npm test`, `npm run test:site`, optimized assets with safe filenames.

- [ ] **Step 1: Write the failing browser acceptance tests**

Create tests that start a local server, open `/index.html` and assert literal outcomes: five direct `main > section` children, one H1, every visible CTA href equals the Tally URL, FAQ toggles `aria-expanded`, the modal opens and closes with Escape, reduced-motion hides video, and document width never exceeds viewport width at 360, 390, 768, 1024 and 1440 px.

- [ ] **Step 2: Run tests to verify RED**

Run:

```bash
NODE_PATH=/Users/pawelkulpan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules npm test
```

Expected: failure because `index.html` does not exist.

- [ ] **Step 3: Preserve originals and create optimized copies**

Copy the old HTML to `archive/strona-pawel-kulpan-v2-kopia.html`. Copy the original media to `assets/originals/`. Generate:

```text
assets/pawel-o-mnie.webp
assets/kamil-certyfikaty.webp
assets/kamil-case-study.webp
assets/mozg-na-strone.webp
assets/obracajacy-sie-mozg.mp4
assets/inter-variable.ttf
```

- [ ] **Step 4: Confirm generated media dimensions**

Use `sips` for images and `ffprobe` for video. Expected dimensions: portrait 1080×1350, certificates 902×666, case study 1010×1252, brain fallback 1080×1350, video 1280×720.

### Task 2: Semantic foundation, hero and history

**Files:**
- Create: `index.html`
- Create: `assets/styles.css`

**Interfaces:**
- Produces: anchors `#historia`, `#petla`, `#dowod`, `#pilotaz`; `.cta-link`; section labels; sticky header.

- [ ] **Step 1: Implement the semantic skeleton**

Create one header, one main with exactly five direct section children, and one footer. Add the approved copy verbatim and keep unavailable quote/privacy components out of the rendered DOM.

- [ ] **Step 2: Implement design tokens and shared components**

Define palette, type scales, spacing, container, focus ring, buttons, surface treatment, grid and reduced-motion rules.

- [ ] **Step 3: Implement approved hero**

Use a 58/42 layout, portrait on the right, red decision line between plan and reaction, visible CTA and three non-animated credibility values.

- [ ] **Step 4: Implement history dossier**

Use a 44/56 asymmetric layout, portrait fragment, vertical red line, `40 000 USD` fact marker and the supplied pilot quote.

- [ ] **Step 5: Run the acceptance suite**

Run `npm test`. Expected: structural assertions pass; interactivity assertions remain red until Task 4.

### Task 3: Mechanism and case-study proof

**Files:**
- Modify: `index.html`
- Modify: `assets/styles.css`

**Interfaces:**
- Produces: `.mechanism-grid`, `.loop-orbit`, six `[data-loop-node]` elements, `[data-modal-open]` proof buttons.

- [ ] **Step 1: Implement the six-step mechanism**

Transfer only the orbit/connector concept from the old mechanism. Use the required six labels, the supplied callout and the return message. Keep the styling aligned with Decision Dossier.

- [ ] **Step 2: Implement responsive mechanism states**

Desktop uses cards around a central brain video/orbit. At ≤1080 px the layout becomes a vertical ordered list with a single connecting line and no horizontal overflow.

- [ ] **Step 3: Implement the case-study dossier**

Use certificates as the primary large proof and the case-study poster as a smaller overlapping secondary artifact. Include the individual-result disclaimer and no fabricated quote.

- [ ] **Step 4: Run visual smoke tests**

Capture screenshots at 390 and 1440 px and verify the mechanism does not dominate the full page length.

### Task 4: Pilot section and interactions

**Files:**
- Modify: `index.html`
- Create: `assets/app.js`
- Modify: `assets/styles.css`

**Interfaces:**
- Produces: `initFaq()`, `initProofModal()`, `initRevealObserver()`, `initMechanism()`, `syncReducedMotion()`.

- [ ] **Step 1: Verify interactivity tests are red**

Run `npm test`. Expected failures: FAQ remains closed, modal does not open, Escape does not restore focus.

- [ ] **Step 2: Implement pilot parameters, three-step flow, FAQ and final CTA**

Keep all components in the fifth main section. Use only the three supplied FAQ questions and answers.

- [ ] **Step 3: Implement accessible FAQ**

Each question is a button controlling one panel. Clicking updates `aria-expanded`, panel `hidden`, and lets multiple questions remain independent.

- [ ] **Step 4: Implement proof modal**

Open the selected image, set accessible name, trap Tab and Shift+Tab, close on Escape/backdrop/button and restore focus to the opener.

- [ ] **Step 5: Implement meaningful motion**

Use IntersectionObserver for one-time reveals and a requestAnimationFrame loop for the active mechanism node. Disable both and pause/hide video when reduced motion is active.

- [ ] **Step 6: Run tests to verify GREEN**

Run `npm test`. Expected: all structural, link, FAQ, modal, reduced-motion and overflow assertions pass.

### Task 5: Final responsive, accessibility and performance audit

**Files:**
- Modify: `assets/styles.css`
- Modify: `assets/app.js`
- Modify: `WORKLOG.md`
- Create: `reports/`

**Interfaces:**
- Produces: final screenshots, Lighthouse HTML/JSON reports and a completed worklog.

- [ ] **Step 1: Validate HTML and JavaScript**

Run:

```bash
tidy -errors -q index.html
node --check assets/app.js
```

Expected: no blocking HTML errors and JavaScript exit 0.

- [ ] **Step 2: Run the full automated browser suite**

Run `npm test`. Expected: all tests pass with no console errors.

- [ ] **Step 3: Capture responsive screenshots**

Capture full-page images for 360, 390, 768, 1024 and 1440 px into `reports/screenshots/`.

- [ ] **Step 4: Run Lighthouse**

Run desktop and mobile Lighthouse against the local server, saving reports into `reports/lighthouse/`. Required thresholds: Performance ≥90, Accessibility ≥95.

- [ ] **Step 5: Review the requirements and update WORKLOG**

Confirm exact section count, CTA destinations, no visible placeholders, no fabricated proof, asset usage, otwarte braki and test results.

- [ ] **Step 6: Final verification**

Run the complete test command and re-read its fresh output before reporting completion.
