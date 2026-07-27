# WORKLOG — Decision Dossier

## Etap 0 — Audyt

### Cel

Rozpoznać materiały, ograniczenia i źródła wiedzy przed wdrożeniem.

### Decyzje

- Kontekst Mentora AI: `PAWEL_TRADING`.
- Główny kierunek: `Decision Dossier`, zatwierdzony przez Pawła.
- Stary HTML nie jest inspiracją wizualną. Dozwolone jest użycie wyłącznie technicznej koncepcji orbity, łączników i aktywnych węzłów sekcji „Sedno problemu”.
- Wszystkie CTA prowadzą do `https://tally.so/r/obv7zX`.
- Calendly pozostaje krokiem po wypełnieniu ankiety i nie jest linkowany ze strony.
- E-mail: `pawel.kulpan123@gmail.com`.

### Sprawdzone materiały

- `PAWEŁ O MNIE.png` — 1080×1350, główny portret.
- `KAMIL CERTYDIKATY.png` — 902×666, główny dowód case study.
- `KAMIL CASE STUDY.png` — 1010×1252, wtórna kreacja.
- `MOZG NA STRONE.png` — 1080×1350, fallback mechanizmu.
- `OBRACAJĄCY SIĘ MÓZG.mp4` — H.264, 1280×720, 10 sekund, materiał mechanizmu.
- `strona-pawel-kulpan-v2-kopia.html` — zachowywana jako materiał archiwalny.

### Największe ryzyka

- Jeden case study może wyglądać jak obietnica typowego wyniku — wymagane są wyraźne zastrzeżenia i hierarchia „problem → praca → rezultat”.
- Sekcja pętli może nadmiernie wydłużyć stronę — desktop i mobile wymagają osobnych układów.
- Brak prawdziwego cytatu Kamila — komponent pozostaje ukryty.
- Brak adresu polityki prywatności — link pozostaje ukryty.
- Hipnoza nie może być przedstawiona jako leczenie ani gwarantowana metoda.

### Plan plików

- `index.html` — semantyczna treść.
- `assets/styles.css` — design system i responsywność.
- `assets/app.js` — FAQ, modal, reveal i mechanizm.
- `assets/` — zoptymalizowane kopie mediów.
- `tests/site.spec.mjs` — testy Playwright.
- `reports/` — screenshoty i raporty jakości.

## Etap projektowy

### Zatwierdzone

- Hero: asymetria 58/42, portret po prawej, czerwona granica plan/reakcja.
- Mobile hero: portret przed tekstem, CTA o pełnej szerokości, osobny rytm.
- Pełna kolejność pięciu sekcji.
- Certyfikaty są głównym dowodem, kreacja case study materiałem wtórnym.

### Korekta przed wdrożeniem

Ograniczyć dekoracje i zachować duże strefy oddechu. Czerwone światło ma pojawiać się tylko tam, gdzie wspiera znaczenie.

## Etap wdrożeniowy

### Struktura i copy

- Zachowano dokładnie pięć głównych sekcji.
- Hero rozszerzono o reakcje po stracie i po serii wygranych oraz doprecyzowano granice usługi.
- W sekcji historii strata około 40 000 USD jest kontekstem, a nie dowodem kompetencji.
- Pilotaż opisuje jeden dotychczasowy przypadek, pięć miejsc, elastyczną organizację i stały cel obserwacji.
- Case study prowadzi od punktu wyjścia i pracy do wyniku, a certyfikaty pozostają głównym dowodem.
- Sekcja pilotażu zawiera mierzalne zachowania, poufność, trzy kroki kwalifikacji, cztery pytania FAQ i końcowe CTA.

### Sekcja Sedno

- Źródło prawdy: `SEKCJA_SEDNO_dla_Codex.md`.
- Zachowano klasy, `id="petla"`, `data-step`, `data-node`, układ 1000×600, pozycje węzłów, łączniki, orbitę, aktywne punkty i złoty łuk.
- Łączniki są rysowane z realnej geometrii kart i węzłów z użyciem `ResizeObserver` oraz `requestAnimationFrame`.
- Zmieniono wyłącznie copy oraz ścieżkę filmu na `assets/obracajacy-sie-mozg.mp4`.
- `prefers-reduced-motion` wyłącza animację orbity i zatrzymuje film.

### Optymalizacja

- Portret ma warianty 540 px, 800 px i 1080 px z `srcset`.
- Fonty zastąpiono lekkimi plikami WOFF2; na mobile używany jest stos systemowy.
- Dodano favicon i komplet meta/OG.
- Usunięto poprzednią, dublującą logikę łączników i animacji mechanizmu.

