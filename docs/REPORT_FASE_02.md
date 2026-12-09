# Report — Fase 02

## Perimetro

Generatore costruttivo a serie complete, validatori di cartella/serie/set, emissione incrementale da riserva, stati delle cartelle e Preparazione integrati con modello e backup versione 2. `docs/CARD_GENERATOR.md` descrive l'algoritmo e la migrazione. Build di sviluppo, non utilizzabile per una partita reale; stampa definitiva, gioco, premi e vincite non sono implementati. Fase 02 non formalmente approvata.

## Test automatici e prestazioni

Ambiente: Debian GNU/Linux 13 x86_64, Node 24.22.3, Python 3.12.14, Chromium 156.0.8078.79. Nessuna installazione. `node --test tests/cards.test.cjs tests/architecture.test.cjs`: 16 test PASS. Quantità 1, 5, 6, 7, 40, 120, 121, 500, 1.000; verifica matematica indipendente di righe/colonne/coprimento; ID e griglie stabili, riserve, emissioni ripetute, stati, unicità anche a diversa disposizione, serie invalide, errori atomici, salvataggio simulato, backup e migrazione, protocollo e privacy. Fixture Fase 01 aggiornata a una serie realmente valida. Build ripetuta byte per byte e controllo di dipendenze runtime.

Stress deterministico: 10.000 serie con seed distinti 1–10.000, 60.000 firme univoche, controlli indipendenti completi; tempo misurato 2,078 s. Nello stesso eseguibile: generazione e controlli 500 cartelle 54,4 ms; 1.000 cartelle 92,7 ms. Tempi di sviluppo indicativi, con generatore deterministico, non prestazioni garantite nel browser aziendale e non benchmark crittografico.

## Regressioni e simulazioni

- `NODE_PATH=/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules node tests/architecture_browser.cjs`: PASS, simulazione `about:blank` navigazione e popup bloccato.
- Con lo stesso `NODE_PATH`, `node tests/cards_browser.cjs`: PASS, simulazione `about:blank` con storage simulato: generazione, riserva, ricerca, anteprima, disattivazione/riattivazione, salvataggio e recupero simulati, import valido/invalido; nessuna richiesta remota o errore JS osservati.
- Con lo stesso `NODE_PATH`, `node tests/simulazione.cjs`: PASS, regressione simulata del PoC Fase 00.
- Con lo stesso `NODE_PATH`, `node tests/poc.cjs`: NON COMPLETATO; Chromium gestito ha bloccato `file://` con `ERR_BLOCKED_BY_ADMINISTRATOR`. Nessuna modifica alla policy. Non è una regressione dimostrata del PoC.
- SHA-256 PoC storico `dist/TOMBOLA_POC.html`: `d05459b04788bbded112acc28156378221a94d7ca2cff05431fd11a52e33e7ba`, invariato rispetto a `main`.

## Limiti e collaudo

Le simulazioni non verificano la nuova build da doppio clic su Windows o il reale storage `file://`, né proiettore, fullscreen e popup effettivi. Il limite di importazione backup è 5.000.000 byte, da valutare in Fase 09; le prestazioni dipendono dall'ambiente. La fonte sicura browser deve essere disponibile; altrimenti la generazione segnala errore senza mutare lo stato. Sono bloccate le modifiche a cartelle se esiste una partita; la politica definitiva è aperta per Fase 04. La build finale richiede collaudo aziendale completo. Vedere `COLLAUDO_FASE_02.md` per la prova manuale. La Fase 03 non è avviata e richiede esplicita autorizzazione.

## File creati e modificati

Nuovi: `src/phase02/` (generatore, validatore v1 e UI), `tests/cards.test.cjs`, `tests/cards_browser.cjs`, `docs/CARD_GENERATOR.md`, `docs/COLLAUDO_FASE_02.md`, `docs/REPORT_FASE_02.md`. Modificati: modello, persistenza, contratto, comunicazione, interfaccia, stile e build in `src/phase01/`; fixture di regressione `tests/architecture.test.cjs`; `dist/TOMBOLA.html`; README e documenti di stato, regole, decisioni, roadmap e architettura. PoC storico invariato.
