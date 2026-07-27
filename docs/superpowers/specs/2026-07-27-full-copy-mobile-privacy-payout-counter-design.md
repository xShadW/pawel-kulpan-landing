# Pełna korekta copy, mobile, prywatności i licznika wypłat

Data: 2026-07-27  
Projekt: Landing Pawła Kulpana, Decision Dossier  
Status: zaakceptowany do planowania i wdrożenia

## Cel

Wprowadzić wszystkie chirurgiczne korekty z zaakceptowanego briefu bez przebudowy globalnego designu. Zakres obejmuje copy, logiczną kolejność mobilną historii Kamila, opinię Kamila, lokalną politykę prywatności oraz animację trzech kwot wypłat.

Sekcja Sedno zachowuje istniejącą strukturę, klasy, SVG, geometrię, węzły, połączenia, orbitę, kolejność kart i logikę animacji. Dozwolone są tylko dwie wskazane zmiany treści: skrócenie wprowadzenia oraz wymiana opisu karty 02.

## Kopia bezpieczeństwa

Przed pierwszą zmianą produkcyjną powstanie katalog:

`archive/pre-copy-counter-2026-07-27/`

Kopia obejmie:

- `index.html`;
- `assets/styles.css`;
- `assets/app.js`;
- `tests/site.spec.mjs`;
- `scripts/capture.mjs`;
- aktualne dokumenty odbiorowe, które będą aktualizowane.

Projekt nie jest repozytorium Git. Brak commita nie blokuje pracy; stan przed zmianą zabezpiecza katalog archiwalny.

## Zasady globalne

- Nawigacja używa etykiety `Historia Kamila` zamiast `Case study`.
- Aktywna treść `index.html` i `privacy.html` nie zawiera znaków em dash ani en dash.
- Nie są dodawane niepotwierdzone wyniki, metody, kwalifikacje ani zależności przyczynowe.
- Wszystkie widoczne CTA nadal prowadzą do Tally.
- FAQ nie wraca.
- Limit `5 osób` nadal występuje dokładnie dwa razy.
- Globalny system typografii pozostaje bez zmian.
- Animowany licznik pozostaje częścią projektu, ponieważ został jednoznacznie zaakceptowany.

## Zatwierdzone copy

### Hero

H1:

> Masz strategię, ale w kluczowym momencie przestajesz się jej trzymać?

Pierwszy akapit:

> Pomogę Ci rozpoznać moment, w którym emocje zaczynają przejmować decyzję. Zanim przesuniesz stop loss, zamkniesz poprawną pozycję za wcześnie, zwiększysz ryzyko albo wejdziesz w kolejną transakcję, żeby odrobić stratę.

Drugi akapit:

> Od planu możesz odejść nie tylko po stracie. Czasami wystarczy seria wygranych, żebyś zaczął ryzykować więcej, łamać zasady, bo „teraz możesz”, albo oddawać wcześniej wypracowany wynik.

Granica kompetencji:

> Nie uczę strategii i nie daję sygnałów. Pracuję z Tobą nad tym, żebyś wcześniej rozpoznawał moment odejścia od planu i częściej wykonywał proces, który sam ustaliłeś.

Microcopy:

> Ankieta zajmuje około 3 minut. Podczas rozmowy najpierw sprawdzimy, czy problem rzeczywiście dotyczy egzekucji.

### Historia Pawła

Pierwszy akapit:

> Sam uczyłem się tradingu i w wyniku własnych decyzji straciłem około 40 000 USD.

Ostatni akapit doświadczenia:

> Od siedmiu lat konsekwentnie zgłębiam działanie umysłu, tożsamości i automatycznych schematów zachowania. Od osiemnastu miesięcy prowadzę indywidualne sesje, wykorzystując między innymi hipnozę. Mam za sobą ponad 80 spotkań z klientami.

Nagłówek panelu:

> Otwieram pilotaż pracy 1:1 z jasno określonym celem.

Pierwszy akapit panelu:

> Do tej pory pracowałem bezpośrednio z jednym traderem. To jedyny udokumentowany przypadek, który dziś pokazuję na tej stronie.

