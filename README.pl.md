# URME — Przewodnik turystyczny Aluniș–Colți (Góry Buzău)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.4.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna · **Offline:** pełny

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Przewodnik offline w jednym pliku HTML po pętli turystycznej zaczynającej się w Aluniș Retreat: las, rośliny lecznicze, bursztyn, skamieniałości i skalny zespół Aluniș. Informacyjny i nieoficjalny.

**Aplikacja online:** https://chiuta.github.io/URME/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

URME („Dzień w warstwach góry”) to przewodnik do czytania, a nie aplikacja nawigacyjna. Opisuje pętlę o długości około 11 km (szacunek, niemierzony GPS-em) i 5–6 godzin, z tematycznymi przystankami: las i jego mieszkańcy, rośliny lecznicze, bursztyn z Colți, skamieniałości i rzeźba terenu, Skalny Kościół w Aluniș oraz część o nocnym niebie. Strona zaczyna się ramką z zasadami bezpieczeństwa, a kończy sekcją „Practic” (Informacje praktyczne) (podsumowanie, kontakty opublikowane przez organizatora, źródła).

## Funkcje

Sprawdzone w kodzie:
- Widoczna ramka „Siguranță în munte” (Bezpieczeństwo w górach): pogoda, wyposażenie, 112, brak gwarancji co do oznakowania/stanu szlaku, ograniczenia mapy i GPS-a.
- **Przewodnik terenowy (2.0)**: własne punkty trasy zaznaczasz na miejscu (pozycja jest odczytywana tylko po naciśnięciu przycisku), łączysz każdy z kartą, a opcjonalny przewodnik GPS ogłasza i otwiera kartę, gdy jesteś w promieniu 25/50/100 m; ręczny tryb „Następny przystanek” działa bez GPS-a. Brak predefiniowanych współrzędnych, nic nie opuszcza telefonu.
- Własna schematyczna mapa SVG pętli (bez zewnętrznych kafelków map) z legendą; na wąskim ekranie przewija się na boki.
- Zwijana sekcja „In English — safety and essentials for visitors” (pod ramką bezpieczeństwa, `lang="en"`): wierne tłumaczenie ramki „Siguranță în munte”, podstawowych danych (dystans, czas trwania, trudność, sezon) i listy „Ce iei cu tine” (Co zabrać ze sobą), bez nowych informacji; reszta strony pozostaje po rumuńsku.
- Lista wyposażenia z odhaczaniem i licznikiem („X z 9 gotowych”); odhaczenia są teraz zapamiętywane w przeglądarce (zob. „Nowe funkcje”). Przycisk „Copiază ce îmi mai trebuie” (Skopiuj to, czego jeszcze potrzebuję) kopiuje do schowka tylko nieodhaczone pozycje.
- Planer dnia (sekcja „Pornire”): dla daty i godziny wyjścia oblicza lokalnie wschód słońca, zachód słońca i zmierzch cywilny (okolice Colți, ok. 45,38° N, 26,40° E, według Wikipedii, dostęp 11 października 2026), w czasie rumuńskim (ze zmianą czasu letniego/zimowego), najpóźniejszą zalecaną godzinę wyjścia (6 h szlaku + 1 h zapasu) oraz margines przed zachodem słońca dla szacunku przewodnika wynoszącego 5–6 h; ostrzega, jeśli powrót nastąpiłby po zachodzie słońca. Uproszczony algorytm astronomiczny, sprawdzony 11 października 2026 w publicznym kalkulatorze dla Buzău (różnice kilku minut, dające się wyjaśnić położeniem); nie uwzględnia rzeźby terenu.
- Nawigacja po sekcjach z wyróżnieniem bieżącej sekcji; przełącznik dzień/noc (przy otwarciu zgodny z ustawieniem systemu); styl do druku.
- Zwijane sekcje (historia kopalni, „Alte urme din jur” (Inne ślady w okolicy), „De ce se numește URME” (Dlaczego nazywa się URME)).

## Nowe funkcje (1.1.0)

