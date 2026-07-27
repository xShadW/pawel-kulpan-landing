# Typography System Correction Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Zastąpić rozproszoną, zbyt agresywną skalę typografii jednym systemem tokenów bez zmiany HTML, treści, layoutu, mediów, animacji ani JavaScriptu aplikacji.

**Architecture:** Cała zmiana produkcyjna pozostaje w `assets/styles.css`. Test Playwright wymusza rodziny, wagi, maksima, line-height, tracking i brak overflow na ośmiu breakpointach, a raport JSON zapisuje rzeczywiste wartości obliczone.

**Tech Stack:** CSS, HTML5 bez zmian, JavaScript ES modules bez zmian, Node test runner, Playwright.

## Global Constraints

- `index.html` i `assets/app.js` nie mogą zostać zmodyfikowane.
- `--font-head` zostaje zastąpiony przez `--font-heading`; alias nie pozostaje.
- Inter Tight obsługuje nagłówki, statystyki, liczby i mocne wyróżnienia w wagach 700, 800 i 900.
- Inter obsługuje tekst, menu, przyciski, etykiety, podpisy i mikroteksty wyłącznie w wagach 400, 500 i 600.
- H1 ma maksymalnie 68 px, H2 44 px, H3 24 px, H4 19 px, finalne CTA 48 px.
- Body ma 17 px na desktopie i 16 px do 767 px.
- Mikroteksty nie mogą być mniejsze niż 12 px.
- Tekst i geometria SVG sekcji Sedno pozostają bez zmian.
- Nie zmieniać kolorów, gridów, zdjęć, animacji ani logiki JavaScript.
- Nie dodawać bibliotek, końcowej warstwy maskujących nadpisań ani `!important`.
- Projekt nie jest repozytorium Git; użyć kopii bezpieczeństwa i bramek testowych zamiast commitów.

---

### Task 1: Kontrakt testowy systemu typografii

**Files:**
- Modify: `tests/site.spec.mjs`
- Create: `archive/pre-typography-system-2026-07-27/styles.css`
- Read only: `index.html`
- Read only: `assets/app.js`

**Interfaces:**
- Consumes: istniejący serwer testowy i Playwright `page`.
- Produces: testy `typography tokens...`, `computed typography...` oraz rozszerzoną pętlę breakpointów.

- [ ] **Step 1: Wykonać kopię bezpieczeństwa CSS**

Skopiować `assets/styles.css` do `archive/pre-typography-system-2026-07-27/styles.css`.

- [ ] **Step 2: Rozszerzyć listę breakpointów**

```js
const typographyWidths = [320, 375, 390, 430, 768, 1024, 1280, 1440];
```

Pętla overflow ma korzystać z `typographyWidths`.

- [ ] **Step 3: Dodać kontrakt tokenów i niezmienionego SVG**

```js
test("uses one central typography token system and preserves SVG text", async (t) => {
  t.after(() => context.close());
  const css = await readFile(join(projectRoot, "assets/styles.css"), "utf8");
  assert.match(css, /--font-heading:\s*"Inter Tight", sans-serif/);
  assert.doesNotMatch(css, /--font-head:/);
  assert.doesNotMatch(css, /--font-mono:|IBM Plex Mono/);
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const svgTextGroup = page.locator(".loop-nodes");
  assert.equal(await svgTextGroup.getAttribute("font-size"), "24");
  assert.equal(
    await svgTextGroup.getAttribute("font-family"),
    "'Space Grotesk', Manrope, sans-serif",
  );
});
```

- [ ] **Step 4: Dodać kontrakt wartości obliczonych**

Dla każdego elementu zwracać:

```js
const computedType = async (selector) =>
  page.locator(selector).first().evaluate((node) => {
    const style = getComputedStyle(node);
    return {
      family: style.fontFamily,
      size: Number.parseFloat(style.fontSize),
      weight: Number.parseInt(style.fontWeight, 10),
      lineHeight: Number.parseFloat(style.lineHeight),
      tracking: style.letterSpacing,
    };
  });
```

Na każdej szerokości asercje obejmują:

```js
assert.ok(h1.size <= 68.01);
assert.ok(h2.size <= 44.01);
assert.ok(h3.size <= 24.01);
assert.ok(h4.size <= 19.01);
assert.ok(finalCta.size <= 48.01);
assert.equal(body.size, width <= 767 ? 16 : 17);
assert.match(h1.family, /Inter Tight/i);
assert.match(body.family, /^Inter/i);
assert.ok(button.weight <= 600);
assert.ok(label.weight <= 600);
assert.ok(micro.size >= 12);
```

