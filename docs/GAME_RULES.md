# Regole matematiche e operative

## Cartelle — specifica di validità
Tombola italiana, numeri da 1 a 90. Ogni cartella ha 3 righe × 9 colonne, esattamente 5 numeri per riga, 15 numeri distinti e 12 celle vuote. Ogni colonna contiene almeno 1 e al massimo 3 numeri, disposti in ordine crescente dall'alto verso il basso, ignorando i vuoti. Intervalli per colonna: 1–9; 10–19; 20–29; 30–39; 40–49; 50–59; 60–69; 70–79; 80–90. Nessun numero fuori colonna. Ogni serie completa di 6 cartelle contiene ciascun numero 1–90 esattamente una volta. Non ammettere duplicati dello stesso insieme di 15 numeri nell’intero set, anche con disposizione diversa, incluse riserva e disattivate (D18).

Per le quantità non multiple di 6, generare serie complete, emettere e attivare solo il numero richiesto, conservando le eccedenze in riserva da usare prioritariamente alle emissioni successive (D17). Le cartelle emesse possono essere attivate, disattivate e riattivate senza modificare ID o contenuto; solo le attive saranno eleggibili (D19). Verificare tutte le proprietà prima di rendere disponibile un set; test su molte serie e quantità differenti. Generazione casuale con algoritmo costruttivo o backtracking limitato, terminazione garantita o errore gestito; non usare numeri dei mockup.

## Estrazione
- Digitale: insieme residuo, estrazione uniforme senza reinserimento; fonte casuale nativa disponibile offline, evitare bias (preferibile Web Crypto se supportato, testare sul target). Separare generatore di test deterministico.
- Fisica: solo interi 1–90 non estratti. Nessuna mutazione se input invalido o duplicato.
- Una partita ha un elenco ordinato di estrazioni distinte. L'ultima estrazione è l'ultimo elemento; i numeri marcati derivano dall'elenco, non da uno stato duplicato.

## Vincite
Ambo = almeno 2 numeri estratti nella stessa riga; Terno = almeno 3; Quaterna = almeno 4; Cinquina = tutti e 5 sulla stessa riga; Tombola = tutti i 15 numeri sulla cartella. Non sommare numeri su righe diverse per i premi di riga. Tombolino (opzionale) è una successiva tombola su una cartella diversa da quelle premiate con Tombola e richiede che Tombola sia abilitata. Una cartella non attiva non partecipa ai controlli.

Separare combinazione matematica, eleggibilità in base al premio/regolamento e assegnazione confermata. Conservare ID, categoria, riga (se pertinente), numeri pertinenti, indice estrazione e stato della conferma. Rilevare tutte le cartelle candidate e non soltanto la prima; non confondere un candidato con un vincitore confermato. Non anticipare candidati sul tabellone.

## Regole operative approvate per la Fase 03

- Premi in sequenza Ambo → Terno → Quaterna → Cinquina → Tombola → Tombolino facoltativo; si saltano i premi disabilitati.
- È candidata una cartella attiva quando l'ultimo numero completa la soglia del premio corrente; combinazioni già raggiunte prima dell'apertura del premio non sono assegnate automaticamente.
- Tutti i candidati sulla stessa estrazione restano privati; la verifica sospende nuove estrazioni. L'organizzatore conferma manualmente le dichiarazioni, poi chiude la verifica anche senza conferme. Nessun sorteggio automatico.
- Una cartella e una riga possono ottenere premi successivi. Le Tombole simultanee sono ex aequo, non Tombolino.
- L'ultima estrazione con vincite confermate non si annulla prima della revoca esplicita delle vincite interessate.
- Cartelle attive e premi sono congelati all'avvio. La partita termina quando sono assegnati tutti i premi, a 90 numeri o tramite comando esplicito confermato; le modifiche alle cartelle avvengono tra partite.
