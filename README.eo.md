# URME — migrada gvidilo Aluniș–Colți (Montaro Buzău)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.4.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** plene

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Senreta gvidilo, en unu sola HTML-dosiero, por cirkla migrado ekde Aluniș Retreat: arbaro, kuracaj plantoj, sukceno, fosilioj kaj la Ŝtonhakita Komplekso de Aluniș. Informa kaj neoficiala.

**Retaplikaĵo:** https://chiuta.github.io/URME/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

URME („Tago en la tavoloj de la monto“) estas gvidilo por legi, ne navigada aplikaĵo. Ĝi priskribas buklon de ĉirkaŭ 11 km (takso, ne mezurita per GPS) kaj 5–6 horoj, kun temaj haltoj: la arbaro kaj ĝiaj estaĵoj, kuracaj plantoj, la sukceno de Colți, fosilioj kaj reliefo, la Ŝtona Preĝejo de Aluniș kaj sekcio pri la nokta ĉielo. La paĝo komenciĝas per sekureca skatolo kaj finiĝas per sekcio „Practic“ (Praktike) (resumo, kontaktoj publikigitaj de la organizanto, fontoj).

## Funkcioj

Kontrolitaj en la kodo:
- Videbla skatolo „Siguranță în munte“ (Sekureco en la monto): vetero, ekipaĵo, 112, neniuj garantioj pri la markado/stato de la vojo, la limoj de la mapo kaj de GPS.
- **Terena gvidilo (2.0)**: markiu viajn proprajn vojpunktojn surloke (la pozicio estas legata nur kiam vi premas la butonon), ligu ĉiun al karto, kaj la nedeviga GPS-gvidilo anoncas kaj malfermas la karton kiam vi troviĝas ene de 25/50/100 m; mana reĝimo „Sekva halto“ funkcias sen GPS. Neniuj antaŭdifinitaj koordinatoj, nenio forlasas la telefonon.
- Propra skema SVG-mapo de la buklo (sen eksteraj mapaj kaheloj), kun mapoklarigo; sur mallarĝa ekrano ĝi ruliĝas flanken.
- Faldebla sekcio „In English — safety and essentials for visitors“ (Angle — sekureco kaj esencaĵoj por vizitantoj) (sub la sekureca skatolo, `lang="en"`): fidela traduko de la skatolo „Siguranță în munte“, de la bazaj datumoj (distanco, daŭro, malfacileco, sezono) kaj de la listo „Ce iei cu tine“ (Kion preni kun vi), sen novaj informoj; la cetero de la paĝo restas en la rumana.
- Ekipaĵlisto kun kontrolsignoj kaj kalkulilo („X el 9 pretaj“); la kontrolsignoj nun restas konservitaj en la retumilo (vidu „Novaj funkcioj“). La butono „Copiază ce îmi mai trebuie“ (Kopiu kion mi ankoraŭ bezonas) kopias nur la nemarkitajn erojn al la poŝo.
- Taga planilo (la sekcio „Pornire“): por dato kaj ekiro-horo ĝi loke kalkulas sunleviĝon, sunsubiron kaj civilan krepuskon (regiono de Colți, ĉirk. 45,38° N, 26,40° E, laŭ Vikipedio, konsultita la 11-an de oktobro 2026), laŭ rumana horo (kun la somera/vintra horŝanĝo), la plej malfruan rekomendatan ekiron (6 h da vojo + 1 h rezervo) kaj la marĝenon antaŭ sunsubiro por la takso de la gvidilo de 5–6 h; ĝi avertas se la reveno estus post sunsubiro. Simpligita astronomia algoritmo, kontrolita la 11-an de oktobro 2026 kontraŭ publika kalkulilo por Buzău (diferencoj de kelkaj minutoj, klarigeblaj per la loko); ĝi ne konsideras la reliefon.
- Navigado per sekcioj kun reliefigo de la nuna sekcio; tag/nokta ŝaltilo (sekvas la sisteman agordon ĉe malfermo); presa stilo.
- Faldeblaj sekcioj (historio de la minejo, „Alte urme din jur“ (Aliaj spuroj proksime), „De ce se numește URME“ (Kial ĝi nomiĝas URME)).

