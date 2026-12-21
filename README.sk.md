# URME — turistický sprievodca Aluniș–Colți (Buzăuské hory)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.4.3 · **Posledná aktualizácia:** 22. 11. 2026

**Stav:** stabilná · **Offline:** úplná

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Offline sprievodca v jedinom súbore HTML pre okružnú túru z Aluniș Retreat: les, liečivé rastliny, jantár, fosílie a skalný komplex Aluniș. Informatívny a neoficiálny.

**Živá aplikácia:** https://chiuta.github.io/URME/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

URME („Deň vo vrstvách hory“) je sprievodca na čítanie, nie navigačná aplikácia. Opisuje okruh dlhý približne 11 km (odhad, nemeraný pomocou GPS) a 5 – 6 hodín s tematickými zastávkami: les a jeho tvory, liečivé rastliny, jantár z Colți, fosílie a reliéf, Skalný kostol v Aluniși a časť o nočnej oblohe. Stránka začína rámčekom o bezpečnosti a končí sekciou „Practic“ (Praktické informácie: zhrnutie, kontakty zverejnené organizátorom, zdroje).

## Funkcie

Overené v kóde:
- Viditeľný rámček „Siguranță în munte“ (Bezpečnosť v horách): počasie, vybavenie, 112, žiadne záruky ohľadom značenia/stavu chodníka, obmedzenia mapy a GPS.
- **Terénny sprievodca (2.0)**: označte si na mieste vlastné body trasy (poloha sa číta, až keď stlačíte tlačidlo), prepojte každý s kartou a voliteľný GPS sprievodca ohlási a otvorí kartu, keď ste vo vzdialenosti 25/50/100 m; manuálny režim „Ďalšia zastávka“ funguje aj bez GPS. Žiadne preddefinované súradnice, nič neopúšťa telefón.
- Vlastná schematická SVG mapa okruhu (bez externých mapových dlaždíc) s legendou; na úzkej obrazovke sa posúva do strán.
- Skladacia sekcia „In English — safety and essentials for visitors“ (Po anglicky — bezpečnosť a základné informácie pre návštevníkov; pod rámčekom o bezpečnosti, `lang="en"`): verný preklad rámčeka „Siguranță în munte“, základných údajov (vzdialenosť, trvanie, náročnosť, sezóna) a zoznamu „Ce iei cu tine“ (Čo si vziať so sebou), bez nových informácií; zvyšok stránky zostáva v rumunčine.
- Zoznam vybavenia so zaškrtávaním a počítadlom („X z 9 pripravených“); zaškrtnutia sa teraz uchovávajú v prehliadači (pozri „Nové funkcie“). Tlačidlo „Copiază ce îmi mai trebuie“ (Skopírovať, čo ešte potrebujem) skopíruje do schránky iba nezaškrtnuté položky.
- Plánovač dňa (sekcia „Pornire“): pre dátum a čas odchodu lokálne vypočíta východ slnka, západ slnka a občiansky súmrak (oblasť Colți, približne 45,38° s. š., 26,40° v. d., podľa Wikipédie, k 11. októbru 2026) v rumunskom čase (so zohľadnením letného/zimného času), najneskorší odporúčaný odchod (6 h trasy + 1 h rezerva) a rezervu do západu slnka pre odhad sprievodcu 5 – 6 h; upozorní, ak by bol návrat po západe slnka. Zjednodušený astronomický algoritmus, 11. októbra 2026 overený voči verejnej kalkulačke pre Buzău (rozdiely niekoľkých minút, vysvetliteľné polohou); neberie do úvahy reliéf.
- Navigácia podľa sekcií so zvýraznením aktuálnej sekcie; prepínač deň/noc (pri otvorení sleduje systémové nastavenie); štýl pre tlač.
- Skladacie sekcie (história bane, „Alte urme din jur“ (Iné stopy v okolí), „De ce se numește URME“ (Prečo sa to volá URME)).

## Nové funkcie (1.1.0)

- **Hviezdna mapa** (sekcia „Noaptea“ (Noc)): zvolíte dátum a čas (rumunský čas, so zohľadnením letného/zimného času) a aplikácia nakreslí oblohu nad oblasťou Colți–Aluniș (približne 45,38° s. š., 26,40° v. d.): hviezdy do magnitúdy 5 (1627 z katalógu Hipparcos), postavy súhvezdí a rumunské názvy, Slnko, Mesiac (s nakreslenou fázou) a planéty Merkúr–Saturn. Pod mapou sa zobrazí tabuľka s výškou a azimutom telies, fázou Mesiaca, jeho východom a západom a údajom „tmavá obloha“ (Slnko pod −18° a Mesiac pod horizontom). Výpočet prebieha lokálne, s efemeridami z `fff-kit` (namerané chyby: menej než 3″ pre Slnko, Mesiac a planéty voči JPL DE421/423; pozri `fff-kit/docs/ephem.md`).
  - **Obmedzenia:** nekreslí Mliečnu dráhu, oblaky, svetelné znečistenie ani reliéf (hora zdvíha skutočný horizont); chýbajú hviezdy slabšie než magnitúda 5 a planéty Urán a Neptún (voľným okom nevidno). Mapa slúži na plánovanie, nie na bezpečnosť.
