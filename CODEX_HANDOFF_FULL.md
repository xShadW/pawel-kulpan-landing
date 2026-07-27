# CODEX HANDOFF FULL — Landing Pawła Kulpana

Data: 2026-07-27  
Projekt: Landing Pawła Kulpana — Decision Dossier

Ten dokument jest warstwą pogłębioną. Nowy Codex najpierw czyta w całości `CODEX_START_HERE.md`, a tutaj otwiera tylko nagłówki potrzebne do konkretnego zadania.

## Stan projektu

Aktywna wersja to statyczny, pięciosekcyjny landing bez frameworka. Ostatnia korekta wdrożyła zatwierdzone copy, mobile-first historię Kamila, opinię, liczniki wypłat i roboczą informację o prywatności. Lokalna implementacja jest GREEN, publiczne repozytorium publikuje `main` przez GitHub Pages, a zatwierdzona informacja privacy jest opublikowana w formularzu Tally.

Ostatni zweryfikowany kontrakt:

- `npm test`: 35/35 PASS;
- szerokości testowe: 320, 375, 390, 430, 768, 1024, 1280 i 1440 px;
- poziomy overflow: 0 px na każdej szerokości;
- błędy konsoli: 0;
- elementy używające Inter powyżej wagi 600: 0;
- pięć sekcji głównych, jeden H1, stopka i modal dowodów;
- historia Kamila: pięć semantycznych obszarów, układ 1024/1023, opinia, trzy liczniki i dokładnie jeden trigger modala na certyfikatach;
- `privacy.html`: dokument roboczy, dziewięć TODO, Tally DPA i `noindex, nofollow`;
- brak FAQ, brak bezpośredniego linku do Calendly, wszystkie widoczne CTA do Tally;
- zachowany kontrakt HTML/SVG/animacji Sedna.

Źródło odbiorowe: `FINAL_REPORT.md`. Wykonywalnym kontraktem jest `tests/site.spec.mjs`.

## Mapa projektu i hierarchia źródeł

Ścieżka bezwzględna:

`/Users/pawelkulpan/Desktop/GPT WORK/SANDBOX/LANDING PAWEŁ`

### Aktywna implementacja

| Plik | Odpowiedzialność |
|---|---|
| `index.html` | Publikowana treść, semantyczna struktura, linki, media, SVG Sedna, modal |
| `privacy.html` | Robocza informacja o prywatności i jawna bramka produkcyjna |
| `assets/styles.css` | Aktywny design system, layout, typografia, breakpointy, Sedno i reduced motion |
| `assets/privacy.css` | Samodzielny, lekki layout strony prywatności |
| `assets/app.js` | Sticky header, modal, reveal, liczniki wypłat, geometria i animacja Sedna, synchronizacja reduced motion |
| `tests/site.spec.mjs` | Wykonywalny kontrakt treści, interakcji, typografii, responsywności i konsoli |
| `package.json` | Komendy testów, screenshotów i Lighthouse |

### Stan, decyzje i raporty

| Plik | Kiedy czytać |
|---|---|
| `FINAL_REPORT.md` | Najnowszy zweryfikowany stan i wynik odbioru |
| `WORKLOG.md` | Dlaczego podjęto ważne decyzje i jak projekt ewoluował |
| `reports/screenshots/case-study-1055.png` | Finalne porównanie wizualne sekcji `#dowod` przy viewport 1055 px |
| `reports/typography-audit.json` | Dokładne wartości obliczone typografii na ośmiu szerokościach |
| `reports/screenshots/` | Kontrola wizualna; nie otwieraj zbiorczo |
| `reports/lighthouse/mobile.report.json` | Dane ostatniego pomiaru mobile |
| `reports/lighthouse/desktop.report.json` | Dane ostatniego pomiaru desktop |

### Wiedza i dokumentacja pogłębiona

