# Regole matematiche e operative

## Cartelle — specifica di validità
Tombola italiana, numeri da 1 a 90. Ogni cartella ha 3 righe × 9 colonne, esattamente 5 numeri per riga, 15 numeri distinti e 12 celle vuote. Ogni colonna contiene almeno 1 e al massimo 3 numeri, disposti in ordine crescente dall'alto verso il basso, ignorando i vuoti. Intervalli per colonna: 1–9; 10–19; 20–29; 30–39; 40–49; 50–59; 60–69; 70–79; 80–90. Nessun numero fuori colonna. Ogni serie completa di 6 cartelle contiene ciascun numero 1–90 esattamente una volta. Non ammettere duplicati dello stesso insieme di 15 numeri nell’intero set, anche con disposizione diversa, incluse riserva e disattivate (D18).

Per le quantità non multiple di 6, generare serie complete, emettere e attivare solo il numero richiesto, conservando le eccedenze in riserva da usare prioritariamente alle emissioni successive (D17). Le cartelle emesse possono essere attivate, disattivate e riattivate senza modificare ID o contenuto; solo le attive saranno eleggibili (D19). Verificare tutte le proprietà prima di rendere disponibile un set; test su molte serie e quantità differenti. Generazione casuale con algoritmo costruttivo o backtracking limitato, terminazione garantita o errore gestito; non usare numeri dei mockup.

## Estrazione
- Digitale: insieme residuo, estrazione uniforme senza reinserimento; fonte casuale nativa disponibile offline, evitare bias (preferibile Web Crypto se supportato, testare sul target). Separare generatore di test deterministico.
- Fisica: solo interi 1–90 non estratti. Nessuna mutazione se input invalido o duplicato.
- Una partita ha un elenco ordinato di estrazioni distinte. L'ultima estrazione è l'ultimo elemento; i numeri marcati derivano dall'elenco, non da uno stato duplicato.

## Vincite
Ambo = almeno 2 numeri estratti nella stessa riga; Terno = almeno 3; Quaterna = almeno 4; Cinquina = tutti e 5 sulla stessa riga; Tombola = tutti i 15 numeri sulla cartella. Non sommare numeri su righe diverse per i premi di riga. Tombolino (opzionale) è una successiva tombola secondo regola da confermare. Una cartella non attiva non partecipa ai controlli.

Separare combinazione matematica, eleggibilità in base al premio/regolamento e assegnazione confermata. Conservare ID, categoria, riga (se pertinente), numeri pertinenti, indice estrazione e stato della conferma. Rilevare tutte le cartelle candidate e non soltanto la prima; non confondere un candidato con un vincitore confermato. Non anticipare candidati sul tabellone.

## Politiche da confermare prima di implementare il gioco definitivo (fase 04/05)
- Premi in sequenza Ambo → Terno → Quaterna → Cinquina → Tombola oppure disponibili indipendentemente. Proposta: sequenza dei soli premi abilitati, premio corrente visibile; non assegnare automaticamente un premio appena sbloccato su una combinazione preesistente senza regola approvata.
- Vincita valida soltanto sull'estrazione corrente (proposta: numero appena uscito completa la soglia), oppure dichiarazione tardiva ammessa; trattamento delle combinazioni raggiunte prima dell'apertura del premio.
- Ex aequo: rilevare tutti i candidati sulla stessa estrazione; proposta: fermare temporaneamente le nuove estrazioni durante verifica e conferma del gruppo, quindi chiudere il premio. Modalità di ripartizione/assegnazione del premio fisico resta organizzativa; non introdurre sorteggi automatici senza approvazione.
- Riutilizzo della stessa cartella/riga per premi successivi, gestione di più righe vincenti su una cartella, eventuali limiti per cartella; nessuna registrazione nominativa.
- Tombolino: proposta seconda cartella completa diversa da quelle che hanno già ottenuto Tombola; se più tombole simultanee, trattarle come ex aequo e non come tombolino. Definire esplicitamente termine della partita.
- Undo dopo conferma: proposta bloccare l'annullamento se compromette una vincita confermata e offrire procedura esplicita di revoca/correzione, con audit locale. Mai lasciare una vincita invalida registrata come confermata.
- Congelare set cartelle attive e regole a inizio partita (proposta); eventuali aggiunte tra partite.

Le politiche aperte sulle vincite e sulle modifiche durante una partita restano da chiarire nelle fasi pertinenti. Non trasformarle in decisioni dell'utente; presentarle quando diventano necessarie.
