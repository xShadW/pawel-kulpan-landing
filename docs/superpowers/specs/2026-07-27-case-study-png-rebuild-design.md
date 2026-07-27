# Projekt przebudowy sekcji Case Study według PNG 1

Data: 2026-07-27  
Projekt: Landing Pawła Kulpana — Decision Dossier  
Zakres: wyłącznie `section#dowod.case-study` i jej dedykowane reguły CSS

## Cel

Chirurgicznie przebudować istniejącą sekcję case study tak, aby odwzorowała proporcje, hierarchię, rytm i charakter referencji `SEKCJA CASE STUDY.png`, a jednocześnie pozostała semantyczna, dostępna, responsywna i zgodna z aktywnym systemem typografii.

Zmiana usuwa przyczynę obecnego ściśnięcia treści: niewłaściwą strukturę grida etapów, sticky panel o narzuconej wysokości, absolutną miniaturę drugiej grafiki i konfliktujące breakpointy. Nie powstaje końcowa warstwa maskujących nadpisań.

## Źródła prawdy

Priorytet:

1. Referencja wizualna: `/Users/pawelkulpan/Downloads/SEKCJA CASE STUDY.png`.
2. Zatwierdzony brief: `/Users/pawelkulpan/.codex/attachments/06662917-ca63-4f3c-99d6-991616825b13/pasted-text.txt`.
3. Zatwierdzone korekty użytkownika dotyczące grida i modala.
4. Aktywna treść: `index.html`.
5. Globalny system typografii i kolorów: `assets/styles.css`.
6. Wykonywalne kontrakty: `tests/site.spec.mjs`.

PNG jest nadrzędnym źródłem układu i proporcji. Brief jest nadrzędnym źródłem dokładnego podziału treści. Dlatego nie powielamy nad osią czasu akapitu, który w referencji wizualnej powtarza zawartość etapu 01.

## Zakres dozwolony

Można zmienić:

- HTML wewnątrz `section#dowod.case-study`;
- dedykowane selektory case study w `assets/styles.css`;
- strukturę etapów, prawej kolumny i noty ryzyka;
- atrybuty istniejącego modala używane przez certyfikaty;
- testy kontraktowe i skrypt screenshotów potrzebne do odbioru sekcji;
- raporty oraz handoff po zakończonej i zweryfikowanej zmianie.

Nie można zmienić:

- treści merytorycznej i kwot;
- nazw aktywnych assetów `assets/kamil-case-study.webp` i `assets/kamil-certyfikaty.webp`;
- globalnych tokenów typografii;
- skali H1, H2, H3 i body;
- innych sekcji, headera, stopki ani lejka CTA;
- JavaScriptu niezwiązanego z modalem;
- kolorystyki całego landing page’a;
- sekcji Sedno;
- liczby pięciu głównych sekcji;
- zasad prawdy i dowodów.

## Architektura głównego grida

`case-grid` ma trzy bezpośrednie dzieci w logicznej kolejności DOM:

1. `.case-copy`;
2. `.evidence-stack`;
3. `.risk-note`.

Na desktopie od 1024 px układ dwóch kolumn jest aktywowany wyłącznie przez:

```css
@media (min-width: 1024px) {
  .case-grid {
    display: grid;
    grid-template-columns:
      minmax(0, 0.82fr)
      minmax(480px, 1.18fr);
    grid-template-areas:
      "copy evidence"
      "risk evidence";
    align-items: start;
    gap: 0 clamp(36px, 4vw, 56px);
  }
}

.case-copy {
  grid-area: copy;
}

.evidence-stack {
  grid-area: evidence;
}

.risk-note {
  grid-area: risk;
}
```

Docelowa proporcja wynosi około 41% dla treści i 55% dla dowodów. Obie kolumny zaczynają się na tej samej wysokości. Żaden element nie używa `align-items: stretch`, sztywnej wysokości ani pozycjonowania absolutnego dla konstrukcji layoutu.

Do 1023 px włącznie:

```css
@media (max-width: 1023px) {
  .case-grid {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      "copy"
      "evidence"
      "risk";
  }
}
```

Ta architektura zapewnia:

- notę pod lewą kolumną na desktopie;
- notę zamykającą sekcję na mobile;
- logiczną kolejność DOM;
- brak sztucznego przenoszenia elementów;
- naturalne wysokości obu kolumn.

## Kontrakt HTML

Docelowy szkielet:

