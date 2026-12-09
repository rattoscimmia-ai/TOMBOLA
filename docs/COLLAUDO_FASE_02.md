# Collaudo aziendale — Fase 02

**Stato: da eseguire.** La build è di sviluppo, non usare per una partita reale. Annotare data, versione Windows e browser, profilo, percorso e SHA-256 del file effettivamente provato. Non modificare policy aziendali.

1. Scaricare `dist/TOMBOLA.html` dal branch della PR; copiare solo il file sul PC aziendale. Aprire con doppio clic offline in Edge o Chrome già installato. Verificare logo, titolo e avviso di sviluppo.
2. In Preparazione selezionare quantità diretta 7 e generare: verificare 7 emesse/attive, 5 riserva, 2 serie e ID progressivi. Cercare `001`, aprire la griglia e annotare ID e numeri.
3. Aggiungere 5 cartelle: la riserva diventa 0 e le serie rimangono 2. Verificare che `001` e le altre già generate conservino ID e numeri. Aggiungerne una e verificare 3 serie, 13 emesse e 5 riserva.
4. Disattivare una cartella emessa e riattivarla; controllare conteggi e griglia invariata. Verificare che una cartella in riserva non abbia comandi di attivazione diretta. Controllare selezione e conteggio dei fogli previsti: la stampa non è disponibile.
5. Verificare la modalità partecipanti × cartelle con valori modificabili e l'anteprima, senza generare dati non desiderati. Provare zero, valori vuoti e non interi: nessuna modifica al set.
6. Esportare un backup JSON; chiudere e riaprire il file con lo stesso profilo/percorso e confrontare ID, griglie, stati e riserve. Se lo storage è indisponibile, annotare l'avviso; usare il backup per il recupero. Importare il backup e verificare gli stessi dati. Selezionare un JSON invalido o modificato e verificare che lo stato non cambi.
7. Provare un backup Fase 01 valido senza cartelle: previa conferma esso deve migrare. Un backup Fase 01 con cartelle, o un backup Fase 02 con griglie modificate, deve essere rifiutato senza alterare lo stato. Salvare prima un backup del set corrente.
8. Aprire il tabellone e verificare che non compaiano cartelle o candidati. Provare popup e riapertura se consentito. Completare un collaudo specifico del prodotto finale nelle fasi pertinenti.

Per ogni punto segnare PASS/FAIL/NV, evidenza e anomalie. Ripetere su entrambi i browser solo se realmente disponibili; non assumere che il collaudo del PoC dimostri la nuova build. Inviare i risultati e attendere approvazione esplicita della Fase 02. Non avviare la Fase 03 prima dell'autorizzazione dell'utente.