- **Mapa nieba** (sekcja „Noaptea” (Noc)): wybierasz datę i godzinę (czas rumuński, ze zmianą czasu letniego/zimowego), a aplikacja rysuje niebo nad okolicą Colți–Aluniș (ok. 45,38° N, 26,40° E): gwiazdy do wielkości gwiazdowej 5 (1627 z katalogu Hipparcos), figury gwiazdozbiorów i rumuńskie nazwy, Słońce, Księżyc (z narysowaną fazą) oraz planety Merkury–Saturn. Pod mapą pojawia się tabela z wysokością i azymutem ciał, fazą Księżyca, jego wschodem i zachodem oraz wskazaniem „ciemne niebo” (Słońce poniżej −18° i Księżyc poniżej horyzontu). Obliczenia są wykonywane lokalnie, z efemerydami z `fff-kit` (zmierzone błędy: poniżej 3″ dla Słońca, Księżyca i planet względem JPL DE421/423; zob. `fff-kit/docs/ephem.md`).
  - **Ograniczenia:** nie rysuje Drogi Mlecznej, chmur, zanieczyszczenia światłem ani rzeźby terenu (góra podnosi rzeczywisty horyzont); brakuje gwiazd słabszych niż wielkość 5 oraz planet Uran i Neptun (niewidocznych gołym okiem). Mapa służy do planowania, a nie do zapewnienia bezpieczeństwa.
- **Lista wyposażenia jest zapamiętywana** między wizytami (`localStorage`, klucz `urme.gear`), podobnie jak odhaczenia „Figuri” (Figury) i „Nume” (Nazwy) mapy nieba (`urme.sky`). Kopię zapasową `.fff.json` możesz utworzyć w oknie „Transparență” (Przejrzystość) (naciśnij wersję w stopce).
- **Drukowana karta terenowa** (sekcja „Pornire”, przycisk „Tipărește fișa de teren” (Wydrukuj kartę terenową)): strona z zasadami bezpieczeństwa, 112, godzinami dnia z planera, listą wyposażenia z twoimi odhaczeniami i kodem QR (generowanym lokalnie) do opublikowanego przewodnika. Bez JavaScriptu lub bez modułu QR karta nie jest dostępna / pojawia się bez kodu.
- **Przejrzystość** (po naciśnięciu wersji w stopce): sieć (0 żądań zewnętrznych), zapisane klucze, plik z SHA-256.

Interfejs ma 8 języków (RO, EN, FR, IT, ES, PT, DE, HU); długi tekst przewodnika pozostaje po rumuńsku, a tłumaczenia inne niż rumuńskie są automatyczne i niezweryfikowane przez native speakerów.

## Zestaw „fff-kit”

Moduły wklejone do `index.html`: `core`, `label`, `bundle`, `qr`, `ephem`, `ephem-stars` (łącznie ok. 455 kB ponad sam przewodnik). Bez nich przewodnik pozostaje w pełni funkcjonalny (przetestowano): mapa nieba się nie pojawia. Dane i licencje katalogu gwiazd: `fff-kit/THIRD-PARTY.md` (Hipparcos/ESA, d3-celestial BSD-3-Clause, hipparcos-catalog MIT). `app.json` opisuje sieć, uprawnienia i SHA-256.

## Testy

`node tests/fff-r8.test.mjs` (Playwright, sieć zablokowana; 69 kontroli): pełnia Księżyca 26 października 2026 i nów 2 sierpnia 2027, Słońce o zachodzie w planerze (niezależny algorytm NOAA) w czterech datach, Gwiazda Polarna na wysokości ≈ szerokość geograficzna, strefa czasu letniego/zimowego, trwałość odhaczeń, pakiet `.fff.json`, karta i tryb druku (jednostronicowy PDF), axe-core 0 naruszeń (jasny i ciemny motyw, 360 px, okno dialogowe), bez zestawu.

## Instrukcja użytkownika

