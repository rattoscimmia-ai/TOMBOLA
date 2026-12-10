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
| D07 | Attivazione automatica delle cartelle emesse; aggiunte, ristampa, disattivazione di quelle non distribuite. Le eccedenze rimangono in riserva secondo D17. |
| D08 | Premi configurabili, categorie classiche e Tombolino opzionale, partite consecutive con stesse cartelle. |
| D09 | Due finestre, Windows Estendi, spostamento manuale, proiettore fullscreen, sincronizzazione e riapertura. |
| D10 | Offline, nessuna installazione, amministratore o IT; doppio clic; un HTML autonomo obiettivo vincolante, prova empirica preventiva. |
| D11 | Sviluppo con Codex Cloud e repository GitHub privato `rattoscimmia-ai/TOMBOLA`, autorizzati dall’utente; sostituisce la precedente scelta di Codex locale senza GitHub. Il prodotto rimane autonomo e offline. |
| D12 | Salvataggio automatico locale ove possibile e backup esportabile/importabile per portabilità. |
| D13 | Comandi manuali per estrazione, no timer, annullamento, storico, animazioni sobrie, audio/voce opzionali; baseline operativa presentata prima della conferma di doppio schermo e mantenuta nella progettazione. |
| D14 | Fase 00 chiusa: l’utente comunica P01–P08 PASS, nessuna anomalia e approva formalmente il gate. |
| D15 | Architettura finale confermata: un unico `TOMBOLA.html` autonomo, offline e avviabile con doppio clic, senza installazioni o servizi sul PC aziendale. |
| D16 | Fase 01 chiusa e approvata formalmente: l'utente comunica A01–A08 PASS, nessuna anomalia e revisione tecnica indipendente favorevole della PR #2. |
| D17 | Serie complete da sei; emettere e attivare solo la quantità richiesta e usare prioritariamente le eccedenze in riserva nelle emissioni successive. |
| D18 | Nessun insieme duplicato di 15 numeri nel set, anche con diversa disposizione e includendo riserva e disattivate. |
| D19 | Stati Riserva, Attiva e Disattivata; solo emesse attive eleggibili alle vincite; le emesse sono disattivabili e riattivabili senza cambiare ID o contenuto. |
| D20 | Quantità diretta oppure partecipanti × cartelle; valori iniziali modificabili 40 e 3. |

## Decisioni approvate per la nuova Fase 03

- Roadmap semplificata: Fase 02 approvata, Fase 03 applicazione completa, Fase 04 collaudo finale e distribuzione.
- Premi in sequenza Ambo, Terno, Quaterna, Cinquina, Tombola e Tombolino facoltativo; saltare le categorie disabilitate; Tombolino richiede Tombola.
- Candidati privati solo se l'ultima estrazione completa la soglia del premio corrente; verifica prima della successiva estrazione, conferma manuale e chiusura anche senza dichiarazioni. Ex aequo gestiti senza sorteggio automatico.
- Riuso di cartella e riga consentito; Tombolino successivo su cartella diversa dalle Tombole già confermate.
- Undo bloccato finché non siano revocate esplicitamente le vincite compromesse; cartelle attive e premi congelati all'avvio; conclusione a premi esauriti, numeri esauriti o per comando confermato.

## Proposte / non ancora confermate puntualmente
- Stampa: dialogo nativo PDF come prima scelta, eventuale export PDF diretto da valutare in fase 03; non richiedere componenti installati.
- Dettagli di protocollo, formato backup, implementazione, accessibilità e layout responsivo sono responsabilità tecnica di Codex, nei vincoli. Le scelte che cambiano l'esperienza o i requisiti richiedono approvazione.

## Evidenze e limiti
I mockup sono stati approvati come direzione visiva, non come dati matematici. Il collaudo aziendale è stato riferito dall'utente con tutti i test P01–P08 PASS e nessuna anomalia; i dettagli non comunicati non sono ricostruiti. La build finale richiede una nuova verifica P01–P08.

## Scelte tecniche provvisorie — PoC fase 00
- PoC con `window.open` e `postMessage`, controllo della finestra sorgente, snapshot pubblico e handshake ripetuto; `targetOrigin='*'` per origine file potenzialmente opaca. Il gate del PoC è approvato; l'implementazione finale deve rispettare i requisiti e ripetere le verifiche.
- Backup JSON versionato specifico del PoC e storage locale best effort; non è il formato finale approvato. Nessun audio o voce nella prova.
- Nessuna nuova regola di gioco è stata approvata. Si veda `REPORT_FASE_00.md` per evidenze e limiti; l'approvazione del gate è registrata in D14.

## Scelte tecniche — Fase 01, non nuove regole di gioco
- Modello privato versione 1, build da moduli in HTML unico, proiezione pubblica a whitelist e protocollo `postMessage` versione 1; schema e dettagli in `ARCHITECTURE.md`.
- Storage best effort e backup JSON versionato separato dal PoC; nessuna migrazione automatica di formati sconosciuti.
- Ripristino attuale dopo riavvio console: riaprire manualmente il tabellone e inviare uno snapshot dello stato recuperato; la gestione del recupero sarà riesaminata in Fase 07.
- Nessuna nuova regola di gioco è stata approvata. La Fase 01 è stata approvata secondo D16.

