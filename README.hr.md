# URME — planinarski vodič Aluniș–Colți (Buzăuske planine)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.4.3 · **Zadnje ažuriranje:** 22. 11. 2026.

**Status:** stabilna · **Offline:** potpuna

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Offline vodič u jednoj HTML datoteci za kružnu turu s polazištem u Aluniș Retreatu: šuma, ljekovito bilje, jantar, fosili i stjenoviti kompleks Aluniș. Informativan i neslužben.

**Aplikacija online:** https://chiuta.github.io/URME/

![Snimka zaslona](screenshot.en.png)

## Što je to

URME („Dan u slojevima planine“) je vodič za čitanje, a ne navigacijska aplikacija. Opisuje krug od oko 11 km (procjena, nije mjereno GPS-om) i 5–6 sati, s tematskim stajalištima: šuma i njezina stvorenja, ljekovito bilje, jantar iz Colțija, fosili i reljef, Stjenovita crkva u Alunișu i odjeljak o noćnom nebu. Stranica počinje okvirom o sigurnosti, a završava odjeljkom „Practic“ (Praktične informacije: sažetak, kontakti koje je objavio organizator, izvori).

## Značajke

Provjereno u kodu:
- Vidljiv okvir „Siguranță în munte“ (Sigurnost u planini): vrijeme, oprema, 112, bez jamstava o označenosti/stanju staze, ograničenja karte i GPS-a.
- **Terenski vodič (2.0)**: označite na licu mjesta vlastite točke rute (položaj se čita tek kad pritisnete gumb), povežite svaku s karticom, a neobavezni GPS vodič najavljuje i otvara karticu kad ste u krugu od 25/50/100 m; ručni način „Sljedeće stajalište“ radi bez GPS-a. Nema unaprijed zadanih koordinata, ništa ne napušta telefon.
- Vlastita shematska SVG karta kruga (bez vanjskih pločica karte), s legendom; na uskom zaslonu pomiče se u stranu.
- Sklopivi odjeljak „In English — safety and essentials for visitors“ (Na engleskom — sigurnost i osnovno za posjetitelje; ispod okvira o sigurnosti, `lang="en"`): vjeran prijevod okvira „Siguranță în munte“, osnovnih podataka (udaljenost, trajanje, težina, sezona) i popisa „Ce iei cu tine“ (Što ponijeti sa sobom), bez novih informacija; ostatak stranice ostaje na rumunjskom.
- Popis opreme s kvačicama i brojačem („X od 9 spremno“); kvačice se sada pamte u pregledniku (vidi „Nove značajke“). Gumb „Copiază ce îmi mai trebuie“ (Kopiraj što mi još treba) kopira u međuspremnik samo neoznačene stavke.
- Planer dana (odjeljak „Pornire“): za datum i vrijeme polaska lokalno izračunava izlazak sunca, zalazak sunca i građanski sumrak (područje Colți, otprilike 45,38° S, 26,40° I, prema Wikipediji, pristupljeno 11. listopada 2026.), po rumunjskom vremenu (uz promjenu ljetnog/zimskog vremena), najkasniji preporučeni polazak (6 h staze + 1 h pričuve) i razliku do zalaska sunca za procjenu vodiča od 5–6 h; upozorava ako bi povratak bio nakon zalaska sunca. Pojednostavljen astronomski algoritam, 11. listopada 2026. provjeren prema javnom kalkulatoru za Buzău (razlike od nekoliko minuta, objašnjive lokacijom); ne uzima u obzir reljef.
- Navigacija po odjeljcima s isticanjem trenutnog odjeljka; prekidač dan/noć (pri otvaranju prati postavku sustava); stil za ispis.
- Sklopivi odjeljci (povijest rudnika, „Alte urme din jur“ (Ostali tragovi u okolici), „De ce se numește URME“ (Zašto se zove URME)).

## Nove značajke (1.1.0)

- **Zvjezdana karta** (odjeljak „Noaptea“ (Noć)): odabirete datum i vrijeme (rumunjsko vrijeme, uz promjenu ljetnog/zimskog vremena), a aplikacija crta nebo iznad područja Colți–Aluniș (otprilike 45,38° S, 26,40° I): zvijezde do magnitude 5 (1627 iz kataloga Hipparcos), likove zviježđa i rumunjska imena, Sunce, Mjesec (s ucrtanom mijenom) i planete od Merkura do Saturna. Ispod karte pojavljuje se tablica s visinom i azimutom tijela, mijenom Mjeseca, njegovim izlaskom i zalaskom te oznakom „tamno nebo“ (Sunce ispod −18° i Mjesec ispod horizonta). Izračun se obavlja lokalno, s efemeridama iz `fff-kit` (izmjerene pogreške: manje od 3″ za Sunce, Mjesec i planete u odnosu na JPL DE421/423; vidi `fff-kit/docs/ephem.md`).
  - **Ograničenja:** ne crta Mliječnu stazu, oblake, svjetlosno onečišćenje ni reljef (planina podiže stvarni horizont); nedostaju zvijezde slabije od magnitude 5 te planeti Uran i Neptun (nisu vidljivi golim okom). Karta služi za planiranje, a ne za sigurnost.
