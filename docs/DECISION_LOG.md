# Decision log — baseline 09/12/2026

## Approvate
| ID | Decisione |
|---|---|
| D01 | Nome/titolo unicamente TOMBOLA. No Corporate Christmas Edition, Powered by Rattoscimmia o TOMBOLA AZIENDALE. |
| D02 | Logo originale aziendale, lime/tortora/bianco, Natale minimale, mockup come riferimento. |
| D03 | Circa 40 persone; quantità automatica in base alle cartelle generate per stampa; nessun limite fisso a 120. |
| D04 | Cartelle tradizionali, univoche, numerate; 6 per A4; serie complete da 90 numeri; PDF e ristampa. |
| D05 | Opzione C: estrazione fisica e digitale selezionabile. |
| D06 | Opzione B: rilevamento automatico privato, dichiarazione partecipante e verifica/conferma manuale. Ex aequo rilevati. |
| D07 | Attivazione automatica delle cartelle generate; aggiunte, ristampa, disattivazione di quelle non distribuite. |
| D08 | Premi configurabili, categorie classiche e Tombolino opzionale, partite consecutive con stesse cartelle. |
| D09 | Due finestre, Windows Estendi, spostamento manuale, proiettore fullscreen, sincronizzazione e riapertura. |
| D10 | Offline, nessuna installazione, amministratore o IT; doppio clic; un HTML autonomo obiettivo vincolante, prova empirica preventiva. |
| D11 | Codex locale, niente GitHub. Fase 00 di portabilità bloccante. |
| D12 | Salvataggio automatico locale ove possibile e backup esportabile/importabile per portabilità. |
| D13 | Comandi manuali per estrazione, no timer, annullamento, storico, animazioni sobrie, audio/voce opzionali; baseline operativa presentata prima della conferma di doppio schermo e mantenuta nella progettazione. |

## Proposte / non ancora confermate puntualmente
- Regole di gioco ambigue elencate in GAME_RULES.md (sequenza premi, dichiarazione tardiva, ex aequo e chiusura, riuso cartelle/righe, tombolino, undo dopo conferma, congelamento attive).
- Quantità non multipla di 6: serie completa interna, emettere solo richieste, conservare resto. Nessun limite arbitrario al numero cartelle; capacità pratica da misurare.
- Stampa: dialogo nativo PDF come prima scelta, eventuale export PDF diretto da valutare in fase 03; non richiedere componenti installati.
- Dettagli di protocollo, formato backup, implementazione, accessibilità e layout responsivo sono responsabilità tecnica di Codex, nei vincoli. Le scelte che cambiano l'esperienza o i requisiti richiedono approvazione.

## Evidenze e limiti
I mockup sono stati approvati come direzione visiva, non come dati matematici. Nessun test software o aziendale ancora eseguito. Tutte le verifiche di portabilità e compatibilità restano aperte. Non confondere l'approvazione del progetto con il collaudo.

## Scelte tecniche provvisorie — PoC fase 00
- PoC con `window.open` e `postMessage`, controllo della finestra sorgente, snapshot pubblico e handshake ripetuto; `targetOrigin='*'` per origine file potenzialmente opaca. Da verificare sul PC aziendale, non costituisce accettazione della soluzione.
- Backup JSON versionato specifico del PoC e storage locale best effort; non è il formato finale approvato. Nessun audio o voce nella prova.
- Nessuna nuova regola di gioco o approvazione del gate è stata introdotta. Si veda `REPORT_FASE_00.md` per evidenze e limiti.