## Osservazioni non bloccanti per le fasi successive
- Fase 02: validazione matematica completa di cartelle e serie implementata e sottoposta a test automatici; collaudo pratico positivo e approvazione della Fase 02 comunicati dall’utente.
- Fase 07: gestione del recupero del tabellone dopo il riavvio della console.
- Fase 09: verificare l'adeguatezza del limite di importazione dei backup di 5 MB, senza decidere ora modifiche al limite.

## Scelte tecniche — Fase 02
- Generatore a flusso massimo e backtracking limitato, controlli indipendenti e schema privato versione 3; migrazione esplicita dei backup Fase 01 privi di cartelle/serie e dei backup v2 validi. Provenienza della partita preservata o indicata come non determinata.
- Modifiche alle cartelle bloccate in presenza di una partita come protezione temporanea; politica operativa aperta per la Fase 04. Il limite backup di 5 MB apparteneva alla Fase 02; nella nuova Fase 03 il limite comune export/import è 20.000.000 byte.

## Correzioni di revisione Fase 02
- F02-R01: esportazione preliminare e azzeramento esplicito per partita dimostrativa Fase 01 o partita con provenienza non determinata; recupero del contenuto locale non migrabile con export originale e reset confermato. Nessuna nuova regola di gioco.
- F02-R02: limite tecnico 1.000 per operazione, stima prudenziale rispetto ai 5.000.000 byte di backup e paginazione a 50; limite backup storico della Fase 02, rivalutato nella nuova Fase 03.
- F02-R03: dopo ogni emissione la quantità diretta è vuota; ogni emissione richiede conferma. I valori 40 × 3 rimangono proposti per la preparazione iniziale.

## Regole post primo collaudo della candidata

L'utente ha richiesto premio unico, limitato o illimitato per categoria; dichiarazione validata distinta dall'assegnazione; spareggi manuali o digitali quando i premi non bastano, senza ripetizione del risultato registrato. Tutte le Tombole confermate sono escluse dal Tombolino. Se nessuna cartella è ammissibile si registra il premio non assegnato. Si conservano snapshot autonomi per lo storico. Si è valutato il generatore ottimizzato, ma lo studio documentato non ha dimostrato un vantaggio pratico e un'equità sufficienti: si mantiene quello tradizionale. Il risultato dello studio non è un'approvazione di rilascio.

## Conferma successiva al primo intervento

L'utente ha approvato il mantenimento del generatore tradizionale sulla base dello studio già svolto e ha richiesto la conclusione del restyling e della preparazione unificata. Questa conferma non costituisce approvazione della nuova build né del suo aspetto estetico.

## Decisioni dopo il secondo collaudo

La riservatezza precedente è superata per gli ID delle sole cartelle assegnatarie, ora pubblici anche nel riepilogo. Candidati e perdenti rimangono riservati. Le celebrazioni non hanno scadenza e sono chiuse dalla console; il precedente parametro di durata è ignorato. Le stelle animate inferiori delle celebrazioni sono eliminate, quelle superiori conservate. Dettagli ed esito del collaudo in `CORREZIONI_SECONDO_COLLAUDO.md`.

## Rifiniture successive al collaudo finale

La stampa passa a tre cartelle A4 verticali, in una colonna a tutta larghezza; la serie matematica rimane di sei cartelle. Il messaggio pubblico di connessione riuscita è nascosto e il pulsante fullscreen scompare durante il fullscreen. Il collaudo funzionale comunicato è positivo; approvazione delle nuove rifiniture, merge e rilascio rimangono successivi.

## Approvazione definitiva e versione ufficiale v1.0.0

L'utente ha confermato che le rifiniture GFX-01, GFX-02, UI-01 e UI-02 funzionano come richiesto e ha approvato definitivamente il risultato funzionale e grafico complessivo. Ha autorizzato esplicitamente il merge della PR #3 e la pubblicazione della release stabile v1.0.0 nel repository privato. La build approvata è `dist/TOMBOLA.html` al commit `e347fbe955e231c52e0fc91efc0d237814641449`; i successivi aggiornamenti di chiusura non cambiano la build. Nessuna conferma specifica di stampa fisica, proiezione o funzionamento offline è stata comunicata per l'ultima build.

## Scelte tecniche per l’integrazione della Smorfia napoletana

- Il dizionario ufficiale fornito dal proprietario è incorporato nell’HTML. Il tabellone deriva il testo dal numero nello snapshot corrente.
- Le due preferenze si applicano con il comando esistente **Salva visualizzazione**. Il backup v5 accetta i nuovi campi facoltativi, con valore predefinito attivo. La whitelist del protocollo pubblico passa alla versione 5.
- Il 10 dicembre 2026 il proprietario ha comunicato 11/11 verifiche manuali superate su Windows per il commit `34fc7110106fd91bf5904305cb93fcec1a7802da` e ha autorizzato il merge della PR #4 e la release ufficiale v1.1.0. Gli esiti comunicati sono nel [rapporto di collaudo](COLLAUDO_SMORFIA.md).
