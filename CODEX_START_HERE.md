# CODEX START HERE — Landing Pawła Kulpana

Przeczytaj ten plik w całości przed pracą. Nie zaczynaj od skanowania całego projektu. Szczegóły otwieraj dopiero wtedy, gdy wymaga ich konkretne zadanie.

Data handoffu: 2026-07-27

## Ścieżka projektu

`/Users/pawelkulpan/Desktop/GPT WORK/SANDBOX/LANDING PAWEŁ`

Pracuj w tym folderze. Nie używaj plików z `archive/` ani `strona-pawel-kulpan-v2-kopia.html` jako inspiracji wizualnej.

## Aktualny stan

- Aktywny kierunek: `Decision Dossier`, ciemny pięciosekcyjny landing dla pilotażowej pracy 1:1 z traderami.
- Aktywna strona: `index.html`, `privacy.html`, `assets/styles.css`, `assets/privacy.css`, `assets/app.js`.
- Testy kontraktowe: `tests/site.spec.mjs`.
- Ostatni pełny wynik: **35/35 PASS**, brak poziomego overflow i błędów konsoli na szerokościach 320, 375, 390, 430, 768, 1024, 1280 i 1440 px.
- Typografia jest scentralizowana: Inter Tight dla nagłówków i mocnych wartości, Inter dla tekstu i interfejsu.
- FAQ zostało usunięte razem z martwym HTML-em, CSS-em i JavaScriptem.
- Sekcja `#dowod` ma bezpośrednią kolejność mobile-first: `art`, `copy`, `testimonial`, `evidence`, `risk`. Od 1024 px używa obszarów `copy | art`, `testimonial | art`, `risk | evidence`.
- Trzy wypłaty Kamila animują się od zera przy każdym wejściu `.evidence-panel`; reduced motion pokazuje wartości finalne.
- `privacy.html` jest roboczą informacją z dziewięcioma jawnymi TODO, Tally DPA i `noindex, nofollow`.
- Publiczne repozytorium `https://github.com/xShadW/pawel-kulpan-landing` publikuje `main` przez GitHub Pages pod adresem `https://xshadw.github.io/pawel-kulpan-landing/`.
- Formularz Tally zawiera opublikowaną informację o celu przetwarzania oraz link do `https://xshadw.github.io/pawel-kulpan-landing/privacy.html`.
- Status: **Publiczny podgląd techniczny. Niegotowe do produkcyjnego uruchomienia.**
- Sekcja „Sedno problemu” zachowuje sześć kart, sześć węzłów, sześć dynamicznych łączników, orbitę, złoty łuk, film i obsługę reduced motion.
- Mobilny Lighthouse Performance zmienił się w zapisanych pomiarach z 97 na 76. To sygnał do kontrolowanego ponownego pomiaru, nie dowód regresji kodu.

Źródła aktualnego stanu: `FINAL_REPORT.md`, `WORKLOG.md`, `reports/screenshots/case-study-1055.png`, `reports/typography-audit.json`.

## Cel biznesowy i konwersja

Landing ma pomóc traderowi rozpoznać problem odchodzenia od własnego planu pod wpływem straty, zysku lub napięcia. Ma budować zaufanie bez udawania, że pilotaż jest dojrzałym programem sprawdzonym na wielu osobach.

Ścieżka jest stała:

1. Landing.
2. Ankieta Tally: `https://tally.so/r/obv7zX`.
3. Calendly dopiero po wypełnieniu ankiety.

Calendly nie może być linkowane bezpośrednio z landingu. Kontakt: `pawel.kulpan123@gmail.com`.

## Najważniejsze decyzje, ograniczenia i zakazy