- **Zoznam vybavenia sa uchováva** medzi návštevami (`localStorage`, kľúč `urme.gear`), rovnako ako zaškrtnutia „Figuri“ (Postavy) a „Nume“ (Názvy) na hviezdnej mape (`urme.sky`). Zálohu `.fff.json` môžete vytvoriť v okne „Transparență“ (Transparentnosť; stlačte verziu v pätičke).
- **Tlačený terénny list** (sekcia „Pornire“, tlačidlo „Tipărește fișa de teren“ (Vytlačiť terénny list)): stránka s bezpečnosťou, 112, časmi denného svetla z plánovača, zoznamom vybavenia s vašimi zaškrtnutiami a QR kódom (generovaným lokálne) na zverejnený sprievodca. Bez JavaScriptu alebo bez modulu QR list chýba / zobrazí sa bez kódu.
- **Transparentnosť** (stlačením verzie v pätičke): sieť (0 externých požiadaviek), uložené kľúče, súbor so SHA-256.

Rozhranie má 8 jazykov (RO, EN, FR, IT, ES, PT, DE, HU); dlhý text sprievodcu zostáva v rumunčine a preklady okrem rumunčiny sú automatické a nekontrolované rodenými hovorcami.

## Súprava „fff-kit“

Moduly vložené do `index.html`: `core`, `label`, `bundle`, `qr`, `ephem`, `ephem-stars` (spolu približne 455 kB navyše k sprievodcovi). Bez nich zostáva sprievodca plne funkčný (otestované): hviezdna mapa sa nezobrazí. Údaje a licencie hviezdneho katalógu: `fff-kit/THIRD-PARTY.md` (Hipparcos/ESA, d3-celestial BSD-3-Clause, hipparcos-catalog MIT). `app.json` opisuje sieť, oprávnenia a SHA-256.

## Testy

`node tests/fff-r8.test.mjs` (Playwright, sieť zablokovaná; 69 kontrol): spln Mesiaca 26. októbra 2026 a nov Mesiaca 2. augusta 2027, Slnko pri západe v plánovači (nezávislý algoritmus NOAA) v štyroch dátumoch, Polárka vo výške ≈ zemepisná šírka, letné/zimné časové pásmo, uchovávanie zaškrtnutí, balík `.fff.json`, list a režim tlače (jednostranové PDF), axe-core 0 porušení (svetlá a tmavá téma, 360 px, dialóg), bez súpravy.

## Používateľská príručka

1. Pred plánovaním túry si prečítajte rámček „Siguranță în munte“.
2. Prejdite si „Pornire“ (čo si vziať, pravidlá, sezóny) a zaškrtajte zoznam vybavenia.
3. Pozrite si „Hartă“ (Mapa) kvôli poradiu zastávok; nepoužívajte ju na navigáciu.
4. Prečítajte si etapy (Plante, Chihlimbar, Fosile, Aluniș, Noaptea) v poradí, aké chcete, z navigačného panela.
5. V „Practic“ nájdete zhrnutie a kontaktné údaje zverejnené organizátorom (overte si ich priamo).
6. Stránku môžete vytlačiť; prepínač deň/noc je v pravom hornom rohu.

## Súkromie a sieť

- **Úložisko:** iba `localStorage`, lokálne v prehliadači: `urme.gear` (zaškrtnutia zoznamu vybavenia) a `urme.sky` (dve predvoľby hviezdnej mapy). Nepoužíva `sessionStorage`, IndexedDB ani cookies; údaje môžete zmazať v „Transparență“.
- **Sieť:** nevykonáva žiadne sieťové požiadavky (žiadne `fetch`, skripty, písma, obrázky ani externé mapy). CSP na stránke blokuje externé pripojenia. Externé odkazy (`tabara.asfan.online` a oficiálne zdroje uvedené nižšie) sa otvoria, iba ak na ne kliknete; samotná aplikácia na ne nevykonáva žiadnu požiadavku.
- **Oprávnenia:** nežiada žiadne oprávnenia (nepoužíva geolokáciu, kameru ani mikrofón). Aplikácia nesleduje vašu polohu.
- Neexistuje účet, telemetria ani analytika návštevnosti.

## Obmedzenia a upozornenia