## Etap kontroli jakości

### Testy automatyczne

- `npm test`: 12/12 testów, 0 błędów.
- Breakpointy: 360, 390, 768, 1024 i 1440 px.
- Sprawdzone: pięć sekcji, jedno H1, CTA, brak Calendly, copy, kontrakt sekcji Sedno, FAQ, modal, reduced motion, brak poziomego scrolla i brak błędów konsoli.

### Lighthouse

- Mobile: Performance 97, Accessibility 100, Best Practices 100, SEO 100.
- Desktop: Performance 99, Accessibility 100, Best Practices 100, SEO 100.

### Kontrola wizualna

- Wygenerowano pełnostronicowe zrzuty dla wszystkich pięciu breakpointów.
- Sprawdzono normalną animację w żywej przeglądarce: 6 łączników, 6 węzłów, zmienny `strokeDashoffset`, aktywne punkty i aktywny złoty łuk.
- Błąd pierwszego uruchomienia zrzutów był ograniczeniem sandboxa przy starcie Chrome; uruchomienie poza sandboxem potwierdziło, że kod strony nie był źródłem problemu.

## Korekta chirurgiczna 2026-07-27

### Zakres

- Zmieniono font nagłówków na Inter Tight 700/800/900, pozostawiając Inter w tekście głównym.
- Zaktualizowano case study Kamila o 15 spalonych kont fundowanych, pierwsze wypłaty z rynku, pracę na etacie, wynik ponad 25 000 zł w trzy miesiące i konto 50k.
- Limit pięciu osób pozostawiono dokładnie w dwóch miejscach.
- Usunięto całe FAQ wraz z dedykowanym CSS-em i JavaScriptem.
- Pełny czerwony panel zastąpiono spokojnym CTA na czarnym tle.
- Sekcję Sedno zachowano technicznie bez przebudowy.

### Kontrola

- Usunięte znaki `—` i `–`: 10; aktywny HTML: 0.
- Testy: 14/14.
- Breakpointy: 360, 390, 768, 1024 i 1440 px bez poziomego overflow.
- Konsola: 0 błędów.
- Sedno: 6 kart, 6 węzłów, 6 łączników, aktywna animacja, złoty łuk i odtwarzany film.
- Lighthouse mobile: 76 / 100 / 100 / 100.
- Lighthouse desktop: 97 / 100 / 100 / 100.

## Centralny system typografii 2026-07-27

### Audyt

- Przeanalizowano całe 2647 linii istniejącego CSS i pełny HTML.
- H1 osiągał 108,8 px, H2 około 93 px, a finalne CTA 86,4 px.
- Ważne teksty kart schodziły do około 12-14 px.
- Typografia była rozproszona między regułami bazowymi i breakpointami.

### Wdrożenie

- Zastąpiono `--font-head` jednym tokenem `--font-heading`.
- Dodano centralne tokeny H1-H4, lead, body, card, small, micro, line-height i tracking.
- Inter Tight obsługuje nagłówki i mocne wartości w wagach 700/800/900.
- Inter obsługuje tekst i interfejs wyłącznie w wagach 400/500/600.
- Usunięto IBM Plex Mono z aktywnego CSS.
- Konfliktujące rozmiary sekcyjne i breakpointowe usunięto u źródła.
- HTML, treść, kolory, layout, media, animacje i JavaScript pozostały bez zmian.

### TDD i kontrola

- RED: 8 testów skali celowo wykryło odchylenia na wszystkich breakpointach.
- GREEN: centralny system przeszedł wszystkie testy.
- Drugi cykl RED/GREEN wymusił 20 px dla kart Sedna na telefonie.
- Trzeci cykl RED/GREEN usunął domyślną syntetyczną wagę Inter 700 w znaczniku `strong`.
- Wynik końcowy: 27/27 testów.
- Breakpointy: 320, 375, 390, 430, 768, 1024, 1280 i 1440 px.
- Overflow: 0 px; konsola: 0 błędów.
- SVG: niezmienione `font-size`, tekst, geometria i pozycje węzłów.
- Raport wartości: `reports/typography-audit.json`.

## Chirurgiczna przebudowa sekcji case study 2026-07-27

### Architektura

- Przebudowano wyłącznie wnętrze `section#dowod` i powiązane reguły CSS.
- `.case-grid` ma trzy logiczne elementy bezpośrednie: `.case-copy`, `.evidence-stack` i `.risk-note`.
- Od 1024 px obowiązuje układ `copy | evidence` oraz `risk | evidence`; do 1023 px kolejność zmienia się na `copy → evidence → risk`.
- Trzy etapy są trzema poziomymi rzędami osi czasu. Poniżej 700 px każdy etap przechodzi do jednej kolumny.
- Nota ryzyka pozostaje ostatnim elementem DOM, na desktopie znajduje się pod lewą kolumną, a na mobile zamyka całą sekcję.