- **Popis opreme se pamti** između posjeta (`localStorage`, ključ `urme.gear`), kao i kvačice „Figuri“ (Likovi) i „Nume“ (Imena) na zvjezdanoj karti (`urme.sky`). Sigurnosnu kopiju `.fff.json` možete napraviti iz prozora „Transparență“ (Transparentnost; pritisnite verziju u podnožju).
- **Ispisani terenski list** (odjeljak „Pornire“, gumb „Tipărește fișa de teren“ (Ispiši terenski list)): stranica sa sigurnošću, 112, satima dnevne svjetlosti iz planera, popisom opreme s vašim kvačicama i QR kodom (generiranim lokalno) prema objavljenom vodiču. Bez JavaScripta ili bez QR modula list nedostaje / pojavljuje se bez koda.
- **Transparentnost** (pritiskom na verziju u podnožju): mreža (0 vanjskih zahtjeva), pohranjeni ključevi, datoteka sa SHA-256.

Sučelje ima 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU); dugi tekst vodiča ostaje na rumunjskom, a prijevodi osim rumunjskog automatski su i nisu provjereni od izvornih govornika.

## Komplet „fff-kit“

Moduli umetnuti u `index.html`: `core`, `label`, `bundle`, `qr`, `ephem`, `ephem-stars` (ukupno oko 455 kB povrh vodiča). Bez njih vodič ostaje potpuno funkcionalan (testirano): zvjezdana karta se ne prikazuje. Podaci i licencije zvjezdanog kataloga: `fff-kit/THIRD-PARTY.md` (Hipparcos/ESA, d3-celestial BSD-3-Clause, hipparcos-catalog MIT). `app.json` opisuje mrežu, dopuštenja i SHA-256.

## Testovi

`node tests/fff-r8.test.mjs` (Playwright, mreža blokirana; 69 provjera): uštap 26. listopada 2026. i mlađak 2. kolovoza 2027., Sunce pri zalasku u planeru (neovisni NOAA algoritam) na četiri datuma, Sjevernjača na visini ≈ zemljopisna širina, ljetna/zimska vremenska zona, trajnost kvačica, paket `.fff.json`, list i način ispisa (PDF od jedne stranice), axe-core 0 povreda (svijetla i tamna tema, 360 px, dijalog), bez kompleta.

## Korisnički vodič

1. Pročitajte okvir „Siguranță în munte“ prije planiranja ture.
2. Prođite kroz „Pornire“ (što ponijeti, pravila, sezone) i označite popis opreme.
3. Pogledajte „Hartă“ (Karta) radi redoslijeda stajališta; nemojte je koristiti za navigaciju.
4. Pročitajte etape (Plante, Chihlimbar, Fosile, Aluniș, Noaptea) redoslijedom koji želite, iz navigacijske trake.
5. U „Practic“ nalaze se sažetak i kontaktni podaci koje je objavio organizator (provjerite ih izravno).
6. Stranicu možete ispisati; prekidač dan/noć je u gornjem desnom kutu.

## Privatnost i mreža

- **Pohrana:** samo `localStorage`, lokalno u pregledniku: `urme.gear` (kvačice popisa opreme) i `urme.sky` (dvije postavke zvjezdane karte). Ne koristi `sessionStorage`, IndexedDB ni kolačiće; podatke možete izbrisati iz „Transparență“.
- **Mreža:** ne šalje nikakve mrežne zahtjeve (nema `fetch`, skripti, fontova, slika ni vanjskih karata). CSP na stranici blokira vanjske veze. Vanjske poveznice (`tabara.asfan.online` i službeni izvori navedeni u nastavku) otvaraju se samo ako kliknete na njih; sama aplikacija ne šalje zahtjev prema njima.
- **Dopuštenja:** ne traži nikakva dopuštenja (ne koristi geolokaciju, kameru ni mikrofon). Aplikacija ne prati vaš položaj.
- Nema računa, telemetrije ni analitike prometa.

## Ograničenja i upozorenja

