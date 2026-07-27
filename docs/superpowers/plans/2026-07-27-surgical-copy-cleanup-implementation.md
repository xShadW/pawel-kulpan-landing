# Surgical Copy Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Wprowadzić zaakceptowaną korektę typografii, case study, końcówki pilotażu i cleanup FAQ bez zmiany sekcji Sedno.

**Architecture:** Aktualizacja pozostaje w istniejących trzech warstwach: semantyczny HTML w `index.html`, system wizualny w `assets/styles.css` oraz zachowania w `assets/app.js`. Test Playwright w `tests/site.spec.mjs` staje się kontraktem dla copy, braku FAQ, dwóch wystąpień limitu oraz zamrożonej sekcji Sedno.

**Tech Stack:** HTML5, CSS, JavaScript ES modules, Node test runner, Playwright, Lighthouse.

## Global Constraints

- Nie zmieniać HTML, klas, identyfikatorów, SVG, responsywności, copy ani logiki animacji sekcji Sedno.
- `--font-head` ma wskazywać `"Inter Tight", sans-serif`.
- `--font-body` ma pozostać `"Inter", sans-serif`.
- Aktywna treść strony ma zawierać zero znaków `—` i `–`.
- Limit pięciu osób ma wystąpić dokładnie dwa razy.
- Wszystkie CTA mają prowadzić do `https://tally.so/r/obv7zX`.
- FAQ ma zostać usunięte z HTML, CSS, JavaScriptu i testów.
- Projekt nie jest repozytorium Git. Zamiast commitów należy wykonać kopię bezpieczeństwa oraz zachować wyniki każdej bramki testowej.

---

### Task 1: Kontrakt testowy nowej korekty

**Files:**
- Modify: `tests/site.spec.mjs`
- Read only: `index.html`

**Interfaces:**
- Consumes: istniejący serwer testowy, `page` i `consoleErrors`.
- Produces: testy wymuszające nowy HTML i copy bez zmiany kontraktu `.mechanism .loop-diagram`.

- [ ] **Step 1: Zastąpić test FAQ kontraktem jego całkowitego usunięcia**

```js
test("removes FAQ markup and accordion behavior", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".faq-block, .faq-list, .faq-question").count(), 0);
});
```

- [ ] **Step 2: Dodać test typografii, interpunkcji i końcowego CTA**

```js
test("uses Inter Tight and the quiet final CTA without long dashes", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const content = await page.locator("html").innerText();
  assert.equal(/[—–]/u.test(content), false);
  assert.match(
    await page.locator("h1").evaluate((node) => getComputedStyle(node).fontFamily),
    /Inter Tight/i,
  );
  assert.equal(await page.locator(".final-cta").evaluate((node) => getComputedStyle(node).backgroundColor), "rgba(0, 0, 0, 0)");
  assert.equal(await page.locator(".final-cta h3").innerText(), "Chcesz przegadać swój temat?");
});
```

- [ ] **Step 3: Dodać test case study i dokładnie dwóch wystąpień limitu**

```js
test("publishes the updated Kamil facts and exactly two five-person limits", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const body = await page.locator("body").innerText();
  assert.match(body, /spalił 15 kont fundowanych pod rząd/i);
  assert.match(body, /pierwsze wypłaty z rynku/i);
  assert.match(body, /łączy trading z pracą na etacie/i);
  assert.equal((body.match(/5 osób/gi) ?? []).length, 2);
});
```

- [ ] **Step 4: Uruchomić testy i potwierdzić oczekiwane błędy**

Run: `npm test`

Expected: FAIL dla FAQ, Inter Tight, nowego CTA, faktów Kamila i liczby wystąpień limitu; istniejący kontrakt Sedno nadal PASS.

### Task 2: Copy, fonty i semantyczne uproszczenie HTML

**Files:**
- Modify: `index.html`
- Create: `archive/pre-surgical-cleanup-2026-07-27/index.html`