Cel:

> Stały pozostaje cel: rozpoznanie powtarzającego się schematu, obserwacja zachowania i coraz częstsze wykonywanie wcześniej ustalonych zasad.

### Sedno problemu

Całe dotychczasowe rozwinięcie wprowadzające zastępuje jedno zdanie:

> Złamanie zasady jest często ostatnim etapem procesu, a nie jego początkiem.

Bezpośrednio pod nim pozostaje aktualny callout:

> Złamałeś zasadę i zarobiłeś? Wynik był dobry. Decyzja niekoniecznie.

> Trzymałeś się zasad i straciłeś? Wynik był nieprzyjemny. Proces nadal mógł być poprawny.

Opis karty 02:

> Może wzrosnąć napięcie w ciele, myśli przyspieszają, a potrzeba natychmiastowej decyzji staje się silniejsza.

Pozostała struktura i treść infografiki pozostają bez zmian.

### Historia Kamila

Etykieta:

> 04 / HISTORIA KAMILA

H2:

> Po 15 spalonych kontach fundowanych Kamil zlecił swoje pierwsze trzy wypłaty.

Podtytuł:

> W ciągu trzech miesięcy Kamil zlecił wypłaty na łączną kwotę 6 813 USD.

Punkt wyjścia, pierwsza kolumna:

> Kamil łączy trading z pracą na etacie. Miał własną strategię i potrafił czytać rynek, ale pod wpływem FOMO i presji regularnie odchodził od wcześniej ustalonych zasad.

Punkt wyjścia, druga kolumna:

> Przed rozpoczęciem naszej pracy spalił 15 kont fundowanych pod rząd. Problem nie sprowadzał się wyłącznie do braku wiedzy o rynku. Pojawiał się wtedy, gdy emocje zaczynały wpływać na wykonanie planu.

Nad czym pracowaliśmy, pierwsza kolumna pozostaje merytorycznie bez zmian:

> Pracowaliśmy nad rozpoznawaniem momentu, w którym zaczynał odchodzić od planu, reakcjami związanymi z FOMO oraz sposobem oceniania pojedynczych zysków i strat.

Nad czym pracowaliśmy, druga kolumna:

> Celem było, żeby częściej wykonywał zasady, które wcześniej sam ustalił.

Rezultat:

> W ciągu trzech miesięcy Kamil zlecił swoje pierwsze trzy wypłaty z dwóch kont fundowanych 50k.

> Łączna kwota wypłat wyniosła 6 813 USD.

> Były to jego pierwsze wypłaty z kont fundowanych po wcześniejszych 15 spalonych kontach.

> To indywidualny wynik Kamila, a nie obietnica rezultatu dla kolejnych uczestników.

Wniosek:

> Ten przypadek nie dowodzi, że praca nad egzekucją gwarantuje zysk. Pokazuje jednak, że trader może posiadać strategię, a mimo to tracić kolejne konta, jeżeli pod presją regularnie przestaje wykonywać własne zasady.

Karty dowodowe:

- `620 USD`;
- `1 917 USD`;
- `4 276 USD`.

Informacja pomocnicza:

> Po przeliczeniu wartość wypłat przekroczyła 25 000 zł.

Cała sekcja mówi o dwóch kontach fundowanych 50k. Nie pozostaje żadne zdanie sugerujące jedno konto.

### Opinia Kamila

Opinia pojawia się po pełnym opisie historii, przed panelem wypłat:

> „Stary, powiem Ci, że praca stricte z tymi technikami robi grubą robotę.
>
> Szczególnie widzę to, co wyszło w hipnozie i jak teraz przekłada się to na egzekucję setupu.
>
> Nic nie podrobi tego uczucia, gdy sukcesywnie, dzień po dniu trzymasz się zasad i wpadają $$.
>
> Samo to, jak wpływa to na pewność siebie i zaufanie do siebie, kiedy dotrzymujesz danego sobie słowa.
>
> Także dzięki wielkie za zajebistą robotę. Mam nadzieję, że tak jak gadaliśmy, pójdziesz dalej w pracę z traderami, bo masz do tego czutkę i wiesz, co faktycznie dzieje się w głowie drugiego człowieka.
>
> Wielkie pozdro, Pablito.”