| Plik | Kiedy czytać |
|---|---|
| `knowledge-base/landing-summary-2026-07-27/knowledge-ledger.jsonl` | Kanoniczne fakty i interpretacje; wyszukuj identyfikator |
| `knowledge-base/landing-summary-2026-07-27/generated/KNOWLEDGE_BASE.md` | Czytelny widok rekordów ledgeru |
| `SEKCJA_SEDNO_dla_Codex.md` | Historyczne źródło kontraktu technicznego Sedna; aktywny kod ma pierwszeństwo |
| `docs/superpowers/specs/2026-07-27-decision-dossier-design.md` | Pierwotny kierunek Decision Dossier |
| `docs/superpowers/specs/2026-07-27-surgical-copy-cleanup-design.md` | Zatwierdzona korekta copy, FAQ, limitu i CTA |
| `docs/superpowers/specs/2026-07-27-typography-system-correction-design.md` | Zatwierdzony centralny system typografii |
| `docs/superpowers/specs/2026-07-27-case-study-png-rebuild-design.md` | Zatwierdzona architektura i kontrakt przebudowy case study |
| `docs/superpowers/specs/2026-07-27-full-copy-mobile-privacy-payout-counter-design.md` | Najnowszy kontrakt copy, mobile, privacy, licznika i publikacji |
| `docs/superpowers/specs/2026-07-27-token-efficient-codex-handoff-design.md` | Kontrakt tego handoffu |

Priorytet przy konflikcie:

1. Aktywne `index.html`, `assets/styles.css` i `assets/app.js`.
2. Wykonywalny kontrakt `tests/site.spec.mjs`.
3. Najnowszy `FINAL_REPORT.md` i `reports/typography-audit.json`.
4. `WORKLOG.md` i ledger jako źródła decyzji, faktów i interpretacji.
5. Specyfikacje historyczne.
6. Archiwa wyłącznie do diagnostyki konkretnej regresji.

Nie używaj `strona-pawel-kulpan-v2-kopia.html`, `archive/` ani `ZDJĘCIA : FILMY/` jako źródła aktualnego designu. Nie czytaj raportów HTML Lighthouse, screenshotów ani całego ledgeru bez konkretnego powodu.

## Architektura strony

`main` zawiera dokładnie pięć bezpośrednich sekcji:

1. **01 / Decyzja** — `section#decyzja.hero`: hero, granice usługi, główne CTA, portret i trzy fakty wiarygodności.
2. **02 / Historia** — `section#historia.history`: osobista historia Pawła, uczciwe ograniczenie dowodowe i status pilotażu.
3. **03 / Pętla** — `section.block.mechanism` z `h2#petla`: wyjaśnienie mechanizmu, sześć kart, SVG, film i dynamiczna animacja.
4. **04 / Historia Kamila** — `section#dowod.case-study`: `.case-grid` z bezpośrednią kolejnością `.case-art-card`, `.case-copy`, `.case-testimonial`, `.evidence-panel`, `.risk-note`; certyfikaty są dowodem głównym, a grafika case study pozostaje statyczna.
5. **05 / Pilotaż** — `section#pilotaz.pilot`: parametry, obserwowalne zachowania, poufność, trzy kroki kwalifikacji i spokojne końcowe CTA.

Po `main` znajdują się:

- `footer.site-footer` z e-mailem, granicą doradztwa inwestycyjnego i notą ryzyka;
- `#proof-modal` do powiększania wyłącznie certyfikatów wypłat.

Sticky header ma markę, trzy kotwice desktopowe i CTA „Ankieta”. Nawigacja kotwicowa jest ukryta mobilnie; nie ma mobilnego menu.

## Cel biznesowy i ścieżka CTA

Grupa docelowa: traderzy, którzy mają strategię i potrafią nazwać własne zasady, lecz pod wpływem straty, serii wygranych, FOMO lub napięcia przestają je wykonywać.

Cel strony:

- rozpoznać problem jako problem egzekucji, a nie automatycznie brak strategii;
- zbudować zaufanie bez sztucznego powiększania dojrzałości pilotażu;
- zakwalifikować użytkownika do indywidualnej rozmowy;
- nie składać obietnicy wyniku finansowego.

Ścieżka konwersji:

1. Wszystkie widoczne `.cta-link` na landing page’u prowadzą do `https://tally.so/r/obv7zX`.
2. Użytkownik wypełnia ankietę Tally.
3. Calendly jest następnym krokiem po ankiecie i nie jest linkowane bezpośrednio w `index.html`.

Kontakt w stopce: `pawel.kulpan123@gmail.com`.

Kontrakt jest testowany w `tests/site.spec.mjs` przez sprawdzenie wszystkich widocznych CTA i braku `a[href*="calendly.com"]`.

## Prawda i dowody

### Zasada nadrzędna

Prawda i dowody mają pierwszeństwo przed perswazją. Nie publikuj treści tylko dlatego, że zwiększa konwersję. Każdy wynik, cytat, licznik, link prawny lub deklaracja muszą mieć potwierdzone źródło.