Line-height jest sprawdzany jako stosunek wartości pikselowej do `font-size` z tolerancją 0,03. Tracking H1, H2, H3 i finalnego CTA jest porównywany z wartościami ze specyfikacji.

- [ ] **Step 5: Dodać kontrolę łamania tekstu**

Przyciski nie mogą przekraczać dwóch linii na 320-375 px:

```js
const buttonLines = await page.locator(".button-primary").first().evaluate((node) => {
  const style = getComputedStyle(node);
  return Math.round(node.getBoundingClientRect().height / Number.parseFloat(style.lineHeight));
});
assert.ok(buttonLines <= 2);
```

Nagłówki i bloki tekstowe nie mogą zwiększać `scrollWidth` dokumentu.

- [ ] **Step 6: Uruchomić testy i potwierdzić fazę RED**

Run: `npm test`

Expected: nowe testy FAIL z powodu starego tokenu, IBM Plex Mono, H1/H2/CTA powyżej maksimów, body 18 px i zbyt małych mikrotekstów. Kontrakty treści, SVG i funkcji nadal PASS.

### Task 2: Centralne tokeny i globalne role fontów

**Files:**
- Modify: `assets/styles.css:1-270`
- Test: `tests/site.spec.mjs`

**Interfaces:**
- Consumes: kontrakt z Task 1.
- Produces: tokeny `--font-heading`, `--font-body`, `--font-size-*`, `--line-height-*`, `--tracking-*`.

- [ ] **Step 1: Usunąć nieużywane font-face IBM Plex Mono**

Usunąć oba bloki `@font-face` i token `--font-mono`.

- [ ] **Step 2: Wprowadzić centralne tokeny**

W `:root` dodać dokładne tokeny ze specyfikacji. Zastąpić każde `var(--font-head)` przez `var(--font-heading)`.

- [ ] **Step 3: Ustawić globalną hierarchię**

```css
body {
  font-size: var(--font-size-body);
  font-weight: 400;
  line-height: var(--line-height-body);
}

h1 {
  font-size: var(--font-size-h1);
  font-weight: 900;
  line-height: var(--line-height-h1);
  letter-spacing: var(--tracking-h1);
}

h2 {
  max-width: 53.75rem;
  font-size: var(--font-size-h2);
  font-weight: 800;
  line-height: var(--line-height-h2);
  letter-spacing: var(--tracking-h2);
}

h3 {
  font-size: var(--font-size-h3);
  font-weight: 800;
  line-height: var(--line-height-h3);
  letter-spacing: var(--tracking-h3);
}

h4 {
  font-size: var(--font-size-h4);
  font-weight: 700;
  line-height: var(--line-height-h4);
  letter-spacing: -0.01em;
}
```

- [ ] **Step 4: Przenieść elementy interfejsu na Inter**

`.section-label`, `.technical-label`, `.mechanism .eyebrow`, `.cta-pill`, `.evidence-index`, `.history-index`, `.route-item > span`, `.desktop-nav a`, `.button`, `.header-cta`, podpisy i mikroteksty używają `var(--font-body)` oraz maksymalnie wagi 600.

- [ ] **Step 5: Uruchomić testy**

Run: `npm test`

Expected: kontrakt tokenów PASS. Testy sekcyjnych maksimów nadal mogą FAIL do Task 3.

### Task 3: Usunięcie sekcyjnych konfliktów typograficznych

**Files:**
- Modify: `assets/styles.css:388-2647`
- Test: `tests/site.spec.mjs`

**Interfaces:**
- Consumes: tokeny z Task 2.
- Produces: spójną skalę wszystkich sekcji bez maskujących wyjątków.

- [ ] **Step 1: Uspokoić hero**

`.hero h1` korzysta z `var(--font-size-h1)`, ma `max-width: min(56.25rem, 13.5ch)` i line-height z tokenu. `.hero-lead` korzysta z `--font-size-lead`, Inter 400, line-height 1.55, tracking -0.005em i maksymalnie 47.5rem.

- [ ] **Step 2: Ujednolicić H2**

