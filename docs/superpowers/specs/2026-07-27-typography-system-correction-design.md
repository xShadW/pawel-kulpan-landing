# Projekt chirurgicznej korekty typografii

## Cel

Uporządkować typografię istniejącego landing page'a Pawła Kulpana bez zmiany treści, HTML, kolorów, layoutu, zdjęć, animacji ani JavaScriptu. Nowy system ma uspokoić zbyt dużą skalę nagłówków, zwiększyć czytelność drobnych tekstów oraz wprowadzić jednoznaczną hierarchię opartą na centralnych tokenach.

## Stan wyjściowy

- H1 osiąga maksymalnie 108,8 px.
- Główne H2 osiągają około 90-93 px.
- Nagłówek końcowego CTA osiąga 86,4 px.
- Body ma 18 px na desktopie.
- Ważne teksty kart i procesu schodzą miejscami do około 12-14 px.
- Typografia jest rozproszona między regułami bazowymi, sekcyjnymi i kilkoma breakpointami.
- Aktualny token nagłówkowy nosi nazwę `--font-head`.

## Architektura tokenów

W `:root` powstanie jeden system:

```css
--font-heading: "Inter Tight", sans-serif;
--font-body: "Inter", sans-serif;

--font-size-h1: clamp(2.375rem, 1.4rem + 3.6vw, 4.25rem);
--font-size-h2: clamp(1.875rem, 1.45rem + 1.7vw, 2.75rem);
--font-size-h3: clamp(1.25rem, 1.15rem + 0.35vw, 1.5rem);
--font-size-h4: clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem);
--font-size-lead: clamp(1.0625rem, 0.98rem + 0.3vw, 1.25rem);
--font-size-body: 1.0625rem;
--font-size-card: 1rem;
--font-size-small: 0.875rem;
--font-size-micro: 0.75rem;

--line-height-h1: 1.02;
--line-height-h2: 1.08;
--line-height-h3: 1.2;
--line-height-h4: 1.3;
--line-height-body: 1.65;

--tracking-h1: -0.045em;
--tracking-h2: -0.035em;
--tracking-h3: -0.02em;
--tracking-label: 0.1em;
```

Wszystkie użycia `--font-head` zostaną zastąpione przez `--font-heading`. Stary token nie pozostanie jako alias ani duplikat.

## Role fontów i wag

### Inter Tight

Inter Tight obsługuje:

- H1-H4;
- statystyki i liczby;
- parametry pilotażu;
- mocne wyróżnienia;
- nazwę marki;
- numery kart procesu poza SVG.

Dozwolone wagi: 700, 800 i 900.

### Inter

Inter obsługuje:

- akapity;
- menu;
- przyciski;
- etykiety;
- podpisy;
- mikroteksty;
- elementy interfejsu.

Wczytane są wagi 400, 500 i 600. Żaden element używający Inter nie otrzyma `font-weight: 700`; maksymalna waga to 600.

### Porządkowanie monospace

Aktywne etykiety, podpisy techniczne, menu i przyciski przechodzą na Inter zgodnie z nowym podziałem ról. Po migracji wszystkich referencji nieużywane deklaracje `@font-face` i token IBM Plex Mono zostaną usunięte, zamiast pozostawać jako martwy kod.

## Skala i hierarchia

### H1

- zakres: 38-68 px;
- poniżej 360 px: 34 px;
- waga: 900;
- line-height: 1.02 na desktopie, 1.04 na tablecie, 1.06 na telefonie;
- tracking: -0.045em, na telefonie -0.035em;
- maksymalna szerokość: 900 px z zachowaniem ograniczeń istniejącej kolumny;
- `text-wrap: balance`.

### H2

- zakres: 30-44 px;
- poniżej 360 px: 28 px;
- waga: 800;
- line-height: 1.08;
- tracking: -0.035em;
- maksymalna szerokość: 860 px, o ile grid nie narzuca węższej kolumny;
- `text-wrap: balance`.

