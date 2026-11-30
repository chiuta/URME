# URME — Turistický průvodce Aluniș–Colți (Buzăuské hory)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.4.3 · **Poslední aktualizace:** 22. 11. 2026

**Stav:** stabilní · **Offline:** kompletní

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Offline průvodce v jediném souboru HTML pro okružní túru vycházející z Aluniș Retreat: les, léčivé rostliny, jantar, zkameněliny a skalní komplex Aluniș. Informativní a neoficiální.

**Živá aplikace:** https://chiuta.github.io/URME/

![Snímek obrazovky](screenshot.en.png)

## Co to je

URME („Den ve vrstvách hory“) je průvodce ke čtení, nikoli navigační aplikace. Popisuje okruh dlouhý asi 11 km (odhad, neměřeno GPS) a 5–6 hodin s tematickými zastávkami: les a jeho obyvatelé, léčivé rostliny, jantar z Colți, zkameněliny a reliéf, skalní kostel v Aluniși a část o noční obloze. Stránka začíná rámečkem s bezpečnostními pokyny a končí sekcí „Practic“ (Praktické informace) (shrnutí, kontakty zveřejněné pořadatelem, zdroje).

## Funkce

Ověřeno v kódu:
- Viditelný rámeček „Siguranță în munte“ (Bezpečnost v horách): počasí, vybavení, 112, žádné záruky ohledně značení/stavu trasy, omezení mapy a GPS.
- **Terénní průvodce (2.0)**: vlastní body trasy si na místě označíte sami (poloha se čte pouze po stisknutí tlačítka), každý z nich propojíte s kartou a volitelný GPS průvodce ohlásí a otevře kartu, jakmile jste v okruhu 25/50/100 m; ruční režim „Další zastávka“ funguje bez GPS. Žádné předdefinované souřadnice, nic neopouští telefon.
- Vlastní schematická SVG mapa okruhu (bez externích mapových dlaždic) s legendou; na úzké obrazovce se posouvá do stran.
- Rozbalovací sekce „In English — safety and essentials for visitors“ (pod bezpečnostním rámečkem, `lang="en"`): věrný překlad rámečku „Siguranță în munte“, základních údajů (vzdálenost, doba trvání, obtížnost, sezóna) a seznamu „Ce iei cu tine“ (Co si vzít s sebou), bez nových informací; zbytek stránky zůstává v rumunštině.
- Seznam vybavení se zaškrtávátky a počítadlem („X z 9 připraveno“); zaškrtnutí se nyní uchovávají v prohlížeči (viz „Nové funkce“). Tlačítko „Copiază ce îmi mai trebuie“ (Zkopírovat, co ještě potřebuji) zkopíruje do schránky pouze nezaškrtnuté položky.
- Plánovač dne (sekce „Pornire“): pro zadané datum a čas odchodu lokálně vypočítá východ slunce, západ slunce a občanský soumrak (oblast Colți, přibližně 45,38° s. š., 26,40° v. d., podle Wikipedie, přístup 11. října 2026) v rumunském čase (se změnou letního/zimního času), nejzazší doporučený čas odchodu (6 h trasy + 1 h rezerva) a rezervu před západem slunce pro odhad průvodce 5–6 h; upozorní, pokud by návrat vyšel po západu slunce. Zjednodušený astronomický algoritmus, ověřený 11. října 2026 veřejnou kalkulačkou pro Buzău (odchylky několika minut, vysvětlitelné polohou); nezohledňuje reliéf.
- Navigace po sekcích se zvýrazněním aktuální sekce; přepínač den/noc (při otevření se řídí nastavením systému); styl pro tisk.
- Rozbalovací sekce (historie dolu, „Alte urme din jur“ (Další stopy v okolí), „De ce se numește URME“ (Proč se to jmenuje URME)).

## Nové funkce (1.1.0)

- **Hvězdná mapa** (sekce „Noaptea“ (Noc)): zvolíte datum a čas (rumunský čas, se změnou letního/zimního času) a aplikace vykreslí oblohu nad oblastí Colți–Aluniș (přibližně 45,38° s. š., 26,40° v. d.): hvězdy do magnitudy 5 (1627 z katalogu Hipparcos), obrazce souhvězdí a rumunské názvy, Slunce, Měsíc (s nakreslenou fází) a planety Merkur–Saturn. Pod mapou se zobrazí tabulka s výškou a azimutem těles, fází Měsíce, jeho východem a západem a údajem „tmavá obloha“ (Slunce pod −18° a Měsíc pod obzorem). Výpočet probíhá lokálně s efemeridami z `fff-kit` (naměřené chyby: pod 3″ u Slunce, Měsíce a planet vůči JPL DE421/423; viz `fff-kit/docs/ephem.md`).
  - **Omezení:** nekreslí Mléčnou dráhu, mraky, světelné znečištění ani reliéf (hora zvyšuje skutečný obzor); chybí hvězdy slabší než magnituda 5 a planety Uran a Neptun (okem neviditelné). Mapa slouží k plánování, nikoli k zajištění bezpečnosti.