### Historia Pawła

- Około 40 000 USD własnych strat jest kontekstem doświadczenia, nie dowodem kompetencji.
- Aktywna strona podaje: ponad 80 sesji 1:1, cztery lata w środowisku traderów i osiemnaście miesięcy pracy z wykorzystaniem hipnozy.
- Strona jasno mówi, że Paweł nie uczy strategii, nie daje sygnałów i nie mówi, gdzie otwierać lub zamykać pozycje.
- Stopka stwierdza, że strona nie świadczy doradztwa inwestycyjnego, trading wiąże się z ryzykiem, a jednostkowe rezultaty nie gwarantują przyszłych wyników.

Źródło: `index.html`, sekcje `#decyzja`, `#historia` i stopka.

### Case study Kamila

Dozwolone fakty:

- Kamil łączy trading z pracą na etacie.
- Przed współpracą spalił 15 kont fundowanych pod rząd.
- Strategia Kamila nie była zmieniana.
- Praca dotyczyła momentu odejścia od planu, FOMO oraz oceny pojedynczych zysków i strat.
- W ciągu trzech miesięcy zlecił trzy pierwsze wypłaty z dwóch kont fundowanych 50k.
- Łączna kwota wypłat wyniosła 6 813 USD i po przeliczeniu przekroczyła 25 000 zł.
- Jest to indywidualny rezultat jednej osoby, nie obietnica wyniku.
- Opinia Kamila jest opublikowana z jawną informacją o zgodzie.

Hierarchia dowodu:

1. problem;
2. wykonana praca;
3. rezultat;
4. zastrzeżenie.

`assets/kamil-certyfikaty.webp` jest głównym dowodem. `assets/kamil-case-study.webp` jest materiałem dodatkowym. Nie rozszerzaj opublikowanego cytatu ani nie dodawaj związku przyczynowego sugerującego, że wynik wynikał wyłącznie z pracy mentalnej.

Kontrakt architektury i interakcji:

- od 1024 px `.case-grid` używa obszarów `copy | art`, `testimonial | art`, `risk | evidence`;
- do 1023 px kolejność wynosi `art → copy → testimonial → evidence → risk`;
- trzy `.route-item` są poziomymi rzędami po trzy kolumny i przechodzą do jednej kolumny poniżej 700 px;
- `.risk-note` jest piątym i ostatnim bezpośrednim elementem `.case-grid`, bez absolutnego pozycjonowania;
- `.case-art-card` nie jest przyciskiem i nie ma `data-modal-open`;
- `.certificate-zoom` jest jedynym triggerem modala, ma `cursor: zoom-in`, `aria-label` i widoczny focus;
- artefakt wizualny: `reports/screenshots/case-study-1055.png`.

### Bramka prywatności i pilności

- Cytat Kamila i informacja o zgodzie są opublikowane. Nie modyfikuj ich bez nowej autoryzacji.
- Stopka prowadzi względnym linkiem `privacy.html`.
- `privacy.html` jest dokumentem roboczym z dokładnie dziewięcioma TODO i nie realizuje jeszcze pełnego obowiązku z art. 13 RODO.
- Nie dodawaj danych o zajętych miejscach ani sztucznej pilności.

### Limit pięciu osób

Fraza `5 osób` występuje dokładnie dwa razy:

1. parametr pilotażu: `5 osób` oraz opis maksymalnej liczby uczestników;
2. kapsuła końcowego CTA: `PIERWSZY PILOTAŻ · MAKSYMALNIE 5 OSÓB`.

Nie powielaj limitu w historii, hero, stopce ani innych komponentach.

### Hipnoza i granice usługi

Hipnoza może być jednym z narzędzi. Nie musi być obowiązkowym ani głównym elementem procesu. Nie opisuj jej jako leczenia, gwarantowanej metody, diagnozy medycznej ani źródła gwarantowanego wyniku tradingowego.

## Kontrakt techniczny sekcji Sedno

Źródła aktywne: właściwe zakresy `index.html`, `assets/styles.css`, `assets/app.js` i `tests/site.spec.mjs`. `SEKCJA_SEDNO_dla_Codex.md` jest źródłem historycznego kontraktu, ale nie nadpisuje aktywnej implementacji.

### Struktura, której należy chronić