**Interfaces:**
- Consumes: zaakceptowane copy z dokumentu użytkownika.
- Produces: aktywny HTML bez FAQ i długich myślników, z jednym blokiem `.final-cta`.

- [ ] **Step 1: Wykonać kopię bezpieczeństwa bieżącego HTML, CSS i JS**

Create directory: `archive/pre-surgical-cleanup-2026-07-27/`

Copy: `index.html`, `assets/styles.css`, `assets/app.js`.

- [ ] **Step 2: Dodać import Google Fonts i ustawić meta bez długich myślników**

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@700;800;900&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

- [ ] **Step 3: Usunąć limit pięciu osób z historii**

Historia zachowuje uczciwy opis pilotażu, ale nie zawiera fraz `pięciu traderów`, `pięć osób` ani `5 osób`.

- [ ] **Step 4: Podmienić case study Kamila dokładnym zaakceptowanym copy**

Nagłówek:

```text
Po 15 spalonych kontach fundowanych Kamil po raz pierwszy zlecił trzy wypłaty.
```

Podtytuł:

```text
Łączna wartość wypłat przekroczyła 25 000 zł w ciągu trzech miesięcy.
```

Bloki `Punkt wyjścia`, `Nad czym pracowaliśmy`, `Rezultat` i `Wniosek` mają zawierać wszystkie fakty ze specyfikacji. Podpis dowodu ma brzmieć `Certyfikaty pierwszych zleconych wypłat Kamila. Apex Trader Funding.`

- [ ] **Step 5: Zachować parametr pilotażu i zmienić jego podpis**

```html
<strong>5 osób</strong>
<span>maksymalna liczba uczestników pierwszego pilotażu</span>
```

- [ ] **Step 6: Usunąć cały HTML FAQ i spłaszczyć końcówkę pilotażu**

Po `.next-step` umieścić bezpośrednio jeden wyśrodkowany `.final-cta`. Nie pozostawiać `.pilot-end`, `.faq-block`, `.faq-list`, `.faq-item`, `.faq-question`, `.faq-icon` ani `.faq-answer`.

- [ ] **Step 7: Wstawić spokojne CTA z zaakceptowanym copy**

Kapsuła:

```text
PIERWSZY PILOTAŻ · MAKSYMALNIE 5 OSÓB
```

Nagłówek:

```text
Chcesz przegadać swój temat?
```

Informacja cenowa:

```text
Współpraca jest płatna. Dokładną cenę i warunki omawiam podczas rozmowy.
```

- [ ] **Step 8: Usunąć wszystkie znaki em dash i en dash z aktywnego HTML**

Run: `rg -n "[—–]" index.html`

Expected: zero wyników.

- [ ] **Step 9: Uruchomić testy kontraktu HTML**

Run: `npm test`

Expected: testy copy i FAQ przechodzą; test typografii może nadal oczekiwanie nie przejść do czasu Task 3.

### Task 3: Inter Tight, nowy rytm pilotażu i cleanup CSS

**Files:**
- Modify: `assets/styles.css`
- Test: `tests/site.spec.mjs`

**Interfaces:**
- Consumes: nowy HTML bez `.pilot-end` i FAQ.
- Produces: nagłówki Inter Tight oraz wyśrodkowane czarne CTA mieszczące się od 360 do 1440 px.

- [ ] **Step 1: Ustawić zmienne fontów**

```css
--font-head: "Inter Tight", sans-serif;
--font-body: "Inter", sans-serif;
```

- [ ] **Step 2: Wzmocnić główne nagłówki**

```css
h1,
h2 {
  font-weight: 800;
  letter-spacing: -0.045em;
}

.hero h1,
.history h2,
.case-study h2,
.pilot > .pilot-heading h2 {
  line-height: 0.98;
}
```

- [ ] **Step 3: Usunąć wszystkie selektory FAQ i starego czerwonego CTA**

Usunąć pełne bloki `.faq-*`, `.pilot-end`, stare `.final-cta::before`, `.final-line` oraz responsywne wyjątki używane wyłącznie przez te elementy.

