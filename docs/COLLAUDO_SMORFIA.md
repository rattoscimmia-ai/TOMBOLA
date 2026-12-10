# Collaudo della Smorfia napoletana

Candidata basata su `main` alla revisione `78ba89d`, in attesa del collaudo del proprietario. Il file portabile è [dist/TOMBOLA.html](../dist/TOMBOLA.html). SHA-256 `c1925408c86a974b384795976358485f450dddf21ec4498cf8d13f5589ef257e`.

## Uso

In **Impostazioni → Visualizzazione e animazioni**, **Mostra la Smorfia napoletana** e **Mostra la traduzione italiana** sono attive inizialmente. Con **Salva visualizzazione** le modifiche raggiungono anche il tabellone già aperto. Disabilitando la Smorfia, il controllo della traduzione diventa inattivo e conserva il valore selezionato. I numeri 1, 13 e 25 mostrano soltanto la denominazione napoletana.

## Risultati

| Prova | Esito |
|---|---|
| Build ufficiale con `python3 src/phase01/build.py` | Riproducibile. Il PoC conserva il suo SHA-256 originale. |
| `node --test tests/*.test.cjs` | 44/44 PASS, inclusi lo stress su 10.000 serie e i tre test Smorfia su dizionario, preferenze e backup. |
| Regressione browser | 14 script `*_browser.cjs` preesistenti e `tests/simulazione.cjs` PASS. Il PoC diretto `tests/poc.cjs` è bloccato da `ERR_BLOCKED_BY_ADMINISTRATOR` all’apertura di `file://`, anche su `main`. |
| `tests/smorfia_browser.cjs` | PASS in Chromium headless 156.0.8078.79 su Linux. Verificati estrazione fisica e digitale, quattro combinazioni delle preferenze, assenza delle diciture prima della prima estrazione, annullamento, pausa, ripresa, chiusura, riapertura, aggiornamento, export e restore, spareggio, celebrazione, fine partita e nuova partita. Nessuna richiesta esterna o errore JavaScript durante le prove. |
| Impaginazione | 36/36 casi PASS. I numeri 6, 17, 25, 30, 43, 67, 71, 85 e 90 sono stati provati a 1366 × 768 e 1920 × 1080, in finestra e tramite il comando **Schermo intero**. Verificati ingombri delle diciture, ordine verticale, limiti del viewport e posizione della griglia, del numero e del premio. |

Il collaudo della Smorfia ha eseguito l’HTML incorporato su `about:blank` in due finestre. Il browser Cloud blocca `file://`, quindi la persistenza locale durante il refresh della console è stata simulata. L’export con download e il ripristino con selezione del file hanno usato i controlli dell’applicazione. L’ingresso in fullscreen è stato verificato tramite `document.fullscreenElement` e l’uscita tramite l’API del browser.

I backup esportati con le due nuove preferenze richiedono la candidata o una versione successiva.

## Screenshot

| Risoluzione | In finestra | A schermo intero |
|---|---|---|
| 1366 × 768 | [30, traduzione su due righe](evidenze-smorfia/1366x768-finestra-30.png) | [43, denominazione su due righe](evidenze-smorfia/1366x768-schermo-intero-43.png) |
| 1920 × 1080 | [25, voce senza traduzione](evidenze-smorfia/1920x1080-finestra-25.png) | [17, denominazione e traduzione](evidenze-smorfia/1920x1080-schermo-intero-17.png) |

## File interessati

- Dizionario e vista pubblica in `src/phase03/smorfia.js`, `src/phase01/ui/app.js` e `src/phase01/style.css`.
- Impostazioni, modello, persistenza e snapshot in `src/phase03/views.js`, `src/phase04/model.js`, `src/phase01/modules/persistence.js` e `src/phase01/modules/protocol.js`.
- Build e file portabile in `src/phase01/build.py` e `dist/TOMBOLA.html`.
- Test Smorfia in `tests/smorfia.test.cjs` e `tests/smorfia_browser.cjs`. Aspettative di regressione aggiornate in `tests/architecture.test.cjs`, `tests/cards.test.cjs` e `tests/backup_baseline_browser.cjs`.
- Documentazione e prove in `docs/ARCHITECTURE.md`, `docs/DECISION_LOG.md`, `docs/REQUIREMENTS.md`, `docs/STATUS.md`, questo report, `docs/evidenze-smorfia/` e `tests/README.md`.

## Collaudo del proprietario

1. Copiare la candidata in una cartella di prova e aprirla con doppio clic su Edge o Chrome su Windows. Provare senza rete e aprire il tabellone sullo schermo di proiezione.
2. Estrarre 17, 25, 30 e 43 in modalità fisica. Controllare la leggibilità dalla sala, il ritorno a capo e l’assenza di parentesi vuote per 25. Verificare ingresso a schermo intero e uscita con Esc.
3. Salvare le quattro combinazioni delle opzioni con il tabellone aperto. Verificare che la traduzione conservi la scelta anche dopo aver disattivato e riattivato la Smorfia.
4. Aggiornare la console, riaprire il tabellone e verificare le preferenze. Ripristinare un backup di prova precedente e verificare che le due opzioni si attivino.