- Informativan, **neslužben** vodič; ne jamči da je staza označena, otvorena ili prohodna i ne zamjenjuje topografsku kartu, lokalnog vodiča ni Gorsku službu spašavanja (Salvamont). U hitnom slučaju: **112**.
- Shematska karta; udaljenosti, trajanja i nadmorske visine (~500–650 m) okvirni su i autor ih nije mjerio GPS-om.
- Ljekovito bilje predstavljeno je prema narodnoj tradiciji, u obrazovne svrhe; **nije liječnički savjet**. Ne konzumirajte biljke ni gljive koje ne možete sa sigurnošću prepoznati; za svaku terapijsku uporabu pitajte liječnika ili ljekarnika.
- Područje između Colțija i Alunișa uključuje zaštićeno prirodno područje; unutar njega zabranjeno je vaditi jantar ili fosile.
- Neki povijesni podaci (godine crkve, dimenzije, rudnik jantara, darovnica iz 1578.) potječu iz predaje ili lokalnih izvora i razlikuju se među izvorima; u tekstu su označeni kao neprovjereni.
- Kontaktni podaci, raspored i naknade organizatora (Centrul de Artă Aluniș) su oni koje je objavio organizator i mogu biti zastarjeli. Vodič nije izradio organizator.
- Odjeljak o kampu ASFAN odražava gledište organizatora; neidentificirane zračno-svemirske pojave nemaju potvrđeno znanstveno objašnjenje.

## Pokretanje lokalno / offline

Preuzmite `index.html` i otvorite ga u pregledniku; radi bez interneta.

## GPX izvoz vlastitih točaka

U „Field guide“ (Terenski vodič) gumb **Export GPX** preuzima GPX 1.1 datoteku izrađenu **isključivo od vlastitih podataka aplikacije: točaka koje ste sami označili** (od 2.2.0 neobavezno i rute koju ste snimili; vidi u nastavku) (GPS položaj čita se na zahtjev). Svaka točka s položajem postaje `<wpt>` (naziv = vaša oznaka ili naslov kartice; opis = povezana kartica, radijus približavanja, točnost GPS-a, „posjećeno“), a točke, redoslijedom označavanja, čine i rutu `<rte>`. Točke bez položaja ne izvoze se; nema unaprijed zadanih koordinata ni „službene“ staze. Datoteka nije snimljeni trag (`<trk>`) i **ne jamči** sigurnu ni označenu rutu. Generira se lokalno; ništa se ne šalje.

## Službene karte i izvori (provjerene poveznice)

Odjeljak „Practic“ sadrži poveznice na službene izvore, **provjerene na webu 27. listopada 2026.** (stranice su se otvorile i sadrže opisani sadržaj; ne možemo jamčiti da će ostati iste):

