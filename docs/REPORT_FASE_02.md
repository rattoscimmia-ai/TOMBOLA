# Report — Fase 02

## Perimetro

Generatore costruttivo a serie complete, validatori di cartella/serie/set, emissione incrementale da riserva, stati delle cartelle e Preparazione integrati con modello e backup versione 3. `docs/CARD_GENERATOR.md` descrive l'algoritmo e la migrazione. Build di sviluppo, non utilizzabile per una partita reale; stampa definitiva, gioco, premi e vincite non sono implementati. Fase 02 non formalmente approvata.

## Test automatici e prestazioni

Ambiente: Debian GNU/Linux 13 x86_64, Node 24.22.3, Python 3.12.14, Chromium 156.0.8078.79. Nessuna installazione. `node --test tests/cards.test.cjs tests/architecture.test.cjs`: 19 test PASS. Quantità 1, 5, 6, 7, 40, 120, 121, 500, 1.000; verifica matematica indipendente di righe/colonne/coprimento; ID e griglie stabili, riserve, emissioni ripetute, stati, unicità anche a diversa disposizione, serie invalide, errori atomici, salvataggio simulato, backup e migrazione, protocollo e privacy. Fixture Fase 01 aggiornata a una serie realmente valida. Build ripetuta byte per byte e controllo di dipendenze runtime.

Stress deterministico: 10.000 serie con seed distinti 1–10.000, 60.000 firme univoche, controlli indipendenti completi; tempo misurato 2,386 s. Nello stesso eseguibile: generazione e controlli 500 cartelle 55,9 ms; 1.000 cartelle 116,3 ms. Tempi di sviluppo indicativi, con generatore deterministico, non prestazioni garantite nel browser aziendale e non benchmark crittografico.

## Regressioni e simulazioni

- `NODE_PATH=/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules node tests/architecture_browser.cjs`: PASS, simulazione `about:blank` navigazione e popup bloccato.
- Con lo stesso `NODE_PATH`, `node tests/cards_browser.cjs`: PASS, simulazione `about:blank` con storage simulato: generazione, riserva, ricerca, anteprima, disattivazione/riattivazione, salvataggio e recupero simulati, import valido/invalido; nessuna richiesta remota o errore JS osservati.
- Con lo stesso `NODE_PATH`, `node tests/simulazione.cjs`: PASS, regressione simulata del PoC Fase 00.
- Con lo stesso `NODE_PATH`, `node tests/poc.cjs`: NON COMPLETATO; Chromium gestito ha bloccato `file://` con `ERR_BLOCKED_BY_ADMINISTRATOR`. Nessuna modifica alla policy. Non è una regressione dimostrata del PoC.
- SHA-256 PoC storico `dist/TOMBOLA_POC.html`: `d05459b04788bbded112acc28156378221a94d7ca2cff05431fd11a52e33e7ba`, invariato rispetto a `main`.

## Limiti e collaudo

Le simulazioni non verificano la nuova build da doppio clic su Windows o il reale storage `file://`, né proiettore, fullscreen e popup effettivi. Il limite di importazione backup è 5.000.000 byte, da valutare in Fase 09; le prestazioni dipendono dall'ambiente. La fonte sicura browser deve essere disponibile; altrimenti la generazione segnala errore senza mutare lo stato. Sono bloccate le modifiche a cartelle se esiste una partita; la politica definitiva è aperta per Fase 04. La build finale richiede collaudo aziendale completo. Vedere `COLLAUDO_FASE_02.md` per la prova manuale. La Fase 03 non è avviata e richiede esplicita autorizzazione.

## File creati e modificati

Nuovi: `src/phase02/` (generatore, validatore v1 e UI), `tests/cards.test.cjs`, `tests/cards_browser.cjs`, `tests/recovery_browser.cjs`, `docs/CARD_GENERATOR.md`, `docs/COLLAUDO_FASE_02.md`, `docs/REPORT_FASE_02.md`. Modificati: modello, persistenza, contratto, comunicazione, interfaccia, stile e build in `src/phase01/`; fixture di regressione `tests/architecture.test.cjs`; `dist/TOMBOLA.html`; README e documenti di stato, regole, decisioni, roadmap e architettura. PoC storico invariato.

## Correzioni F02-R01–R03

- **R01:** migrazione con identificazione esplicita della partita dimostrativa v1; dati v2 con partita etichettati origine non determinata. Export prima dell'azzeramento e conferma, senza cancellare gli altri dati. Per storage non migrabile, export del contenuto originale e reset completo soltanto su conferma. I backup v2 validi sono migrati in v3 senza alterare cartelle e riserve.
- **R02:** rifiuto preventivo oltre 1.000 cartelle per operazione, stima conservativa e controllo effettivo della dimensione backup a fronte dei 5.000.000 byte già previsti, elenco paginato a 50. Test con valori estremi, input invalidi, soglia backup e stato invariato; limite backup ancora da valutare in Fase 09. In una prova separata Chromium headless `about:blank`, 1.000 cartelle con fonte casuale browser e codifica backup sono state generate in 396 ms, 677.706 byte: misura indicativa dell'ambiente di sviluppo, non garanzia sul PC aziendale.
- **R03:** 40 × 3 solo alla preparazione iniziale, dopo ogni emissione quantità diretta vuota, conferma della quantità prima di ogni emissione. Le modifiche alla vista mantengono i valori digitati.

Verifiche aggiornate: `node --test tests/cards.test.cjs tests/architecture.test.cjs` 19 PASS, con stress 10.000 serie e 60.000 firme indipendenti in 2,386 s. Con `NODE_PATH=/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules`, `node tests/recovery_browser.cjs`, `node tests/cards_browser.cjs`, `node tests/architecture_browser.cjs` e `node tests/simulazione.cjs`: PASS in `about:blank` con storage simulato. Include cancellazione/conferma dei reset, export originale, migrazioni, input estremi, paginazione e quantità successive. `tests/poc.cjs` rimane non eseguibile: `ERR_BLOCKED_BY_ADMINISTRATOR` su `file://`. Non costituisce prova sul PC aziendale. PoC storico invariato.

## Chiusura comunicata dall'utente

L'utente approva la Fase 02 e riferisce collaudo pratico positivo per avvio locale, generazione, riserve, emissioni incrementali, stabilità cartelle, stati, modalità per partecipanti, input invalidi, protezione dalle emissioni accidentali, persistenza, export e import backup; nessuna anomalia segnalata. Commit di riferimento `d1e822d8b08897cdf843719e9b3da6153b9023e7`. Non sono stati comunicati risultati delle altre prove manuali né dettagli dell'ambiente o hash della copia collaudata. La nuova roadmap autorizza la Fase 03 completa.
