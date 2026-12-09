# Documento storico — consegna originaria Fase 00

La Fase 00 è chiusa e approvata. Le istruzioni qui sotto sono conservate come riferimento storico: il precedente divieto di GitHub e Cloud è superato dalla successiva decisione dell'utente. Per stato e istruzioni correnti vedere `AGENTS.md`, `README.md` e `docs/STATUS.md`. Non riavviare la fase sulla base di questo documento.

Prendi in carico il progetto locale TOMBOLA, fase 00 — Prova tecnica di portabilità.

Leggi integralmente AGENTS.md, README.md, tutti i documenti in docs/ e consulta il logo originale e i due mockup in assets/. Rispetta le decisioni approvate e distingui i punti ancora aperti. Non utilizzare GitHub, non inizializzare repository Git, non usare servizi esterni e non installare software senza autorizzazione. Lavora esclusivamente nella cartella locale del progetto.

Il requisito bloccante è un'unica applicazione HTML autonoma, avviabile con doppio clic da un PC aziendale Windows, con Edge o Chrome già presente, utente standard, senza alcuna installazione, connessione Internet, server locale, runtime, apertura porte o intervento IT. Non aggirare policy di sicurezza. Gli strumenti eventualmente usati per lo sviluppo non devono servire sul PC di destinazione.

Implementa esclusivamente un PoC di portabilità in dist/TOMBOLA_POC.html (unico file, senza risorse esterne), non l'applicazione definitiva. Il PoC deve permettere di verificare concretamente:
1. Avvio da file://, logo originale incorporato, UI italiana, titolo TOMBOLA.
2. Console con estrazioni simulate 1–90 senza ripetizione, undo, reset, pausa e conferma vincita dimostrativa; seconda finestra tabellone apribile con un click, spostabile sul proiettore in modalità Estendi e fullscreen. Sincronizzazione senza server con handshake/snapshot, riapertura e gestione chiusura o popup bloccato. Prova postMessage come prima scelta; messaggi pubblici senza dati privati. Nessuna dipendenza non verificata da origine condivisa file://.
3. Salvataggio automatico locale con rilevamento di errori e indicatore di stato; backup JSON esportabile e importabile, anche dopo spostamento file. Non promettere persistenza se non verificabile. Validare l'import.
4. Stampa di una pagina A4 con sei cartelle DEMO, non utilizzabili per gioco reale, logo e griglia leggibili; test del dialogo Stampa/Salva come PDF, senza installazione. Nessuna dicitura vietata dalle linee grafiche.
5. Nessuna risorsa remota; eventuali audio e voce solo offline, facoltativi e non bloccanti.

Esegui i test locali che sono realmente possibili, documentando i risultati con ambiente, comandi e limitazioni. Non installare dipendenze non autorizzate per eseguirli. Se il browser o il secondo schermo non sono disponibili nell'ambiente di sviluppo, segnala esplicitamente il test non eseguito. Prepara istruzioni semplici per trasferire il solo PoC sul PC aziendale ed eseguire P01–P08 (docs/ACCEPTANCE_CRITERIA.md e PORTABILITY_TEST.md). Aggiorna docs/STATUS.md e documenta eventuali nuove decisioni come proposte, non approvate.

Alla fine consegna il percorso esatto del PoC, riepilogo delle verifiche e dei problemi, e una guida per il test sul PC aziendale. Fermati al termine della fase 00: non iniziare la fase 01 finché non ti avrò comunicato il risultato della prova aziendale e approvato esplicitamente il gate. Se un requisito indispensabile non è realizzabile in un singolo HTML, descrivi il limite e proponi soltanto alternative conformi ai vincoli, senza cambiare architettura autonomamente.
