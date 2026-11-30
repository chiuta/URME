# URME — itinerarium pedestre Aluniș–Colți (Montes Buzău)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.4.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine rete:** plene

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Ductor sine rete, in uno tantum fasciculo HTML, ad iter pedestre circulare ab Aluniș Retreat incipiens: silva, herbae medicinales, electrum, fossilia et Complexus Rupestris Aluniș. Informativus et non officialis.

**Applicatio vivens:** https://chiuta.github.io/URME/

![Imago tabulae](screenshot.en.png)

## Quid sit

URME („Dies in stratis montis“) est ductor legendus, non applicatio navigationis. Describit circuitum circiter 11 km (aestimatum, non GPS mensum) et 5–6 horarum, cum stationibus argumento distinctis: silva eiusque animalia, herbae medicinales, electrum Colți, fossilia et reliefus, Ecclesia Rupestris Aluniș et pars de caelo nocturno. Pagina incipit capsa securitatis et finitur parte „Practic“ (Practica) (summarium, contacta ab ordinatore edita, fontes).

## Facultates

In codice probatae:
- Capsa conspicua „Siguranță în munte“ (Securitas in monte): tempestas, instrumenta, 112, nullae garantiae de signis/condicione semitae, fines mappae et GPS.
- **Ductor agrestis (2.0)**: nota in loco puncta itineris propria (positio legitur tantum cum globulum premis), unumquodque cum charta coniunge, et ductor GPS facultativus chartam nuntiat et aperit cum intra 25/50/100 m es; modus manualis „Statio proxima“ sine GPS operatur. Nullae coordinatae praedefinitae, nihil telephonum relinquit.
- Mappa SVG schematica propria circuitus (sine tegulis mappae externis), cum legenda; in schermo angusto ad latus volvitur.
- Pars complicabilis „In English — safety and essentials for visitors“ (Anglice — securitas et essentialia visitatoribus) (sub capsa securitatis, `lang="en"`): translatio fidelis capsae „Siguranță în munte“, datorum fundamentalium (distantia, duratio, difficultas, tempus anni) et indicis „Ce iei cu tine“ (Quid tecum feras), sine novis informationibus; reliqua pagina Romanice manet.
- Index instrumentorum cum signis probationis et numeratore („X ex 9 parata“); signa nunc in navigatro servantur (vide „Facultates novae“). Globulus „Copiază ce îmi mai trebuie“ (Exscribe quae adhuc mihi opus sunt) solum res non signatas in tabulam exscriptionum transcribit.
- Consilium diei (pars „Pornire“): pro data et hora profectionis localiter computat ortum solis, occasum et crepusculum civile (regio Colți, circ. 45,38° N, 26,40° E, secundum Vicipaediam, die 11 Octobris 2026 consultam), tempore Romaniae (cum mutatione horae aestivae/hibernae), profectionem ultimam commendatam (6 h itineris + 1 h subsidii) et marginem ante occasum pro aestimatione ductoris 5–6 h; monet si reditus post occasum futurus sit. Algorithmus astronomicus simplificatus, die 11 Octobris 2026 cum calculatore publico pro Buzău comparatus (differentiae paucarum minutarum, loco explicabiles); reliefum non considerat.
- Navigatio per partes cum parte currenti illustrata; commutator diei/noctis (in aperiendo ordinationem systematis sequitur); stilus ad imprimendum.
- Partes complicabiles (historia fodinae, „Alte urme din jur“ (Alia vestigia circumiacentia), „De ce se numește URME“ (Cur URME vocetur)).

## Facultates novae (1.1.0)

- **Mappa caeli** (pars „Noaptea“ (Nox)): diem et horam eligis (tempus Romaniae, cum mutatione horae aestivae/hibernae) et applicatio caelum supra regionem Colți–Aluniș (circ. 45,38° N, 26,40° E) depingit: stellas usque ad magnitudinem 5 (1627 ex catalogo Hipparcos), figuras constellationum et nomina Romanica, Solem, Lunam (cum phase depicta) et planetas Mercurium–Saturnum. Sub mappa tabula apparet cum altitudine et azimuth corporum, phase Lunae, eius ortu et occasu et indicio „caelum obscurum“ (Sol infra −18° et Luna infra horizontem). Computatio localiter fit, cum ephemeridibus ex `fff-kit` (errores mensi: infra 3″ pro Sole, Luna et planetis contra JPL DE421/423; vide `fff-kit/docs/ephem.md`).
  - **Fines:** Viam Lacteam, nubes, contaminationem luminis vel reliefum non depingit (mons horizontem verum elevat); stellae minus lucidae quam magnitudo 5 et planetae Uranus et Neptunus (oculo nudo invisibiles) desunt. Mappa ad consilium capiendum est, non ad securitatem.
