# Roadmap di sviluppo

Procedere per fasi, mantenendo il file unico distribuibile e verificando i vincoli di portabilità ad ogni build.

| Fase | Obiettivo | Output / gate |
|---|---|---|
| 00 | PoC portabilità | CHIUSA: P01–P08 PASS e gate approvato, secondo comunicazione dell'utente; `dist/TOMBOLA_POC.html` |
| 01 | Architettura e struttura | CHIUSA e APPROVATA: A01–A08 PASS, nessuna anomalia e revisione tecnica indipendente favorevole, secondo comunicazione dell'utente |
| 02 | Generatore matematico | Implementato con validazione e test intensivi; in revisione, collaudo aziendale e approvazione formale non ancora ricevuti |
| 03 | Stampa PDF | 6 cartelle per A4, logo, ID, ristampa, prova stampa |
| 04 | Motore gioco | estrazione fisica/digitale, undo, pausa, partite; regole operative confermate |
| 05 | Verifica vincite | regole, candidati, ex aequo, conferma, casi limite |
| 06 | Console e premi | preparazione, comandi, premi, flusso completo |
| 07 | Tabellone pubblico | sincronizzazione e recupero, inclusa la gestione dopo riavvio della console; privacy, fullscreen |
| 08 | Grafica e audio | aderenza mockup, logo, leggibilità, effetti discreti/offline |
| 09 | Salvataggio e storico | recupero automatico best effort, backup, validazione e storico; verificare adeguatezza limite import backup di 5 MB |
| 10 | Collaudo e distribuzione | `dist/TOMBOLA.html`, guida rapida, report test e prova finale aziendale |

I gate delle Fasi 00 e 01 sono approvati; la Fase 02 è in revisione e non formalmente approvata. Non avviare la Fase 03 senza autorizzazione esplicita dell'utente. Per le altre fasi, presentare le scelte aperte quando rilevanti e non considerarle approvate automaticamente. Se compatibilità o sicurezza non confermate, fermarsi e documentare.