- kontener: `section.block.mechanism`;
- tytuł: `h2#petla`;
- diagram: `.loop-diagram`;
- sześć `.loop-card[data-step]` z wartościami 1–6;
- sześć `.loop-node-dot[data-node]` z wartościami 1–6;
- centralny SVG z `viewBox="0 0 1000 600"`;
- niezależna grupa tekstowa SVG `.loop-nodes` z `font-size="24"` i rodziną `'Space Grotesk', Manrope, sans-serif`;
- `.loop-flow`;
- `.loop-goldarrow .loop-return-arc`;
- warstwa `.loop-connectors`;
- film `assets/obracajacy-sie-mozg.mp4`;
- komunikat `.loop-return`.

`initSednoLoop()` tworzy po dwa pathy i jeden punkt dla każdego z sześciu połączeń, liczy ich geometrię z rzeczywistych pozycji kart i węzłów, a następnie aktualizuje ją przez `requestAnimationFrame`, `resize`, `document.fonts.ready` i `ResizeObserver`.

Animacja przepływu:

- używa długości ścieżki 2760 i okresu 9000 ms;
- przesuwa `strokeDashoffset`;
- rozświetla strzałki i węzły;
- synchronizuje widoczność złotego łuku.

### Responsywność Sedna

- Powyżej 1080 px: trzykolumnowy diagram, karty po bokach centralnego SVG, dynamiczne łączniki.
- Do 1080 px: `.loop-connectors` są ukryte, układ przechodzi do jednej kolumny, SVG jest nad kartami, a karty tworzą pionową sekwencję.
- Do 720 px: zwężają się kontener i cała sekcja.
- Do 480 px: zmniejsza się padding kart oraz przesuwa pionowy łącznik kart.

Nie zmieniaj geometrii SVG, tekstu w SVG, klas, atrybutów ani logiki animacji, jeśli nie istnieje udokumentowany błąd czytelności lub działania. Minimalna korekta jest dopuszczalna tylko razem z pełnym ponownym testem kontraktu Sedna.

### Reduced motion

Przy `prefers-reduced-motion: reduce`:

- `.loop-flow`, `.loop-node-dot` i `.loop-return-arc` nie animują się;
- `.loop-flow` jest niewidoczny;
- film `.loop-brain-vid` zostaje zatrzymany przez `syncReducedMotion()`;
- reveal pokazuje treść bez przejść.

Kontrakt testowy sprawdza jednocześnie brak animacji orbity i zatrzymany film.

## System wizualny

Kierunek: `Decision Dossier`, czyli osobiste dossier, nowoczesny raport i interfejs decyzyjny. Charakter budują asymetryczne układy, ciemne powierzchnie, duże strefy oddechu i czerwony akcent używany wtedy, gdy wspiera znaczenie.

Aktywne tokeny bazowe w `assets/styles.css`:

- tło: `#050506`;
- powierzchnie: `#0a0b0d`, `#111317`, `#171a20`;
- akcent: `#f20d2f`, ciemny `#b80020`;
- tekst główny: `#f5f2ed`;
- tekst drugorzędny: `#9a9da3`;
- kontener: 1240 px;
- odstęp sekcji: `clamp(6rem, 10vw, 10rem)`;
- promienie: 3, 12 i 18 px.

Nie bierz stylu z archiwalnego HTML-u. Ogranicz dekoracje; czerwone światło nie może stać się ogólnym efektem bez funkcji.

## Typografia

### Role fontów

- `--font-heading: "Inter Tight", sans-serif`: H1–H4, mocne wartości i liczby; wagi 700, 800, 900.
- `--font-body: "Inter", sans-serif`: tekst, nawigacja, etykiety, przyciski i interfejs; wagi 400, 500, 600.
- Aktywny `index.html` ładuje obie rodziny przez Google Fonts.
- SVG Sedna zachowuje własną rodzinę `'Space Grotesk', Manrope, sans-serif` i `font-size="24"`.
- Nie dodawaj IBM Plex Mono do aktywnego systemu.
- Żaden element używający Inter nie może otrzymać wagi powyżej 600.

### Maksymalne i minimalne wartości

| Rola | Zakres lub wartość |
|---|---|
| H1 | 34 px poniżej 360 px, 38 px na telefonie, do 68 px |
| H2 | 28 px poniżej 360 px, 30 px na telefonie, do 44 px |
| H3 | 20–24 px |
| H4 | 17–19 px |
| Finalne CTA | 32–48 px |
| Lead | 17–20 px |
| Body | 16 px do 767 px, 17 px od 768 px |
| Tekst kart | 16 px |
| Tekst kart Sedna | 15,5 px |
| Etykiety | 11 px na telefonie, 12 px od tabletu |
| Przyciski | 15 px, Inter 600 |
| Mikroteksty CTA | 13 px |
| Tekst prawny | 12 px |

