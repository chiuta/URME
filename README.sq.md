# URME — Udhëzues shëtitjeje Aluniș–Colți (Malet e Buzăut)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.4.3 · **Përditësuar së fundi:** 22 nëntor 2026

**Statusi:** i qëndrueshëm · **Offline:** i plotë

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një udhëzues offline, në një skedar të vetëm HTML, për një shëtitje rrethore që fillon nga Aluniș Retreat: pylli, bimët mjekësore, qelibari, fosilet dhe Kompleksi shkëmbor i Alunișit. Informues dhe jozyrtar.

**Aplikacioni live:** https://chiuta.github.io/URME/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

URME („Një ditë në shtresat e malit“) është një udhëzues për t'u lexuar, jo një aplikacion navigimi. Përshkruan një qark prej rreth 11 km (një vlerësim, jo i matur me GPS) dhe 5–6 orësh, me stacione tematike: pylli dhe të gjallët e tij, bimët mjekësore, qelibari i Colțit, fosilet dhe reliefi, Kisha shkëmbore e Alunișit dhe një seksion për qiellin e natës. Faqja fillon me një kuti sigurie dhe mbyllet me seksionin „Practic“ (Praktike) (përmbledhje, kontakte të publikuara nga organizatori, burime).

## Veçoritë

Të verifikuara në kod:
- Kuti e dukshme „Siguranță în munte“ (Siguria në mal): moti, pajisjet, 112, pa garanci për shënimin/gjendjen e shtegut, kufijtë e hartës dhe të GPS-it.
- **Udhëzues terreni (2.0)**: shënoni vetë pikat e rrugës suaj në vend (pozicioni lexohet vetëm kur shtypni butonin), lidhni secilën me një kartë, dhe udhëzuesi opsional GPS njofton dhe hap kartën kur jeni brenda 25/50/100 m; një mënyrë manuale „Stacioni tjetër“ funksionon pa GPS. Pa koordinata të paracaktuara, asgjë nuk del nga telefoni.
- Hartë e vet skematike SVG e qarkut (pa pllaka hartash të jashtme), me legjendë; në ekran të ngushtë rrëshqitet anash.
- Seksion i palosshëm „In English — safety and essentials for visitors“ (nën kutinë e sigurisë, `lang="en"`): përkthim besnik i kutisë „Siguranță în munte“, i të dhënave bazë (largësia, kohëzgjatja, vështirësia, sezoni) dhe i listës „Ce iei cu tine“ (Çfarë të marrësh me vete), pa informacion të ri; pjesa tjetër e faqes mbetet në rumanisht.
- Listë pajisjesh me shenja zgjedhjeje dhe numërues („X nga 9 gati“); shenjat tani ruhen në shfletues (shih „Veçori të reja“). Butoni „Copiază ce îmi mai trebuie“ (Kopjo çfarë më duhet ende) kopjon në kujtesën e fragmenteve vetëm artikujt e pashënuar.
- Planifikues i ditës (seksioni „Pornire“): për një datë dhe një orë nisjeje llogarit lokalisht lindjen e diellit, perëndimin dhe muzgun qytetar (zona e Colțit, përafërsisht 45,38° V, 26,40° L, sipas Wikipedias, shfletuar më 11 tetor 2026), në orën e Rumanisë (me ndryshimin e orës verore/dimërore), nisjen e fundit të rekomanduar (6 orë shteg + 1 orë rezervë) dhe diferencën para perëndimit të diellit për vlerësimin 5–6 orë të udhëzuesit; paralajmëron nëse kthimi do të ishte pas perëndimit. Algoritëm i thjeshtuar astronomik, i kontrolluar më 11 tetor 2026 me një llogaritës publik për Buzăun (diferenca prej disa minutash, të shpjegueshme nga vendndodhja); nuk merr parasysh reliefin.
- Navigim sipas seksioneve me seksionin aktual të theksuar; çelës ditë/natë (ndjek cilësimin e sistemit kur hapet); stil për shtypje.
- Seksione të palosshme (historia e minierës, „Alte urme din jur“ (Gjurmë të tjera përreth), „De ce se numește URME“ (Pse quhet URME)).