## Novaj funkcioj (1.1.0)

- **Ĉielmapo** (la sekcio „Noaptea“ (Nokto)): vi elektas la daton kaj horon (rumana horo, kun la somera/vintra horŝanĝo) kaj la aplikaĵo desegnas la ĉielon super la regiono Colți–Aluniș (ĉirk. 45,38° N, 26,40° E): stelojn ĝis grando 5 (1627 el la katalogo Hipparcos), la konstelaciajn figurojn kaj rumanajn nomojn, la Sunon, la Lunon (kun desegnita fazo) kaj la planedojn Merkuro–Saturno. Sub la mapo aperas tabelo kun la alteco kaj azimuto de la korpoj, la fazo de la Luno, ĝia leviĝo kaj subiro kaj indiko „malluma ĉielo“ (Suno sub −18° kaj Luno sub la horizonto). La kalkulo okazas loke, per la efemeridoj de `fff-kit` (mezuritaj eraroj: sub 3″ por la Suno, la Luno kaj la planedoj kompare kun JPL DE421/423; vidu `fff-kit/docs/ephem.md`).
  - **Limoj:** ĝi ne desegnas la Lakteon, nubojn, lumpoluon aŭ reliefon (la monto levas la veran horizonton); mankas steloj pli malfortaj ol grando 5 kaj la planedoj Urano kaj Neptuno (nevideblaj per nuda okulo). La mapo servas al planado, ne al sekureco.
- **La ekipaĵlisto estas konservata** inter vizitoj (`localStorage`, ŝlosilo `urme.gear`), same kiel la kontrolsignoj „Figuri“ (Figuroj) kaj „Nume“ (Nomoj) de la ĉielmapo (`urme.sky`). Vi povas fari rezervkopion `.fff.json` el la fenestro „Transparență“ (Travidebleco) (premu la version en la piedlinio).
- **Presita terena folio** (la sekcio „Pornire“, butono „Tipărește fișa de teren“ (Presu la terenan folion)): paĝo kun sekureco, 112, la horoj de taglumo el la planilo, la ekipaĵlisto kun viaj kontrolsignoj kaj QR-kodo (generita loke) al la publikigita gvidilo. Sen JavaScript aŭ sen la QR-modulo la folio mankas / aperas sen la kodo.
- **Travidebleco** (premante la version en la piedlinio): reto (0 eksteraj petoj), konservitaj ŝlosiloj, dosiero kun SHA-256.

La interfaco havas 8 lingvojn (RO, EN, FR, IT, ES, PT, DE, HU); la longa teksto de la gvidilo restas en la rumana, kaj la tradukoj krom la rumana estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj.

## La ilaro „fff-kit“

Moduloj enmetitaj en `index.html`: `core`, `label`, `bundle`, `qr`, `ephem`, `ephem-stars` (ĉirkaŭ 455 kB entute aldone al la gvidilo). Sen ili la gvidilo restas plene funkcia (testite): la ĉielmapo ne aperas. Datumoj kaj permesiloj de la stela katalogo: `fff-kit/THIRD-PARTY.md` (Hipparcos/ESA, d3-celestial BSD-3-Clause, hipparcos-catalog MIT). `app.json` priskribas la reton, la permesojn kaj la SHA-256.

## Testoj

`node tests/fff-r8.test.mjs` (Playwright, reto blokita; 69 kontroloj): plena Luno la 26-an de oktobro 2026 kaj nova Luno la 2-an de aŭgusto 2027, la Suno ĉe sunsubiro en la planilo (sendependa algoritmo de NOAA) en kvar datoj, la Polusa Stelo je alteco ≈ latitudo, la somera/vintra horzono, persisto de la kontrolsignoj, pakaĵo `.fff.json`, la folio kaj presa reĝimo (unupaĝa PDF), axe-core 0 malobservoj (hela kaj malhela etoso, 360 px, dialogo), sen la ilaro.

## Uzogvido