### Rytm

- H1: line-height 1.02 desktop, 1.04 tablet, 1.06 telefon; tracking −0.045em desktop i −0.035em mobile.
- H2: line-height 1.08; tracking −0.035em.
- H3: line-height 1.2; tracking −0.02em.
- H4: line-height 1.3.
- Finalne CTA: line-height 1.05; tracking −0.04em.
- Lead: line-height 1.55.
- Body: line-height 1.65.

Dokładne wartości obliczone dla każdej szerokości są w `reports/typography-audit.json`. Nie oceniaj zmiany typografii wyłącznie po deklaracjach CSS.

## Breakpointy i responsywność

Aktywne breakpointy CSS:

- 1024/1023 px wyłącznie dla przejścia case study między dwiema i jedną kolumną;
- 1180 px;
- 1080 px;
- 920 px;
- 767 px;
- 720 px;
- 430 px;
- 359 px;
- 699 px dla jednokolumnowych etapów case study;
- 349 px dla jednokolumnowych kart wypłat;
- dodatkowo 480 px w Sednie;
- `prefers-reduced-motion: reduce`;
- `hover: hover` i `pointer: fine`.

Szerokości kontraktowe testów:

`320, 375, 390, 430, 768, 1024, 1280, 1440`.

Ważne przejścia:

- od 1024 px case study ma dwie kolumny około 41% / 55%; do 1023 px zachowuje kolejność `art → copy → testimonial → evidence → risk`;
- poniżej 700 px każdy etap case study przechodzi do jednej kolumny;
- do 920 px hero zmienia kolejność na portret → copy, znika nawigacja desktopowa, historia i pilot przechodzą do jednej kolumny;
- do 767 px body ma 16 px, H1 38 px, H2 30 px, etykiety 11 px, przyciski zajmują pełną szerokość;
- do 720 px zwężają się główne kontenery, proces ma pionową oś, a CTA jest pełnej szerokości;
- do 430 px redukowane są wysokości i odstępy krytyczne;
- do 359 px H1 ma 34 px, H2 ma 28 px;
- na każdej szerokości strona ma dokładnie zerowy poziomy overflow.

Przy zmianie layoutu kontroluj realny browser, nie tylko reguły media query.

## JavaScript i interakcje

`assets/app.js` ma sześć aktywnych odpowiedzialności:

1. `initHeader()` — dodaje `is-scrolled` po przewinięciu ponad 10 px.
2. `initProofModal()` — otwiera dowód, podmienia obraz i podpis, zamyka przyciskiem, tłem lub Escape, utrzymuje focus trap i zwraca focus do otwierającego elementu.
3. `initRevealObserver()` — ujawnia `.reveal` przez IntersectionObserver albo natychmiast przy reduced motion i bez obsługi obserwera.
4. `initPayoutCounters()` — animuje trzy kwoty przez 1200 ms przy każdym wejściu panelu, resetuje je po wyjściu i respektuje reduced motion.
5. `initSednoLoop()` — tworzy łączniki, przelicza geometrię i steruje żywą animacją diagramu.
6. `syncReducedMotion()` — zatrzymuje lub wznawia film Sedna zgodnie z preferencją systemową.

FAQ nie istnieje. Nie dodawaj ponownie jego inicjalizacji, eksportu ani selektorów.

W `#dowod` modal ma dokładnie jeden opener: `.certificate-zoom`. Aktualny SHA-1 `assets/app.js`: `d8deac0fd5313ff2e5ba1ffeb629b13d7da830a9`.

Jeśli funkcja jest usuwana, usuń również wyłączne dla niej selektory CSS, markup i testy. Jeśli zmieniasz modal, zachowaj obsługę klawiatury, focus trap, `aria-hidden`, `hidden` i przywracanie focusu.

## Media i zasoby

- Portret: `assets/pawel-o-mnie-540.webp`, `assets/pawel-o-mnie-800.webp`, `assets/pawel-o-mnie.webp`; aktywne `srcset` i `sizes`.
- Główny dowód: `assets/kamil-certyfikaty.webp`.
- Materiał dodatkowy: `assets/kamil-case-study.webp`.
- Film Sedna: `assets/obracajacy-sie-mozg.mp4`.
- Favicon: `assets/favicon.svg`.
- Obrazy poza głównym portretem używają lazy loading.