- Prawda i dowody mają pierwszeństwo przed perswazją.
- Nie publikuj niepotwierdzonych cytatów, wyników, liczników miejsc, linków prawnych ani obietnic.
- Strata Pawła około 40 000 USD jest kontekstem osobistym, a nie dowodem kompetencji.
- Kamil jest jedynym obecnie udokumentowanym przypadkiem. Certyfikaty wypłat są dowodem głównym, grafika case study materiałem dodatkowym, a rezultat nie jest obietnicą.
- Modal w `#dowod` wolno otwierać wyłącznie z `.certificate-zoom`; grafika `.case-art-card` pozostaje statyczna.
- Hipnoza może być opisana jako jedno z narzędzi. Nie przedstawiaj jej jako leczenia, obowiązkowej metody ani gwarancji rezultatu.
- Opinia Kamila jest opublikowana wraz z jawną informacją o zgodzie.
- Stopka prowadzi względnym linkiem `privacy.html`. Dokument pozostaje roboczy i ma dziewięć blokad przed produkcyjnym uruchomieniem.
- W formularzu Tally jest zatwierdzona informacja o celu przetwarzania i absolutny link do opublikowanego `privacy.html`. Nie usuwaj ich bez nowej decyzji Pawła.
- Limit pięciu osób występuje dokładnie dwa razy: w parametrach pilotażu i w kapsule końcowego CTA.
- Wszystkie widoczne CTA prowadzą do Tally.
- Zachowaj dokładnie pięć głównych sekcji i jeden H1.
- Nie przywracaj FAQ.
- Nie dodawaj znaków em dash ani en dash do aktywnej treści strony.
- Nie zmieniaj technicznie Sedna bez realnego problemu czytelności lub działania. Nie zmieniaj tekstu, geometrii ani typografii SVG bez udokumentowanej potrzeby.
- Inter może używać wyłącznie wag 400, 500 i 600. Inter Tight używa 700, 800 i 900.
- Konflikty CSS usuwaj u źródła. Nie maskuj ich kolejną końcową warstwą nadpisań.
- Usunięcie funkcji obejmuje także jej martwy CSS, JavaScript i testy.

Źródła: `index.html`, `tests/site.spec.mjs`, `WORKLOG.md`, `FINAL_REPORT.md`.

## Sześć wniosków przenośnych z ledgeru

1. **Truth first:** element wpływający na wiarygodność pozostaje niewidoczny, dopóki nie ma potwierdzonej treści, podstawy prawnej lub dowodu (`INT-TRUTH-FIRST-001`, `SRC-TRUTH-GAPS-001`).
2. **Nie rozszerzaj dowodu:** pojedynczy case study wymaga hierarchii problem → praca → rezultat, zastrzeżenia i braku sugestii typowego wyniku (`SRC-EVIDENCE-RISK-001`, `SRC-CASE-HIERARCHY-001`).
3. **Chroń sprawdzony kontrakt:** w złożonym, zweryfikowanym komponencie zmieniaj tylko warstwę wymaganą przez zadanie, a potem ponownie testuj cały komponent (`INT-PRESERVE-CONTRACT-001`).
4. **Naprawiaj system u źródła:** centralizuj tokeny, usuwaj konfliktujące reguły i oceniaj wartości obliczone w przeglądarce, nie same deklaracje CSS (`INT-TOKENS-AT-SOURCE-001`).
5. **Akceptuj przez triangulację:** testy, kontrola wizualna, żywa interakcja, konsola i pomiar wydajności tworzą wspólnie wiarygodny odbiór (`INT-QA-TRIANGULATION-001`).
6. **Nie myl sygnału z przyczyną:** różnica wyniku Lighthouse wymaga kontrolowanego ponownego pomiaru przed nazwaniem jej regresją (`INT-PERFORMANCE-WATCH-001`).

Kanoniczne rekordy: `knowledge-base/landing-summary-2026-07-27/knowledge-ledger.jsonl`.

## Minimalna kolejność czytania