- **Index instrumentorum servatur** inter visitationes (`localStorage`, clavis `urme.gear`), sicut signa „Figuri“ (Figurae) et „Nume“ (Nomina) mappae caeli (`urme.sky`). Exemplar tutelare `.fff.json` ex fenestra „Transparență“ (Perspicuitas) facere potes (preme versionem in pede paginae).
- **Folium agreste impressum** (pars „Pornire“, globulus „Tipărește fișa de teren“ (Imprime folium agreste)): pagina cum securitate, 112, horis lucis diurnae ex consilio diei, indice instrumentorum cum signis tuis et codice QR (localiter genito) ad ductorem editum. Sine JavaScript vel sine modulo QR folium deest / sine codice apparet.
- **Perspicuitas** (premendo versionem in pede paginae): rete (0 petitiones externae), claves repositae, fasciculus cum SHA-256.

Interfacies octo linguas habet (RO, EN, FR, IT, ES, PT, DE, HU); textus longus ductoris Romanice manet, et translationes praeter Romanicam automaticae sunt nec a locutoribus nativis probatae.

## Instrumentarium „fff-kit“

Moduli in `index.html` inserti: `core`, `label`, `bundle`, `qr`, `ephem`, `ephem-stars` (circiter 455 kB in universum supra ductorem). Sine eis ductor plene functionalis manet (probatum): mappa caeli non apparet. Data et licentiae catalogi stellarum: `fff-kit/THIRD-PARTY.md` (Hipparcos/ESA, d3-celestial BSD-3-Clause, hipparcos-catalog MIT). `app.json` rete, permissiones et SHA-256 describit.

## Probationes

`node tests/fff-r8.test.mjs` (Playwright, rete obstructa; 69 probationes): Luna plena die 26 Octobris 2026 et Luna nova die 2 Augusti 2027, Sol in occasu in consilio (algorithmus NOAA independens) in quattuor diebus, Polaris in altitudine ≈ latitudini, zona horaria aestiva/hiberna, perseverantia signorum, fasciculus `.fff.json`, folium et modus impressionis (PDF unius paginae), axe-core 0 violationes (thema clarum et obscurum, 360 px, dialogus), sine instrumentario.

## Instructio usus

1. Lege capsam „Siguranță în munte“ antequam iter paras.
2. Percurre „Pornire“ (quid ferendum, regulae, tempora anni) et indicem instrumentorum signa.
3. Consule „Hartă“ (Mappa) pro ordine stationum; ne ad navigandum utaris.
4. Lege gradus (Plante, Chihlimbar, Fosile, Aluniș, Noaptea) ordine quo vis, ex tabula navigationis.
5. In „Practic“ invenies summarium et data contactus ab ordinatore edita (ea directe verifica).
6. Paginam imprimere potes; commutator diei/noctis in angulo superiore dextro est.

## Secretum et rete

- **Repositio:** solum `localStorage`, localis in navigatro: `urme.gear` (signa indicis instrumentorum) et `urme.sky` (duae optiones mappae caeli). `sessionStorage`, IndexedDB vel crustula non adhibet; data ex „Transparență“ delere potes.
- **Rete:** nullas petitiones retis facit (nullum `fetch`, scripta, typos, imagines vel mappas externas). CSP in pagina nexus externos prohibet. Nexus externi (`tabara.asfan.online` et fontes officiales infra enumerati) solum aperiuntur si eos clicis; applicatio ipsa nullam petitionem ad eos facit.
- **Permissiones:** nullas permissiones petit (geolocationem, cameram vel microphonum non adhibet). Applicatio positionem tuam non vestigat.
- Nullus ratio, telemetria vel analysis commeatus est.

## Fines et monita