Nie zastępuj zoptymalizowanych plików materiałami z `assets/originals/` lub `ZDJĘCIA : FILMY/` bez konkretnego powodu i ponownego pomiaru.

## Najważniejsze korekty historyczne

### Pierwsza wersja Decision Dossier

- Zbudowano pięć sekcji i ścieżkę landing → Tally → Calendly.
- Ustanowiono uczciwe granice dowodów i usługi.
- Początkowy odbiór: 12/12 testów; Lighthouse mobile 97 i desktop 99 dla Performance.

### Korekta chirurgiczna

- Zmieniono nagłówki na Inter Tight.
- Uzupełniono zatwierdzone fakty Kamila.
- Ograniczono limit pięciu osób do dokładnie dwóch miejsc.
- Usunięto FAQ z HTML-u, CSS-u i JavaScriptu.
- Uspokojono końcowe CTA.
- Zachowano Sedno technicznie.
- Odbiór: 14/14 testów; zapisany Lighthouse mobile 76, desktop 97.

### Centralny system typografii

- Zastąpiono rozproszone reguły centralnymi tokenami.
- Usunięto konfliktujące rozmiary u źródła i nieużywany monospace.
- Trzy cykle RED/GREEN wykryły odchylenia skali, kart Sedna i syntetycznej wagi Inter 700.
- Odbiór: 27/27 testów, zero overflow i błędów konsoli na ośmiu szerokościach.

### Przebudowa sekcji case study

- Zastąpiono sticky board, absolutną miniaturę i dwa przyciski dowodów trzema semantycznymi obszarami grid.
- Ustalono jednoznaczne przejście 1024/1023 oraz mobilną kolejność `copy → evidence → risk`.
- Grafika case study jest statyczna, a certyfikaty są jedynym dostępnym triggerem modala.
- Odbiór: 29/29 testów, zero overflow i błędów konsoli oraz screenshot `reports/screenshots/case-study-1055.png`.

### Pełna korekta copy, mobile, privacy i liczników

- Wdrożono zatwierdzone copy, opinię Kamila, dwa ostrzeżenia o psychoterapii i względny link privacy.
- Mobile-first DOM ma pięć bezpośrednich elementów, a desktop zachowuje zatwierdzone obszary od 1024 px.
- Trzy kwoty resetują się i odtwarzają przy realnym scrollu; reduced motion pokazuje finał.
- `privacy.html` ma status roboczy, sześć źródeł i dziewięć jawnych TODO.
- Odbiór lokalny: 35/35 testów, zero overflow i błędów konsoli oraz cztery aktualne screenshoty odbiorowe.

Pełna historia: `WORKLOG.md`.

## Aktualne ryzyka i nierozstrzygnięte kwestie

1. **Mobile Lighthouse Performance:** zapisany spadek z 97 do 76 nie był kontrolowanym testem A/B. Przed wnioskiem o regresji trzeba wykonać powtarzalny pomiar w tych samych warunkach.
2. **Jeden case study:** dowód pozostaje ograniczony do Kamila. Nie wolno generalizować rezultatu.
3. **Prywatność:** dokument jest roboczy. Dziewięć TODO i weryfikacja prawna blokują produkcyjny start. Informacja o celu i link privacy są już opublikowane w Tally.
4. **Układ 1055 px:** zatwierdzone obszary grida pozostawiają dużą strefę pod grafiką, gdy długa historia i opinia zajmują dwa lewe rzędy. Nie maskuj tego pozycjonowaniem absolutnym.
5. **Cena pilotażu:** aktywne copy mówi, że współpraca jest płatna, a cena i warunki są omawiane podczas rozmowy. Nie dopisuj kwoty bez decyzji Pawła.
6. **Zależność fontów od sieci:** aktywna strona ładuje Inter Tight i Inter z Google Fonts. Lokalne pliki fontów znajdują się w `assets/`, ale nie są aktywnym źródłem fontów.
7. **Publikacja:** `https://github.com/xShadW/pawel-kulpan-landing` publikuje `main` pod `https://xshadw.github.io/pawel-kulpan-landing/`; publiczny formularz `obv7zX` ma zweryfikowaną informację privacy przed Submit.

## Procedura zmian copy