```html
<section class="case-study section-shell" id="dowod" aria-labelledby="case-title">
  <div class="case-grid">
    <div class="case-copy">
      <!-- etykieta, H2, podtytuł, oś czasu, wniosek -->
    </div>

    <div class="evidence-stack">
      <!-- statyczna karta case study i panel udokumentowanych wypłat -->
    </div>

    <p class="risk-note reveal">
      <!-- etykieta i nota prawna -->
    </p>
  </div>
</section>
```

Komentarz o braku prawdziwego cytatu Kamila pozostaje w sekcji i nie tworzy renderowanego komponentu.

## Lewa kolumna

### Etykieta

Pozostaje istniejący wzorzec `.section-label`:

- numer `04` w czerwonym okręgu;
- tekst `Jeden udokumentowany przypadek`;
- Inter 11–12 px, waga 600;
- uppercase i tracking 0.08–0.12em;
- odstęp do H2 około 24–28 px.

### H2

Treść bez zmian:

`Po 15 spalonych kontach fundowanych Kamil po raz pierwszy zlecił trzy wypłaty.`

Kontrakt:

- globalny `--font-size-h2`, maksimum 44 px;
- Inter Tight 800;
- line-height 1.08;
- tracking −0.035em;
- `text-wrap: balance`;
- szerokość około 430–470 px na desktopie;
- około 4–5 wierszy przy 1055 px;
- bez ręcznych `<br>`.

### Podtytuł i separator

Treść:

`Łączna wartość wypłat przekroczyła 25 000 zł w ciągu trzech miesięcy.`

`25 000 zł` pozostaje czerwone. Podtytuł ma 20–22 px na desktopie, line-height około 1.45 i maksymalną szerokość 390–430 px. Bezpośrednio pod nim znajduje się subtelny separator poziomy.

Nie dodajemy osobnego akapitu wprowadzającego pomiędzy separatorem a osią czasu, ponieważ jego treść powielałaby etap 01.

## Oś czasu

`.case-route` jest pionową osią trzech semantycznych `article.route-item`.

Każdy etap zawiera:

```html
<article class="route-item">
  <div class="route-label">...</div>
  <div class="route-column">...</div>
  <div class="route-column">...</div>
</article>
```

Na desktopie:

```css
.route-item {
  display: grid;
  grid-template-columns:
    minmax(90px, 110px)
    minmax(0, 1fr)
    minmax(0, 1fr);
  column-gap: 22px;
  padding: 20px 0 22px;
  border-top: 1px solid rgba(255, 255, 255, 0.16);
}
```

Tekst etapów:

- Inter 15–16 px;
- waga do 600;
- line-height 1.55–1.65;
- spokojna szarość;
- około 6–10 słów w wierszu;
- naturalna wysokość bez `height` i `min-height`.

### Czerwona oś

`.case-route::before` tworzy jedną linię 1 px po lewej stronie trzech etapów. Każdy `.route-item::before` tworzy czerwony punkt wyrównany do górnej części rzędu.

Linia:

- rozpoczyna się przy pierwszym etapie;
- przechodzi przez wszystkie trzy etapy;
- kończy się przed kartą „Wniosek”;
- nie dominuje nad tekstem.

Padding osi zapewnia, że tekst i punkty nie nachodzą na siebie.

### Etap 01

Etykieta:

`01 / PUNKT WYJŚCIA`

Kolumna pierwsza:

`Przed rozpoczęciem naszej pracy spalił 15 kont fundowanych pod rząd. Problemem nie był wyłącznie brak wiedzy o rynku. Problem pojawiał się wtedy, gdy emocje zaczynały wpływać na wykonanie planu.`

Kolumna druga:

`Kamil łączy trading z pracą na etacie. Miał własną strategię i potrafił czytać rynek, ale pod wpływem FOMO i presji regularnie odchodził od wcześniej ustalonych zasad.`

### Etap 02

Etykieta:

`02 / NAD CZYM PRACOWALIŚMY`

Kolumna pierwsza:

`Pracowaliśmy nad rozpoznawaniem momentu, w którym zaczynał odchodzić od planu, reakcjami związanymi z FOMO oraz sposobem oceniania pojedynczych zysków i strat.`

Kolumna druga:

`Nie zmienialiśmy jego strategii. Celem było zwiększenie zgodności jego zachowania z zasadami, które sam wcześniej zaakceptował.`

### Etap 03

Etykieta:

`03 / REZULTAT`

Kolumna pierwsza:

`Łączna wartość wypłat przekroczyła 25 000 zł. Wynik został osiągnięty na fundowanym koncie 50k.`

