# Secondo collaudo e correzioni finali

L'utente riferisce il secondo collaudo sul PC aziendale Windows con Edge e file HTML locale: 60 cartelle, 10 pagine A4 e partita fisica completa. Nel perimetro comunicato sono positive apertura, ripristino completo, preparazione, premi e fotografie, disponibilità, generazione e PDF, ex aequo, spareggi manuali e digitali, assegnazione diretta, blocco revoca premi finalizzati, annullamento, Tombola ex aequo, esclusione dei vincitori della Tombola dal Tombolino e conclusione automatica. Le animazioni e le celebrazioni sono approvate esteticamente salvo le modifiche specificate. L'utente non richiede ulteriore collaudo manuale approfondito di backup, storico e persistenza. Il file effettivamente collaudato non è identificato da un hash comunicato.

| ID | Esito dell'intervento |
|---|---|
| FUN-03 | Verifiche di sincronizzazione e riconnessione; l'episodio isolato non è un difetto confermato. Trasporto invariato; protocollo esteso per i nuovi dati. |
| UX-10 | Conferme interne asincrone con annullamento iniziale, una sola richiesta attiva e stile distruttivo; nessun dialogo nativo nell'applicazione principale. |
| UX-11 | Riepilogo in console con cartelle premiate e cartelle che hanno perso lo spareggio, conservato durante la partita. |
| UX-12 | La whitelist pubblica include solo ID effettivamente assegnatari; appaiono nella celebrazione e nel riepilogo. Candidati e perdenti restano privati. |
| UX-13 | Fotografia proporzionata nella schermata dello spareggio, se presente. |
| UX-14 | Testi singolari/plurali corretti e campo ID più ampio; denominazioni di categoria capitalizzate. |
| UX-15 | Impostazioni raggruppate; rimosso il controllo durata, eliminato l'export duplicato, ripristino evidenziato. |
| UX-16 | Preparazione in cinque passaggi con premi e disponibilità accorpati. |
| UX-17 | Celebrazione condivisa e persistita, chiusura esclusivamente dalla console, blocco delle operazioni incompatibili e riconnessione coerente. |
| UX-18 | Rimossa la decorazione inferiore dalle celebrazioni, conservata quella superiore; immagine contenuta senza ritaglio. |

La celebrazione è riferita all'ultimo evento finalizzato; lo stato applicativo accetta anche backup v5 precedenti privi del nuovo campo e conserva senza usare la vecchia durata. Il protocollo pubblico versione 4 ha whitelist esplicita e trasmette solo identificativi già assegnatari, mai l'intero stato privato. Finché la celebrazione è attiva la logica blocca estrazioni, revoche, annullamenti, pausa, chiusura e archiviazione; il comando di chiusura è disponibile anche a partita conclusa. Il riepilogo rimane sul tabellone fino all'archiviazione.

## Verifiche effettuate

Superati 41 test automatici (incluse 10.000 serie / 60.000 cartelle) e le simulazioni browser precedenti aggiornate; prove aggiuntive per dialoghi, vittorie multiple, privacy, riconnessione e chiusura manuale. SHA-256 della build `868ec9e10b7e7fd1298cd684a60e12edcdd67c629fccd7b509171593851e8d81`; il PoC storico resta invariato a `d05459b04788bbded112acc28156378221a94d7ca2cff05431fd11a52e33e7ba`. Chromium headless ha mantenuto `document.fullscreenElement` attivo durante un dialogo interno; non è una prova di fullscreen sul PC aziendale. È stata verificata la permanenza per 16 secondi, la riconnessione durante l'evento, la chiusura manuale e il riepilogo; foto dimostrative con tre proporzioni sono in `evidenze-collaudo2/`. Il riepilogo e la lista dei vincitori usano aree scorrevoli se il numero di cartelle è elevato: può essere necessario scorrere sul tabellone per consultarli tutti. Non si garantisce leggibilità simultanea di un numero illimitato di ID su uno schermo.

## Checklist finale sul PC aziendale

- [ ] Aprire localmente in Edge/Chrome, verificare offline e proiezione, e provare stampa fisica.
- [ ] Durante fullscreen provare annullamento e conferma dei dialoghi interni e uno spareggio con fotografia.
- [ ] Verificare solo ID assegnatari nella celebrazione e nel riepilogo; confrontare i perdenti con la console.
- [ ] Verificare il blocco delle estrazioni, la permanenza senza timer, chiusura manuale e ritorno al tabellone anche per l'ultimo premio.
- [ ] Controllare cinque passaggi di preparazione e assenza delle stelle inferiori sulle celebrazioni.

Candidata finale in attesa dell'approvazione esplicita; non fare merge né rilasciare autonomamente.