1. Wyszukaj docelowy tekst w `index.html`.
2. Sprawdź, czy tekst ma test kontraktowy w `tests/site.spec.mjs`.
3. Potwierdź źródło każdego faktu w aktywnym HTML-u, `WORKLOG.md` albo konkretnym rekordzie ledgeru.
4. Zachowaj granice dowodów, hipnozy, doradztwa i pojedynczego case study.
5. Nie dodawaj em dash ani en dash.
6. Sprawdź dokładnie dwa wystąpienia `5 osób`.
7. Uruchom odpowiedni test treści, potem pełne `npm test`.
8. Obejrzyj łamanie zmienionych nagłówków i przycisków na właściwych szerokościach.

## Procedura zmian HTML i layoutu

1. Potwierdź, że zmiana nie narusza dokładnie pięciu sekcji i jednego H1.
2. Sprawdź istniejące klasy i powiązane selektory przed dodaniem nowego wrappera.
3. Zachowaj semantykę, kotwice, `aria-labelledby`, focus i kolejność mobilną.
4. Jeśli usuwasz komponent, usuń jego wyłączny CSS i JavaScript.
5. Uruchom test struktury, interakcji, overflow i konsoli.
6. Wykonaj kontrolę wizualną na szerokościach objętych zmianą oraz na skrajnych 320 i 1440 px.

## Procedura zmian CSS i typografii

1. Użyj `rg -n` do znalezienia bazowej reguły, breakpointów i ewentualnych duplikatów selektora.
2. Zmieniaj token lub właściwą regułę u źródła.
3. Nie dodawaj `!important` ani końcowego bloku nadpisań maskującego konflikt.
4. Zachowaj role fontów i limit Inter 600.
5. Dla typografii sprawdź wartości obliczone na wszystkich ośmiu szerokościach.
6. Dla layoutu sprawdź brak overflow, rytm pionowy i realne łamanie tekstu.
7. Jeśli wynik jest zatwierdzony, odśwież `reports/typography-audit.json` i odpowiadające screenshoty.

## Procedura zmian JavaScriptu i interakcji

1. Otwórz tylko właściwą funkcję w `assets/app.js`.
2. Sprawdź powiązany markup i selektory CSS.
3. Zachowaj działanie bez JavaScriptu tam, gdzie treść powinna pozostać dostępna.
4. Dla modala sprawdź Enter, Tab, Shift+Tab, Escape, kliknięcie tła i powrót focusu.
5. Dla reveal sprawdź zwykły ruch oraz reduced motion.
6. Nie wprowadzaj drugiej równoległej implementacji tej samej funkcji.
7. Usuń martwe eksporty, event listenery i selektory po usunięciu funkcji.
8. Uruchom test interakcji i sprawdź konsolę w realnej przeglądarce.

## Procedura zmian Sedna i animacji

1. Najpierw udokumentuj rzeczywisty problem czytelności lub działania.
2. Otwórz test `keeps the source Sedno geometry, data contract and six-step loop`.
3. Otwórz wyłącznie odpowiednie zakresy w aktywnym HTML-u, CSS-ie i JavaScripcie.
4. Sięgnij do `SEKCJA_SEDNO_dla_Codex.md` tylko po brakujący kontekst techniczny.
5. Chroń sześć kart, sześć węzłów, sześć łączników, orbitę, złoty łuk, SVG 1000×600 i ścieżkę filmu.
6. Sprawdź desktop powyżej 1080 px i pionowy wariant poniżej tej szerokości.
7. Sprawdź żywą zmianę `strokeDashoffset`, aktywne węzły, złoty łuk i odtwarzanie filmu.
8. Sprawdź reduced motion: brak animacji i zatrzymany film.
9. Uruchom pełne `npm test` oraz kontrolę konsoli.

## Procedura zmian wydajności

1. Zdefiniuj jedną hipotezę: font, obraz, wideo, JavaScript, renderowanie albo warunki pomiaru.
2. Ustal identyczny serwer, wersję Chrome, viewport, throttling i liczbę powtórzeń.
3. Zapisz pomiar bazowy przed zmianą.
4. Wprowadź jedną kontrolowaną zmianę.
5. Wykonaj co najmniej trzy pomiary porównawcze i oceniaj medianę.
6. Nie obniżaj dostępności, jakości obrazu ani kontraktu reduced motion dla samego wyniku.
7. Zachowaj raport JSON i opisz warunki w `WORKLOG.md`.
8. Traktuj pojedynczy wynik jako sygnał, nie przyczynę.

## Warstwy kontroli jakości

