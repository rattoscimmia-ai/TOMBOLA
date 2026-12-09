> Nota Fase 03: il generatore matematico è invariato; lo schema corrente è v4 e il limite comune export/import è 20.000.000 byte. Le sezioni seguenti descrivono la Fase 02 storica.

# Generatore di cartelle — Fase 02

La build `dist/TOMBOLA.html` è ancora di sviluppo e non è utilizzabile per una partita. Generazione e consultazione sono operative; stampa definitiva, gioco e vincite non sono implementati.

## Costruzione e garanzie

`src/phase02/cards.js` è indipendente dalla UI. Per ogni serie di sei cartelle crea una posizione minima per ognuna delle nove colonne di ogni cartella. Un flusso massimo a capacità limitata distribuisce le ulteriori 36 posizioni rispettando i 15 numeri per cartella e i contingenti per colonna (9, 10, …, 10, 11). Per ogni cartella un backtracking limitato dispone le posizioni su tre righe da cinque; la ricerca termina con errore oltre 100.000 passi. I numeri di ciascun intervallo sono mescolati e ripartiti, poi ordinati nelle colonne. La serie viene validata prima dell'uso. Per evitare duplicati di insiemi nel set ogni serie candidata viene rigenerata al massimo 32 volte; in caso di fallimento l'operazione si interrompe senza sostituire lo stato. Nessun numero o cartella dei mockup è usato come modello.

La casualità applicativa usa `crypto.getRandomValues` offline e campionamento senza bias modulo, con massimo 128 prelievi per scelta; se la fonte sicura manca o non risponde, l'operazione fallisce con avviso. I test iniettano un generatore deterministico separato, non utilizzato nell'applicazione. L'algoritmo non promette una distribuzione uniforme sull'insieme di tutte le serie possibili.

`validCard` controlla dimensioni, 5 numeri per riga, 15 distinti, colonne non vuote, intervalli e ordine; `validSeries` controlla sei cartelle e copertura 1–90; `uniqueCards` e `validSet` verificano unicità per insieme, ID, appartenenza alle serie, stati, sequenza di emissione e conteggi. I validatori sono eseguiti sulla generazione e su sostituzione dello stato, caricamento e importazione. Le regole di vincita restano fuori perimetro.

## Emissione e riserve

D17–D20: ogni nuova serie contiene sei cartelle con ID progressivi `001`, `002`, …, `999`, `1000`, … e ID serie `S001`, …; l'ID e la griglia non cambiano. Le richieste attivano solo il numero indicato; le eccedenze restano `riserva` e vengono emesse prioritariamente alla richiesta successiva. Le cartelle già emesse possono essere `attiva` o `disattivata`; solo le attive saranno eleggibili alla futura verifica di vincite. La generazione lavora su una copia e il nuovo set è applicato solo dopo completa validazione e verifica della dimensione del backup. La variazione di cartelle è bloccata se `game` non è `null`, misura prudenziale temporanea: le regole operative di modifica durante una partita sono da decidere nella Fase 04.

La sezione Preparazione consente partecipanti × cartelle (inizialmente 40 × 3, modificabili) o quantità diretta, anteprima delle emissioni e serie, conteggi, ricerca per ID, anteprima griglia, disattivazione e riattivazione; ogni emissione richiede conferma. Le caselle di selezione attive danno un conteggio provvisorio dei fogli A4 a sei cartelle: non producono stampe. La selezione è temporanea nell'interfaccia e non è un dato di gioco persistito. Non esiste un limite di 999 cartelle; la quantità effettivamente gestibile dipende da memoria e prestazioni del browser.

## Recupero, schema e compatibilità

Lo stato è `schemaVersion: 3` e il backup è `{format:'TOMBOLA_BACKUP',version:3,state}`. Include cartelle, riserve e `requestedTotal`. I backup v2 validi migrano senza alterare ID e griglie. I backup Fase 01 v1 sono migrabili soltanto se validi e privi di cartelle e serie; altrimenti sono rifiutati senza sostituzione. Nessun dato dimostrativo è trasformato in cartella reale.

Una partita presente in un backup v1 migrato è contrassegnata `fase01-demo`: la preparazione rimane bloccata finché l'utente non sceglie esplicitamente di azzerare la sola partita. Il backup può essere esportato prima; evento, impostazioni, premi e storico sono conservati. Una partita già presente in un backup v2 ha origine `non-determinata` perché la v2 non ne registra la provenienza: viene indicato che potrebbe non essere dimostrativa; il suo azzeramento richiede la stessa scelta esplicita, preceduta dalla possibilità di esportare. Non vengono applicate regole di gioco della Fase 04.

Se lo storage locale contiene un backup non migrabile, corrotto o troppo grande, non viene sovrascritto automaticamente: l'interfaccia consente di esportare il contenuto originale, importare un backup valido oppure azzerare i dati locali solo dopo conferma esplicita. L'esportazione originale non ne certifica la validità. Le normali eccezioni di storage restano segnalate e il recupero è best effort.

## Protezioni tecniche e quantità

Per limitare lavoro sincrono e memoria è ammessa una richiesta di massimo 1.000 cartelle per operazione; quantità maggiori sono rifiutate prima della generazione e possono essere suddivise in emissioni successive. Non è un limite commerciale al set. L'elenco mostra 50 cartelle per pagina. L'interfaccia chiede conferma della quantità per ogni emissione; dopo un'emissione il campo quantità diretta torna vuoto. I valori iniziali approvati 40 × 3 sono proposti soltanto nella preparazione iniziale. Le modifiche o la navigazione non sostituiscono la quantità digitata.

Resta il limite preesistente di 5.000.000 byte per importazione del backup, da rivalutare nella Fase 09. Prima di generare, il codice calcola la dimensione UTF-8 del backup corrente e aggiunge una stima prudenziale di 4.550 byte per nuova serie (6 × 700 + 350): se supera la soglia rifiuta l'operazione prima di allocare il nuovo set. A generazione ultimata verifica anche la dimensione effettiva prima di applicare lo stato. La stima può rifiutare un'operazione il cui risultato reale sarebbe stato inferiore al limite: è un limite tecnico conservativo, non una soglia commerciale. Uno storage che, dopo migrazione, produrrebbe un backup oltre la soglia è trattato come non migrabile e preservato per l'esportazione. Le soglie riducono il rischio di blocco, ma le prestazioni e la memoria dipendono dal dispositivo; nessuna durata universale è garantita. Non è stata anticipata la decisione della Fase 09.

Il protocollo pubblico mantiene la proiezione a whitelist senza cartelle o dati privati. La selezione di stampa resta provvisoria e la stampa definitiva non è implementata.

## Verifica

Dalla radice del progetto in ambiente di sviluppo:

```sh
python3 src/phase01/build.py
node --test tests/cards.test.cjs tests/architecture.test.cjs
```

La suite usa 10.000 seed distinti per 10.000 serie, verifica indipendentemente le proprietà e confronta 60.000 firme; i tempi rilevati e le simulazioni sono in `REPORT_FASE_02.md`. La build incorpora codice e logo e non richiede Python o Node sul PC aziendale.
