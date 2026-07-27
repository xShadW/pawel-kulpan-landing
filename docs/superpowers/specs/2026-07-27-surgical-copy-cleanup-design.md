# Projekt korekty chirurgicznej landing page’a

## Cel

Zaktualizować istniejący landing bez przebudowy zatwierdzonego kierunku „Decision Dossier”. Korekta ma zwiększyć czytelność nagłówków, uzupełnić fakty case study Kamila, skrócić końcówkę strony i usunąć martwy kod FAQ.

## Zakres zamrożony

Sekcja „Sedno problemu” nie podlega zmianom technicznym ani redakcyjnym. Należy zachować jej aktualny HTML, klasy, identyfikatory, SVG, responsywność, copy i logikę animacji.

Pozostałe sekcje zachowują aktualny layout, assety, kolorystykę i hierarchię.

## Typografia

- Font nagłówków: `Inter Tight`, wagi 700, 800 i 900.
- Font tekstu: `Inter`, wagi 400, 500 i 600.
- Fonty mają zostać zaimportowane zgodnie z zaakceptowanym adresem Google Fonts.
- `--font-head` wskazuje `Inter Tight`.
- `--font-body` wskazuje `Inter`.
- H1 oraz najważniejsze H2 otrzymują wagę 800 lub 900, tracking około `-0.045em` i line-height od `0.98` do `1.05`.
- Tekst główny i font monospace pozostają bez zmian.

## Copy i znaki interpunkcyjne

- Z aktywnej treści strony należy usunąć wszystkie znaki em dash i en dash.
- Zależnie od zdania zastępują je kropki, przecinki, dwukropki, nawiasy lub nowe zdania.
- Aktywne HTML, teksty dostępności, meta, podpisy i treści modala mają zwracać zero takich znaków.
- Copy należy sprawdzić pod kątem literówek i form: „Kamil”, „pierwsze wypłaty z rynku”, „łączy trading z pracą na etacie”, „współpraca 1:1” i „egzekucja własnych zasad”.

## Case study Kamila

Case study wykorzystuje wyłącznie fakty zaakceptowane przez użytkownika:

- Kamil łączy trading z pracą na etacie.
- Przed współpracą spalił 15 kont fundowanych pod rząd.
- Był to kontekst powtarzającego się problemu z egzekucją, nie element sensacyjny.
- Strategia Kamila nie była zmieniana.
- Praca dotyczyła momentu odejścia od planu, FOMO oraz interpretowania pojedynczych zysków i strat.
- W ciągu trzech miesięcy zlecił trzy pierwsze wypłaty z rynku.
- Łączna wartość wypłat przekroczyła 25 000 zł.
- Wynik został osiągnięty na fundowanym koncie 50k.
- Rezultat pozostaje indywidualnym przypadkiem i nie jest obietnicą.

Certyfikaty pozostają dowodem głównym. Grafika marketingowa pozostaje materiałem dodatkowym. Nie dodaje się cytatu Kamila ani związku przyczynowego sugerującego, że wynik wynikał wyłącznie z pracy mentalnej.

## Limit pięciu osób

Informacja o limicie występuje dokładnie dwa razy:

1. W parametrach pilotażu:
   - `5 osób`
   - `maksymalna liczba uczestników pierwszego pilotażu`
2. W kapsule końcowego CTA:
   - `PIERWSZY PILOTAŻ · MAKSYMALNIE 5 OSÓB`

Informację należy usunąć z historii i wszystkich pozostałych miejsc. Nie dodaje się licznika, liczby zajętych miejsc ani danych wymagających ręcznej aktualizacji.

## Usunięcie FAQ

Należy usunąć:

- cały blok HTML FAQ;
- cztery pytania i odpowiedzi;
- ikony akordeonu;
- funkcję inicjalizującą FAQ oraz jej eksport i wywołanie;
- wszystkie reguły CSS używane wyłącznie przez FAQ;
- testy sprawdzające działanie akordeonu.

Nie pozostawia się elementów ukrytych, pustych kontenerów ani martwego kodu.

## „Następny krok”

Blok zachowuje trzy etapy:

1. Ankieta.
2. Rozmowa kwalifikacyjna.
3. Wspólna decyzja.

Etapy mają wykorzystać całą szerokość dostępnej przestrzeni. Po FAQ nie pozostaje druga kolumna ani pusta strefa. Blok prowadzi bezpośrednio do końcowego CTA.

## Końcowe CTA

Pełny czerwony panel zostaje zastąpiony spokojną sekcją na czarnym tle:

- wyśrodkowana zawartość o maksymalnej szerokości około 760 px;
- duża ilość pustej przestrzeni;
- kapsuła z limitem pilotażu;
- nagłówek `Chcesz przegadać swój temat?`;
- cztery krótkie akapity z zaakceptowanego copy;
- jeden czerwony przycisk prowadzący do Tally;
- microcopy o długości ankiety i braku zobowiązań;
- osobna informacja o płatności i omawianiu ceny podczas rozmowy.

Sekcja nie ma pełnego czerwonego tła, dodatkowej karty, dekoracyjnej strzałki ani szarej ikony. Przycisk ma minimum 56 px wysokości, biały tekst, subtelny czerwony cień i nie przekracza szerokości ekranu.

## Cleanup i testy

Implementacja zachowuje dokładnie pięć głównych sekcji. Testy obejmują:

- szerokości 360, 390, 768, 1024 i 1440 px;
- brak poziomego scrollowania;
- poprawne łamanie H1 i H2 w Inter Tight;
- brak FAQ i martwego kodu;
- dokładnie dwa wystąpienia limitu pięciu osób;
- pojedyncze wystąpienia informacji o cenie i hipnozie;
- nowe fakty case study;
- zero znaków em dash i en dash w aktywnej treści;
- wszystkie CTA prowadzące do Tally;
- niezmieniony kontrakt HTML/SVG/animacji sekcji Sedno;
- brak błędów konsoli;
- aktualne zrzuty responsywne i ponowny audyt Lighthouse.

## Kryterium ukończenia

Strona jest gotowa, gdy cały wskazany zakres jest wdrożony bez naruszenia sekcji Sedno, końcówka strony jest krótsza i spokojniejsza, aktywny kod nie zawiera FAQ ani długich myślników, a pełny pakiet testów przechodzi bez błędów.