## Veçori të reja (1.1.0)

- **Harta e qiellit** (seksioni „Noaptea“ (Nata)): zgjidhni datën dhe orën (ora e Rumanisë, me ndryshimin e orës verore/dimërore) dhe aplikacioni vizaton qiellin mbi zonën Colți–Aluniș (përafërsisht 45,38° V, 26,40° L): yje deri në shkëlqimin 5 (1627 nga katalogu Hipparcos), figurat e yllësive dhe emrat rumunë, Diellin, Hënën (me fazën e vizatuar) dhe planetët Mërkur–Saturn. Nën hartë shfaqet një tabelë me lartësinë dhe azimutin e trupave, fazën e Hënës, lindjen dhe perëndimin e saj dhe një tregues „qiell i errët“ (Dielli nën −18° dhe Hëna nën horizont). Llogaritja bëhet lokalisht, me efemeridat nga `fff-kit` (gabime të matura: nën 3″ për Diellin, Hënën dhe planetët krahasuar me JPL DE421/423; shih `fff-kit/docs/ephem.md`).
  - **Kufizime:** nuk vizaton Rrugën e Qumështit, retë, ndotjen dritore apo reliefin (mali ngre horizontin real); mungojnë yjet më të venitur se shkëlqimi 5 dhe planetët Uran e Neptun (të padukshëm me sy të lirë). Harta është për planifikim, jo për siguri.
- **Lista e pajisjeve ruhet** midis vizitave (`localStorage`, çelësi `urme.gear`), po ashtu edhe shenjat „Figuri“ (Figurat) dhe „Nume“ (Emrat) të hartës së qiellit (`urme.sky`). Mund të bëni kopje rezervë `.fff.json` nga dritarja „Transparență“ (Transparenca) (shtypni versionin në fund të faqes).
- **Fleta e terrenit e printueshme** (seksioni „Pornire“, butoni „Tipărește fișa de teren“ (Printo fletën e terrenit)): një faqe me sigurinë, 112, orët e dritës së ditës nga planifikuesi, listën e pajisjeve me shenjat tuaja dhe një kod QR (i gjeneruar lokalisht) drejt udhëzuesit të publikuar. Pa JavaScript ose pa modulin QR, fleta mungon / shfaqet pa kod.
- **Transparenca** (duke shtypur versionin në fund të faqes): rrjeti (0 kërkesa të jashtme), çelësat e ruajtur, skedari me SHA-256.

Ndërfaqja ka 8 gjuhë (RO, EN, FR, IT, ES, PT, DE, HU); teksti i gjatë i udhëzuesit mbetet në rumanisht, ndërsa përkthimet përveç rumanishtes janë automatike dhe të paverifikuara nga folës amtarë.

## Paketa „fff-kit“

Module të ngjitura në `index.html`: `core`, `label`, `bundle`, `qr`, `ephem`, `ephem-stars` (rreth 455 kB gjithsej mbi udhëzuesin). Pa to udhëzuesi mbetet plotësisht funksional (i provuar): harta e qiellit nuk shfaqet. Të dhënat dhe licencat e katalogut të yjeve: `fff-kit/THIRD-PARTY.md` (Hipparcos/ESA, d3-celestial BSD-3-Clause, hipparcos-catalog MIT). `app.json` përshkruan rrjetin, lejet dhe SHA-256.

## Testet

`node tests/fff-r8.test.mjs` (Playwright, rrjeti i bllokuar; 69 kontrolle): Hëna e plotë më 26 tetor 2026 dhe Hëna e re më 2 gusht 2027, Dielli në perëndim në planifikues (algoritëm i pavarur NOAA) në katër data, Ylli Polar në lartësi ≈ gjerësia gjeografike, zona kohore verore/dimërore, qëndrueshmëria e shenjave, paketa `.fff.json`, fleta dhe mënyra e shtypjes (PDF një faqe), axe-core 0 shkelje (tema e çelët dhe e errët, 360 px, dialogu), pa paketën.

## Udhëzues për përdoruesin