1. Legu la skatolon „Siguranță în munte“ antaŭ ol plani la migradon.
2. Trapasu „Pornire“ (kion preni, reguloj, sezonoj) kaj markadu la ekipaĵliston.
3. Konsultu „Hartă“ (Mapo) por la ordo de la haltoj; ne uzu ĝin por navigado.
4. Legu la etapojn (Plante, Chihlimbar, Fosile, Aluniș, Noaptea) en la ordo, kiun vi deziras, el la navigada breto.
5. En „Practic“ vi trovas la resumon kaj la kontaktajn datumojn publikigitajn de la organizanto (kontrolu ilin rekte).
6. Vi povas presi la paĝon; la tag/nokta ŝaltilo troviĝas en la supra dekstra angulo.

## Privateco kaj reto

- **Konservado:** nur `localStorage`, loka en la retumilo: `urme.gear` (la kontrolsignoj de la ekipaĵlisto) kaj `urme.sky` (du preferoj de la ĉielmapo). Ĝi ne uzas `sessionStorage`, IndexedDB aŭ kuketojn; vi povas forigi la datumojn el „Transparență“.
- **Reto:** ĝi faras neniujn retajn petojn (neniu `fetch`, skriptoj, tiparoj, bildoj aŭ eksteraj mapoj). La CSP en la paĝo blokas eksterajn konektojn. La eksteraj ligiloj (`tabara.asfan.online` kaj la oficialaj fontoj listigitaj sube) malfermiĝas nur se vi klakas ilin; la aplikaĵo mem faras neniun peton al ili.
- **Permesoj:** ĝi petas neniujn permesojn (ĝi ne uzas geolokigon, kameraon aŭ mikrofonon). La aplikaĵo ne spuras vian pozicion.
- Ne ekzistas konto, telemetrio aŭ trafika analizo.

## Limoj kaj avertoj

- Informa, **neoficiala** gvidilo; ĝi ne garantias ke la vojo estas markita, malfermita aŭ trapasebla kaj ne anstataŭas la topografian mapon, la lokan gvidiston aŭ la monta savservon (Salvamont). En krizo: **112**.
- Skema mapo; la distancoj, daŭroj kaj altitudoj (~500–650 m) estas indikaj kaj ne estis mezuritaj per GPS de la aŭtoro.
- Kuracaj plantoj estas prezentitaj laŭ popola tradicio, por edukaj celoj; **ili ne estas medicina konsilo**. Ne konsumu plantojn aŭ fungojn, kiujn vi ne povas identigi certe; por ajna terapia uzo, demandu kuraciston aŭ apotekiston.
- La areo inter Colți kaj Aluniș inkluzivas protektitan naturan areon; en ĝi, ĉerpi sukcenon aŭ fosiliojn estas malpermesite.
- Kelkaj historiaj datumoj (la jaroj de la preĝejo, dimensioj, la sukcenmino, la donaco de 1578) devenas el tradicio aŭ lokaj fontoj kaj diferencas inter fontoj; ili estas markitaj kiel nekontrolitaj en la teksto.
- La kontaktaj datumoj, horaro kaj tarifoj de la organizanto (Centrul de Artă Aluniș) estas tiuj publikigitaj de la organizanto kaj povas esti malaktualaj. La gvidilo ne estas farita de la organizanto.
- La sekcio pri la tendaro de ASFAN reflektas la perspektivon de la organizantoj; neidentigitaj aerspacaj fenomenoj ne havas konfirmitan sciencan klarigon.

## Funkciigo loke / senrete

Elŝutu `index.html` kaj malfermu ĝin en retumilo; ĝi funkcias sen interreto.

## GPX-eksporto de viaj propraj punktoj

En „Field guide“, la butono **Export GPX** elŝutas dosieron GPX 1.1 konstruitan **nur el la propraj datumoj de la aplikaĵo: la punktoj kiujn vi mem markis** (ekde 2.2.0, laŭvole ankaŭ la vojo kiun vi registris; vidu sube) (GPS-pozicio legita laŭpete). Ĉiu punkto kun pozicio fariĝas `<wpt>` (nomo = via etikedo aŭ la titolo de la karto; priskribo = ligita karto, alproksimiĝa radiuso, GPS-precizeco, „vizitita“), kaj la punktoj, laŭ la ordo de markado, ankaŭ formas itineron `<rte>`. Punktoj sen pozicio ne estas eksportitaj; ne ekzistas antaŭdifinitaj koordinatoj nek „oficiala“ vojo. La dosiero ne estas registrita spuro (`<trk>`) kaj **ne garantias** sekuran aŭ markitan itineron. Ĝi estas generita loke; nenio estas sendita.