Podpis:

> Kamil  
> Trader, łączy trading z pracą na etacie

Nota:

> Opinia opublikowana za zgodą Kamila.

### Pilotaż

Pierwszy akapit:

> Każdy przypadek może wymagać innego sposobu pracy. Stałe pozostają jasne ramy, regularna obserwacja i uczciwa ocena tego, czy współpraca pomaga.

Drugi akapit:

> Pierwszy etap służy poznaniu Twojego schematu, ustaleniu sposobu obserwacji i dobraniu narzędzi do konkretnej sytuacji.

Hipnoza:

> Hipnoza może być jednym z wykorzystywanych narzędzi, ale nie jest obowiązkowa. Jeżeli uznamy, że może być pomocna, wcześniej omówimy jej cel i przebieg.

Czas:

> od 8 do 12 tygodni

### Poufność i granice

Pod blokiem poufności i w stopce występuje dokładnie dwa razy:

> Ta współpraca nie jest psychoterapią i nie zastępuje pomocy psychologa, psychoterapeuty ani lekarza.

### Następny krok

Nagłówek:

> Najpierw sprawdzamy, czy problem rzeczywiście dotyczy egzekucji.

Trzeci krok:

> Jeżeli obie strony widzą dopasowanie, omawiamy ramy, cenę i organizację współpracy.

### Końcowe CTA

Kapsuła pozostaje:

> PIERWSZY PILOTAŻ · MAKSYMALNIE 5 OSÓB

Nagłówek:

> Chcesz częściej wykonywać własny plan, także pod presją?

Treść:

> Jeżeli masz strategię, ale po stracie, serii wygranych albo pod wpływem napięcia odchodzisz od własnych zasad, opisz swoją sytuację w krótkiej ankiecie.

> Podczas rozmowy sprawdzimy, czy problem rzeczywiście dotyczy egzekucji, jaki wzorzec najczęściej się powtarza i czy pilotaż jest właściwym kolejnym krokiem.

> Jeżeli uznamy, że ta forma pracy ma sens, omówimy zakres, cenę i organizację współpracy.

> Jeżeli nie jestem odpowiednią osobą do pomocy, powiem Ci o tym wprost.

Przycisk pozostaje:

> Wypełnij ankietę i umów rozmowę

Microcopy:

> Wypełnienie ankiety i rozmowa nie zobowiązują do rozpoczęcia współpracy.

Pozostaje:

> Współpraca jest płatna. Dokładną cenę i warunki omawiam podczas rozmowy.

## Architektura historii Kamila

Kolejność DOM jest zgodna z wersją mobilną:

1. `.case-art-card`;
2. `.case-copy`;
3. `.case-testimonial`;
4. `.evidence-panel`;
5. certyfikaty wewnątrz panelu, po kartach wypłat;
6. `.risk-note`.

Na mobile użytkownik widzi:

1. grafikę Kamila;
2. nagłówek i pełną historię;
3. opinię;
4. nagłówek wypłat, trzy karty i informację pomocniczą;
5. certyfikaty;
6. notę ryzyka.

Od 1024 px `.case-grid` używa `grid-template-areas`:

```text
copy        art
testimonial art
risk        evidence
```

Prawa kolumna zachowuje pełnowymiarową grafikę i neonowy panel dowodów. Certyfikaty pozostają jedynym elementem otwierającym modal. Grafika case study jest statyczna.

## Licznik wypłat

### Markup

Każda kwota zachowuje finalną wartość w HTML jako fallback bez JavaScriptu. Warstwa animowana ma:

- `data-payout-counter`;
- `data-target` z liczbą całkowitą;
- `aria-hidden="true"`.

Obok znajduje się tekst dostępny tylko dla czytników ekranu z finalną kwotą. Licznik nie używa `aria-live`, dzięki czemu czytnik nie ogłasza każdej klatki.