Kolumna druga:

`W ciągu trzech miesięcy Kamil zlecił trzy pierwsze wypłaty z rynku. Były to jego pierwsze wypłaty po wcześniejszych 15 spalonych kontach fundowanych.`

Następny akapit w tej samej kolumnie:

`To indywidualny rezultat jednej osoby. Nie jest obietnicą podobnego wyniku dla kolejnych uczestników.`

## Karta „Wniosek”

Karta znajduje się pod osią czasu i ma pełną szerokość `.case-copy`.

Treść pozostaje bez zmian:

- `Wniosek`;
- `Ten przypadek nie dowodzi, że praca nad egzekucją gwarantuje zysk.`;
- `Pokazuje jednak, że trader może posiadać strategię, a mimo to tracić kolejne konta, jeżeli pod wpływem presji regularnie przestaje wykonywać własne zasady.`

Wygląd:

- tło lekko jaśniejsze niż sekcja;
- subtelna szara ramka;
- radius 8–10 px;
- padding 18–22 px;
- H3 21–24 px;
- tekst 15–16 px;
- brak neonowego efektu.

## Prawa kolumna

`.evidence-stack` jest zwykłym pionowym stosem dwóch kart z odstępem 24–28 px. Nie jest sticky i nie ma minimalnej wysokości wymuszającej pustą przestrzeń.

### Statyczna karta Kamil Case Study

Struktura:

```html
<figure class="case-art-card reveal">
  <figcaption class="case-art-bar">
    <span>Case study /</span>
    <strong>Kamil</strong>
  </figcaption>
  <img ...>
</figure>
```

Karta:

- szerokość 100%;
- border 1 px `rgba(255,255,255,0.28)`;
- radius 10–12 px;
- overflow hidden;
- czarne tło;
- bez czerwonego neonu.

Pasek ma 42–48 px wysokości, ciemne tło, dolną linię, Inter 11–12 px i tracking. `KAMIL` jest czerwone.

Obraz:

- `assets/kamil-case-study.webp`;
- jawne wymiary 1010 × 1252;
- szerokość 100%, wysokość auto;
- bez cropowania i deformacji;
- statyczny;
- bez elementu `button`;
- bez `data-modal-open`;
- bez `cursor: zoom-in`;
- bez otwierania modala.

### Panel udokumentowanych wypłat

`.evidence-panel` jest dużą kartą pod grafiką:

- border 2 px `#ff3048`;
- radius 12 px;
- padding około 24 px 18 px 20 px;
- czarne tło z bardzo subtelnym radialnym czerwonym światłem;
- wyrazisty zewnętrzny i wewnętrzny glow;
- brak prześwietlenia tekstu i certyfikatów.

Nagłówek:

`UDOKUMENTOWANE WYPŁATY`

Podtytuł:

`3 pierwsze wypłaty z kont fundowanych 50k`

Oba teksty są wyśrodkowane. H3 używa Inter Tight 23–24 px w granicach globalnego maksimum 24 px. Podtytuł używa Inter 15–17 px i wagi do 600.

### Karty wypłat

Jeden rząd trzech równych kart:

1. `$620` / `WYPŁATA 1` / `Apex Trader Funding`;
2. `$1,917` / `WYPŁATA 2` / `Apex Trader Funding`;
3. `$4,276` / `WYPŁATA 3` / `Apex Trader Funding`.

Kontrakt:

- trzy równe kolumny;
- gap 12–14 px na desktopie;
- ciemne tło, subtelna ramka, radius 7–9 px;
- kwota Inter Tight 800 lub 900, 25–30 px, czerwona;
- etykieta Inter 10–11 px, waga maksymalnie 600;
- podpis 11–12 px;
- brak łamania kwoty i nazwy waluty.

### Wiersz podsumowania

Treść:

`Łączna wartość wypłat po przeliczeniu przekroczyła 25 000 zł.`

Po lewej znajduje się czerwony okrąg z checkiem. `25 000 zł` jest czerwone. Tekst ma 13–15 px i line-height około 1.45.

### Certyfikaty i modal

Jedynym elementem sekcji z `data-modal-open` jest przycisk obejmujący całą grafikę `assets/kamil-certyfikaty.webp`.

Kontrakt:

- `button.certificate-zoom`;
- pełna szerokość panelu;
- jawne wymiary obrazu 902 × 666;
- obraz bez cropowania, szerokość 100%, wysokość auto;
- `cursor: zoom-in`;
- poprawny `aria-label`;
- widoczny `:focus-visible`;
- `data-image`, `data-alt` i `data-caption` dla istniejącego modala;
- brak stałego przycisku lub napisu „Powiększ dowód” na obrazie.