- **Seznam vybavení se uchovává** mezi návštěvami (`localStorage`, klíč `urme.gear`), stejně jako zaškrtnutí „Figuri“ (Obrazce) a „Nume“ (Názvy) hvězdné mapy (`urme.sky`). Zálohu `.fff.json` můžete vytvořit v okně „Transparență“ (Transparentnost) (stiskněte verzi v zápatí).
- **Tištěný terénní list** (sekce „Pornire“, tlačítko „Tipărește fișa de teren“ (Vytisknout terénní list)): stránka s bezpečnostními pokyny, 112, hodinami denního světla z plánovače, seznamem vybavení s vašimi zaškrtnutími a QR kódem (generovaným lokálně) odkazujícím na zveřejněného průvodce. Bez JavaScriptu nebo bez modulu QR list chybí / objeví se bez kódu.
- **Transparentnost** (stisknutím verze v zápatí): síť (0 externích požadavků), uložené klíče, soubor se SHA-256.

Rozhraní má 8 jazyků (RO, EN, FR, IT, ES, PT, DE, HU); dlouhý text průvodce zůstává v rumunštině a překlady jiné než rumunské jsou automatické a nebyly ověřeny rodilými mluvčími.

## Sada „fff-kit“

Moduly vložené do `index.html`: `core`, `label`, `bundle`, `qr`, `ephem`, `ephem-stars` (celkem asi 455 kB navíc k průvodci). Bez nich zůstává průvodce plně funkční (otestováno): hvězdná mapa se nezobrazí. Data a licence hvězdného katalogu: `fff-kit/THIRD-PARTY.md` (Hipparcos/ESA, d3-celestial BSD-3-Clause, hipparcos-catalog MIT). `app.json` popisuje síť, oprávnění a SHA-256.

## Testy

`node tests/fff-r8.test.mjs` (Playwright, síť zablokována; 69 kontrol): úplněk 26. října 2026 a nov 2. srpna 2027, Slunce při západu v plánovači (nezávislý algoritmus NOAA) ve čtyřech datech, Polárka ve výšce ≈ zeměpisná šířka, letní/zimní časové pásmo, trvalost zaškrtnutí, balíček `.fff.json`, list a tiskový režim (jednostránkové PDF), axe-core 0 porušení (světlé i tmavé téma, 360 px, dialog), bez sady.

## Uživatelská příručka

1. Před plánováním túry si přečtěte rámeček „Siguranță în munte“.
2. Projděte „Pornire“ (co si vzít, pravidla, sezóny) a zaškrtejte seznam vybavení.
3. V „Hartă“ (Mapa) najdete pořadí zastávek; nepoužívejte ji k navigaci.
4. Etapy (Plante, Chihlimbar, Fosile, Aluniș, Noaptea) čtěte v libovolném pořadí z navigační lišty.
5. V „Practic“ najdete shrnutí a kontaktní údaje zveřejněné pořadatelem (ověřte si je přímo u něj).
6. Stránku můžete vytisknout; přepínač den/noc je v pravém horním rohu.

## Soukromí a síť

- **Úložiště:** pouze `localStorage`, lokální v prohlížeči: `urme.gear` (zaškrtnutí seznamu vybavení) a `urme.sky` (dvě předvolby hvězdné mapy). Nepoužívá `sessionStorage`, IndexedDB ani cookies; data můžete smazat v okně „Transparență“.
- **Síť:** nevytváří žádné síťové požadavky (žádné `fetch`, skripty, písma, obrázky ani externí mapy). CSP na stránce blokuje externí připojení. Externí odkazy (`tabara.asfan.online` a níže uvedené oficiální zdroje) se otevřou, jen když na ně kliknete; aplikace sama na ně žádný požadavek neodesílá.
- **Oprávnění:** nežádá žádná oprávnění (nepoužívá geolokaci, kameru ani mikrofon). Aplikace nesleduje vaši polohu.
- Neexistuje účet, telemetrie ani analytika provozu.

## Omezení a upozornění