Akceptacja wymaga proporcjonalnego zestawu warstw:

1. testy kontraktowe;
2. kontrola wizualna;
3. żywa interakcja;
4. konsola i błędy strony;
5. responsywność i overflow;
6. dostępność klawiatury i reduced motion;
7. pomiar wydajności, gdy zakres może na nią wpływać.

`tests/site.spec.mjs` zawiera:

- 19 testów struktury, copy, privacy, Sedna, fontów, historii Kamila, modala, responsywności, liczników i reduced motion;
- 8 testów computed typography;
- 8 testów poziomego overflow i konsoli;
- razem 35 testów.

Nie deklaruj ukończenia tylko na podstawie screenshotu albo pojedynczego wyniku Lighthouse.

## Komendy uruchomienia i weryfikacji

Pracuj z katalogu projektu:

```bash
cd "/Users/pawelkulpan/Desktop/GPT WORK/SANDBOX/LANDING PAWEŁ"
```

Pełne testy:

```bash
npm test
```

Lokalny serwer:

```bash
python3 -m http.server 8000
```

Screenshoty responsywne:

```bash
npm run capture
```

Lighthouse desktop, przy działającym serwerze na porcie 8000:

```bash
npm run lighthouse:desktop
```

Lighthouse mobile:

```bash
npm run lighthouse:mobile
```

Szybkie wyszukiwanie:

```bash
rg -n "szukany tekst lub selektor" index.html assets/styles.css assets/app.js tests/site.spec.mjs
```

Lista aktywnych plików bez `node_modules`:

```bash
rg --files -g '!node_modules' -g '!archive/**' -g '!reports/screenshots/**'
```

## Dokumentacja pogłębiona według zadania

| Zadanie | Minimalny zestaw |
|---|---|
| Zmiana copy | `index.html`, właściwe testy, właściwy rekord ledgeru lub `WORKLOG.md` |
| Zmiana CTA lub lejka | `index.html`, test CTA, sekcja „Cel biznesowy i ścieżka CTA” tego pliku |
| Zmiana case study | `index.html`, test faktów Kamila, `WORKLOG.md`, rekordy `SRC-EVIDENCE-RISK-001` i `SRC-CASE-HIERARCHY-001` |
| Zmiana typografii | odpowiednie selektory `assets/styles.css`, pętla testów typografii, `reports/typography-audit.json` |
| Zmiana layoutu | właściwy HTML i CSS, breakpointy, test overflow, odpowiednie screenshoty |
| Zmiana modala | markup `#proof-modal`, `initProofModal()`, test modala, CSS modala |
| Zmiana Sedna | właściwe zakresy trzech aktywnych plików, test Sedna, dopiero potem `SEKCJA_SEDNO_dla_Codex.md` |
| Zmiana wydajności | aktywny zasób lub kod, raporty JSON Lighthouse, `WORKLOG.md` |
| Audyt aktualnego stanu | `FINAL_REPORT.md`, `tests/site.spec.mjs`, aktywne pliki wskazane przez zakres |

## Aktualizowanie handoffu

Aktualizuj handoff dopiero po zatwierdzonej i zweryfikowanej zmianie.

### Zawsze sprawdź

- czy `CODEX_START_HERE.md` nadal wystarcza do bezpiecznego rozpoczęcia typowej korekty;
- czy aktualny wynik testów i lista szerokości są prawdziwe;
- czy zmieniły się aktywne źródła prawdy, CTA, e-mail, sekcje lub nierozstrzygnięte ryzyka;
- czy nowe reguły mają wskazane źródło;
- czy pełny handoff nadal można czytać selektywnie;
- czy nie pojawiło się zbędne powielenie dużych źródeł.

### Aktualizuj oba pliki, gdy zmienia się

- cel biznesowy lub ścieżka konwersji;
- krytyczny zakaz albo granica dowodowa;
- struktura sekcji;
- aktywny wynik testów;
- centralny system wizualny lub typograficzny;
- kontrakt Sedna;
- podstawowa kolejność czytania.

### Aktualizuj tylko pełny handoff, gdy zmienia się

- szczegół procedury;
- mapa plików pogłębionych;
- szczegół breakpointu;
- komenda techniczna;
- opis ryzyka, który nie wpływa na bezpieczny start.

Po aktualizacji sprawdź brak placeholderów, istnienie wszystkich ścieżek lokalnych, zgodność z aktywnym kodem oraz pełne `npm test`.
