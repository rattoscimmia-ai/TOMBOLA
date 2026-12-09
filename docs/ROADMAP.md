# Roadmap di sviluppo locale

Procedere per fasi, mantenendo il file unico distribuibile e verificando i vincoli di portabilità ad ogni build.

| Fase | Obiettivo | Output / gate |
|---|---|---|
| 00 | PoC portabilità | `dist/TOMBOLA_POC.html`, test locali, scheda aziendale; approvazione utente obbligatoria |
| 01 | Architettura e struttura | stato versionato, protocollo pubblico, pipeline build single-file, test harness |
| 02 | Generatore matematico | cartelle/serie valide, univocità, quantità, estensione, ID; test intensivi |
| 03 | Stampa PDF | 6 cartelle per A4, logo, ID, ristampa, prova stampa |
| 04 | Motore gioco | estrazione fisica/digitale, undo, pausa, partite; regole operative confermate |
| 05 | Verifica vincite | regole, candidati, ex aequo, conferma, casi limite |
| 06 | Console e premi | preparazione, comandi, premi, flusso completo |
| 07 | Tabellone pubblico | sincronizzazione e recupero, privacy, fullscreen |
| 08 | Grafica e audio | aderenza mockup, logo, leggibilità, effetti discreti/offline |
| 09 | Salvataggio e storico | recupero automatico best effort, backup, validazione e storico |
| 10 | Collaudo e distribuzione | `dist/TOMBOLA.html`, guida rapida, report test e prova finale aziendale |

Non svolgere fase 01 prima dell'approvazione della 00. Per le altre fasi, presentare le scelte aperte quando rilevanti e non considerarle approvate automaticamente. Se compatibilità o sicurezza non confermate, fermarsi e documentare.