- Informativní, **neoficiální** průvodce; nezaručuje, že je trasa označena, otevřena nebo schůdná, a nenahrazuje topografickou mapu, místního průvodce ani horskou záchrannou službu (Salvamont). V nouzi: **112**.
- Schematická mapa; vzdálenosti, doby trvání a nadmořské výšky (~500–650 m) jsou orientační a autor je neměřil pomocí GPS.
- Léčivé rostliny jsou představeny z lidové tradice, pro vzdělávací účely; **nejde o lékařskou radu**. Nekonzumujte rostliny ani houby, které nedokážete s jistotou určit; pro jakékoli léčebné použití se zeptejte lékaře nebo lékárníka.
- Oblast mezi Colți a Aluniș zahrnuje chráněné přírodní území; uvnitř je zakázáno těžit jantar nebo zkameněliny.
- Některé historické údaje (roky kostela, rozměry, jantarový důl, donace z roku 1578) pocházejí z tradice nebo místních zdrojů a mezi zdroji se liší; v textu jsou označeny jako neověřené.
- Kontaktní údaje, program a poplatky pořadatele (Centrul de Artă Aluniș) jsou ty, které pořadatel zveřejnil, a mohou být zastaralé. Průvodce nevytvořil pořadatel.
- Sekce o táboře ASFAN odráží perspektivu pořadatelů; neidentifikované letecké a kosmické jevy nemají potvrzené vědecké vysvětlení.

## Lokální / offline spuštění

Stáhněte `index.html` a otevřete jej v prohlížeči; funguje bez internetu.

## Export GPX vlastních bodů

V „Field guide“ (Terénní průvodce) tlačítko **Export GPX** stáhne soubor GPX 1.1 sestavený **pouze z vlastních dat aplikace: bodů, které jste si sami označili** (od verze 2.2.0 volitelně i zaznamenané trasy; viz níže) (poloha GPS čtená na požádání). Každý bod s polohou se stane `<wpt>` (název = váš popisek nebo název karty; popis = propojená karta, poloměr přiblížení, přesnost GPS, „navštíveno“) a body v pořadí označení tvoří také trasu `<rte>`. Body bez polohy se neexportují; neexistují žádné předdefinované souřadnice ani „oficiální“ stezka. Soubor není zaznamenaná stopa (`<trk>`) a **nezaručuje** bezpečnou ani označenou trasu. Generuje se lokálně; nic se neodesílá.

## Oficiální mapy a zdroje (ověřené odkazy)

Sekce „Practic“ obsahuje odkazy na oficiální zdroje, **ověřené na webu 27. října 2026** (stránky se otevřely a obsahují popsaný obsah; nemůžeme zaručit, že zůstanou stejné):