`.history h2`, `.case-study h2`, `.pilot h2` i `.mechanism h2` korzystają z `--font-size-h2`, wagi 800, line-height 1.08 i tracking -0.035em. Zachować istniejące ograniczenia kolumn, ale usunąć maksima 5.6-5.8rem oraz mobilne 4.4rem.

- [ ] **Step 3: Ujednolicić H3 i H4**

Panele historii, rezultatu, obserwacji i następnego kroku korzystają z bazowego H3. `.final-cta h3` otrzymuje:

```css
font-size: clamp(2rem, 1.55rem + 1.5vw, 3rem);
font-weight: 900;
line-height: 1.05;
letter-spacing: -0.04em;
```

`.process-list h4` korzysta z tokenu H4.

- [ ] **Step 4: Poprawić teksty kart i długie akapity**

Ustawić 16 px i line-height 1.6 dla `.route-item p`, `.honesty-panel p`, `.process-list p`, `.behavior-list`, `.confidentiality p` i `.service-boundary p`. `.history-prose`, `.pilot-intro`, `.final-cta-copy`, `.loop-intro` i `.observation-copy` otrzymują logiczne ograniczenia do 60-68ch bez zmiany gridów.

- [ ] **Step 5: Poprawić Sedno poza SVG**

`.loop-intro` ma 17 px/1.7. `.loop-callout` ma 17-19 px/1.55. `.loop-card h3` ma 20 px i 21 px na większych ekranach; `.loop-card p` 15.5 px/1.55. `.loop-return` ma minimum 16 px/1.55. Nie modyfikować żadnej deklaracji tekstowej wewnątrz SVG ani geometrii komponentu.

- [ ] **Step 6: Poprawić liczby, CTA i mikroteksty**

Trust rail: 28-34 px oraz podpis 13 px. Parametry pilotażu: 24-32 px oraz podpis 14 px. Przyciski: Inter 15 px/600/1.1. Mikroteksty: 12-14 px; stopka i prawo minimum 12 px.

- [ ] **Step 7: Oczyścić breakpointy**

Do 767 px body ma 16 px, H1 38 px/1.06/-0.035em, H2 30 px/1.08, H3 20 px, H4 17 px. Do 359 px H1 ma 34 px, H2 28 px. Usunąć stare reguły 74 px dla H1, 70 px dla H2 i 64 px dla finalnego CTA.

- [ ] **Step 8: Uruchomić pełne testy**

Run: `npm test`

Expected: cały pakiet PASS, w tym osiem breakpointów i 0 błędów konsoli.

### Task 4: Audyt wartości obliczonych i odbiór wizualny

**Files:**
- Create: `reports/typography-audit.json`
- Regenerate: `reports/screenshots/*.png`
- Modify: `FINAL_REPORT.md`
- Modify: `WORKLOG.md`

**Interfaces:**
- Consumes: finalny CSS i działającą stronę lokalną.
- Produces: tabela rzeczywistych wartości oraz materiały odbiorowe.

- [ ] **Step 1: Zapisać rzeczywiste wartości obliczone**

Dla każdego breakpointu zapisać do JSON: H1, H2, H3, H4, finalne CTA, lead, body, etykietę, przycisk i mikrotekst. Każdy rekord zawiera `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`, `fontFamily` i liczbę linii.

- [ ] **Step 2: Wykonać kontrolę wizualną**

Sprawdzić 320, 375, 390, 430, 768, 1024, 1280 i 1440 px. Zweryfikować hierarchię, łamanie H1/H2, różnicę H2/H3, szerokości akapitów, przyciski i rytm pionowy.

- [ ] **Step 3: Sprawdzić integralność**

Porównać sumy SHA-256 `index.html` i `assets/app.js` z wartościami sprzed wdrożenia. Sprawdzić 6 kart, 6 węzłów, 6 łączników, zmienny `strokeDashoffset`, odtwarzany film oraz pustą konsolę.

- [ ] **Step 4: Uruchomić końcową bramkę**

Run:

```bash
node --check assets/app.js
npm test
```

Expected: składnia poprawna, cały pakiet PASS, 0 błędów.

- [ ] **Step 5: Uzupełnić raport**

Raport wymienia zmieniony CSS i testy, finalną skalę, osiem breakpointów, rzeczywiste wartości obliczone, niezmieniony HTML/JS/SVG oraz status konsoli.