1. Przeczytaj ramkę „Siguranță în munte” przed zaplanowaniem wycieczki.
2. Przejrzyj „Pornire” (co zabrać, zasady, sezony) i odhacz listę wyposażenia.
3. Sprawdź w „Hartă” (Mapa) kolejność przystanków; nie używaj jej do nawigacji.
4. Czytaj etapy (Plante, Chihlimbar, Fosile, Aluniș, Noaptea) w wybranej kolejności, z paska nawigacji.
5. W „Practic” znajdziesz podsumowanie i dane kontaktowe opublikowane przez organizatora (sprawdź je bezpośrednio).
6. Możesz wydrukować stronę; przełącznik dzień/noc znajduje się w prawym górnym rogu.

## Prywatność i sieć

- **Pamięć:** tylko `localStorage`, lokalnie w przeglądarce: `urme.gear` (odhaczenia listy wyposażenia) i `urme.sky` (dwie preferencje mapy nieba). Nie używa `sessionStorage`, IndexedDB ani ciasteczek; dane możesz usunąć w oknie „Transparență”.
- **Sieć:** nie wykonuje żadnych żądań sieciowych (żadnych `fetch`, skryptów, czcionek, obrazów ani zewnętrznych map). CSP na stronie blokuje połączenia zewnętrzne. Linki zewnętrzne (`tabara.asfan.online` i oficjalne źródła wymienione poniżej) otwierają się tylko po kliknięciu; sama aplikacja nie wysyła do nich żadnych żądań.
- **Uprawnienia:** nie prosi o żadne uprawnienia (nie używa geolokalizacji, kamery ani mikrofonu). Aplikacja nie śledzi twojej pozycji.
- Nie ma konta, telemetrii ani analityki ruchu.

## Ograniczenia i ostrzeżenia

- Przewodnik informacyjny, **nieoficjalny**; nie gwarantuje, że szlak jest oznakowany, otwarty ani możliwy do przejścia, i nie zastępuje mapy topograficznej, lokalnego przewodnika ani służby ratownictwa górskiego (Salvamont). W razie nagłego wypadku: **112**.
- Mapa schematyczna; odległości, czasy trwania i wysokości (~500–650 m) są orientacyjne i nie były mierzone przez autora GPS-em.
- Rośliny lecznicze są przedstawione na podstawie tradycji ludowej, w celach edukacyjnych; **nie stanowią porady medycznej**. Nie spożywaj roślin ani grzybów, których nie potrafisz zidentyfikować z pewnością; w sprawie jakiegokolwiek zastosowania terapeutycznego zapytaj lekarza lub farmaceutę.
- Obszar między Colți a Aluniș obejmuje chroniony obszar przyrodniczy; wewnątrz niego zabronione jest wydobywanie bursztynu i skamieniałości.
- Niektóre dane historyczne (lata kościoła, wymiary, kopalnia bursztynu, darowizna z 1578 r.) pochodzą z tradycji lub źródeł lokalnych i różnią się między źródłami; w tekście są oznaczone jako niezweryfikowane.
- Dane kontaktowe, harmonogram i opłaty organizatora (Centrul de Artă Aluniș) są tymi, które opublikował organizator, i mogą być nieaktualne. Przewodnik nie został stworzony przez organizatora.
- Sekcja o obozie ASFAN odzwierciedla perspektywę organizatorów; niezidentyfikowane zjawiska lotnicze i kosmiczne nie mają potwierdzonego wyjaśnienia naukowego.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; działa bez internetu.

## Eksport GPX własnych punktów

W „Field guide” (Przewodnik terenowy) przycisk **Export GPX** pobiera plik GPX 1.1 zbudowany **wyłącznie z własnych danych aplikacji: punktów, które sam zaznaczyłeś** (od wersji 2.2.0 opcjonalnie także zarejestrowanej trasy; zob. poniżej) (pozycja GPS odczytywana na żądanie). Każdy punkt z pozycją staje się `<wpt>` (nazwa = twoja etykieta lub tytuł karty; opis = połączona karta, promień zbliżenia, dokładność GPS, „odwiedzony”), a punkty, w kolejności zaznaczania, tworzą także trasę `<rte>`. Punkty bez pozycji nie są eksportowane; nie ma predefiniowanych współrzędnych ani „oficjalnego” szlaku. Plik nie jest zarejestrowanym śladem (`<trk>`) i **nie gwarantuje** bezpiecznej ani oznakowanej trasy. Jest generowany lokalnie; nic nie jest wysyłane.