### H3

- zakres: 20-24 px;
- waga: 800;
- line-height: 1.2;
- tracking: -0.02em.

### H4

- zakres: 17-19 px;
- waga: 700;
- line-height: 1.3;
- tracking: -0.01em.

### Finalne CTA

- zakres: 32-48 px;
- waga: 900;
- line-height: 1.05;
- tracking: -0.04em;
- `text-wrap: balance`.

### Teksty

- body: 17 px na desktopie i 16 px do 767 px;
- lead: 17-20 px, line-height 1.55;
- tekst kart: 16 px, line-height 1.6;
- karty pętli: 15,5 px na małych ekranach i 20-21 px dla H3;
- mikroteksty: minimum 12 px;
- tekst prawny: 12 px, line-height 1.55;
- akapity otrzymują maksymalnie 60-68 znaków w wierszu tam, gdzie pozwala na to istniejący grid.

## Elementy szczególne

- Trust rail: liczby 28-34 px, podpisy 13 px.
- Parametry pilotażu: wartości 24-32 px, podpisy 14 px.
- Cytat: 20-24 px, line-height 1.45.
- Case subtitle: 18-22 px; kwota w Inter Tight 800.
- Przyciski: Inter 15 px, waga 600, line-height 1.1.
- Nawigacja: Inter 14 px, maksymalnie 600.
- Etykiety: Inter 11-12 px, maksymalnie 600, tracking 0.08-0.1em.
- Mikroteksty CTA, podpis dowodu, nota ryzyka i stopka: 12-14 px.

## Sekcja „Sedno problemu”

Nowy system obejmuje:

- H2 sekcji;
- tekst wprowadzający;
- callout i tekst przejściowy;
- sześć kart procesu;
- komunikat pod diagramem.

SVG pozostaje niezależnym komponentem graficznym. Nie zmieniamy:

- `font-size` tekstu SVG;
- proporcji SVG;
- pozycji węzłów;
- geometrii diagramu;
- klas i atrybutów;
- logiki animacji.

Minimalna korekta responsywna SVG jest dopuszczalna tylko wtedy, gdy testy ujawnią ucięcie, nachodzenie albo utratę czytelności.

## Rytm pionowy

Odstępy bezpośrednio związane z tekstem zostaną ujednolicone:

- etykieta do nagłówka: 12-16 px;
- H1 do leadu: 22-26 px;
- H2 do opisu: 18-22 px;
- H3 do tekstu: 10-14 px;
- akapit do akapitu: 14-18 px;
- lead do CTA: 28-34 px.

Zmiana nie obejmuje konstrukcyjnych odstępów sekcji ani gridów.

## Sposób wdrożenia

- Edycja dotyczy `assets/styles.css` oraz testów.
- `index.html` i `assets/app.js` pozostają bez zmian.
- Konfliktujące deklaracje typograficzne zostaną usunięte albo zastąpione przy ich źródle.
- Nie powstanie końcowa warstwa nadpisań maskująca stare reguły.
- Nie zostaną użyte nowe biblioteki ani `!important`.

## Weryfikacja

Automatyczne testy sprawdzą:

- rzeczywiste wartości obliczone dla 320, 375, 390, 430, 768, 1024, 1280 i 1440 px;
- maksima H1, H2, H3, H4 i finalnego CTA;
- minimum 16 px dla tekstów mobilnych objętych wymaganiem;
- minimum 12 px dla mikrotekstów;
- rodziny fontów i brak syntetycznej wagi 700 w elementach używających Inter;
- line-height i letter-spacing;
- brak poziomego overflow;
- brak niekontrolowanego przełamania przycisków;
- niezmieniony tekst strony;
- niezmienione atrybuty i tekst SVG;
- zachowaną animację diagramu i brak błędów konsoli.

Kontrola wizualna obejmie te same osiem szerokości. Zostaną sprawdzone hierarchia, łamanie nagłówków, szerokości bloków tekstowych i rytm pionowy.
