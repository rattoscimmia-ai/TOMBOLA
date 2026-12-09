# Report — Fase 01

## Perimetro e risultato

Realizzata una build architetturale in `dist/TOMBOLA.html`: stato e validazione versionati, store, interfacce future, backup e salvataggio best effort, protocollo pubblico, collegamento tra finestre e navigazione iniziale. La build non permette una partita reale e non sostituisce il PoC storico; non implementa generatore, stampa definitiva, gioco, vincite, premi o audio. Le regole ancora aperte restano tali. Descrizione completa in `ARCHITECTURE.md`.

## Test eseguiti

Ambiente di sviluppo: Debian GNU/Linux 13, Node 24.22.3, Python 3.12.14, Chromium 156 gestito, Playwright già presente. Nessuna installazione effettuata.

- `python3 src/phase01/build.py`: PASS, singolo HTML con JS/CSS/logo incorporati.
- `node --test tests/architecture.test.cjs`: PASS, 6 test: inizializzazione e validazione strutturale/referenze, copie isolate, backup e storage indisponibile, protocollo e privacy, handshake/riapertura e mittente simulati, build riproducibile, analisi statica risorse e hash PoC.
- `NODE_PATH=/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules node tests/architecture_browser.cjs`: PASS, simulazione Chromium `about:blank`: navigazione, popup bloccato simulato, rifiuto import invalido, nessuna richiesta o errore JavaScript osservati. Non è un test `file://`.
- `NODE_PATH=/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules node tests/simulazione.cjs`: PASS, regressione simulata del PoC originale; estrazioni, undo, pausa, vincita demo, import, reset e griglie demo. Non è un collaudo della nuova build, che non implementa il gioco.
- `NODE_PATH=/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules node tests/poc.cjs`: NON COMPLETATO: `file://` bloccato da `ERR_BLOCKED_BY_ADMINISTRATOR` nella policy del browser Cloud; non modificata. Non è una regressione dimostrata del PoC.
- Tentativo di apertura `file://` della nuova build: NON COMPLETATO per lo stesso blocco amministrativo; ispezione visiva della sola interfaccia in `about:blank`.
- SHA-256 del PoC prima e dopo: `d05459b04788bbded112acc28156378221a94d7ca2cff05431fd11a52e33e7ba`; identico al riferimento della Fase 00.

## Limiti e prove manuali

Non verificati sulla nuova build: doppio clic da `file://` in Edge/Chrome Windows, handshake reale tra finestre, refresh e riapertura, proiettore esteso, fullscreen, storage e backup nel profilo aziendale, scaricamento del JSON. Nessun test di stampa: la stampa non è ancora implementata nella nuova build. P01–P08 PASS riguardano esclusivamente il PoC come comunicato dall'utente e non sono trasferibili automaticamente alla nuova build. La build finale richiede il collaudo aziendale completo. Il PoC ha funzioni simulate non presenti nella build scheletro; nessuna regressione funzionale del PoC è stata intenzionalmente introdotta, ma i test reali `file://` non sono eseguibili qui. Salvataggio e sincronizzazione dipendono da policy e comportamento del browser.

## File e decisioni

Nuovi `src/phase01/` (sorgenti e build), `dist/TOMBOLA.html`, `tests/architecture.test.cjs`, `tests/architecture_browser.cjs`, `docs/ARCHITECTURE.md`, `docs/REPORT_FASE_01.md`. Aggiornati README, istruzioni e stato del progetto, decision log e README di `src`, `dist` e `tests`. Il PoC, i suoi sorgenti, i test e gli asset originali restano invariati. Nessuna regola di gioco aperta è stata approvata; chiarimenti prima delle fasi 02/04/05 secondo `GAME_RULES.md` e `DECISION_LOG.md`. Fase 01 non formalmente approvata; non avviare Fase 02 senza esplicita autorizzazione.