### Dowody i interakcja

- `assets/kamil-case-study.webp` jest statyczną grafiką bez przycisku, `data-modal-open` i kursora sugerującego kliknięcie.
- `assets/kamil-certyfikaty.webp` jest jedynym triggerem modala; cała grafika ma `cursor: zoom-in`, opisowe `aria-label` i widoczny focus klawiatury.
- Istniejący modal nadal zamyka się klawiszem Escape i po zamknięciu zwraca focus do `.certificate-zoom`.
- `assets/app.js` nie wymagał zmiany. Zachowany SHA-256: `f70e46c2bf59b4e418a3525feb7e2c8b2edb823fe288a509aa50eee98869e70e`.

### CSS i kontrola wizualna

- Usunięto u źródła sticky `.evidence-board`, absolutną miniaturę, dwa stare przyciski dowodów i ich konfliktujące breakpointy.
- Nie dodano `!important` ani konstrukcyjnego pozycjonowania absolutnego w nowej sekcji.
- Kadr referencyjny przy 1055 px ma cztery linie H2, proporcje około 41% / 55%, pełnowymiarową grafikę i neonowy panel wypłat.
- Artefakt odbiorowy: `reports/screenshots/case-study-1055.png`, 1007 × 1502 px po uwzględnieniu szerokości aktywnego `.section-shell`.

### TDD i wynik

- RED 1: test semantyczny wykrył brak `.evidence-stack` w starej strukturze.
- RED 2: test responsywny wykrył brak rozdzielenia kolumn przy 1055 px.
- GREEN: testy semantyki, modala i kontraktu responsywnego przeszły po wdrożeniu.
- Pełny wynik po finalnym strojeniu CSS: 29/29 PASS, 0 błędów.
- Sprawdzone szerokości case study: 1055, 1024, 980, 768, 430, 390 i 320 px; dodatkowy globalny kontrakt obejmuje 375, 1280 i 1440 px.
- Poziomy overflow: 0 px; konsola: 0 błędów.
- Folder nie jest repozytorium Git, dlatego nie utworzono commita ani PR-a.

## Pełna korekta copy, mobile, privacy i liczników 2026-07-27

### Stan bazowy i kopia bezpieczeństwa

- Przed pierwszą zmianą aktywnych plików potwierdzono baseline: 29/29 testów PASS oraz poprawną składnię `assets/app.js`.
- Kopia powstała w `archive/pre-copy-counter-2026-07-27/`.
- Hashe źródeł i kopii były zgodne:
  - `index.html`: `bce4df009735b7b938dd6598e111d99a273d6082`;
  - `assets/styles.css`: `1fae02953cfcf570012ab63f0132625474b4f735`;
  - `assets/app.js`: `992bc7496ce6b4d0b59fa7c1afc7d6f53c4e46cc`;
  - `tests/site.spec.mjs`: `4bb41d84ffe0c248a73b269fee24de70e1a9812e`;
  - `scripts/capture.mjs`: `9cdde512889f562efe23eb394e98873a5bd42c07`.
- Zainicjalizowano lokalne repozytorium Git na gałęzi `main`. Commit bazowy: `394dad1`.
- Katalogi robocze, materiały źródłowe, backupy, screenshoty i raporty Lighthouse są wyłączone z publicznego repo przez `.gitignore`.

### TDD

- RED copy/privacy: stare H1 i CTA, stara etykieta nawigacji, brak opinii Kamila, brak dwóch granic psychoterapii, brak `privacy.html`, linku w stopce i `noindex`.
- GREEN copy/privacy: 33/33 testów PASS. Commit: `5c0390e`.
- RED architektury Kamila: stary wrapper `.evidence-stack`, niewłaściwa kolejność bezpośrednich dzieci, brak dostępnego kontraktu kwot i zła geometria mobile-first.
- GREEN architektury Kamila: 33/33 testów PASS na szerokościach 1055, 1024, 980, 768, 430, 390 i 320 px. Commit: `bd66a0d`.
- RED licznika: normal motion pozostawiał finalne wartości poza viewportem i nie wykonywał resetu ani ponownej animacji.
- GREEN licznika: realny scroll potwierdził zero, wartość pośrednią, finał, reset i ponowne odtworzenie; reduced motion pozostał statyczny. Commit: `f8bae1c`.
- Finalna macierz lokalna: 35/35 PASS, 0 fail, 0 overflow, 0 błędów konsoli.