- Ductor informativus, **non officialis**; non spondet semitam signatam, apertam vel pervium esse nec mappam topographicam, ductorem localem vel servitium montanum subsidii (Salvamont) supplet. In casu necessitatis: **112**.
- Mappa schematica; distantiae, durationes et altitudines (~500–650 m) indicativae sunt et ab auctore GPS non sunt mensae.
- Herbae medicinales ex traditione populari, ad usum educativum, exhibentur; **consilium medicum non sunt**. Herbas vel fungos quos certo cognoscere non potes ne consumas; ad quemlibet usum therapeuticum medicum vel pharmacopolam consule.
- Area inter Colți et Aluniș aream naturalem protectam includit; in ea electrum vel fossilia extrahere vetitum est.
- Quaedam data historica (anni ecclesiae, dimensiones, fodina electri, donatio anni 1578) ex traditione vel fontibus localibus veniunt et inter fontes differunt; in textu ut non verificata notantur.
- Data contactus, horarium et pretia ordinatoris (Centrul de Artă Aluniș) ea sunt quae ab ordinatore edita sunt et obsoleta esse possunt. Ductor ab ordinatore non conficitur.
- Pars de castris ASFAN prospectum ordinatorum reflectit; phaenomena aerospatialia non identificata explicationem scientificam confirmatam non habent.

## Usus localis / sine rete

Cape `index.html` ex interrete et in navigatro aperi; sine interrete operatur.

## Exportatio GPX punctorum propriorum

In „Field guide“, globulus **Export GPX** fasciculum GPX 1.1 deponit, constructum **solum ex datis propriis applicationis: punctis quae ipse notavisti** (ab 2.2.0, facultative etiam itinere quod notavisti; vide infra) (positio GPS ad petitionem lecta). Quodque punctum cum positione fit `<wpt>` (nomen = titulus tuus vel titulus chartae; descriptio = charta coniuncta, radius appropinquationis, accuratio GPS, „visitatum“), et puncta, ordine notationis, etiam iter `<rte>` formant. Puncta sine positione non exportantur; nullae sunt coordinatae praedefinitae nec semita „officialis“. Fasciculus vestigium notatum (`<trk>`) non est et **non spondet** iter tutum vel signatum. Localiter generatur; nihil mittitur.

## Mappae et fontes officiales (nexus verificati)

Pars „Practic“ nexus ad fontes officiales habet, **in rete die 27 Octobris 2026 verificatos** (paginae apertae sunt et contentum descriptum continent; non possumus spondere eas easdem mansuras):

