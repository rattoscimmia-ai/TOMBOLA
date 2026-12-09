# Report — Fase 01

## Perimetro e risultato

Realizzata una build architetturale in `dist/TOMBOLA.html`: stato e validazione versionati, store, interfacce future, backup e salvataggio best effort, protocollo pubblico, collegamento tra finestre e navigazione iniziale. La build non permette una partita reale e non sostituisce il PoC storico; non implementa generatore, stampa definitiva, gioco, vincite, premi o audio. Le regole ancora aperte restano tali. Descrizione completa in `ARCHITECTURE.md`.

## Test eseguiti nell'ambiente di sviluppo

Ambiente di sviluppo: Debian GNU/Linux 13, Node 24.22.3, Python 3.12.14, Chromium 156 gestito, Playwright già presente. Nessuna installazione effettuata.

- `python3 src/phase01/build.py`: PASS, singolo HTML con JS/CSS/logo incorporati.
- `node --test tests/architecture.test.cjs`: PASS, 6 test: inizializzazione e validazione strutturale/referenze, copie isolate, backup e storage indisponibile, protocollo e privacy, handshake/riapertura e mittente simulati, build riproducibile, analisi statica risorse e hash PoC.
- `NODE_PATH=/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules node tests/architecture_browser.cjs`: PASS, simulazione Chromium `about:blank`: navigazione, popup bloccato simulato, rifiuto import invalido, nessuna richiesta o errore JavaScript osservati. Non è un test `file://`.
- `NODE_PATH=/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules node tests/simulazione.cjs`: PASS, regressione simulata del PoC originale; estrazioni, undo, pausa, vincita demo, import, reset e griglie demo. Non è un collaudo della nuova build, che non implementa il gioco.
- `NODE_PATH=/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules node tests/poc.cjs`: NON COMPLETATO: `file://` bloccato da `ERR_BLOCKED_BY_ADMINISTRATOR` nella policy del browser Cloud; non modificata. Non è una regressione dimostrata del PoC.
- Tentativo di apertura `file://` della nuova build: NON COMPLETATO per lo stesso blocco amministrativo; ispezione visiva della sola interfaccia in `about:blank`.
- SHA-256 del PoC prima e dopo: `d05459b04788bbded112acc28156378221a94d7ca2cff05431fd11a52e33e7ba`; identico al riferimento della Fase 00.

## Limiti delle verifiche nello sviluppo

Non verificati nell'ambiente di sviluppo sulla nuova build: doppio clic da `file://` in Edge/Chrome Windows, handshake reale tra finestre, refresh e riapertura, proiettore esteso, fullscreen, storage e backup nel profilo aziendale, scaricamento del JSON. Nessun test di stampa: la stampa non è ancora implementata nella nuova build. P01–P08 PASS riguardano esclusivamente il PoC come comunicato dall'utente e non sono trasferibili automaticamente alla nuova build. La build finale richiede il collaudo aziendale completo. Il PoC ha funzioni simulate non presenti nella build scheletro; nessuna regressione funzionale del PoC è stata intenzionalmente introdotta, ma i test reali `file://` non sono eseguibili qui. Salvataggio e sincronizzazione dipendono da policy e comportamento del browser.

## Collaudo aziendale e revisione indipendente

L'utente ha comunicato il 09/12/2026 revisione tecnica indipendente favorevole della PR #2, A01–A08 tutti PASS, nessuna anomalia e approvazione formale della chiusura della Fase 01. La scheda `COLLAUDO_FASE_01.md` riporta i singoli esiti. La comunicazione non specifica data effettiva delle prove, browser/versioni, evidenze o hash dei file effettivamente collaudati; lo sviluppatore non ha osservato direttamente tali prove.

SHA-256 dei file di riferimento nel repository, verificati rispetto al commit originario della PR: `dist/TOMBOLA.html` = `7a1cddb2a7046415d458e1239114ee442ff3ad79eac69269d13ecd2b195149ea`; `dist/TOMBOLA_POC.html` = `d05459b04788bbded112acc28156378221a94d7ca2cff05431fd11a52e33e7ba`. Questi valori identificano i file nel repository, non attestano l'hash delle copie effettivamente collaudate.

Osservazioni non bloccanti comunicate: Fase 02, validazione matematica completa di cartelle e serie; Fase 07, gestione del recupero del tabellone dopo riavvio della console; Fase 09, verifica dell'adeguatezza del limite di importazione backup di 5 MB. Il collaudo della build finale resta necessario.

## File e decisioni

Nuovi `src/phase01/` (sorgenti e build), `dist/TOMBOLA.html`, `tests/architecture.test.cjs`, `tests/architecture_browser.cjs`, `docs/ARCHITECTURE.md`, `docs/REPORT_FASE_01.md`. Aggiornati README, istruzioni e stato del progetto, decision log e README di `src`, `dist` e `tests`. Il PoC, i suoi sorgenti, i test e gli asset originali restano invariati. Nessuna regola di gioco aperta è stata approvata; chiarimenti prima delle fasi 02/04/05 secondo `GAME_RULES.md` e `DECISION_LOG.md`. La Fase 01 è formalmente approvata e chiusa sulla base della comunicazione dell'utente; per lo stato corrente delle fasi successive vedere `STATUS.md`.