### Zachowanie

- Obserwowany jest `.evidence-panel`, a nie początek całej sekcji.
- Próg wejścia wynosi 25% widoczności panelu.
- Przy każdym wejściu trzy kwoty animują się od zera do wartości docelowej.
- Czas animacji wynosi 1200 ms.
- Formatowanie używa `Intl.NumberFormat("pl-PL")` i sufiksu ` USD`.
- Przy wyjściu panelu aktywna klatka jest anulowana, a wartości wracają do `0 USD`.
- Ponowne wejście zawsze uruchamia nową animację.
- Szybkie przewijanie nie tworzy równoległych pętli `requestAnimationFrame`.
- Przy `prefers-reduced-motion: reduce` wartości końcowe są widoczne natychmiast i nie są zerowane.
- Gdy `IntersectionObserver` nie istnieje, widoczne są wartości końcowe.

Mechanizm powstaje jako osobna funkcja `initPayoutCounters()` w `assets/app.js`. Nie jest łączony z `initRevealObserver()` ani z animacją Sedna.

## Polityka prywatności

W stopce pojawia się dokładnie:

```html
<a href="privacy.html">Polityka prywatności</a>
```

`privacy.html` znajduje się obok `index.html`, używa istniejących fontów i podstawowych tokenów wizualnych, ale nie kopiuje całego landingu. Strona jest oznaczona jako robocza informacja o prywatności i nie jest przedstawiana jako pełne wykonanie obowiązku informacyjnego z art. 13 RODO.

Treść opisuje wyłącznie potwierdzony stan:

- administratorem danych przekazanych przez formularz jest Paweł Kulpan;
- kontakt w sprawach danych: `pawel.kulpan123@gmail.com`;
- sam landing nie zawiera lokalnego formularza, analityki ani własnych cookies;
- CTA przenosi do zewnętrznego formularza Tally;
- Tally przetwarza odpowiedzi jako procesor właściciela formularza;
- użytkownik może kierować prośby dotyczące danych na podany e-mail;
- Google Fonts pobiera CSS i pliki fontów przez żądania HTTP i według oficjalnego FAQ nie ustawia cookies;
- dokument zawiera datę aktualizacji i zastrzeżenie, że opisuje aktualny stan techniczny strony;
- dokument zawiera jawne TODO dla brakujących elementów obowiązku informacyjnego.

Niepotwierdzone elementy nie są uzupełniane przypuszczeniami. Pozostają widoczną listą blokad przed produkcyjnym uruchomieniem.

### Zatwierdzona treść `privacy.html`

Nagłówek:

> Robocza informacja o prywatności

Status dokumentu:

> Status: dokument roboczy. Nie realizuje jeszcze pełnego obowiązku informacyjnego z art. 13 RODO i nie może być podstawą uznania strony za gotową do publicznego uruchomienia.

Wprowadzenie:

> Ostatnia aktualizacja: 27 lipca 2026.

> Ta strona opisuje aktualny techniczny sposób działania landingu Pawła Kulpana oraz zewnętrzne usługi, do których prowadzą jego linki.

Administrator i kontakt:

> Administratorem danych przekazanych za pośrednictwem ankiety jest Paweł Kulpan. W sprawach dotyczących danych możesz skontaktować się pod adresem pawel.kulpan123@gmail.com.

Landing:

> Sam landing nie zawiera lokalnego formularza kontaktowego, narzędzi analitycznych ani kodu ustawiającego własne pliki cookies.

Tally:

> Po kliknięciu przycisku prowadzącego do ankiety przechodzisz do zewnętrznego serwisu Tally. Dane, które dobrowolnie wpiszesz w formularzu, są wykorzystywane do zapoznania się z Twoją sytuacją, oceny dopasowania do rozmowy lub pilotażu oraz kontaktu w sprawie kolejnych kroków.

> W odniesieniu do odpowiedzi przesłanych przez formularz Paweł Kulpan jest administratorem danych, a Tally dostarcza narzędzie i działa jako procesor danych właściciela formularza. Szczegółowe informacje o działaniu Tally znajdują się w dokumentach prywatności tego serwisu.