- [Geopark UNESCO Țara Buzăului — Mapy a knihy](https://tinutulbuzaului.org/harti-si-carti/): bezplatné mapy a průvodce v PDF, včetně průvodce skalními sídly;
- [Rada župy Buzău — Skalní pozůstatky](https://cjbuzau.ro/vestigiile-rupestre/): oficiální prezentace skalních pozůstatků, včetně Alunișe;
- Salvamont România (A.N.S.M.R.): [mapa služeb](https://www.salvamontromania.ro/harta-salvamont.php), [územní rozdělení](https://www.salvamontromania.ro/module.php?node=repartitie_teritoriala) a [aplikace Salvamont](https://www.salvamontromania.ro/aplicatia-salvamont.php) (SOS upozornění s vaší polohou, pouze pro telefonní čísla registrovaná v Rumunsku).

**Bezpečnostní poznámka:** při kontrole 27. října 2026 seznam žup v „Repartiție teritorială“ neobsahoval službu Salvamont pro župu Buzău a místní tisk ([Puterea.ro, 13. 1. 2024](https://www.puterea.ro/?p=306423)) uvedl, že nebyla zřízena. Nepředpokládejte, že je poblíž místní tým; v nouzi volejte **112**. **Nenašli jsme oficiální mapu značených stezek** pro oblast Colți–Aluniș, kterou by bylo možné odkázat; průvodce zůstává neoficiální a jeho mapa schematická.

## Ušlá trasa v GPX (volitelné, 2.2.0)

V terénním průvodci: políčko **„Also record the route walked (memory only)“** (Zaznamenávat také ušlou trasu (pouze v paměti)), ve výchozím stavu vypnuté. Při zapnutém GPS průvodci se polohy uchovávají pouze na stránce (nikoli v localStorage; zmizí při zavření nebo při „Delete all points“), nejvýše 3000 bodů, přičemž se ignorují určení méně přesná než 100 m a body bližší než 8 m od sebe. „Export GPX“ pak za `<rte>` přidá `<trk>` (s časem UTC u každého bodu); bez záznamu je GPX stejné jako ve verzi 2.1. Testováno se **simulovanými** polohami GPS (`tests/track-v22.test.mjs`), nikoli v terénu. Nové popisky fr/it/es/pt/de/hu jsou strojové překlady.

**Beze změny:** neexistuje oficiální mapa značených stezek Colți–Aluniș, na kterou by bylo možné odkázat. Hledání 27. října 2026 našlo pouze list „Aluniș – Poiana Cozanei“ (muntii-nostri.ro, červený pruh, 2,5 km), tedy jinou trasu s nepotvrzeným statutem vydavatele, proto nebyl přidán.

## Historie / Seznam změn

### 2.2.0 — 2026-10-27
- Volitelná ušlá trasa (pouze v paměti) exportovaná jako `<trk>` v GPX.

- **2.1.0 — 2026-10-27:** export **GPX** bodů označených uživatelem (Terénní průvodce); sekce „Oficiální mapy a zdroje“ s 5 odkazy ověřenými na webu (Geopark Țara Buzăului, Rada župy Buzău, Salvamont România) a bezpečnostní poznámka k 112; řádky Stav/Offline; CHANGELOG.md (předchozí: v2.0.0).

### 1.2.6 — 2026-10-23
- Plánovač dne: čas návratu po půlnoci se nyní zobrazuje jako platný čas na hodinách (např. 01:00) místo 25:00–26:00 nebo 28:30; upozornění „po západu slunce“ se nemění.
- Na dotykových obrazovkách (`pointer: coarse`) mají malá tlačítka a pole data/času dotykovou plochu 44 px.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimální velikost textu; opraveny dotykové plochy/text

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu.

### 1.2.2 — 2026-10-22
- Mobil: text má alespoň 12 px a tlačítka a pole mají na úzkých obrazovkách větší dotykové plochy.

### 14. října 2026 (v1.1.0)
- Nové: hvězdná mapa s lokálními efemeridami, uložený seznam vybavení, tištěný terénní list s QR, okno „Transparență“ (fff-kit: core, label, bundle, qr, ephem, ephem-stars); `tests/fff-r8.test.mjs`. CSP: přepočítán hash skriptu, žádné jiné změny.

### 12. října 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci

### 11. října 2026 (třetí záznam)
- Anglické shrnutí (bezpečnost, základní údaje, vybavení) pro návštěvníky, kteří nečtou rumunsky; axe 0 porušení s otevřenou sekcí, ve světlém i tmavém tématu, při 1280 a 360 px.

### 11. října 2026 (druhý záznam)
- Plánovač dne (východ/západ slunce/občanský soumrak, nejzazší odchod, rezerva před západem slunce) a tlačítko „Copiază ce îmi mai trebuie“ pro seznam vybavení.
- Opraven záložní text „0 din 7 pregătite“ (0 ze 7 připraveno) (seznam má 9 položek).

### 11. října 2026
- Program a poplatek pořadatele (Centrul de Artă Aluniș) nyní v aplikaci nesou upozornění, že je 11. října 2026 nebylo možné znovu ověřit a že uvedená sezóna (do 1. října) skončila.
- Ověření: axe 0 porušení, žádné vodorovné přetékání při 360 px.

## Licence

MIT — viz soubor `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## English summary

URME je offline průvodce v jediném souboru v rumunském jazyce pro okružní trasu dlouhou ~11 km poblíž Alunișe a Colți (Buzăuské hory, Rumunsko): les, léčivé rostliny, jantar, zkameněliny a skalní kostel v Aluniși. Je informativní a neoficiální, má výrazné bezpečnostní upozornění, používá schematickou mapu SVG (nikoli k navigaci), nepoužívá GPS a nevytváří žádné síťové požadavky; od verze 1.1.0 ukládá do localStorage pouze zaškrtnutí seznamu vybavení a dvě předvolby hvězdné mapy. Zahrnuje lokální plánovač denního světla (východ/západ slunce pro oblast Colți) a tlačítko pro zkopírování chybějícího vybavení. Licencováno pod MIT.

Nové v 1.1.0: offline hvězdná mapa pro oblast Colți–Aluniș (hvězdy do magnitudy 5, obrazce souhvězdí, Slunce, Měsíc s fází, planety Merkur–Saturn; lokální efemeridy), trvalý seznam vybavení, jednostránkový tisknutelný terénní list s QR kódem odkazujícím na zveřejněného průvodce a dialog „Transparentnost“. Rozhraní pouze v rumunštině; nejde o navigační nástroj.