1. Lexoni kutinë „Siguranță în munte“ para se të planifikoni shëtitjen.
2. Kaloni nëpër „Pornire“ (çfarë të merrni, rregullat, sezonet) dhe shënoni listën e pajisjeve.
3. Konsultoni „Hartă“ (Harta) për rendin e stacioneve; mos e përdorni për navigim.
4. Lexoni fazat (Plante, Chihlimbar, Fosile, Aluniș, Noaptea) sipas rendit që dëshironi, nga shiriti i navigimit.
5. Te „Practic“ gjeni përmbledhjen dhe të dhënat e kontaktit të publikuara nga organizatori (verifikojini drejtpërdrejt).
6. Mund ta printoni faqen; çelësi ditë/natë është në cepin lart djathtas.

## Privatësia dhe rrjeti

- **Ruajtja:** vetëm `localStorage`, lokale në shfletues: `urme.gear` (shenjat e listës së pajisjeve) dhe `urme.sky` (dy preferenca të hartës së qiellit). Nuk përdor `sessionStorage`, IndexedDB apo cookie; mund t'i fshini të dhënat nga „Transparență“.
- **Rrjeti:** nuk bën asnjë kërkesë rrjeti (pa `fetch`, skripte, shkronja, imazhe apo harta të jashtme). CSP në faqe bllokon lidhjet e jashtme. Lidhjet e jashtme (`tabara.asfan.online` dhe burimet zyrtare të listuara më poshtë) hapen vetëm nëse klikoni; aplikacioni vetë nuk bën asnjë kërkesë drejt tyre.
- **Lejet:** nuk kërkon asnjë leje (nuk përdor gjeolokalizimin, kamerën apo mikrofonin). Aplikacioni nuk gjurmon pozicionin tuaj.
- Nuk ka llogari, telemetri apo analitikë trafiku.

## Kufizime dhe paralajmërime

- Udhëzues informues, **jozyrtar**; nuk garanton që shtegu është i shënuar, i hapur apo i kalueshëm dhe nuk zëvendëson hartën topografike, udhërrëfyesin vendas apo shërbimin e shpëtimit në mal (Salvamont). Në rast urgjence: **112**.
- Hartë skematike; largësitë, kohëzgjatjet dhe lartësitë (~500–650 m) janë orientuese dhe nuk janë matur me GPS nga autori.
- Bimët mjekësore paraqiten sipas traditës popullore, për qëllime edukative; **nuk janë këshillë mjekësore**. Mos konsumoni bimë apo kërpudha që nuk mund t'i identifikoni me siguri; për çdo përdorim terapeutik pyesni një mjek ose farmacist.
- Zona midis Colțit dhe Alunișit përfshin një zonë të mbrojtur natyrore; brenda saj është e ndaluar nxjerrja e qelibarit apo e fosileve.
- Disa të dhëna historike (vitet e kishës, përmasat, miniera e qelibarit, dhurimi i vitit 1578) vijnë nga tradita ose burime vendore dhe ndryshojnë nga burimi në burim; në tekst janë shënuar si të paverifikuara.
- Të dhënat e kontaktit, orari dhe tarifat e organizatorit (Centrul de Artă Aluniș) janë ato të publikuara nga organizatori dhe mund të jenë të vjetruara. Udhëzuesi nuk është bërë nga organizatori.
- Seksioni për kampin ASFAN pasqyron këndvështrimin e organizatorëve; dukuritë e paidentifikuara ajrore-hapësinore nuk kanë shpjegim shkencor të konfirmuar.

## Ekzekutimi lokal / offline

Shkarkoni `index.html` dhe hapeni në një shfletues; funksionon pa internet.

## Eksporti GPX i pikave tuaja

Te „Field guide“ (Udhëzuesi i terrenit), butoni **Export GPX** shkarkon një skedar GPX 1.1 të ndërtuar **vetëm nga të dhënat e vetë aplikacionit: pikat që keni shënuar ju vetë** (që nga 2.2.0, opsionalisht edhe shtegu që keni regjistruar; shih më poshtë) (pozicioni GPS lexohet me kërkesë). Çdo pikë me pozicion bëhet `<wpt>` (emri = etiketa juaj ose titulli i kartës; përshkrimi = karta e lidhur, rrezja e afrimit, saktësia GPS, „vizituar“), dhe pikat, sipas rendit të shënimit, formojnë edhe një rrugë `<rte>`. Pikat pa pozicion nuk eksportohen; nuk ka koordinata të paracaktuara dhe asnjë shteg „zyrtar“. Skedari nuk është një gjurmë e regjistruar (`<trk>`) dhe **nuk garanton** një rrugë të sigurt ose të shënuar. Gjenerohet lokalisht; asgjë nuk dërgohet.