Google Fonts:

> Landing korzysta z Google Fonts. Przeglądarka wysyła żądania HTTP do serwerów Google w celu pobrania arkusza stylów i plików fontów. Zgodnie z oficjalnym opisem Google Fonts API nie ustawia plików cookies.

Kontakt dotyczący danych:

> Jeżeli chcesz uzyskać informacje o danych przekazanych przez ankietę, poprawić je albo poprosić o ich usunięcie, napisz na adres pawel.kulpan123@gmail.com.

Charakter dokumentu:

> Ten dokument opisuje aktualny stan techniczny strony. Nie zastępuje indywidualnej konsultacji prawnej dotyczącej obowiązków konkretnej działalności.

Widoczna lista:

> TODO przed publicznym uruchomieniem

Lista zawiera dokładnie:

1. TODO: ustalić i opisać podstawę prawną przetwarzania;
2. TODO: ustalić okres przechowywania danych lub kryteria jego ustalania;
3. TODO: wskazać dostawcę hostingu i dane techniczne przetwarzane przez hosting;
4. TODO: wskazać odbiorców lub kategorie odbiorców danych;
5. TODO: ustalić, czy występują transfery danych poza EOG, i opisać odpowiednie zabezpieczenia;
6. TODO: w pełni opisać prawa użytkownika oraz warunki korzystania z tych praw;
7. TODO: dodać informację o prawie wniesienia skargi do Prezesa UODO;
8. TODO: opisać dobrowolność podania danych i konsekwencje ich niepodania;
9. TODO: potwierdzić, czy występuje zautomatyzowane podejmowanie decyzji lub profilowanie.

Strona zawiera:

- link powrotny `Wróć do strony głównej` prowadzący do `index.html`;
- link do [Tally: GDPR](https://tally.so/help/gdpr);
- link do [Tally: Privacy Notice](https://tally.so/help/privacy-policy);
- link do [Tally: Data Processing Agreement](https://tally.so/help/data-processing-agreement);
- link do [Google Fonts: Privacy and data collection](https://developers.google.com/fonts/faq/privacy);
- link do [art. 13 RODO w EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/art_13/oj);
- link do [informacji UODO o skargach](https://uodo.gov.pl/pl/138/155).

## Informacja w formularzu Tally

W formularzu `https://tally.so/r/obv7zX` pojawia się przed wysłaniem odpowiedzi:

> Administratorem danych przekazanych przez ankietę jest Paweł Kulpan. Dane wykorzystam do zapoznania się z Twoją sytuacją, oceny dopasowania do rozmowy lub pilotażu oraz kontaktu w sprawie kolejnych kroków. Robocza informacja o prywatności: https://xshadw.github.io/pawel-kulpan-landing/privacy.html

Link w Tally jest bezwzględny, ponieważ względne `privacy.html` zostałoby rozwiązane względem domeny Tally. Aktualizacja formularza następuje po uruchomieniu GitHub Pages. Jeżeli nie będzie dostępna uwierzytelniona sesja edytora Tally, zmiana formularza pozostaje jawną blokadą zewnętrzną i wdrożenie nie może zostać opisane jako kompletne.

## GitHub Pages

Publiczny podgląd powstaje w nowym repozytorium:

`xShadW/pawel-kulpan-landing`

Docelowy adres podglądu:

`https://xshadw.github.io/pawel-kulpan-landing/`

Adres roboczej informacji o prywatności:

`https://xshadw.github.io/pawel-kulpan-landing/privacy.html`

Repozytorium jest publiczne. GitHub Pages publikuje katalog główny gałęzi `main`. Przed publikacją wymagane jest ponowne uwierzytelnienie konta `xShadW`, ponieważ lokalny token `gh` jest nieważny.

Podgląd otrzymuje w `index.html` i `privacy.html`:

```html
<meta name="robots" content="noindex, nofollow">
```

Znacznik pozostaje do czasu uzupełnienia i zweryfikowania pełnego obowiązku informacyjnego. Udostępnienie adresu GitHub Pages jest traktowane jako techniczny podgląd, nie jako zgoda na produkcyjny start lub indeksowanie strony.

Źródła:

- [Tally: GDPR](https://tally.so/help/gdpr)
- [Tally: Privacy Notice](https://tally.so/help/privacy-policy)
- [Tally: Data Processing Agreement](https://tally.so/help/data-processing-agreement)
- [Google Fonts: Privacy and data collection](https://developers.google.com/fonts/faq/privacy)
- [art. 13 RODO w EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/art_13/oj)
- [UODO: prawo wniesienia skargi](https://uodo.gov.pl/pl/138/155)

## Testy i odbiór

Praca przebiega w TDD.

### RED

Przed zmianą kodu powstają testy, które wykrywają:

- stare copy i brak nowych treści;
- stare formaty `$620`, `$1,917`, `$4,276`;
- brak opinii Kamila i zgody;
- brak `privacy.html` i względnego linku;
- brak statusu roboczego, dziewięciu jawnych TODO i linku do Tally DPA;
- nieprawidłową kolejność DOM na mobile;
- brak kontraktu licznika;
- brak drugiego wystąpienia granicy psychoterapii.

### GREEN

Minimalna implementacja ma spełnić:

- wszystkie dokładne teksty z tej specyfikacji;
- zero znaków em dash i en dash w aktywnym HTML;
- limit pięciu osób sprawdzany osobno w komponencie parametrów pilotażu i kapsule końcowego CTA, bez globalnego liczenia tekstu;
- dokładnie dwa wystąpienia zdania o psychoterapii;
- wyłącznie sformułowanie o dwóch kontach fundowanych 50k;
- trzy nowe formaty kwot i brak starych formatów;
- mobilną kolejność grafika, historia, opinia, wypłaty, certyfikaty;
- dwie kolumny od 1024 px bez poziomego overflow;
- jedyny trigger modala na certyfikatach;
- licznik uruchamiany, resetowany i ponawiany przy realnym scrollu;
- wartości końcowe bez animacji przy reduced motion;
- niezmienione: sześć kart, sześć węzłów, sześć łączników, geometria SVG, orbita i logika animacji Sedna;
- brak błędów konsoli.

Testy nie traktują obecności jawnych TODO w `privacy.html` jako błędu dokumentacji. Wymagają dokładnie dziewięciu zatwierdzonych braków i statusu roboczego.

### Kontrola wizualna

Po pełnym GREEN powstają zrzuty:

- sekcji historii Kamila przy 1055 px;
- pełnej strony przy 390 px;
- strony `privacy.html` przy 390 i 1280 px.

### Bramka publikacyjna

Wynik techniczny może otrzymać status `GREEN`, ale raport końcowy ma status:

> Publiczny podgląd techniczny. Niegotowe do produkcyjnego uruchomienia.

Gotowość produkcyjna pozostaje zablokowana, dopóki:

- dziewięć elementów TODO nie zostanie uzupełnionych i zweryfikowanych;
- docelowa treść obowiązku informacyjnego nie zostanie sprawdzona prawnie;
- informacja oraz działający link nie zostaną potwierdzone w formularzu Tally;
- `noindex, nofollow` nie zostanie świadomie usunięte po zatwierdzeniu.

## Pliki objęte wdrożeniem

- `index.html`;
- `privacy.html`;
- `assets/styles.css`;
- `assets/privacy.css`;
- `assets/app.js`;
- `tests/site.spec.mjs`;
- `scripts/capture.mjs`;
- `WORKLOG.md`;
- `FINAL_REPORT.md`;
- `CODEX_START_HERE.md`;
- `CODEX_HANDOFF_FULL.md`.

Zakres publikacji obejmuje również inicjalizację lokalnego repozytorium Git, utworzenie publicznego repozytorium `xShadW/pawel-kulpan-landing`, push gałęzi `main` i włączenie GitHub Pages. Zmiany poza tym zakresem są niedozwolone, z wyjątkiem katalogu kopii bezpieczeństwa oraz nowych screenshotów odbiorowych.