### Copy i historia Kamila

- Wdrożono zatwierdzone copy hero, historii Pawła, dwóch elementów Sedna, pilotażu, następnego kroku i końcowego CTA.
- Globalny test liczby wystąpień `5 osób` zastąpiono testami komponentu parametrów pilotażu i kapsuły końcowego CTA.
- Sekcja Kamila ma mobilny DOM: `.case-art-card`, `.case-copy`, `.case-testimonial`, `.evidence-panel`, `.risk-note`.
- Od 1024 px obowiązują obszary `copy | art`, `testimonial | art`, `risk | evidence`.
- Grafika case study pozostaje statyczna. Certyfikaty są jedynym triggerem modala, z `cursor: zoom-in`, opisowym `aria-label`, focusem i powrotem focusu po Escape.
- Opinia Kamila jest opublikowana z jawną informacją o zgodzie.
- Cała sekcja mówi o dwóch kontach fundowanych 50k.

### Liczniki wypłat

- Animowane są wyłącznie trzy karty: `620 USD`, `1 917 USD`, `4 276 USD`.
- `initPayoutCounters()` obserwuje `.evidence-panel` przy progu 25%.
- Każde wejście uruchamia animację 1200 ms od zera; zejście poniżej progu anuluje klatkę i resetuje wartości.
- Formatowanie używa `Intl.NumberFormat("pl-PL", { useGrouping: "always" })`.
- Dla czytników ekranu pozostają statyczne finalne wartości `.sr-only`; warstwa animowana ma `aria-hidden="true"` i nie używa `aria-live`.
- Reduced motion i brak IntersectionObserver pokazują wartości finalne bez resetu.
- Aktualny SHA-1 `assets/app.js`: `d8deac0fd5313ff2e5ba1ffeb629b13d7da830a9`.

### Robocza informacja o prywatności

- Powstały `privacy.html` i `assets/privacy.css`.
- Stopka prowadzi względnym linkiem `privacy.html`.
- `index.html` i `privacy.html` mają `noindex, nofollow`.
- Dokument ma widoczny status roboczy, datę, potwierdzony opis Tally i Google Fonts oraz linki do Tally GDPR, Privacy Notice, DPA, Google Fonts FAQ, art. 13 RODO i UODO.
- Widocznych jest dokładnie dziewięć zatwierdzonych TODO. Są one blokadą gotowości produkcyjnej, nie błędem technicznym testu.
- W formularzu Tally `obv7zX` dodano przed przyciskiem Submit zatwierdzoną informację o celu przetwarzania.
- Tekst `Robocza informacja o prywatności` prowadzi do `https://xshadw.github.io/pawel-kulpan-landing/privacy.html`.
- Zmianę opublikowano i potwierdzono bezpośrednio w publicznym formularzu `https://tally.so/r/obv7zX`.

### Kontrola wizualna

- `reports/screenshots/case-study-1055.png`: 1007 × 2623 px.
- `reports/screenshots/mobile-390.png`: 390 × 14513 px.
- `reports/screenshots/privacy-390.png`: 390 × 3464 px.
- `reports/screenshots/privacy-1280.png`: 1280 × 2836 px.
- Privacy jest czytelna w obu szerokościach, a mobile nie ma poziomego overflow.
- Kadr 1055 px realizuje zatwierdzony kontrakt obszarów. Długi copy i opinia w dwóch lewych rzędach powodują duży odstęp pod grafiką w prawej kolumnie. Nie zastosowano ujemnych marginesów, pozycjonowania absolutnego ani zmiany zatwierdzonego `grid-template-areas`.

### Stan publikacji

- Lokalna implementacja jest technicznie GREEN.
- Publiczne repozytorium: `https://github.com/xShadW/pawel-kulpan-landing`.
- GitHub Pages jest aktywne z gałęzi `main` i katalogu `/`: `https://xshadw.github.io/pawel-kulpan-landing/`.
- `index.html` oraz `privacy.html` odpowiadają kodem HTTP 200; względne linki działają w podkatalogu repozytorium.
- Wersja online zachowuje `noindex, nofollow`, dokładnie dziewięć TODO privacy i jeden trigger modala.
- Kontrola przeglądarkowa potwierdziła brak błędów konsoli, Escape z powrotem fokusu oraz reset i ponowne naliczanie trzech kwot.
- Publiczny formularz Tally zawiera opublikowaną informację o celu i działający absolutny link do `privacy.html`.
- Status: `Publiczny podgląd techniczny. Niegotowe do produkcyjnego uruchomienia.`