Modal zachowuje istniejące:

- otwieranie kliknięciem i Enterem;
- zamknięcie Escape, tłem i przyciskiem;
- focus trap;
- przywracanie focusu do przycisku certyfikatów.

`assets/app.js` nie wymaga zmiany, jeśli istniejący `initProofModal()`:

- otwiera certyfikaty;
- zamyka modal klawiszem Escape;
- po zamknięciu zwraca focus do `.certificate-zoom`.

Jeśli którykolwiek z tych testów nie przejdzie, dozwolona jest minimalna poprawka ograniczona wyłącznie do dostępności istniejącego modala. Globalnej logiki modala nie zmieniamy prewencyjnie.

Podpis:

`Certyfikaty pierwszych zleconych wypłat Kamila. Apex Trader Funding.`

Jest wyśrodkowany, ma 12–13 px i znajduje się 14–18 px pod grafiką.

## Nota dotycząca wyniku

`.risk-note` jest trzecim bezpośrednim dzieckiem `.case-grid`.

Treść bez zmian:

- etykieta `NOTA DOTYCZĄCA WYNIKU`;
- `Przedstawiona historia opisuje indywidualny rezultat. Trading wiąże się z ryzykiem, a wcześniejsze wyniki nie gwarantują podobnych rezultatów w przyszłości.`

Na desktopie:

- `grid-area: risk`;
- znajduje się pod lewą kolumną;
- cienki separator poziomy;
- etykieta i nota mogą tworzyć jeden rząd;
- tekst 11–12 px, line-height około 1.5;
- szerokość ograniczona do lewej kolumny.

Na mobile nota zajmuje ostatni obszar grida i zamyka sekcję.

## Responsywność

### Od 1024 px

- dwie kolumny;
- grid areas `"copy evidence"` i `"risk evidence"`;
- proporcja około 41/55%;
- obie kolumny zaczynają się na wspólnej osi;
- naturalne zakończenie bez wymuszonych wysokości.

### Do 1023 px

- jedna kolumna;
- kolejność `copy → evidence → risk`;
- prawa kolumna ma pełną szerokość dostępnego kontenera;
- nie pozostaje sticky.

### Poniżej 700 px

Każdy `.route-item` przechodzi na jedną kolumnę:

1. etykieta;
2. pierwsza kolumna tekstu;
3. druga kolumna tekstu.

Gap wynosi około 10 px, a tekst nie tworzy wąskich pionowych pasów.

### 390–430 px

Trzy karty wypłat pozostają w jednym rzędzie:

- gap 7–8 px;
- mniejszy padding poziomy;
- kwoty 21–24 px;
- brak overflow.

### Poniżej 350 px

Karty wypłat przechodzą do jednej kolumny. Czytelność i brak overflow mają pierwszeństwo przed utrzymaniem trzech kolumn.

## Typografia i tło

Nie zmieniamy globalnych tokenów.

- H2: maksymalnie 44 px;
- H3: maksymalnie 24 px;
- body: 17 px desktop, 16 px mobile;
- tekst kart: minimum 15,5 px;
- mikroteksty: minimum 11 px;
- nagłówki, kwoty i liczby: Inter Tight;
- akapity, etykiety, podpisy i interfejs: Inter;
- Inter nie przekracza wagi 600.

Sekcja zachowuje obecne czarne tło i subtelną siatkę strony. Nowy glow jest ograniczony do `.evidence-panel`.

## Konflikty usuwane u źródła

Należy usunąć lub przepisać:

- dotychczasowe kolumny `.case-grid` oraz wariant z breakpointu 1180 px;
- przejście case study do jednej kolumny przy 1080 px, zastępując je jednym kontraktem `min-width: 1024px`;
- `.route-item` z układem `8.5rem 1fr`, który nie definiuje osobnych wrapperów dla wielu akapitów i tworzy niekontrolowane implicit grid rows;
- sticky `.evidence-board` z `top: 8rem` i `min-height: 45rem`;
- absolutne pozycjonowanie `.proof-button-secondary`;
- absolutny `.evidence-caption`;
- stare role `.proof-button-main`, `.proof-button-secondary` i `.evidence-index`;
- nieużywany `.case-intro`;
- duplikat `.case-subtitle` znajdujący się daleko od głównego bloku case study;
- responsywne reguły `.evidence-board`, `.proof-button-secondary` i starego `.route-item`;
- stare klasy usunięte z HTML-u.