1. Przeczytaj w całości tylko ten plik.
2. Zidentyfikuj dokładny zakres bieżącego zadania.
3. Użyj `rg` lub `rg --files`, zanim otworzysz duży plik.
4. Otwórz wyłącznie aktywny plik i zakres potrzebny do zmiany:
   - copy lub struktura: `index.html` i odpowiednie testy w `tests/site.spec.mjs`;
   - wygląd lub responsywność: potrzebne selektory w `assets/styles.css` oraz `reports/typography-audit.json`, jeśli dotyczy typografii;
   - interakcja: odpowiednia funkcja w `assets/app.js` oraz jej kontrakt w testach;
   - Sedno: odpowiednie zakresy `index.html`, `assets/styles.css`, `assets/app.js`, test Sedna i dopiero w razie potrzeby `SEKCJA_SEDNO_dla_Codex.md`;
   - stan i historia decyzji: najpierw `FINAL_REPORT.md`, potem właściwy nagłówek `WORKLOG.md`;
   - fakty i interpretacje: wyszukaj konkretny identyfikator w ledgerze, nie czytaj go automatycznie w całości.
5. Użyj odpowiedniego nagłówka w `CODEX_HANDOFF_FULL.md`, jeśli zadanie potrzebuje szerszego kontraktu.

## Oszczędzanie tokenów

- Nie czytaj całego repozytorium z wyprzedzeniem.
- Nie otwieraj archiwów, screenshotów, raportów HTML Lighthouse ani pełnego ledgeru bez konkretnej potrzeby.
- Nie kopiuj pełnej zawartości HTML, CSS, JavaScriptu ani raportów do nowej rozmowy.
- Czytaj duże pliki zakresami wyznaczonymi przez `rg -n`.
- Nie powtarzaj zakończonego audytu, jeśli bieżąca zmiana nie narusza jego obszaru.
- Uruchamiaj testy proporcjonalne do zmiany, ale pełne `npm test` przed deklaracją ukończenia.
- Aktualizuj handoff dopiero po zaakceptowanej i zweryfikowanej zmianie.

## Przed zmianą

1. Nazwij zakres i zamrożone obszary.
2. Sprawdź aktywną implementację oraz istniejący test kontraktowy.
3. Potwierdź źródło każdego faktu, linku i wyniku, który ma trafić na stronę.
4. Zapisz stan bazowy testem adekwatnym do zakresu.
5. Wprowadzaj najmniejszą zmianę rozwiązującą rzeczywisty problem.

## Po zmianie

1. Uruchom testy związane ze zmianą.
2. Uruchom pełne `npm test`.
3. Jeśli zmienił się layout, copy widoczne, typografia, animacja lub media, sprawdź realną przeglądarkę i właściwe breakpointy.
4. Sprawdź brak overflow, błędów konsoli i regresji klawiatury lub reduced motion.
5. Dla zmian wydajności wykonaj kontrolowany Lighthouse.
6. Dopiero po odbiorze zaktualizuj `FINAL_REPORT.md`, `WORKLOG.md`, raporty i oba pliki handoffu.

## Prompt startowy do nowego zadania

```text
Pracuj w folderze:
/Users/pawelkulpan/Desktop/GPT WORK/SANDBOX/LANDING PAWEŁ

Najpierw przeczytaj w całości CODEX_START_HERE.md. Nie skanuj całego projektu. Używaj rg i otwieraj tylko pliki oraz zakresy potrzebne do mojego bieżącego zadania. Traktuj aktywny kod i tests/site.spec.mjs jako wykonywalne źródła prawdy. Jeśli potrzebujesz szerszego kontekstu, czytaj CODEX_HANDOFF_FULL.md selektywnie według nagłówków. Zachowaj zasady prawdziwości, ścieżkę landing → Tally → Calendly, pięć sekcji, kontrakt Sedna i system typografii. Przed ukończeniem uruchom testy proporcjonalne do zmiany oraz pełne npm test.

Mój konkretny cel opisuję poniżej.
```

Po tym tekście dopisz jednoznaczny cel nowej pracy.

## Pełny handoff

Szczegóły operacyjne: `CODEX_HANDOFF_FULL.md`. Czytaj go selektywnie według nagłówków, nie automatycznie w całości.
