# Generatore di cartelle — Fase 02

La build `dist/TOMBOLA.html` è ancora di sviluppo e non è utilizzabile per una partita. Generazione e consultazione sono operative; stampa definitiva, gioco e vincite non sono implementati.

## Costruzione e garanzie

`src/phase02/cards.js` è indipendente dalla UI. Per ogni serie di sei cartelle crea una posizione minima per ognuna delle nove colonne di ogni cartella. Un flusso massimo a capacità limitata distribuisce le ulteriori 36 posizioni rispettando i 15 numeri per cartella e i contingenti per colonna (9, 10, …, 10, 11). Per ogni cartella un backtracking limitato dispone le posizioni su tre righe da cinque; la ricerca termina con errore oltre 100.000 passi. I numeri di ciascun intervallo sono mescolati e ripartiti, poi ordinati nelle colonne. La serie viene validata prima dell'uso. Per evitare duplicati di insiemi nel set ogni serie candidata viene rigenerata al massimo 32 volte; in caso di fallimento l'operazione si interrompe senza sostituire lo stato. Nessun numero o cartella dei mockup è usato come modello.

La casualità applicativa usa `crypto.getRandomValues` offline e campionamento senza bias modulo, con massimo 128 prelievi per scelta; se la fonte sicura manca o non risponde, l'operazione fallisce con avviso. I test iniettano un generatore deterministico separato, non utilizzato nell'applicazione. L'algoritmo non promette una distribuzione uniforme sull'insieme di tutte le serie possibili.

`validCard` controlla dimensioni, 5 numeri per riga, 15 distinti, colonne non vuote, intervalli e ordine; `validSeries` controlla sei cartelle e copertura 1–90; `uniqueCards` e `validSet` verificano unicità per insieme, ID, appartenenza alle serie, stati, sequenza di emissione e conteggi. I validatori sono eseguiti sulla generazione e su sostituzione dello stato, caricamento e importazione. Le regole di vincita restano fuori perimetro.

## Emissione e riserve

D17–D20: ogni nuova serie contiene sei cartelle con ID progressivi `001`, `002`, …, `999`, `1000`, … e ID serie `S001`, …; l'ID e la griglia non cambiano. Le richieste attivano solo il numero indicato; le eccedenze restano `riserva` e vengono emesse prioritariamente alla richiesta successiva. Le cartelle già emesse possono essere `attiva` o `disattivata`; solo le attive saranno eleggibili alla futura verifica di vincite. La generazione lavora su una copia e il nuovo set è applicato solo dopo completa validazione. La variazione di cartelle è bloccata se `game` non è `null`, misura prudenziale temporanea: le regole operative di modifica durante una partita sono da decidere nella Fase 04.

La sezione Preparazione consente partecipanti × cartelle (inizialmente 40 × 3, modificabili) o quantità diretta, anteprima delle emissioni e serie, conteggi, ricerca per ID, anteprima griglia, disattivazione e riattivazione. Le caselle di selezione attive danno un conteggio provvisorio dei fogli A4 a sei cartelle: non producono stampe. La selezione è temporanea nell'interfaccia e non è un dato di gioco persistito. Non esiste un limite di 999 cartelle; la quantità effettivamente gestibile dipende da memoria e prestazioni del browser.

## Schema e compatibilità

Lo stato privato è `schemaVersion: 2`, con `requestedTotal` e cartelle `{id,seriesId,status,grid}`. `requestedTotal` è il numero cumulativo emesso, comprese le disattivate; le riserve sono le posizioni successive e non superano cinque a generazione completata. I backup `{format:'TOMBOLA_BACKUP',version:2,state}` includono l'intero set, anche le riserve. L'originaria chiave di storage è mantenuta. Un backup/stato Fase 01 versione 1 è migrato esplicitamente solo se strutturalmente valido e privo di cartelle e serie: dati comuni conservati; uno contenente cartelle è rifiutato, mai trasformato silenziosamente. Versioni ignote, set incoerenti o cartelle invalide sono rifiutati senza sostituire lo stato. Un salvataggio locale invalido è segnalato e la modifica delle cartelle è bloccata fino all'importazione di un backup valido. Non viene sovrascritto automaticamente.

Resta il limite preesistente di importazione di 5.000.000 byte: un backup più grande viene rifiutato; adeguatezza da valutare in Fase 09. Storage e download sono best effort e possono dipendere dalle policy. Il protocollo pubblico mantiene la proiezione a whitelist e non trasmette cartelle o dati privati.

## Verifica

Dalla radice del progetto in ambiente di sviluppo:

```sh
python3 src/phase01/build.py
node --test tests/cards.test.cjs tests/architecture.test.cjs
```

La suite usa 10.000 seed distinti per 10.000 serie, verifica indipendentemente le proprietà e confronta 60.000 firme; i tempi rilevati e le simulazioni sono in `REPORT_FASE_02.md`. La build incorpora codice e logo e non richiede Python o Node sul PC aziendale.
