# Projekt handoffu do nowego Codexa

Data: 2026-07-27  
Projekt: Landing Pawła Kulpana — Decision Dossier

## Cel

Przekazać cały istotny kontekst projektu do nowego zadania Codex przy możliwie małym zużyciu tokenów. Nowy Codex będzie pracował w tym samym folderze, dlatego handoff ma wskazywać źródła prawdy i kolejność ich selektywnego czytania zamiast kopiować zawartość HTML, CSS, JavaScriptu, raportów i bazy wiedzy.

## Architektura handoffu

Handoff składa się z dwóch nowych plików:

1. `CODEX_START_HERE.md` — krótka warstwa startowa, którą nowy Codex czyta w całości.
2. `CODEX_HANDOFF_FULL.md` — warstwa pogłębiona, czytana selektywnie zależnie od zadania.

Istniejące pliki pozostają źródłami prawdy:

- `index.html` — aktywna treść i struktura strony,
- `assets/styles.css` — aktywny design system i responsywność,
- `assets/app.js` — aktywne zachowanie strony,
- `tests/site.spec.mjs` — wykonywalny kontrakt jakości,
- `FINAL_REPORT.md` — ostatni zweryfikowany stan,
- `WORKLOG.md` — historia decyzji,
- `knowledge-base/landing-summary-2026-07-27/knowledge-ledger.jsonl` — kanoniczne fakty i interpretacje,
- `reports/typography-audit.json` — obliczone wartości typografii.

Nie powstaje `AGENTS.md`, ponieważ jego automatyczne ładowanie zwiększałoby stały koszt kontekstu także przy zadaniach, które nie potrzebują pełnego handoffu.

## Kontrakt pliku startowego

`CODEX_START_HERE.md` ma zawierać:

- bezwzględną ścieżkę projektu,
- aktualny rezultat i stan testów,
- aktywny cel biznesowy i ścieżkę konwersji,
- najważniejsze decyzje, ograniczenia i zakazy,
- sześć przenośnych wniosków z ledgeru,
- minimalną kolejność czytania plików,
- reguły oszczędzania tokenów,
- procedurę przed zmianą i po zmianie,
- gotowy prompt startowy do nowego zadania,
- odnośnik do pełnego handoffu.

Plik ma być samowystarczalny do rozpoczęcia typowej korekty strony, ale nie może powielać szczegółowych tabel, historii ani pełnej zawartości źródeł.

## Kontrakt pełnego handoffu

`CODEX_HANDOFF_FULL.md` ma zawierać:

- stan projektu i mapę plików,
- architekturę strony oraz pięć głównych sekcji,
- ścieżkę CTA: landing → Tally → Calendly,
- adres e-mail i aktywne linki,
- reguły dowodów, case study, hipnozy i prawdziwości,
- kontrakt techniczny sekcji „Sedno problemu”,
- system typografii, role fontów i maksymalne wartości,
- breakpointy oraz warstwy kontroli jakości,
- historię najważniejszych korekt bez zbędnej chronologii,
- aktualne ryzyka i nierozstrzygnięte kwestie,
- procedury dla copy, layoutu, CSS, JavaScriptu, animacji i wydajności,
- zasady aktualizowania handoffu po kolejnych zmianach,
- komendy uruchomienia i weryfikacji,
- mapę dokumentacji pogłębionej.

Każda informacja musi wskazywać plik źródłowy, gdy szczegół jest już zapisany w projekcie.

## Reguły oszczędzania tokenów

Nowy Codex ma:

1. przeczytać w całości wyłącznie `CODEX_START_HERE.md`,
2. przed eksploracją używać `rg` lub `rg --files`,
3. otwierać tylko potrzebne zakresy dużych plików,
4. czytać pełny handoff selektywnie według nagłówków,
5. nie czytać archiwów, screenshotów, raportów HTML ani całego ledgeru bez konkretnej potrzeby,
6. nie ponawiać zakończonych audytów, jeśli zakres zmiany ich nie dotyczy,
7. uruchamiać testy proporcjonalne do zmiany, a pełny zestaw przed deklaracją ukończenia,
8. aktualizować handoff dopiero po zatwierdzonej i zweryfikowanej zmianie.

## Wnioski obowiązujące w kolejnych pracach

1. Prawda i dowody mają pierwszeństwo przed perswazją.
2. Niepotwierdzone cytaty, linki i dane nie mogą być publikowane.
3. Sprawdzony kontrakt komponentu należy chronić; zmiana ma być chirurgiczna.
4. Konflikty CSS usuwa się u źródła, a nie kolejnymi warstwami nadpisań.
5. Wynik ocenia się na wartościach obliczonych oraz w realnej przeglądarce.
6. Akceptacja wymaga triangulacji: testy, kontrola wizualna, interakcja, konsola i pomiar wydajności.

Spadek mobilnego Lighthouse Performance z 97 do 76 pozostaje sygnałem do kontrolowanego ponownego pomiaru, a nie udowodnioną regresją kodu.

## Bezpieczeństwo zmian

- Nie inspirować się wizualnie starym HTML.
- Nie zmieniać sekcji Sedno technicznie bez rzeczywistego problemu czytelności lub działania.
- Nie zmieniać tekstu wewnątrz SVG ani jego geometrii bez udokumentowanej potrzeby responsywnej.
- Nie dodawać nieprawdziwych liczników miejsc, cytatów ani wyników.
- Limit pięciu osób pozostaje dokładnie w dwóch zatwierdzonych miejscach.
- Calendly nie jest linkowane bezpośrednio z landingu.
- Inter nie może używać syntetycznej wagi 700.
- Zmianom usuwającym funkcję musi towarzyszyć usunięcie martwego CSS-u i JavaScriptu.

## Weryfikacja

Po utworzeniu handoffu należy sprawdzić:

- obecność obu nowych plików,
- brak placeholderów,
- poprawność wszystkich wskazanych ścieżek,
- zgodność kluczowych liczb i zasad z `FINAL_REPORT.md`, `WORKLOG.md` i ledgerem,
- czy prompt startowy wskazuje minimalny zestaw plików,
- czy handoff nie nakazuje ładowania całego repozytorium,
- aktualny wynik `npm test`.

## Kryterium akceptacji

Nowy Codex po przeczytaniu `CODEX_START_HERE.md` ma rozumieć cel strony, bezpieczne granice zmian, aktywne źródła prawdy, najważniejsze wnioski i następne kroki. Musi również wiedzieć, gdzie znaleźć szczegóły bez ładowania ich do kontekstu z wyprzedzeniem.