Wspólne reguły modala poza `#dowod` pozostają bez zmian.

## Zachowanie przy błędach i ograniczeniach

- Brak JavaScriptu nie ukrywa treści ani obrazów; niedostępne jest wyłącznie powiększenie.
- Brak wsparcia modala nie zmienia czytelności certyfikatów w sekcji.
- Obrazy mają jawne wymiary, aby ograniczyć CLS.
- Tekst i kwoty nie mogą wychodzić poza karty.
- Nie używamy `!important`.
- Nie używamy pozycjonowania absolutnego do konstrukcji sekcji.
- Nie tworzymy nowych grafik ani nie zmieniamy zawartości istniejących assetów.

## Testy automatyczne

Testy w `tests/site.spec.mjs` zostaną rozszerzone o kontrakt case study:

1. `#dowod .case-grid` zawiera bezpośrednio `.case-copy`, `.evidence-stack` i `.risk-note`.
2. Oś zawiera dokładnie trzy `article.route-item`.
3. Każdy etap ma jedną `.route-label` i dwie `.route-column`.
4. Wszystkie zatwierdzone fakty i kwoty pozostają w DOM.
5. Istnieją dokładnie trzy karty wypłat z kwotami `$620`, `$1,917` i `$4,276`.
6. Górna grafika nie jest przyciskiem i nie ma `data-modal-open`.
7. Sekcja ma dokładnie jeden `[data-modal-open]`, należący do `.certificate-zoom`.
8. Przycisk certyfikatów ma właściwe `aria-label`, otwiera modal i odzyskuje focus po Escape.
9. Oba obrazy mają prawidłowe `src`, `width` i `height`.
10. Na 1055 i 1024 px sekcja ma dwie kolumny dzięki `@media (min-width: 1024px)`.
11. Na 980 i 768 px sekcja ma jedną kolumnę w kolejności copy, evidence, risk dzięki `@media (max-width: 1023px)`.
12. Poniżej 700 px etapy są jednokolumnowe.
13. Na 430 i 390 px trzy karty wypłat pozostają w jednym rzędzie.
14. Na 320 px karty wypłat nie powodują overflow.
15. Po `await page.evaluate(() => document.fonts.ready)` H2 ma docelowo 4–5 wierszy przy 1055 px; test dopuszcza niewielką tolerancję, a głównym kryterium pozostaje screenshot i porównanie wizualne.
16. Każda badana szerokość ma zerowy poziomy overflow i pustą konsolę błędów.

Pełny istniejący zestaw `npm test` musi nadal przechodzić.

## Weryfikacja wizualna

Po wdrożeniu należy wygenerować screenshot samej sekcji przy 1055 px:

`reports/screenshots/case-study-1055.png`

Porównanie z PNG obejmuje:

- proporcje kolumn;
- wyrównanie ich początku;
- 4–5 wierszy H2;
- naturalną wysokość trzech etapów;
- szerokość statycznej grafiki;
- neonową ramę dokumentacji;
- trzy równe karty wypłat;
- czytelność certyfikatów;
- brak pustych obszarów;
- zbliżone zakończenie obu kolumn.

Dodatkowa kontrola:

`1440, 1280, 1024, 980, 768, 430, 390, 375, 320 px`.

Na każdej szerokości sprawdzamy:

- overflow;
- łamanie tekstów i kwot;
- kolejność elementów;
- proporcje obrazów;
- focus klawiatury;
- modal;
- konsolę;
- brak zmian w pozostałych sekcjach.

## Kryterium akceptacji

Sekcja jest gotowa, gdy:

- przy 1055 px wizualnie odpowiada referencji w proporcjach, hierarchii i rytmie;
- na 1024 px nadal ma dwie kolumny;
- do 1023 px ma logiczną jedną kolumnę;
- nota jest oddzielnym obszarem grida i zamyka sekcję na mobile;
- statyczna grafika case study nie sugeruje interakcji;
- modal działa wyłącznie dla certyfikatów;
- usunięto stare sticky board, absolutne miniatury, martwe klasy i konfliktujące breakpointy;
- wszystkie testy i kontrole wizualne przechodzą;
- screenshot 1055 px jest zapisany;
- `FINAL_REPORT.md`, `WORKLOG.md`, `CODEX_START_HERE.md` i `CODEX_HANDOFF_FULL.md` opisują nowy, zweryfikowany stan.