## Harta dhe burime zyrtare (lidhje të verifikuara)

Seksioni „Practic“ ka lidhje drejt burimeve zyrtare, **të kontrolluara në internet më 27 tetor 2026** (faqet u hapën dhe përmbajnë përmbajtjen e përshkruar; nuk mund të garantojmë që do të mbeten të njëjta):

- [Geoparku UNESCO Țara Buzăului — Harta dhe libra](https://tinutulbuzaului.org/harti-si-carti/): harta dhe udhëzues PDF falas, përfshirë një udhëzues për vendbanimet shkëmbore;
- [Këshilli i Qarkut Buzău — Mbetjet shkëmbore](https://cjbuzau.ro/vestigiile-rupestre/): prezantimi zyrtar i mbetjeve shkëmbore, përfshirë Alunișin;
- Salvamont România (A.N.S.M.R.): [harta e shërbimeve](https://www.salvamontromania.ro/harta-salvamont.php), [shpërndarja territoriale](https://www.salvamontromania.ro/module.php?node=repartitie_teritoriala) dhe [aplikacioni Salvamont](https://www.salvamontromania.ro/aplicatia-salvamont.php) (alarm SOS me pozicionin tuaj, vetëm për numra telefoni të regjistruar në Rumani).

**Shënim sigurie:** kur u kontrollua më 27 tetor 2026, lista e qarqeve te „Repartiție teritorială“ nuk përfshinte një shërbim Salvamont për Qarkun Buzău, dhe shtypi vendas ([Puterea.ro, 13 janar 2024](https://www.puterea.ro/?p=306423)) raportoi se nuk ishte krijuar. Mos supozoni se ka një ekip vendas aty pranë; në rast urgjence telefononi **112**. **Nuk gjetëm një hartë zyrtare të shtigjeve të shënuara** për zonën Colți–Aluniș që mund të lidhej; udhëzuesi mbetet jozyrtar dhe harta e tij skematike.

## Shtegu i ecur në GPX (opsional, 2.2.0)

Në udhëzuesin e terrenit: kutia e zgjedhjes **„Also record the route walked (memory only)“** (Regjistro edhe shtegun e ecur (vetëm në kujtesë)), e çaktivizuar si parazgjedhje. Ndërsa udhëzuesi GPS është i aktivizuar, pozicionet mbahen vetëm në faqe (jo në localStorage; humbasin me mbylljen ose me „Delete all points“), deri në 3000 pika, duke injoruar matjet më pak të sakta se 100 m dhe pikat më afër se 8 m njëra-tjetrës. „Export GPX“ shton pastaj një `<trk>` (me kohë UTC për çdo pikë) pas `<rte>`; pa regjistrim, GPX është ai i 2.1. Testuar me pozicione GPS **të simuluara** (`tests/track-v22.test.mjs`), jo në terren. Etiketat e reja fr/it/es/pt/de/hu janë përkthime automatike.

**Pa ndryshim:** nuk ka hartë zyrtare të shtigjeve të shënuara Colți–Aluniș që mund të lidhej. Një kërkim më 27 tetor 2026 gjeti vetëm fletën „Aluniș – Poiana Cozanei“ (muntii-nostri.ro, vijë e kuqe, 2,5 km), një shteg tjetër me status të pakonfirmuar të botuesit, prandaj nuk u shtua.

## Historiku / Ditari i ndryshimeve

### 2.2.0 — 2026-10-27
- Shtegu i ecur opsional (vetëm në kujtesë) eksportohet si `<trk>` në GPX.

- **2.1.0 — 2026-10-27:** eksport **GPX** i pikave të shënuara nga përdoruesi (Udhëzuesi i terrenit); seksioni „Harta dhe burime zyrtare“ me 5 lidhje të verifikuara në internet (Geoparku Țara Buzăului, Këshilli i Qarkut Buzău, Salvamont România) dhe një shënim sigurie për 112; rreshtat Statusi/Offline; CHANGELOG.md (e mëparshmja: v2.0.0).

### 1.2.6 — 2026-10-23
- Planifikuesi i ditës: një orë kthimi pas mesnate tani shfaqet si orë e vlefshme (p.sh. 01:00) në vend të 25:00–26:00 ose 28:30; paralajmërimi „pas perëndimit“ nuk ndryshon.
- Në ekranet me prekje (`pointer: coarse`) butonat e vegjël dhe fushat e datës/orës kanë një zonë prekjeje 44 px.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: zonat e prekjes dhe madhësia minimale e tekstit; zonat e prekjes/teksti u korrigjuan

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.

### 1.2.2 — 2026-10-22
- Celular: teksti është të paktën 12 px, ndërsa butonat dhe fushat kanë zona prekjeje më të mëdha në ekrane të ngushta.

### 14 tetor 2026 (v1.1.0)
- E re: harta e qiellit me efemerida lokale, lista e ruajtur e pajisjeve, fleta e terrenit e printueshme me QR, dritarja „Transparență“ (fff-kit: core, label, bundle, qr, ephem, ephem-stars); `tests/fff-r8.test.mjs`. CSP: hash-i i skriptit u rillogarit, pa ndryshime të tjera.

### 12 tetor 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026 (shënimi i tretë)
- Përmbledhje në anglisht (siguria, të dhënat bazë, pajisjet) për vizitorët që nuk lexojnë rumanisht; axe 0 shkelje me seksionin e hapur, në temë të çelët dhe të errët, në 1280 dhe 360 px.

### 11 tetor 2026 (shënimi i dytë)
- Planifikuesi i ditës (lindja/perëndimi i diellit/muzgu qytetar, nisja e fundit, diferenca para perëndimit) dhe butoni „Copiază ce îmi mai trebuie“ për listën e pajisjeve.
- U korrigjua teksti rezervë „0 din 7 pregătite“ (0 nga 7 gati) (lista ka 9 artikuj).

### 11 tetor 2026
- Orari dhe tarifa e organizatorit (Centrul de Artă Aluniș) tani mbajnë në aplikacion një njoftim se nuk mund të rikontrolloheshin më 11 tetor 2026 dhe se sezoni i treguar (deri më 1 tetor) ka përfunduar.
- Verifikimi: axe 0 shkelje, pa tejmbushje horizontale në 360 px.

## Licenca

MIT — shih skedarin `LICENSE`.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## English summary

URME është një udhëzues shëtitjeje në një skedar të vetëm, offline, në gjuhën rumune, për një qark rreth ~11 km pranë Alunișit dhe Colțit (Malet e Buzăut, Rumani): pylli, bimët mjekësore, qelibari, fosilet dhe kisha shkëmbore e Alunișit. Është informues dhe jozyrtar, ka një njoftim të dukshëm sigurie, përdor një hartë skematike SVG (jo për navigim), nuk përdor GPS dhe nuk bën asnjë kërkesë rrjeti; që nga 1.1.0 ruan në localStorage vetëm shenjat e listës së pajisjeve dhe dy preferenca të hartës së qiellit. Përfshin një planifikues lokal të dritës së ditës (lindja/perëndimi i diellit për zonën e Colțit) dhe një buton për kopjimin e pajisjeve që mungojnë. Licencuar nën MIT.

E re në 1.1.0: një hartë qielli offline për zonën Colți–Aluniș (yje deri në shkëlqimin 5, figurat e yllësive, Dielli, Hëna me fazë, planetët Mërkur–Saturn; efemerida lokale), një listë pajisjesh e qëndrueshme, një fletë terreni e printueshme njëfaqëshe me kod QR drejt udhëzuesit të publikuar dhe dialogu „Transparenca“. Ndërfaqe vetëm në rumanisht; nuk është mjet navigimi.