- Informatívny, **neoficiálny** sprievodca; nezaručuje, že chodník je označený, otvorený alebo schodný, a nenahrádza topografickú mapu, miestneho sprievodcu ani horskú záchrannú službu (Salvamont). V núdzi: **112**.
- Schematická mapa; vzdialenosti, trvania a nadmorské výšky (~500 – 650 m) sú orientačné a autor ich nemeral pomocou GPS.
- Liečivé rastliny sú prezentované z ľudovej tradície, na vzdelávacie účely; **nie sú lekárskou radou**. Nekonzumujte rastliny ani huby, ktoré neviete s istotou identifikovať; pri akomkoľvek terapeutickom použití sa spýtajte lekára alebo lekárnika.
- Oblasť medzi Colți a Aluniș zahŕňa chránené prírodné územie; v jeho rámci je zakázané ťažiť jantár alebo fosílie.
- Niektoré historické údaje (roky kostola, rozmery, jantárová baňa, donácia z roku 1578) pochádzajú z tradície alebo miestnych zdrojov a medzi zdrojmi sa líšia; v texte sú označené ako neoverené.
- Kontaktné údaje, harmonogram a poplatky organizátora (Centrul de Artă Aluniș) sú tie, ktoré zverejnil organizátor, a môžu byť zastarané. Sprievodcu organizátor nevytvoril.
- Sekcia o tábore ASFAN odráža perspektívu organizátorov; neidentifikované vzdušné javy nemajú potvrdené vedecké vysvetlenie.

## Spustenie lokálne / offline

Stiahnite si `index.html` a otvorte ho v prehliadači; funguje bez internetu.

## Export GPX vlastných bodov

V „Field guide“ (Terénny sprievodca) tlačidlo **Export GPX** stiahne súbor GPX 1.1 zostavený **iba z vlastných údajov aplikácie: bodov, ktoré ste si označili sami** (od 2.2.0 voliteľne aj zaznamenanej trasy; pozri nižšie) (poloha GPS čítaná na požiadanie). Každý bod s polohou sa stane `<wpt>` (názov = váš popis alebo názov karty; opis = prepojená karta, polomer priblíženia, presnosť GPS, „navštívené“) a body v poradí označenia tvoria aj trasu `<rte>`. Body bez polohy sa neexportujú; neexistujú preddefinované súradnice ani „oficiálny“ chodník. Súbor nie je zaznamenaná stopa (`<trk>`) a **nezaručuje** bezpečnú ani značenú trasu. Generuje sa lokálne; nič sa neodosiela.

## Oficiálne mapy a zdroje (overené odkazy)

Sekcia „Practic“ obsahuje odkazy na oficiálne zdroje, **overené na webe 27. októbra 2026** (stránky sa otvorili a obsahujú opísaný obsah; nemôžeme zaručiť, že zostanú rovnaké):