## Oficialaj mapoj kaj fontoj (kontrolitaj ligiloj)

La sekcio „Practic“ havas ligilojn al oficialaj fontoj, **kontrolitaj en la reto la 27-an de oktobro 2026** (la paĝoj malfermiĝis kaj enhavas la priskribitan enhavon; ni ne povas garantii ke ili restos samaj):

- [Geoparko UNESKO Tero de Buzău — Mapoj kaj libroj](https://tinutulbuzaului.org/harti-si-carti/): senpagaj PDF-mapoj kaj gvidiloj, inkluzive gvidilon pri la ŝtonhakitaj setlejoj;
- [Provinca Konsilio de Buzău — Ŝtonhakitaj restaĵoj](https://cjbuzau.ro/vestigiile-rupestre/): la oficiala prezento de la ŝtonhakitaj restaĵoj, inkluzive Aluniș;
- Salvamont România (A.N.S.M.R.): [mapo de la servoj](https://www.salvamontromania.ro/harta-salvamont.php), [teritoria distribuo](https://www.salvamontromania.ro/module.php?node=repartitie_teritoriala) kaj [la aplikaĵo Salvamont](https://www.salvamontromania.ro/aplicatia-salvamont.php) (SOS-alarmo kun via pozicio, nur por telefonnumeroj registritaj en Rumanio).

**Sekureca noto:** kiam kontrolite la 27-an de okt. 2026, la listo de provincoj en „Repartiție teritorială“ ne inkluzivis servon Salvamont por la provinco Buzău, kaj loka gazetaro ([Puterea.ro, 13 jan. 2024](https://www.puterea.ro/?p=306423)) raportis ke ĝi ne estis starigita. Ne supozu ke loka teamo troviĝas proksime; en krizo telefonu **112**. **Ni ne trovis oficialan mapon de markitaj vojoj** por la regiono Colți–Aluniș, kiun oni povus ligi; la gvidilo restas neoficiala kaj ĝia mapo skema.

## Irita itinero en GPX (laŭvola, 2.2.0)

En la terena gvidilo: la markobutono **„Registri ankaŭ la iritan itineron (nur en memoro)“**, defaŭlte malŝaltita. Dum la GPS-gvidilo estas ŝaltita, la pozicioj estas tenataj nur en la paĝo (ne en localStorage; perditaj ĉe fermo aŭ ĉe „Forigi ĉiujn punktojn“), ĝis 3000 punktoj, ignorante determinojn malpli precizajn ol 100 m kaj punktojn pli proksimajn ol 8 m unu al la alia. „Export GPX“ tiam aldonas `<trk>` (kun UTC-tempo por punkto) post la `<rte>`; sen registrado, la GPX estas tiu de 2.1. Testite per **simulitaj** GPS-pozicioj (`tests/track-v22.test.mjs`), ne surfelde. Novaj etikedoj en fr/it/es/pt/de/hu estas maŝintradukoj.

**Senŝanĝe:** ne ekzistas oficiala mapo de la markitaj vojoj Colți–Aluniș por ligi. Serĉo la 27-an de okt. 2026 trovis nur la folion „Aluniș – Poiana Cozanei“ (muntii-nostri.ro, ruĝa strio, 2,5 km), alia itinero kun nekonfirmita statuso de la eldonanto, tial ĝi ne estis aldonita.

## Historio / Ŝanĝoprotokolo

### 2.2.0 — 2026-10-27
- Laŭvola irita itinero (nur en memoro) eksportita kiel `<trk>` en GPX.

- **2.1.0 — 2026-10-27:** **GPX**-eksporto de la punktoj markitaj de la uzanto (Terena gvidilo); sekcio „Oficialaj mapoj kaj fontoj“ kun 5 ligiloj kontrolitaj en la reto (Geoparko Tero de Buzău, Provinca Konsilio de Buzău, Salvamont România) kaj sekureca noto pri 112; linioj Stato/Senrete; CHANGELOG.md (antaŭa: v2.0.0).

### 1.2.6 — 2026-10-23
- Taga planilo: reveno-horo post noktomezo nun montriĝas kiel valida horloĝa tempo (ekz. 01:00) anstataŭ 25:00–26:00 aŭ 28:30; la averto „post sunsubiro“ estas senŝanĝa.
- Sur tuŝekranoj (`pointer: coarse`) la malgrandaj butonoj kaj la kampoj de dato/horo havas tuŝcelon de 44 px.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco; tuŝceloj/teksto korektitaj

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ klakŝtelo (clickjacking).

### 1.2.2 — 2026-10-22
- Poŝtelefone: la teksto estas almenaŭ 12 px kaj la butonoj kaj kampoj havas pli grandajn tuŝcelojn sur mallarĝaj ekranoj.

### 14-a de oktobro 2026 (v1.1.0)
- Nova: ĉielmapo kun lokaj efemeridoj, konservita ekipaĵlisto, presita terena folio kun QR, la fenestro „Transparență“ (fff-kit: core, label, bundle, qr, ephem, ephem-stars); `tests/fff-r8.test.mjs`. CSP: la haketo de la skripto rekalkulita, neniuj aliaj ŝanĝoj.

### 12-a de oktobro 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo

### 11-a de oktobro 2026 (tria enskribo)
- Angla resumo (sekureco, bazaj datumoj, ekipaĵo) por vizitantoj kiuj ne legas la rumanan; axe 0 malobservoj kun la sekcio malfermita, en hela kaj malhela etoso, je 1280 kaj 360 px.

### 11-a de oktobro 2026 (dua enskribo)
- Taga planilo (sunleviĝo/sunsubiro/civila krepusko, plej malfrua ekiro, marĝeno antaŭ sunsubiro) kaj butono „Copiază ce îmi mai trebuie“ por la ekipaĵlisto.
- Korektita la anstataŭa teksto „0 din 7 pregătite“ (0 el 7 pretaj) (la listo havas 9 erojn).

### 11-a de oktobro 2026
- La horaro kaj tarifo de la organizanto (Centrul de Artă Aluniș) nun portas, en la aplikaĵo, avizon ke ili ne povis esti rekontrolitaj la 11-an de oktobro 2026 kaj ke la indikita sezono (ĝis la 1-a de oktobro) finiĝis.
- Kontrolo: axe 0 malobservoj, neniu horizontala superfluo je 360 px.

## Licenco

MIT — vidu la dosieron `LICENSE`.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Angla resumo

URME estas unudosiera, senreta migrada gvidilo en la rumana por cirkla itinero de ~11 km proksime de Aluniș kaj Colți (Montaro Buzău, Rumanio): arbaro, kuracaj plantoj, sukceno, fosilioj kaj la ŝtonhakita preĝejo de Aluniș. Ĝi estas informa kaj neoficiala, havas elstaran sekurecan avizon, uzas skeman SVG-mapon (ne por navigado), ne uzas GPS kaj faras neniujn retajn petojn; ekde 1.1.0 ĝi konservas en localStorage nur la kontrolsignojn de la ekipaĵlisto kaj du preferojn de la ĉielmapo. Ĝi inkluzivas lokan planilon de taglumo (sunleviĝo/sunsubiro por la regiono Colți) kaj butonon por kopii mankantan ekipaĵon. Permesilo MIT.

Nova en 1.1.0: senreta ĉielmapo por la regiono Colți–Aluniș (steloj ĝis grando 5, konstelaciaj figuroj, Suno, Luno kun fazo, planedoj Merkuro–Saturno; lokaj efemeridoj), persista ekipaĵlisto, unupaĝa presebla terena folio kun QR-kodo al la publikigita gvidilo, kaj la dialogo „Transparency“. Nur rumana interfaco; ne navigada ilo.
