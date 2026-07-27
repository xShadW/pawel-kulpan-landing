# Decision Dossier — specyfikacja projektu

## Wynik

Krótka, pięciosekcyjna wizytówka Pawła Kulpana dla około 50 traderów. Strona ma rozpoznać problem łamania własnych zasad, zbudować zaufanie bez udawania dojrzałości programu i skierować użytkownika ścieżką: strona → ankieta Tally → rozmowa Calendly.

Kontekst Mentora AI: `PAWEL_TRADING`.

## Zatwierdzony kierunek

`Decision Dossier`: połączenie osobistego dossier, nowoczesnego raportu i interfejsu decyzyjnego. Charakter budują asymetryczne układy, wyraźny portret Pawła, techniczne metadane i cienka czerwona „linia decyzji”. Stary HTML nie jest źródłem stylu; można wykorzystać wyłącznie logikę połączeń i orbity sekcji mechanizmu.

## Architektura treści

Strona ma dokładnie pięć głównych sekcji:

1. `01 / DECYZJA` — hero, granice usługi, CTA i pasek wiarygodności.
2. `02 / HISTORIA` — doświadczenie Pawła i uczciwy status pilotażu w jednym dossier.
3. `03 / PĘTLA` — sześciostopniowy mechanizm z wideo mózgu, orbitą i pionowym wariantem mobilnym.
4. `04 / DOWÓD` — jedyne obecne case study, certyfikaty jako główny dowód, kreacja jako dodatek.
5. `05 / PILOTAŻ` — parametry, trzy kroki, trzy pytania FAQ i końcowe CTA.

Stopka nie jest liczona jako sekcja główna.

## System wizualny

- Tło: `#050506`, powierzchnie `#0A0B0D`, `#111317`, `#171A20`.
- Tekst: `#F5F2ED`, drugorzędny `#9A9DA3`.
- Akcent: `#F20D2F`, ciemny `#B80020`; bez zieleni w interfejsie.
- Nagłówki: Space Grotesk z Inter Display jako lokalnym fallbackiem.
- Tekst: Inter.
- Metadane: IBM Plex Mono z systemowym monospace jako fallbackiem.
- Linia decyzji: jeden ciągły motyw, ale osobne, kontrolowane fragmenty w sekcjach; nie może utrudniać czytania.
- Promienie: niewielkie, 2–18 px zależnie od roli; CTA bardziej zdecydowane, powierzchnie miększe.
- Efekty światła: tylko przy linii, mózgu, portrecie i aktywnym etapie pętli.

## Zachowanie

- Sticky header z trzema opcjonalnymi kotwicami na desktopie i bez menu mobilnego.
- Wszystkie CTA prowadzą do `https://tally.so/r/obv7zX`.
- Calendly nie pojawia się na stronie; jest następnym krokiem po ankiecie.
- FAQ działa jako dostępny akordeon z aktualizowanym `aria-expanded`.
- Certyfikaty i dodatkowa kreacja otwierają się w modalnym viewerze.
- Modal ma focus trap, zamknięcie przyciskiem, kliknięciem tła i klawiszem Escape.
- Wejścia przy scrollowaniu są subtelne; wyłączone przez `prefers-reduced-motion`.
- Pętla animuje linię przepływu i aktywne węzły. W trybie ograniczonego ruchu pokazuje stan statyczny, a wideo jest zastąpione obrazem.

## Responsywność

- Testowane szerokości: 360, 390, 768, 1024 i 1440 px.
- Desktop: hero 58/42, historia 44/56, pętla z kartami po bokach, case study 42/58.
- Mobile: portret nad tekstem hero; pętla jako pionowa oś; dowody pod treścią; parametry 2×2; trzy kroki i FAQ w jednej kolumnie.
- Tekst mobilny ma minimum 17 px, CTA minimum 52 px wysokości.
- Brak poziomego przewijania, obciętych treści i nakładania sticky headera.

## Dostępność i wydajność

- Semantyczny HTML5, jeden H1, poprawna hierarchia nagłówków.
- Widoczny focus i pełna obsługa klawiatury.
- Kontrast WCAG AA.
- Dekoracyjne SVG mają `aria-hidden="true"`.
- Obrazy poza hero mają lazy loading, jawne wymiary i zoptymalizowane warianty WebP.
- Brak frameworka i ciężkich bibliotek.
- Wideo: autoplay, muted, loop, playsinline, preload metadata, obraz poster i brak kontrolek.
- Cele: Lighthouse Performance ≥90 i Accessibility ≥95 na lokalnej wersji produkcyjnej.

## Braki i bezpieczne zachowanie

- Brak adresu polityki prywatności: link jest ukryty, a brak zapisany w WORKLOG.
- Brak prawdziwego cytatu Kamila: komponent cytatu nie jest renderowany.
- E-mail w stopce: `pawel.kulpan123@gmail.com`.
- Rok: 2026.

## Kryterium ukończenia

Strona jest ukończona dopiero po automatycznych testach struktury i interakcji, kontroli konsoli, screenshotach pięciu szerokości, teście klawiatury, weryfikacji reduced motion i świeżym raporcie Lighthouse.