## Oficjalne mapy i źródła (zweryfikowane linki)

Sekcja „Practic” zawiera linki do oficjalnych źródeł, **sprawdzonych w sieci 27 października 2026** (strony się otworzyły i zawierają opisaną treść; nie możemy zagwarantować, że pozostaną takie same):

- [Geopark UNESCO Țara Buzăului — Mapy i książki](https://tinutulbuzaului.org/harti-si-carti/): bezpłatne mapy i przewodniki w PDF, w tym przewodnik po osadach skalnych;
- [Rada Powiatu Buzău — Skalne pozostałości](https://cjbuzau.ro/vestigiile-rupestre/): oficjalna prezentacja skalnych pozostałości, w tym Aluniș;
- Salvamont România (A.N.S.M.R.): [mapa służb](https://www.salvamontromania.ro/harta-salvamont.php), [podział terytorialny](https://www.salvamontromania.ro/module.php?node=repartitie_teritoriala) i [aplikacja Salvamont](https://www.salvamontromania.ro/aplicatia-salvamont.php) (alarm SOS z twoją pozycją, tylko dla numerów telefonów zarejestrowanych w Rumunii).

**Uwaga dotycząca bezpieczeństwa:** podczas sprawdzania 27 października 2026 lista powiatów w „Repartiție teritorială” nie zawierała służby Salvamont dla powiatu Buzău, a lokalna prasa ([Puterea.ro, 13 stycznia 2024](https://www.puterea.ro/?p=306423)) podała, że nie została utworzona. Nie zakładaj, że w pobliżu jest lokalny zespół; w razie nagłego wypadku dzwoń pod **112**. **Nie znaleźliśmy oficjalnej mapy oznakowanych szlaków** dla okolicy Colți–Aluniș, którą można by podlinkować; przewodnik pozostaje nieoficjalny, a jego mapa schematyczna.

## Przebyta trasa w GPX (opcjonalnie, 2.2.0)

W przewodniku terenowym: pole wyboru **„Also record the route walked (memory only)”** (Rejestruj także przebytą trasę (tylko w pamięci)), domyślnie wyłączone. Gdy przewodnik GPS jest włączony, pozycje są przechowywane wyłącznie na stronie (nie w localStorage; znikają po zamknięciu lub po „Delete all points”), do 3000 punktów, z pominięciem odczytów mniej dokładnych niż 100 m oraz punktów położonych bliżej niż 8 m od siebie. „Export GPX” dodaje wtedy `<trk>` (z czasem UTC dla każdego punktu) po `<rte>`; bez rejestracji GPX jest taki jak w wersji 2.1. Przetestowano na **symulowanych** pozycjach GPS (`tests/track-v22.test.mjs`), nie w terenie. Nowe etykiety fr/it/es/pt/de/hu to tłumaczenia maszynowe.

**Bez zmian:** nie ma oficjalnej mapy oznakowanych szlaków Colți–Aluniș, którą można by podlinkować. Wyszukiwanie z 27 października 2026 znalazło tylko kartę „Aluniș – Poiana Cozanei” (muntii-nostri.ro, czerwony pas, 2,5 km), czyli inną trasę o niepotwierdzonym statusie wydawcy, więc nie została dodana.

## Historia / Dziennik zmian

### 2.2.0 — 2026-10-27
- Opcjonalna przebyta trasa (tylko w pamięci) eksportowana jako `<trk>` w GPX.

- **2.1.0 — 2026-10-27:** eksport **GPX** punktów zaznaczonych przez użytkownika (Przewodnik terenowy); sekcja „Oficjalne mapy i źródła” z 5 linkami zweryfikowanymi w sieci (Geopark Țara Buzăului, Rada Powiatu Buzău, Salvamont România) oraz uwagą o bezpieczeństwie dotyczącą 112; wiersze Status/Offline; CHANGELOG.md (poprzednia: v2.0.0).

### 1.2.6 — 2026-10-23
- Planer dnia: godzina powrotu po północy jest teraz wyświetlana jako prawidłowa godzina zegarowa (np. 01:00) zamiast 25:00–26:00 lub 28:30; ostrzeżenie „po zachodzie słońca” bez zmian.
- Na ekranach dotykowych (`pointer: coarse`) małe przyciski oraz pola daty/godziny mają obszar dotyku 44 px.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: obszary dotyku i minimalny rozmiar tekstu; poprawiono obszary dotyku/tekst

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem.

### 1.2.2 — 2026-10-22
- Mobilnie: tekst ma co najmniej 12 px, a przyciski i pola mają większe obszary dotyku na wąskich ekranach.

### 14 października 2026 (v1.1.0)
- Nowe: mapa nieba z lokalnymi efemerydami, zapisana lista wyposażenia, drukowana karta terenowa z QR, okno „Transparență” (fff-kit: core, label, bundle, qr, ephem, ephem-stars); `tests/fff-r8.test.mjs`. CSP: przeliczono skrót skryptu, bez innych zmian.

### 12 października 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji

### 11 października 2026 (trzeci wpis)
- Streszczenie angielskie (bezpieczeństwo, dane podstawowe, wyposażenie) dla odwiedzających, którzy nie czytają po rumuńsku; axe 0 naruszeń przy otwartej sekcji, w jasnym i ciemnym motywie, przy 1280 i 360 px.

### 11 października 2026 (drugi wpis)
- Planer dnia (wschód/zachód słońca/zmierzch cywilny, najpóźniejsze wyjście, margines przed zachodem słońca) i przycisk „Copiază ce îmi mai trebuie” dla listy wyposażenia.
- Poprawiono tekst zastępczy „0 din 7 pregătite” (0 z 7 gotowych) (lista ma 9 pozycji).

### 11 października 2026
- Harmonogram i opłata organizatora (Centrul de Artă Aluniș) mają teraz w aplikacji adnotację, że nie można było ich ponownie sprawdzić 11 października 2026 i że wskazany sezon (do 1 października) się zakończył.
- Weryfikacja: axe 0 naruszeń, brak poziomego przepełnienia przy 360 px.

## Licencja

MIT — zob. plik `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## English summary

URME to jednoplikowy, działający offline, rumuńskojęzyczny przewodnik turystyczny po pętli o długości ~11 km w pobliżu Aluniș i Colți (Góry Buzău, Rumunia): las, rośliny lecznicze, bursztyn, skamieniałości i skalny kościół w Aluniș. Jest informacyjny i nieoficjalny, ma wyraźne ostrzeżenie dotyczące bezpieczeństwa, używa schematycznej mapy SVG (nie do nawigacji), nie korzysta z GPS-a i nie wykonuje żadnych żądań sieciowych; od wersji 1.1.0 zapisuje w localStorage tylko odhaczenia listy wyposażenia i dwie preferencje mapy nieba. Zawiera lokalny planer światła dziennego (wschód/zachód słońca dla okolicy Colți) i przycisk kopiowania brakującego wyposażenia. Licencja MIT.

Nowe w 1.1.0: mapa nieba offline dla okolicy Colți–Aluniș (gwiazdy do wielkości 5, figury gwiazdozbiorów, Słońce, Księżyc z fazą, planety Merkury–Saturn; lokalne efemerydy), trwała lista wyposażenia, jednostronicowa drukowana karta terenowa z kodem QR do opublikowanego przewodnika oraz okno „Przejrzystość”. Interfejs wyłącznie po rumuńsku; nie jest narzędziem nawigacyjnym.