- [Geoparcum UNESCO Terra Buzăului — Mappae et libri](https://tinutulbuzaului.org/harti-si-carti/): mappae PDF et ductores gratuiti, inter quos ductor de sedibus rupestribus;
- [Consilium Comitatus Buzău — Vestigia rupestria](https://cjbuzau.ro/vestigiile-rupestre/): praesentatio officialis vestigiorum rupestrium, inter quae Aluniș;
- Salvamont România (A.N.S.M.R.): [mappa servitiorum](https://www.salvamontromania.ro/harta-salvamont.php), [distributio territorialis](https://www.salvamontromania.ro/module.php?node=repartitie_teritoriala) et [applicatio Salvamont](https://www.salvamontromania.ro/aplicatia-salvamont.php) (signum SOS cum positione tua, solum pro numeris telephonicis in Romania registratis).

**Nota securitatis:** cum die 27 Oct. 2026 inspiceretur, index comitatuum in „Repartiție teritorială“ servitium Salvamont pro comitatu Buzău non includebat, et diurna localia ([Puterea.ro, 13 Ian. 2024](https://www.puterea.ro/?p=306423)) nuntiaverunt id institutum non esse. Ne suppone manipulum localem prope esse; in casu necessitatis **112** voca. **Mappam officialem semitarum signatarum** pro regione Colți–Aluniș quae necti posset non invenimus; ductor non officialis manet et mappa eius schematica.

## Iter peractum in GPX (facultativum, 2.2.0)

In ductore agresti: arca electionis **„Etiam iter peractum nota (in memoria tantum)“**, ex ordinatione exstincta. Dum ductor GPS accensus est, positiones in pagina tantum tenentur (non in localStorage; amittuntur in claudendo vel in „Dele omnia puncta“), usque ad 3000 puncta, determinationes minus accuratas quam 100 m et puncta propiora quam 8 m inter se neglegendo. „Export GPX“ deinde `<trk>` (cum tempore UTC per punctum) post `<rte>` addit; sine notatione, GPX est ille versionis 2.1. Probatum cum positionibus GPS **simulatis** (`tests/track-v22.test.mjs`), non in agro. Novae etiquettae fr/it/es/pt/de/hu translationes machinales sunt.

**Immutatum:** nulla est mappa officialis semitarum signatarum Colți–Aluniș quae necti possit. Quaestio die 27 Oct. 2026 solum folium „Aluniș – Poiana Cozanei“ invenit (muntii-nostri.ro, vitta rubra, 2,5 km), iter diversum cum statu editoris non confirmato, itaque non additum est.

## Historia / Index mutationum

### 2.2.0 — 2026-10-27
- Iter peractum facultativum (in memoria tantum) ut `<trk>` in GPX exportatum.

- **2.1.0 — 2026-10-27:** exportatio **GPX** punctorum ab usore notatorum (Ductor agrestis); pars „Mappae et fontes officiales“ cum 5 nexibus in rete verificatis (Geoparcum Terra Buzăului, Consilium Comitatus Buzău, Salvamont România) et nota securitatis de 112; lineae Status/Sine rete; CHANGELOG.md (praecedens: v2.0.0).

### 1.2.6 — 2026-10-23
- Consilium diei: hora reditus post mediam noctem nunc ut tempus horologii validum ostenditur (e.g. 01:00) pro 25:00–26:00 vel 28:30; monitum „post occasum“ immutatum est.
- In scherminis tactilibus (`pointer: coarse`) globuli parvi et campi datae/horae scopum tactus 44 px habent.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: scopi tactus et magnitudo minima textus; scopi tactus/textus correcti

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking.

### 1.2.2 — 2026-10-22
- Mobile: textus saltem 12 px est et globuli et campi scopos tactus maiores in scherminis angustis habent.

### 14 Octobris 2026 (v1.1.0)
- Novum: mappa caeli cum ephemeridibus localibus, index instrumentorum servatus, folium agreste impressum cum QR, fenestra „Transparență“ (fff-kit: core, label, bundle, qr, ephem, ephem-stars); `tests/fff-r8.test.mjs`. CSP: hash scripti recomputatus, nullae aliae mutationes.

### 12 Octobris 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026 (tertia inscriptio)
- Summarium Anglicum (securitas, data fundamentalia, instrumenta) pro visitatoribus qui Romanice non legunt; axe 0 violationes cum parte aperta, in thematibus claro et obscuro, ad 1280 et 360 px.

### 11 Octobris 2026 (secunda inscriptio)
- Consilium diei (ortus/occasus solis/crepusculum civile, profectio ultima, margo ante occasum) et globulus „Copiază ce îmi mai trebuie“ pro indice instrumentorum.
- Textus subsidiarius „0 din 7 pregătite“ (0 ex 7 parata) correctus (index 9 res habet).

### 11 Octobris 2026
- Horarium et pretium ordinatoris (Centrul de Artă Aluniș) nunc in applicatione monitum ferunt ea die 11 Octobris 2026 denuo verificari non potuisse et tempus indicatum (usque ad 1 Octobris) finitum esse.
- Verificatio: axe 0 violationes, nullum excessum horizontalem ad 360 px.

## Licentia

MIT — vide fasciculum `LICENSE`.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium Anglicum

URME est ductor pedester unius fasciculi, sine rete, lingua Romanica, ad iter circulare ~11 km prope Aluniș et Colți (Montes Buzău, Romania): silva, herbae medicinales, electrum, fossilia et ecclesia rupestris Aluniș. Informativus est et non officialis, monitum securitatis conspicuum habet, mappa SVG schematica (non ad navigandum) utitur, GPS non habet et nullas petitiones retis facit; ab 1.1.0 in localStorage solum signa indicis instrumentorum et duas optiones mappae caeli servat. Consilium lucis diurnae localis (ortus/occasus solis pro regione Colți) et globulum ad instrumenta deficientia exscribenda includit. Sub licentia MIT.

Novum in 1.1.0: mappa caeli sine rete pro regione Colți–Aluniș (stellae usque ad magnitudinem 5, figurae constellationum, Sol, Luna cum phase, planetae Mercurius–Saturnus; ephemerides locales), index instrumentorum perseverans, folium agreste impressibile unius paginae cum codice QR ad ductorem editum, et dialogus „Transparency“. Interfacies Romanica tantum; non instrumentum navigationis.