- [Geopark UNESCO Ținutul Buzăului — Mapy a knihy](https://tinutulbuzaului.org/harti-si-carti/): bezplatné mapy a sprievodcovia vo formáte PDF vrátane sprievodcu skalnými sídlami;
- [Okresná rada Buzău — Skalné pozostatky](https://cjbuzau.ro/vestigiile-rupestre/): oficiálna prezentácia skalných pozostatkov vrátane Aluniș;
- Salvamont România (A.N.S.M.R.): [mapa služieb](https://www.salvamontromania.ro/harta-salvamont.php), [územné rozdelenie](https://www.salvamontromania.ro/module.php?node=repartitie_teritoriala) a [aplikácia Salvamont](https://www.salvamontromania.ro/aplicatia-salvamont.php) (výzva SOS s vašou polohou, iba pre telefónne čísla registrované v Rumunsku).

**Bezpečnostná poznámka:** pri kontrole 27. októbra 2026 zoznam okresov v „Repartiție teritorială“ neobsahoval službu Salvamont pre okres Buzău a miestna tlač ([Puterea.ro, 13. 1. 2024](https://www.puterea.ro/?p=306423)) uviedla, že nebola zriadená. Nepredpokladajte, že je nablízku miestny tím; v núdzi volajte **112**. **Nenašli sme oficiálnu mapu značených chodníkov** pre oblasť Colți–Aluniș, na ktorú by sa dalo odkázať; sprievodca zostáva neoficiálny a jeho mapa schematická.

## Prejdená trasa v GPX (voliteľné, 2.2.0)

V terénnom sprievodcovi: začiarkavacie políčko **„Also record the route walked (memory only)“** (Zaznamenávať aj prejdenú trasu, iba v pamäti), predvolene vypnuté. Kým je GPS sprievodca zapnutý, polohy sa uchovávajú iba na stránke (nie v localStorage; stratia sa pri zatvorení alebo pri „Delete all points“), maximálne 3000 bodov, pričom sa ignorujú určenia polohy s presnosťou horšou než 100 m a body bližšie než 8 m od seba. „Export GPX“ potom za `<rte>` pridá `<trk>` (s časom UTC pre každý bod); bez záznamu je GPX ako vo verzii 2.1. Testované so **simulovanými** polohami GPS (`tests/track-v22.test.mjs`), nie v teréne. Nové popisky fr/it/es/pt/de/hu sú strojové preklady.

**Nezmenené:** neexistuje oficiálna mapa značených chodníkov Colți–Aluniș, na ktorú by sa dalo odkázať. Vyhľadávanie z 27. októbra 2026 našlo iba list „Aluniș – Poiana Cozanei“ (muntii-nostri.ro, červený pruh, 2,5 km), čo je odlišná trasa s nepotvrdeným štatútom vydavateľa, a preto nebol pridaný.

## História / Zoznam zmien

### 2.2.0 — 2026-10-27
- Voliteľná prejdená trasa (iba v pamäti) exportovaná ako `<trk>` v GPX.

- **2.1.0 — 2026-10-27:** export **GPX** bodov označených používateľom (Terénny sprievodca); sekcia „Oficiálne mapy a zdroje“ s 5 odkazmi overenými na webe (Geopark Ținutul Buzăului, Okresná rada Buzău, Salvamont România) a bezpečnostná poznámka o 112; riadky Stav/Offline; CHANGELOG.md (predchádzajúca: v2.0.0).

### 1.2.6 — 2026-10-23
- Plánovač dňa: čas návratu po polnoci sa teraz zobrazuje ako platný čas na hodinách (napr. 01:00) namiesto 25:00 – 26:00 alebo 28:30; upozornenie „po západe slnka“ je nezmenené.
- Na dotykových obrazovkách (`pointer: coarse`) majú malé tlačidlá a polia dátumu/času dotykovú plochu 44 px.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; opravené dotykové plochy/text

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu.

### 1.2.2 — 2026-10-22
- Mobil: text má najmenej 12 px a tlačidlá a polia majú na úzkych obrazovkách väčšie dotykové plochy.

### 14. október 2026 (v1.1.0)
- Nové: hviezdna mapa s lokálnymi efemeridami, uložený zoznam vybavenia, tlačený terénny list s QR, okno „Transparență“ (fff-kit: core, label, bundle, qr, ephem, ephem-stars); `tests/fff-r8.test.mjs`. CSP: hash skriptu prepočítaný, žiadne ďalšie zmeny.

### 12. október 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii

### 11. október 2026 (tretí záznam)
- Anglické zhrnutie (bezpečnosť, základné údaje, vybavenie) pre návštevníkov, ktorí nečítajú rumunsky; axe 0 porušení pri otvorenej sekcii, v svetlej a tmavej téme, pri 1280 a 360 px.

### 11. október 2026 (druhý záznam)
- Plánovač dňa (východ/západ slnka/občiansky súmrak, najneskorší odchod, rezerva do západu slnka) a tlačidlo „Copiază ce îmi mai trebuie“ pre zoznam vybavenia.
- Opravený záložný text „0 din 7 pregătite“ (0 zo 7 pripravených) (zoznam má 9 položiek).

### 11. október 2026
- Harmonogram a poplatok organizátora (Centrul de Artă Aluniș) teraz v aplikácii nesú upozornenie, že sa 11. októbra 2026 nedali znovu overiť a že uvedená sezóna (do 1. októbra) skončila.
- Overenie: axe 0 porušení, žiadne vodorovné pretečenie pri 360 px.

## Licencia

MIT — pozri súbor `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Anglické zhrnutie

URME je jednosúborový, offline turistický sprievodca v rumunčine pre okružnú trasu dlhú približne 11 km pri Aluniși a Colți (Buzăuské hory, Rumunsko): les, liečivé rastliny, jantár, fosílie a skalný kostol v Aluniși. Je informatívny a neoficiálny, má výrazné bezpečnostné upozornenie, používa schematickú SVG mapu (nie na navigáciu), nepoužíva GPS a nevykonáva žiadne sieťové požiadavky; od 1.1.0 ukladá v localStorage iba zaškrtnutia zoznamu vybavenia a dve predvoľby hviezdnej mapy. Obsahuje lokálny plánovač denného svetla (východ/západ slnka pre oblasť Colți) a tlačidlo kopírovania chýbajúceho vybavenia. Licencovaný pod MIT.

Nové v 1.1.0: offline hviezdna mapa pre oblasť Colți–Aluniș (hviezdy do magnitúdy 5, postavy súhvezdí, Slnko, Mesiac s fázou, planéty Merkúr–Saturn; lokálne efemeridy), trvalý zoznam vybavenia, jednostranový tlačiteľný terénny list s QR kódom na zverejnený sprievodca a dialóg „Transparentnosť“. Rozhranie iba v rumunčine; nie je navigačným nástrojom.
