# URME — ghid de drumeție Aluniș–Colți (Munții Buzăului)

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiune:** 2.4.4 · **Ultima actualizare:** 2026-11-30

**Stare:** stabil · **Offline:** complet

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Ghid offline, într-un singur fișier HTML, pentru o drumeție circulară care pornește de la Aluniș Retreat: pădure, plante de leac, chihlimbar, fosile și Ansamblul Rupestru Aluniș. Informativ și neoficial.

**Live:** https://chiuta.github.io/URME/

![Captura de ecran](screenshot.ro.png)

## Ce este

URME („O zi în straturile muntelui") este un ghid de citit, nu o aplicație de navigație. Descrie o buclă de aproximativ 11 km (estimare, nemăsurată cu GPS) și 5–6 ore, cu popasuri tematice: pădurea și viețuitoarele ei, plante de leac, chihlimbarul de la Colți, fosile și relief, Biserica din Piatră de la Aluniș și o secțiune despre cerul nopții. Pagina începe cu un chenar de siguranță și se termină cu o secțiune „Practic" (recapitulare, contacte publicate de organizator, surse).

## Funcții

Verificate în cod:
- Chenar vizibil „Siguranță în munte": vreme, echipament, 112, lipsa garanțiilor privind marcajul/starea traseului, limitele hărții și ale GPS-ului.
- Hartă schematică SVG proprie a buclei (fără plăci de hartă externe), cu legendă; pe ecran îngust se derulează lateral.
- Secțiune pliabilă „In English — safety and essentials for visitors” (sub chenarul de siguranță, `lang="en"`): traducerea fidelă a chenarului „Siguranță în munte”, a datelor de bază (distanță, durată, dificultate, sezon) și a listei „Ce iei cu tine”, fără informații noi; restul paginii rămâne în română.
- Listă de echipament cu bife și contor („X din 9 pregătite"); bifele se păstrează acum în browser (vezi „Funcții noi”). Butonul „Copiază ce îmi mai trebuie" copiază în clipboard doar elementele nebifate.
- Planificator de zi (secțiunea „Pornire"): pentru o dată și o oră de plecare calculează local răsăritul, apusul și amurgul civil (zona Colți, aprox. 45,38° N, 26,40° E, după Wikipedia, consultat la 11 octombrie 2026), în ora României (cu trecerea la ora de vară/iarnă), cea mai târzie plecare recomandată (6 h de traseu + 1 h rezervă) și marja față de apus pentru estimarea de 5–6 h din ghid; avertizează dacă revenirea ar fi după apus. Algoritm astronomic simplificat, verificat la 11 octombrie 2026 față de un calculator public pentru Buzău (diferențe de câteva minute, explicabile prin locație); nu ține cont de relief.
- **Ghid pe teren (2.0)** (secțiunea „Pornire”): îți marchezi tu, la fața locului, punctele traseului (poziția se citește doar când apeși „Marchează poziția mea”) și le legi de o fișă (pădure, plante, chihlimbar, fosile, Aluniș). Cu „Pornește ghidul GPS”, aplicația te anunță când ești la o rază aleasă (25/50/100 m) de un punct și îți deschide fișa; „Următoarea oprire” merge și fără GPS. Nu există coordonate predefinite; punctele rămân doar în telefon (`urme.guide`), fără urmărire. Poziția telefonului poate fi imprecisă sub pădure; ghidul rămâne informativ și neoficial.
- Navigare pe secțiuni cu evidențierea secțiunii curente; comutator zi/noapte (urmărește setarea sistemului la deschidere); stil de tipărire.
- Secțiuni pliabile (istoria minei, „Alte urme din jur", „De ce se numește URME").

## Funcții noi (1.1.0)

- **Harta cerului** (secțiunea „Noaptea”): alegi data și ora (ora României, cu trecerea la ora de vară/iarnă) și aplicația desenează cerul de deasupra zonei Colți–Aluniș (aprox. 45,38° N, 26,40° E): stele până la magnitudinea 5 (1627 din catalogul Hipparcos), figurile și denumirile românești ale constelațiilor, Soarele, Luna (cu faza desenată) și planetele Mercur–Saturn. Sub hartă apare un tabel cu altitudinea și azimutul corpurilor, faza Lunii, răsăritul și apusul ei și o indicație „cer întunecat” (Soare sub −18° și Lună sub orizont). Calculul se face local, cu efemeridele din `fff-kit` (erori măsurate: sub 3″ pentru Soare, Lună și planete față de JPL DE421/423; vezi `fff-kit/docs/ephem.md`).
  - **Limite:** nu desenează Calea Lactee, norii, poluarea luminoasă sau relieful (muntele ridică orizontul real); lipsesc stelele mai slabe de magnitudinea 5 și planetele Uranus și Neptun (nu se văd cu ochiul liber). Harta este pentru planificare, nu pentru siguranță.
- **Lista de echipament se păstrează** între vizite (`localStorage`, cheia `urme.gear`), la fel bifele „Figuri” și „Nume” ale hărții cerului (`urme.sky`). Poți face copie de siguranță `.fff.json` din fereastra „Transparență” (apasă versiunea din subsol).
- **Fișă de teren tipărită** (secțiunea „Pornire”, butonul „Tipărește fișa de teren”): o pagină cu siguranța, 112, orele de lumină din planificator, lista de echipament cu bifele tale și un cod QR (generat local) către ghidul publicat. Fără JavaScript sau fără modulul QR, fișa lipsește / apare fără cod.
- **Transparență** (apăsând versiunea din subsol): rețea (0 cereri externe), chei salvate, fișier cu SHA-256.

Interfața are 8 limbi (RO, EN, FR, IT, ES, PT, DE, HU); textul lung al ghidului rămâne în română, iar traducerile în afară de română sunt automate și neverificate de vorbitori nativi.

## Kit „fff-kit”

Module lipite în `index.html`: `core`, `label`, `bundle`, `qr`, `ephem`, `ephem-stars` (în total ~455 kB peste ghid). Fără ele ghidul rămâne complet funcțional (testat): harta cerului nu apare. Date și licențe ale catalogului stelar: `fff-kit/THIRD-PARTY.md` (Hipparcos/ESA, d3-celestial BSD-3-Clause, hipparcos-catalog MIT). `app.json` descrie rețeaua, permisiunile și SHA-256.

## Teste

`node tests/fff-r8.test.mjs` (Playwright, rețea blocată; 69 de verificări): Luna plină la 26 octombrie 2026 și Luna nouă la 2 august 2027, Soarele la apusul din planificator (algoritm NOAA independent) pe patru date, Polaris la altitudine ≈ latitudine, fusul orar vară/iarnă, persistența bifelor, pachet `.fff.json`, fișă și mod tipărire (PDF de o pagină), axe-core 0 violări (temă luminoasă și întunecată, 360 px, dialog), fără kit.

## Manual de utilizare

1. Citește chenarul „Siguranță în munte" înainte de a plănui drumeția.
2. Parcurge „Pornire" (ce iei cu tine, reguli, anotimpuri) și bifează lista de echipament.
3. Consultă „Hartă" pentru ordinea popasurilor; nu o folosi pentru navigație.
4. Citește etapele (Plante, Chihlimbar, Fosile, Aluniș, Noaptea) în ordinea dorită, din bara de navigare.
5. În „Practic" găsești recapitularea și datele de contact publicate de organizator (verifică-le direct).
6. Poți tipări pagina; comutatorul zi/noapte e în colțul din dreapta sus.

## Confidențialitate și rețea

- **Stocare:** doar `localStorage`, local în browser: `urme.gear` (bifele din lista de echipament) și `urme.sky` (două preferințe ale hărții cerului). Nu folosește `sessionStorage`, IndexedDB sau cookie-uri; poți șterge datele din „Transparență”.
- **Rețea:** nu face nicio cerere de rețea (fără `fetch`, scripturi, fonturi, imagini sau hărți externe). Politica CSP din pagină blochează conexiunile externe. Linkurile externe (`tabara.asfan.online` și sursele oficiale de mai jos) se deschid doar dacă apeși pe ele; aplicația însăși nu face nicio cerere către ele.
- **Permisiuni:** nu cere nicio permisiune (nu folosește geolocalizare, cameră sau microfon). Aplicația nu îți urmărește poziția.
- Nu există cont, telemetrie sau analiză de trafic.

## Limite și avertismente

- Ghid informativ, **neoficial**; nu garantează că poteca este marcată, deschisă sau practicabilă și nu înlocuiește harta topografică, ghidul local sau Salvamontul. În caz de urgență: **112**.
- Hartă schematică; distanțele, duratele și altitudinile (~500–650 m) sunt orientative și nu au fost măsurate cu GPS de către autor.
- Plantele de leac sunt prezentate din tradiția populară, cu rol educativ; **nu sunt sfat medical**. Nu consuma plante sau ciuperci pe care nu le poți identifica sigur; la orice utilizare terapeutică cere părerea unui medic sau farmacist.
- Zona dintre Colți și Aluniș include o arie naturală protejată; în interiorul ei extragerea chihlimbarului sau a fosilelor este interzisă.
- Unele date istorice (anii bisericii, dimensiuni, mina de chihlimbar, donația din 1578) provin din tradiție sau surse locale și diferă între surse; sunt marcate ca neverificate în text.
- Datele de contact, programul și tarifele organizatorului (Centrul de Artă Aluniș) sunt cele publicate de acesta și pot fi învechite. Ghidul nu este realizat de organizator.
- Secțiunea despre tabăra ASFAN reflectă perspectiva organizatorilor; fenomenele aerospațiale neidentificate nu au o explicație științifică confirmată.

## Rulare locală / offline

Descarcă `index.html` și deschide-l în browser; funcționează fără internet.

## Export GPX din punctele tale

În „Ghid pe teren”, butonul **Exportă GPX** descarcă un fișier GPX 1.1 construit **numai din datele aplicației: punctele pe care le-ai marcat tu** (din 2.2.0, opțional și traseul înregistrat de tine; vezi mai jos) (poziție GPS citită la cerere). Fiecare punct cu poziție devine un `<wpt>` (nume = eticheta ta sau titlul fișei; descriere = fișa legată, raza de apropiere, precizia GPS, „vizitat”), iar punctele, în ordinea marcării, formează și o rută `<rte>`. Punctele fără poziție nu se exportă; nu există coordonate predefinite și niciun traseu „oficial”. Fișierul nu este o urmă (`<trk>`) înregistrată pe teren și **nu garantează** un traseu sigur sau marcat. Se generează local; nu se trimite nimic.

## Hărți și surse oficiale (linkuri verificate)

În secțiunea „Practic” sunt linkuri către surse oficiale, **verificate pe web la 27 octombrie 2026** (paginile s-au deschis și conțin conținutul descris; nu garantăm că rămân aceleași):

- [Geoparcul UNESCO Ținutul Buzăului — Hărți și cărți](https://tinutulbuzaului.org/harti-si-carti/): hărți și ghiduri PDF gratuite, între care un ghid al așezărilor rupestre;
- [Consiliul Județean Buzău — Vestigiile rupestre](https://cjbuzau.ro/vestigiile-rupestre/): prezentarea oficială a vestigiilor rupestre, inclusiv Aluniș;
- Salvamont România (A.N.S.M.R.): [harta serviciilor](https://www.salvamontromania.ro/harta-salvamont.php), [repartiția teritorială](https://www.salvamontromania.ro/module.php?node=repartitie_teritoriala) și [aplicația Salvamont](https://www.salvamontromania.ro/aplicatia-salvamont.php) (alertă SOS cu poziția, doar pentru numere înregistrate în România).

**Notă de siguranță:** la consultarea din 27 oct. 2026, lista pe județe din „Repartiție teritorială” nu includea un serviciu Salvamont pentru județul Buzău, iar presa locală ([Puterea.ro, 13 ian. 2024](https://www.puterea.ro/?p=306423)) relata că el nu fusese înființat. Nu presupune că există o echipă locală în apropiere; în caz de urgență sună **112**. **Nu am găsit o hartă oficială de trasee marcate** pentru zona Colți–Aluniș care să poată fi legată; ghidul rămâne neoficial, iar harta lui, schematică.

## Traseu parcurs în GPX (opțional, 2.2.0)

În „Ghid pe teren": caseta **„Înregistrează și traseul parcurs (doar în memorie)"**, oprită implicit. Cât ghidul GPS e pornit, pozițiile se țin doar în pagină (nu în localStorage; se pierd la închidere sau la „Șterge toate punctele"), cu cel mult 3000 de puncte, fără fixuri cu precizie > 100 m și fără puncte la mai puțin de 8 m unul de altul. „Exportă GPX" adaugă atunci `<trk>` (cu timp UTC pentru fiecare punct) după `<rte>`; fără înregistrare, GPX-ul rămâne cel din 2.1. Testat cu poziții GPS **simulate** (`tests/track-v22.test.mjs`), nu pe teren. Etichetele noi în fr/it/es/pt/de/hu sunt traduceri automate.

**Neschimbat:** nu există hartă oficială de trasee marcate Colți–Aluniș de legat. O căutare la 27.10.2026 a găsit doar fișa „Aluniș – Poiana Cozanei" (muntii-nostri.ro, bandă roșie, 2,5 km), alt traseu și cu statut de publicare neconfirmat, deci nu a fost adăugată.

## Istoric / Changelog

### 2.2.0 — 2026-10-27
- Traseu parcurs opțional (doar în memorie) exportat ca `<trk>` în GPX.

- **2.1.0 — 2026-10-27:** export **GPX** din punctele marcate de utilizator (Ghid pe teren); secțiune „Hărți și surse oficiale” cu 5 linkuri verificate pe web (Geoparcul Ținutul Buzăului, Consiliul Județean Buzău, Salvamont România) și notă de siguranță 112; linii Stare/Offline; CHANGELOG.md (anterior: v2.0.0).

### 1.2.6 — 2026-10-23
- Planificatorul de zi: o oră de întoarcere după miezul nopții apare acum ca oră validă (de ex. 01:00), nu 25:00–26:00 sau 28:30; avertismentul «după apus» rămâne neschimbat.
- Pe ecrane tactile (`pointer: coarse`) butoanele mici și câmpurile de dată/oră au o țintă tactilă de 44 px.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: ținte tactile și text minim; ținte tactile/text corectate

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 de iterații, protecție anti-clickjacking.

### 1.2.2 — 2026-10-22
- Mobil: textul are cel puțin 12 px, iar butoanele și câmpurile au ținte tactile mai mari pe ecrane înguste.

### 14 octombrie 2026 (v1.1.0)
- Nou: harta cerului cu efemeride locale, lista de echipament salvată, fișă de teren tipărită cu QR, fereastra „Transparență” (fff-kit: core, label, bundle, qr, ephem, ephem-stars); `tests/fff-r8.test.mjs`. CSP: hash-ul scriptului recalculat, fără alte schimbări.

### 12 octombrie 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versiunea și data ultimei actualizări sunt afișate în aplicație

### 11 octombrie 2026 (a treia intrare)
- Rezumat în engleză (siguranță, date de bază, echipament) pentru vizitatori care nu citesc românește; axe 0 violări cu secțiunea deschisă, în temă luminoasă și întunecată, la 1280 și 360 px.

### 11 octombrie 2026 (a doua intrare)
- Planificator de zi (răsărit/apus/amurg civil, cea mai târzie plecare, marja față de apus) și buton „Copiază ce îmi mai trebuie" pentru lista de echipament.
- Corectat textul de rezervă „0 din 7 pregătite" (lista are 9 elemente).

### 11 octombrie 2026
- Programul și tariful organizatorului (Centrul de Artă Aluniș) au acum, în aplicație, mențiunea că nu au putut fi reverificate la 11 octombrie 2026 și că sezonul indicat (până la 1 octombrie) s-a încheiat.
- Verificare: axe 0 violări, fără depășire orizontală la 360 px.

## Licență

Apache-2.0 — vezi fișierul `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, contact: alexio@trom.tf

## Rezumat

URME este un ghid de drumeție offline într-un singur fișier, în limba română, pentru un traseu circular de ~11 km lângă Aluniș și Colți (Munții Buzăului, România): pădure, plante medicinale, chihlimbar, fosile și biserica rupestră de la Aluniș. Este informativ și neoficial, are o notă de siguranță vizibilă, folosește o hartă schematică SVG (nu pentru navigație), fără GPS, și nu face cereri de rețea; din 1.1.0 stochează în localStorage doar bifările listei de echipament și două preferințe ale hărții cerului. Include un planificator local de lumină (răsărit/apus pentru zona Colți) și un buton de copiere a echipamentului lipsă. Licență Apache-2.0.

Noutăți în 1.1.0: o hartă offline a cerului pentru zona Colți–Aluniș (stele până la magnitudinea 5, figuri de constelații, Soare, Lună cu fază, planetele Mercur–Saturn; efemeride locale), o listă persistentă de echipament, o fișă de teren tipăribilă pe o pagină, cu cod QR către ghidul publicat, și dialogul „Transparență”. Interfață doar în română; nu este un instrument de navigație.
