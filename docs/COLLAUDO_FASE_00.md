# Fase 00 — guida pratica al collaudo aziendale

**Scheda procedurale conservata come riferimento.** L'utente ha comunicato P01–P08 PASS, nessuna anomalia e approvazione del gate; risultati registrati in `PORTABILITY_TEST.md`. Le caselle sottostanti sono la checklist originale e non rappresentano lo stato del collaudo.

Il file `dist/TOMBOLA_POC.html` è una prova tecnica: non è una tombola utilizzabile per una partita. Le cartelle sono dimostrative, non sono un set valido per il gioco. Non contiene audio o voce; il loro funzionamento non è necessario alla prova.

## Preparazione
1. Copiare il solo `TOMBOLA_POC.html` sul PC Windows aziendale in una cartella accessibile all'utente standard. Se consentito, predisporre anche una copia in una cartella diversa con spazi e caratteri accentati e una su USB. Non occorrono altri file, installazioni o server.
2. Disconnettere Internet secondo le normali procedure aziendali. Collegare il proiettore e, se disponibile, selezionare **Estendi** con Windows+P. Non modificare policy o protezioni aziendali.
3. Aprire con doppio clic. Se il programma predefinito non è Edge/Chrome, utilizzare Apri con e scegliere un browser già presente. Annotare versione Windows/browser, percorso, data, display ed esito nella scheda PORTABILITY_TEST.md. Ripetere per ogni browser realmente disponibile.

## Checklist P01–P08
- [ ] **P01** Il doppio clic apre il file, l'indirizzo inizia con `file://`, compare TOMBOLA e non sono richiesti installazione o privilegi amministrativi.
- [ ] **P02** Offline si vedono logo e interfaccia. Ripetere da percorso con spazi/accenti e, se consentito, USB. Annotare eventuali avvisi.
- [ ] **P03** Selezionare «Apri tabellone pubblico», spostare manualmente la nuova finestra sullo schermo esteso e selezionare «Schermo intero». Se l'apertura o il fullscreen sono bloccati annotarlo; non cambiare policy.
- [ ] **P04** Eseguire almeno 20 estrazioni e controllare numeri, ultimo, conteggio e cronologia in entrambe le finestre. Provare annulla, pausa/ripresa, conferma e chiusura vincita DEMO, reset. Chiudere e riaprire il tabellone durante la prova: lo snapshot deve corrispondere. Se il popup è bloccato, verificare che la console continui e annotare il messaggio. Il tabellone riceve solo numeri, pausa e stato della vincita dimostrativa.
- [ ] **P05** Con qualche numero estratto, ricaricare e poi chiudere/riaprire il file nello stesso percorso e profilo: confrontare lo stato e il messaggio di salvataggio. Ripetere su copia in percorso diverso; la persistenza può cambiare. Se lo storage è già indisponibile o bloccato dalle policy, verificare l'avviso e annotare: non modificare impostazioni per forzarlo. Un salvataggio segnalato come riuscito non garantisce la durata nel tempo.
- [ ] **P06** Esportare il backup JSON e verificare dove il browser l'ha salvato. Annotare la sequenza, fare reset, importare il backup e confrontare sequenza, pausa e vincita. Copiare il JSON in un'altra cartella e ripetere. Provare un file JSON invalido o alterato: deve essere rifiutato senza cambiare lo stato. Non usare dati reali o cartelle protette.
- [ ] **P07** Selezionare «Stampa 6 cartelle DEMO», scegliere A4 e verificare anteprima: sei riquadri, logo, titolo, griglie e dicitura DEMO leggibili, senza tagli. Se disponibile, provare «Salva come PDF» e aprire il risultato; se possibile provare una stampa fisica. Annotare stampante, scala e anomalie. Non installare componenti.
- [ ] **P08** Questo PoC non usa audio o voce: verificare che si possa svolgere la prova in silenzio e senza permessi aggiuntivi. Le eventuali funzioni sonore future richiederanno una verifica specifica offline.

Per futuri collaudi segnare PASS, FAIL o NV (non verificato), con evidenze e limitazioni. Non considerare come PASS un'operazione non osservata. Il gate del PoC è già approvato; P01–P08 devono essere ripetuti sulla build finale.