- [ ] **Step 4: Zbudować spokojne końcowe CTA**

```css
.final-cta {
  width: min(760px, 100%);
  margin: clamp(5rem, 10vw, 9rem) auto 0;
  padding: clamp(1rem, 3vw, 2rem) 0;
  color: var(--white);
  background: transparent;
  text-align: center;
}
```

Przycisk ma mieć minimum 56 px wysokości, czerwone tło, biały tekst i subtelny czerwony cień.

- [ ] **Step 5: Dostosować responsywność bez zmiany Sedno**

Na 360 i 390 px CTA oraz przycisk mają mieć maksymalnie 100% szerokości. Nagłówki nie mogą zwiększać `scrollWidth`. Nie modyfikować żadnego selektora źródłowego `.mechanism`, `.loop-*`, `.conn-*`.

- [ ] **Step 6: Uruchomić testy**

Run: `npm test`

Expected: test Inter Tight i finalnego CTA PASS; testy overflow PASS.

### Task 4: Cleanup JavaScriptu i testów

**Files:**
- Modify: `assets/app.js`
- Modify: `tests/site.spec.mjs`

**Interfaces:**
- Consumes: HTML bez `.faq-question`.
- Produces: moduł JS bez `initFaq`, przy zachowanym `initSednoLoop`.

- [ ] **Step 1: Usunąć funkcję `initFaq`**

Usunąć definicję, wywołanie z `init()` oraz eksport `initFaq`.

- [ ] **Step 2: Sprawdzić brak pozostałości FAQ**

Run: `rg -n "faq|initFaq" index.html assets/styles.css assets/app.js tests/site.spec.mjs`

Expected: zero wyników.

- [ ] **Step 3: Sprawdzić składnię i testy**

Run: `node --check assets/app.js && npm test`

Expected: 0 błędów składni, cały pakiet PASS.

### Task 5: Pełna kontrola i raport

**Files:**
- Modify: `WORKLOG.md`
- Modify: `FINAL_REPORT.md`
- Regenerate: `reports/screenshots/*.png`
- Regenerate: `reports/lighthouse/*`

**Interfaces:**
- Consumes: gotową stronę na `http://127.0.0.1:8000/`.
- Produces: dowody odbioru i finalny widok otwarty użytkownikowi.

- [ ] **Step 1: Policzyć znaki i wystąpienia krytycznych informacji**

Run:

```bash
rg -o "[—–]" index.html | wc -l
rg -oi "5 osób" index.html | wc -l
rg -o "Współpraca jest płatna" index.html | wc -l
rg -o "Hipnoza może być" index.html | wc -l
```

Expected: odpowiednio `0`, `2`, `1`, `1`.

- [ ] **Step 2: Uruchomić pełny pakiet testów**

Run: `npm test`

Expected: wszystkie testy PASS, 0 błędów konsoli.

- [ ] **Step 3: Wygenerować i obejrzeć zrzuty**

Run: `npm run capture`

Sprawdzić 360, 390, 768, 1024 i 1440 px. Zweryfikować Inter Tight, łamanie H1/H2, brak pustej kolumny FAQ, wyśrodkowanie CTA i szerokość przycisku.

- [ ] **Step 4: Uruchomić Lighthouse**

Run:

```bash
npm run lighthouse:mobile
npm run lighthouse:desktop
```

Expected: Accessibility, Best Practices i SEO co najmniej 95; brak regresji funkcjonalnej.

- [ ] **Step 5: Zweryfikować Sedno w żywej przeglądarce**

Sprawdzić 6 kart, 6 węzłów, 6 łączników, zmienny `strokeDashoffset`, aktywne punkty, złoty łuk, odtwarzany film i brak błędów konsoli.

- [ ] **Step 6: Uzupełnić raport**

Raport ma wymienić zmienione pliki, Inter Tight, liczbę usuniętych znaków, trzy nowe fakty Kamila, usunięcie FAQ, czarne CTA, wyniki responsywności i status konsoli.