- [Geopark UNESCO Ținutul Buzăului — Karte i knjige](https://tinutulbuzaului.org/harti-si-carti/): besplatne PDF karte i vodiči, uključujući vodič o stjenovitim naseljima;
- [Županijsko vijeće Buzău — Stjenoviti ostaci](https://cjbuzau.ro/vestigiile-rupestre/): službena prezentacija stjenovitih ostataka, uključujući Aluniș;
- Salvamont România (A.N.S.M.R.): [karta službi](https://www.salvamontromania.ro/harta-salvamont.php), [teritorijalna raspodjela](https://www.salvamontromania.ro/module.php?node=repartitie_teritoriala) i [aplikacija Salvamont](https://www.salvamontromania.ro/aplicatia-salvamont.php) (SOS poziv s vašim položajem, samo za telefonske brojeve registrirane u Rumunjskoj).

**Sigurnosna napomena:** pri provjeri 27. listopada 2026. popis županija u „Repartiție teritorială“ nije uključivao službu Salvamont za županiju Buzău, a lokalni tisak ([Puterea.ro, 13. 1. 2024.](https://www.puterea.ro/?p=306423)) izvijestio je da nije osnovana. Ne pretpostavljajte da je lokalni tim u blizini; u hitnom slučaju nazovite **112**. **Nismo pronašli službenu kartu označenih staza** za područje Colți–Aluniș na koju bi se moglo uputiti; vodič ostaje neslužben, a njegova karta shematska.

## Prijeđena ruta u GPX-u (neobavezno, 2.2.0)

U terenskom vodiču: potvrdni okvir **„Also record the route walked (memory only)“** (Snimaj i prijeđenu rutu, samo u memoriji), prema zadanim postavkama isključen. Dok je GPS vodič uključen, položaji se drže samo na stranici (ne u localStorageu; gube se pri zatvaranju ili pri „Delete all points“), do 3000 točaka, uz zanemarivanje određivanja položaja manje točnih od 100 m i točaka bližih od 8 m jedna drugoj. „Export GPX“ zatim dodaje `<trk>` (s UTC vremenom za svaku točku) nakon `<rte>`; bez snimanja GPX je onaj iz verzije 2.1. Testirano sa **simuliranim** GPS položajima (`tests/track-v22.test.mjs`), a ne na terenu. Nove oznake fr/it/es/pt/de/hu strojni su prijevodi.

**Nepromijenjeno:** ne postoji službena karta označenih staza Colți–Aluniș na koju bi se moglo uputiti. Pretraga 27. listopada 2026. pronašla je samo list „Aluniș – Poiana Cozanei“ (muntii-nostri.ro, crvena traka, 2,5 km), drugu rutu s nepotvrđenim statusom izdavača, pa nije dodan.

## Povijest / Popis promjena

### 2.2.0 — 2026-10-27
- Neobavezna prijeđena ruta (samo u memoriji) izvezena kao `<trk>` u GPX-u.

- **2.1.0 — 2026-10-27:** **GPX** izvoz točaka koje je označio korisnik (Terenski vodič); odjeljak „Službene karte i izvori“ s 5 poveznica provjerenih na webu (Geopark Ținutul Buzăului, Županijsko vijeće Buzău, Salvamont România) i sigurnosna napomena o 112; retci Status/Offline; CHANGELOG.md (prethodna: v2.0.0).

### 1.2.6 — 2026-10-23
- Planer dana: vrijeme povratka nakon ponoći sada se prikazuje kao važeće vrijeme na satu (npr. 01:00) umjesto 25:00–26:00 ili 28:30; upozorenje „nakon zalaska sunca“ nepromijenjeno.
- Na dodirnim zaslonima (`pointer: coarse`) mali gumbi i polja za datum/vrijeme imaju dodirnu površinu od 44 px.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: dodirne površine i najmanja veličina teksta; ispravljene dodirne površine/tekst

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracija, zaštita od clickjackinga.

### 1.2.2 — 2026-10-22
- Mobilno: tekst je najmanje 12 px, a gumbi i polja imaju veće dodirne površine na uskim zaslonima.

### 14. listopada 2026. (v1.1.0)
- Novo: zvjezdana karta s lokalnim efemeridama, spremljen popis opreme, ispisani terenski list s QR-om, prozor „Transparență“ (fff-kit: core, label, bundle, qr, ephem, ephem-stars); `tests/fff-r8.test.mjs`. CSP: hash skripte ponovno izračunat, bez drugih promjena.

### 12. listopada 2026. (v1.0.0)
- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026. (treći unos)
- Sažetak na engleskom (sigurnost, osnovni podaci, oprema) za posjetitelje koji ne čitaju rumunjski; axe 0 povreda s otvorenim odjeljkom, u svijetloj i tamnoj temi, pri 1280 i 360 px.

### 11. listopada 2026. (drugi unos)
- Planer dana (izlazak/zalazak sunca/građanski sumrak, najkasniji polazak, razlika do zalaska sunca) i gumb „Copiază ce îmi mai trebuie“ za popis opreme.
- Ispravljen rezervni tekst „0 din 7 pregătite“ (0 od 7 spremno) (popis ima 9 stavki).

### 11. listopada 2026.
- Raspored i naknada organizatora (Centrul de Artă Aluniș) sada u aplikaciji nose napomenu da se 11. listopada 2026. nisu mogli ponovno provjeriti i da je navedena sezona (do 1. listopada) završila.
- Provjera: axe 0 povreda, bez vodoravnog preljeva pri 360 px.

## Licencija

MIT — vidi datoteku `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak na engleskom

URME je jednodatotečni, offline planinarski vodič na rumunjskom jeziku za kružnu rutu od ~11 km kod Alunișa i Colțija (Buzăuske planine, Rumunjska): šuma, ljekovito bilje, jantar, fosili i stjenovita crkva u Alunișu. Informativan je i neslužben, ima istaknuto sigurnosno upozorenje, koristi shematsku SVG kartu (ne za navigaciju), ne koristi GPS i ne šalje nikakve mrežne zahtjeve; od 1.1.0 u localStorageu pohranjuje samo kvačice popisa opreme i dvije postavke zvjezdane karte. Uključuje lokalni planer dnevnog svjetla (izlazak/zalazak sunca za područje Colți) i gumb za kopiranje nedostajuće opreme. Licenciran pod MIT-om.

Novo u 1.1.0: offline zvjezdana karta za područje Colți–Aluniș (zvijezde do magnitude 5, likovi zviježđa, Sunce, Mjesec s mijenom, planeti od Merkura do Saturna; lokalne efemeride), trajni popis opreme, ispisivi terenski list od jedne stranice s QR kodom prema objavljenom vodiču i dijalog „Transparentnost“. Sučelje samo na rumunjskom; nije alat za navigaciju.
