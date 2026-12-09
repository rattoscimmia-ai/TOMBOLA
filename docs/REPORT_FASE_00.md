# Report tecnico — Fase 00

Data: 09/12/2026. Ambiente di sviluppo: Debian GNU/Linux 13, Chromium 156.0.8078.79 gestito, Node 24.22.3, Python 3.12.14. Non è il PC aziendale Windows. SHA-256 di `dist/TOMBOLA_POC.html`: `d05459b04788bbded112acc28156378221a94d7ca2cff05431fd11a52e33e7ba`.

## Verifiche realmente eseguite
- `python3 src/build.py`: creazione del file unico da sorgenti e logo originale; PASS.
- `node --check src/app.js`: sintassi JavaScript valida; PASS.
- `NODE_PATH=/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules node tests/simulazione.cjs`: Chromium headless con HTML caricato in `about:blank` tramite contenuto in memoria. PASS: 20 estrazioni diverse, annulla, pausa, conferma demo, reset, validazione import valido e duplicato invalido senza alterare lo stato, sei cartelle da cinque numeri per riga, avviso storage indisponibile in origine opaca, nessun errore JavaScript e nessuna richiesta di rete osservata. Si tratta di simulazione, NON è una prova `file://`.
- Ispezione statica dei sorgenti per URL HTTP, script esterni, import CSS, fetch, XHR e service worker: nessuna occorrenza trovata.
- `NODE_PATH=/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules node tests/poc.cjs`: NON ESEGUITO fino in fondo. Navigazione `file://` rifiutata all'avvio con `net::ERR_BLOCKED_BY_ADMINISTRATOR` dalla policy di Chromium dell'ambiente. Nessuna modifica alle policy tentata. Lo script resta disponibile per ambienti di sviluppo compatibili, con Chromium e Playwright già presenti; non è necessario sul PC di destinazione.

## Limiti delle verifiche nell’ambiente di sviluppo
Nel corso delle verifiche di sviluppo non sono state eseguite prove sul PC aziendale, su Windows, Edge o Google Chrome, né prove effettive di doppio clic, popup/handshake/snapshot da `file://`, riapertura, schermo esteso, fullscreen, persistenza da file, export/download o stampa/PDF e stampa fisica. L'ambiente di sviluppo blocca anche fullscreen e stampa tramite policy. Le funzioni di comunicazione e backup sono state implementate nel PoC; successivamente l’utente ha comunicato i risultati del collaudo aziendale, riportati sotto. L'esecuzione in `about:blank` non prova il comportamento di origini `file://` né il layout stampato. I dati in memoria e nel backup sono esclusivamente dimostrativi; la casualità è sufficiente per la simulazione e non è il generatore finale. Audio e voce non implementati. Il ripristino automatico non è garantito tra percorsi/profili; usare il backup esplicito. Le cartelle non sono un set da gioco.

## File creati/modificati
- `src/template.html`, `src/style.css`, `src/app.js`, `src/build.py`: sorgenti e build.
- `dist/TOMBOLA_POC.html`: prova tecnica autonoma.
- `tests/simulazione.cjs`, `tests/poc.cjs`: verifiche di sviluppo.
- `docs/COLLAUDO_FASE_00.md`, `docs/REPORT_FASE_00.md`, `docs/STATUS.md`, `docs/DECISION_LOG.md`, `docs/PORTABILITY_TEST.md` e README delle directory: guida, esiti e stato.
- Documenti e asset originali mantenuti nel pacchetto.

## Collaudo aziendale e chiusura
L'utente ha comunicato il 09/12/2026 P01–P08 tutti PASS, nessuna anomalia e approvazione formale del gate e della chiusura della Fase 00. Lo sviluppatore non ha osservato direttamente il collaudo; data effettiva, browser/versioni e hash del file effettivamente provato non sono stati comunicati. Vedere `PORTABILITY_TEST.md`.

Gate del PoC: APPROVATO. Al momento della chiusura della Fase 00 la Fase 01 non era ancora stata avviata; per lo stato corrente vedere `STATUS.md`. Il collaudo finale della futura build resta necessario.
