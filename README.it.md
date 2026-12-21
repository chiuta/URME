# URME — guida escursionistica Aluniș–Colți (Monti Buzău)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · **Italiano** · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versione:** 2.4.4 · **Ultimo aggiornamento:** 2026-11-30

**Stato:** stabile · **Offline:** completo

Lingue dell'interfaccia: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Guida offline, in un unico file HTML, per un'escursione ad anello con partenza da Aluniș Retreat: foresta, piante medicinali, ambra, fossili e il complesso rupestre di Aluniș. Informativa e non ufficiale.

**App online:** https://chiuta.github.io/URME/

![Schermata](screenshot.it.png)

## Che cos'è

URME («Un giorno negli strati della montagna») è una guida da leggere, non un'app di navigazione. Descrive un anello di circa 11 km (stima, non misurata con GPS) e di 5–6 ore, con soste tematiche: la foresta e i suoi abitanti, le piante medicinali, l'ambra di Colți, i fossili e il rilievo, la Chiesa nella Roccia di Aluniș e una sezione sul cielo notturno. La pagina inizia con un riquadro di sicurezza e termina con una sezione «Practic» (Pratico) (riepilogo, contatti pubblicati dall'organizzatore, fonti).

## Funzioni

Verificate nel codice:
- Riquadro visibile «Siguranță în munte» (Sicurezza in montagna): meteo, attrezzatura, 112, assenza di garanzie sulla segnaletica/sullo stato del sentiero, limiti della mappa e del GPS.
- Mappa schematica SVG propria dell'anello (senza tessere di mappa esterne), con legenda; su schermo stretto scorre lateralmente.
- Sezione comprimibile «In English — safety and essentials for visitors» (sotto il riquadro di sicurezza, `lang="en"`): traduzione fedele del riquadro «Siguranță în munte», dei dati di base (distanza, durata, difficoltà, stagione) e dell'elenco «Ce iei cu tine» (Cosa porti con te), senza informazioni nuove; il resto della pagina resta in rumeno.
- Elenco dell'attrezzatura con spunte e contatore («X su 9 pronti»); le spunte vengono ora conservate nel browser (vedi «Novità»). Il pulsante «Copiază ce îmi mai trebuie» (Copia ciò che mi serve ancora) copia negli appunti solo gli elementi non spuntati.
- Pianificatore della giornata (sezione «Pornire»): per una data e un'ora di partenza calcola localmente l'alba, il tramonto e il crepuscolo civile (zona di Colți, circa 45,38° N, 26,40° E, secondo Wikipedia, consultata l'11 ottobre 2026), nell'ora della Romania (con il passaggio all'ora legale/solare), la partenza più tardiva consigliata (6 h di percorso + 1 h di riserva) e il margine rispetto al tramonto per la stima di 5–6 h della guida; avverte se il ritorno avvenisse dopo il tramonto. Algoritmo astronomico semplificato, verificato l'11 ottobre 2026 rispetto a un calcolatore pubblico per Buzău (differenze di pochi minuti, spiegabili con la posizione); non tiene conto del rilievo.
- Navigazione per sezioni con evidenziazione della sezione corrente; interruttore giorno/notte (segue l'impostazione del sistema all'apertura); stile di stampa.
- Sezioni comprimibili (storia della miniera, «Alte urme din jur» (Altre tracce nei dintorni), «De ce se numește URME» (Perché si chiama URME)).

## Novità (1.1.0)

- 1.2.4 — 2026-10-22: fff-kit 1.1.4: bersagli touch e testo minimo; bersagli touch/testo corretti
- **Mappa del cielo** (sezione «Noaptea» (La notte)): scegli la data e l'ora (ora della Romania, con il passaggio all'ora legale/solare) e l'app disegna il cielo sopra la zona Colți–Aluniș (circa 45,38° N, 26,40° E): stelle fino alla magnitudine 5 (1627 dal catalogo Hipparcos), le figure e i nomi rumeni delle costellazioni, il Sole, la Luna (con la fase disegnata) e i pianeti da Mercurio a Saturno. Sotto la mappa compare una tabella con altezza e azimut dei corpi, la fase della Luna, il suo sorgere e tramontare e un'indicazione «cielo buio» (Sole sotto −18° e Luna sotto l'orizzonte). Il calcolo avviene in locale, con le effemeridi di `fff-kit` (errori misurati: meno di 3″ per Sole, Luna e pianeti rispetto a JPL DE421/423; vedi `fff-kit/docs/ephem.md`).
  - **Limiti:** non disegna la Via Lattea, le nuvole, l'inquinamento luminoso né il rilievo (la montagna alza l'orizzonte reale); mancano le stelle più deboli della magnitudine 5 e i pianeti Urano e Nettuno (non visibili a occhio nudo). La mappa serve per la pianificazione, non per la sicurezza.
- **L'elenco dell'attrezzatura viene conservato** tra una visita e l'altra (`localStorage`, chiave `urme.gear`), così come le spunte «Figuri» (Figure) e «Nume» (Nomi) della mappa del cielo (`urme.sky`). Puoi fare una copia di riserva `.fff.json` dalla finestra «Transparență» (Trasparenza) (premi la versione nel piè di pagina).
- **Scheda da campo stampata** (sezione «Pornire», pulsante «Tipărește fișa de teren» (Stampa la scheda da campo)): una pagina con sicurezza, 112, le ore di luce dal pianificatore, l'elenco dell'attrezzatura con le tue spunte e un codice QR (generato in locale) verso la guida pubblicata. Senza JavaScript o senza il modulo QR, la scheda manca / compare senza codice.
- **Trasparenza** (premendo la versione nel piè di pagina): rete (0 richieste esterne), chiavi salvate, file con SHA-256.

L'interfaccia ha 8 lingue (RO, EN, FR, IT, ES, PT, DE, HU); il testo lungo della guida resta in rumeno, e le traduzioni diverse dal rumeno sono automatiche e non verificate da madrelingua.

## Il kit «fff-kit»

Moduli incorporati in `index.html`: `core`, `label`, `bundle`, `qr`, `ephem`, `ephem-stars` (in totale circa 455 kB in più rispetto alla guida). Senza di essi la guida resta pienamente funzionante (testato): la mappa del cielo non compare. Dati e licenze del catalogo stellare: `fff-kit/THIRD-PARTY.md` (Hipparcos/ESA, d3-celestial BSD-3-Clause, hipparcos-catalog MIT). `app.json` descrive la rete, i permessi e lo SHA-256.

## Test

`node tests/fff-r8.test.mjs` (Playwright, rete bloccata; 69 verifiche): Luna piena il 26 ottobre 2026 e Luna nuova il 2 agosto 2027, il Sole al tramonto nel pianificatore (algoritmo NOAA indipendente) in quattro date, Polaris a un'altezza ≈ latitudine, il fuso orario estate/inverno, la persistenza delle spunte, il pacchetto `.fff.json`, la scheda e la modalità di stampa (PDF di una pagina), axe-core 0 violazioni (tema chiaro e scuro, 360 px, finestra di dialogo), senza il kit.

## Guida all'uso

1. Leggi il riquadro «Siguranță în munte» prima di pianificare l'escursione.
2. Scorri «Pornire» (cosa porti con te, regole, stagioni) e spunta l'elenco dell'attrezzatura.
3. Consulta «Hartă» (Mappa) per l'ordine delle soste; non usarla per la navigazione.
4. Leggi le tappe (Plante, Chihlimbar, Fosile, Aluniș, Noaptea) nell'ordine che preferisci, dalla barra di navigazione.
5. In «Practic» trovi il riepilogo e i recapiti pubblicati dall'organizzatore (verificali direttamente).
6. Puoi stampare la pagina; l'interruttore giorno/notte si trova nell'angolo in alto a destra.

## Privacy e rete

- **Archiviazione:** solo `localStorage`, in locale nel browser: `urme.gear` (le spunte dell'elenco dell'attrezzatura) e `urme.sky` (due preferenze della mappa del cielo). Non usa `sessionStorage`, IndexedDB né cookie; puoi cancellare i dati da «Transparență».
- **Rete:** non effettua alcuna richiesta di rete (niente `fetch`, script, font, immagini o mappe esterne). La CSP nella pagina blocca le connessioni esterne. I link esterni (`tabara.asfan.online` e le fonti ufficiali qui sotto) si aprono solo se ci clicchi; l'app stessa non invia loro alcuna richiesta.
- **Permessi:** non richiede alcun permesso (non usa geolocalizzazione, fotocamera o microfono). L'app non traccia la tua posizione.
- Non ci sono account, telemetria o analisi del traffico.

## Limiti e avvertenze

- Guida informativa, **non ufficiale**; non garantisce che il sentiero sia segnalato, aperto o percorribile e non sostituisce la carta topografica, la guida locale o il Salvamont (soccorso alpino). In caso di emergenza: **112**.
- Mappa schematica; le distanze, le durate e le altitudini (~500–650 m) sono indicative e non sono state misurate con GPS dall'autore.
- Le piante medicinali sono presentate secondo la tradizione popolare, a scopo educativo; **non costituiscono un consiglio medico**. Non consumare piante o funghi che non sai identificare con certezza; per qualsiasi uso terapeutico chiedi il parere di un medico o di un farmacista.
- La zona tra Colți e Aluniș comprende un'area naturale protetta; al suo interno l'estrazione di ambra o fossili è vietata.
- Alcuni dati storici (gli anni della chiesa, le dimensioni, la miniera d'ambra, la donazione del 1578) provengono dalla tradizione o da fonti locali e differiscono tra le fonti; nel testo sono contrassegnati come non verificati.
- I recapiti, l'orario e le tariffe dell'organizzatore (Centrul de Artă Aluniș) sono quelli da lui pubblicati e possono essere superati. La guida non è realizzata dall'organizzatore.
- La sezione sul campo ASFAN riflette la prospettiva degli organizzatori; i fenomeni aerospaziali non identificati non hanno una spiegazione scientifica confermata.

## Esecuzione in locale / offline

Scarica `index.html` e aprilo in un browser; funziona senza internet.

## Esportazione GPX dei tuoi punti

In «Guida sul campo», il pulsante **Esporta GPX** scarica un file GPX 1.1 costruito **solo con i dati dell'app: i punti che hai segnato tu** (posizione GPS letta su richiesta). Ogni punto con posizione diventa un `<wpt>` (nome = la tua etichetta o il titolo della scheda; descrizione = scheda collegata, raggio di avvicinamento, precisione GPS, «visitato»), e i punti, nell'ordine di marcatura, formano anche una rotta `<rte>`. I punti senza posizione non vengono esportati; non ci sono coordinate predefinite né un percorso «ufficiale». Il file non è una traccia registrata (`<trk>`) e **non garantisce** un percorso sicuro o segnalato. Viene generato in locale; non si invia nulla.

## Mappe e fonti ufficiali (link verificati)

La sezione «Practic» contiene link a fonti ufficiali, **verificati sul web il 27 ottobre 2026** (le pagine si sono aperte e contengono quanto descritto; non garantiamo che restino uguali):

- [Geoparco UNESCO Ținutul Buzăului — Mappe e libri](https://tinutulbuzaului.org/harti-si-carti/): mappe e guide PDF gratuite, tra cui una guida agli insediamenti rupestri;
- [Consiglio provinciale di Buzău — Vestigia rupestri](https://cjbuzau.ro/vestigiile-rupestre/): presentazione ufficiale dei vestigi rupestri, compreso Aluniș;
- Salvamont România (A.N.S.M.R.): [mappa dei servizi](https://www.salvamontromania.ro/harta-salvamont.php), [ripartizione territoriale](https://www.salvamontromania.ro/module.php?node=repartitie_teritoriala) e [l'app Salvamont](https://www.salvamontromania.ro/aplicatia-salvamont.php) (allarme SOS con la tua posizione, solo per numeri registrati in Romania).

**Nota di sicurezza:** alla consultazione del 27 ott. 2026, l'elenco per provincia di «Repartiție teritorială» non includeva un servizio Salvamont per la provincia di Buzău, e la stampa locale ([Puterea.ro, 13 gen. 2024](https://www.puterea.ro/?p=306423)) riferiva che non era stato istituito. Non dare per scontata una squadra locale nei dintorni; in caso di emergenza chiama il **112**. **Non abbiamo trovato una mappa ufficiale dei sentieri segnalati** per la zona Colți–Aluniș da collegare; la guida resta non ufficiale e la sua mappa schematica.

## Walked route in GPX (optional, 2.2.0)

_(English only; not yet translated into this language. Machine translation intentionally not added to avoid errors in technical statements.)_

In the field guide: the checkbox **"Also record the route walked (memory only)"**, off by default. While the GPS guide is on, positions are held only in the page (not in localStorage; lost on close or on "Delete all points"), up to 3000 points, ignoring fixes less accurate than 100 m and points closer than 8 m to each other. "Export GPX" then adds a `<trk>` (with a UTC time per point) after the `<rte>`; without recording, the GPX is the 2.1 one. Tested with **simulated** GPS positions (`tests/track-v22.test.mjs`), not in the field. New fr/it/es/pt/de/hu labels are machine translations.

**Unchanged:** there is no official map of the marked Colți–Aluniș trails to link. A search on 27 Oct 2026 found only the "Aluniș – Poiana Cozanei" sheet (muntii-nostri.ro, red band, 2.5 km), a different route with an unconfirmed publisher status, so it was not added.

## Cronologia / Changelog

### 2.2.0 — 2026-10-27
- Optional walked route (memory only) exported as `<trk>` in GPX.

- **2.1.0 — 2026-10-27:** esportazione **GPX** dei punti segnati dall'utente (Guida sul campo); sezione «Mappe e fonti ufficiali» con 5 link verificati sul web (Geoparco Ținutul Buzăului, Consiglio provinciale di Buzău, Salvamont România) e nota di sicurezza 112; righe Stato/Offline; CHANGELOG.md (precedente: v2.0.0).

### 1.2.6 — 2026-10-23
- Pianificatore del giorno: un orario di rientro dopo la mezzanotte è ora mostrato come orario valido (es. 01:00) invece di 25:00–26:00 o 28:30; l'avviso «dopo il tramonto» resta invariato.
- Sugli schermi tattili (`pointer: coarse`) i piccoli pulsanti e i campi data/ora hanno un'area tattile di 44 px.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 a 600.000 iterazioni, protezione anti-clickjacking.

### 1.2.2 — 2026-10-22
- Mobile: il testo è di almeno 12 px e pulsanti e campi hanno aree tattili più grandi sugli schermi stretti.

### 14 ottobre 2026 (v1.1.0)
- Novità: mappa del cielo con effemeridi locali, elenco dell'attrezzatura salvato, scheda da campo stampata con QR, finestra «Transparență» (fff-kit: core, label, bundle, qr, ephem, ephem-stars); `tests/fff-r8.test.mjs`. CSP: hash dello script ricalcolato, senza altre modifiche.

### 12 ottobre 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: la versione e la data dell'ultimo aggiornamento sono mostrate nell'app

### 11 ottobre 2026 (terza voce)
- Riassunto in inglese (sicurezza, dati di base, attrezzatura) per i visitatori che non leggono il rumeno; axe 0 violazioni con la sezione aperta, in tema chiaro e scuro, a 1280 e 360 px.

### 11 ottobre 2026 (seconda voce)
- Pianificatore della giornata (alba/tramonto/crepuscolo civile, partenza più tardiva, margine rispetto al tramonto) e pulsante «Copiază ce îmi mai trebuie» per l'elenco dell'attrezzatura.
- Corretto il testo di riserva «0 din 7 pregătite» (0 su 7 pronti) (l'elenco ha 9 elementi).

### 11 ottobre 2026
- L'orario e la tariffa dell'organizzatore (Centrul de Artă Aluniș) riportano ora, nell'app, l'avviso che non è stato possibile riverificarli l'11 ottobre 2026 e che la stagione indicata (fino al 1° ottobre) è terminata.
- Verifica: axe 0 violazioni, nessun overflow orizzontale a 360 px.

## Licenza

Apache-2.0 — vedi il file `LICENSE`.

## Autore

Alexio — Alexandru-Ionuț Chiuță, contatto: alexio@trom.tf

## Riepilogo

URME è una guida escursionistica offline in un unico file, in rumeno, per un percorso ad anello di circa 11 km presso Aluniș e Colți (Monti Buzău, Romania): foresta, piante medicinali, ambra, fossili e la chiesa rupestre di Aluniș. È informativa e non ufficiale, ha un avviso di sicurezza ben visibile, usa una mappa SVG schematica (non per la navigazione), nessun GPS e nessuna richiesta di rete; dalla 1.1.0 conserva in localStorage solo le spunte della lista dell'attrezzatura e due preferenze della mappa del cielo. Include un pianificatore locale della luce diurna (alba/tramonto per la zona di Colți) e un pulsante per copiare l'attrezzatura mancante.

Novità nella 1.1.0: una carta del cielo offline per la zona Colți–Aluniș (stelle fino alla magnitudine 5, figure delle costellazioni, Sole, Luna con fase, pianeti da Mercurio a Saturno; effemeridi locali), una lista dell'attrezzatura persistente, una scheda da campo stampabile su una pagina con un codice QR verso la guida pubblicata e la finestra «Trasparenza». Interfaccia solo in rumeno; non è uno strumento di navigazione.
