# Restyling e preparazione unificata — candidata v1.0

> Documento storico riferito alla candidata prima del secondo collaudo. Le decisioni successive su dialoghi, cinque passaggi, ID pubblici e celebrazioni manuali sono in `CORREZIONI_SECONDO_COLLAUDO.md`.

Il lavoro prosegue dalla candidata `09331968b252513cc6f77635ae4b017dc8846383`. La decisione di mantenere il generatore tradizionale è stata approvata dall'utente; lo studio non è stato riaperto. Motore, generatore e schema privato non sono stati riscritti. La versione resta candidata, senza approvazione estetica o funzionale definitiva.

La preparazione offre sei passaggi navigabili: quantità, categorie e disponibilità, premi e foto, generazione, anteprima/stampa, riepilogo e avvio. I campi quantità si conservano spostandosi tra i passaggi; prima dell'avvio si può tornare alla configurazione, aggiungere cartelle o modificare i premi. Le schermate categorie e premi usano la stessa scheda modificabile, con salvataggio per categoria e protezione delle bozze. La generazione resta accessibile anche nel primo passaggio per compatibilità con il flusso precedente.

La console usa una gerarchia compatta con stato, griglia, azioni e pannello privato per verifiche e spareggi. Il tabellone usa una proiezione pubblica con disponibilità, stato e categorie assegnate, senza ID delle cartelle. Le celebrazioni sono a schermo pieno con elementi decorativi e trattamenti distinti per Ambo, Tombola e Tombolino; durata e movimento ridotto restano configurabili. Il protocollo pubblico è stato esteso per disponibilità e stato: console e tabellone devono essere aperti dalla stessa build.

Le cartelle e l'anteprima riprendono logo, titolo, identificativo e griglia a contrasto elevato. La stampa rimane A4, sei cartelle per foglio, riserve escluse e selezione esplicita. Le conferme di operazioni distruttive, importazione e spareggio rimangono le finestre native del browser: non assumono lo stile grafico delle schede applicative. I passaggi categorie e premi condividono i medesimi controlli invece di duplicare configurazioni indipendenti.

## Verifiche e revisione visiva

Sono passati 37 test automatici, compreso lo stress di 10.000 serie / 60.000 cartelle, e le otto simulazioni browser precedenti; sono passate anche quattro verifiche browser aggiuntive per percorso, compatibilità backup, stampa e fotografia. SHA-256 della build: `9d21a7e860f2f94f06dc17fadde90926e66fd7e02a8d6f4f6b1ffb655e7216e2`. SHA-256 del PoC storico, invariato: `d05459b04788bbded112acc28156378221a94d7ca2cff05431fd11a52e33e7ba`. I test aggiunti coprono percorso unificato, backup creato con la candidata `0933196`, e anteprima/salvataggio foto premio. I PDF 1, 6, 7, 33, 120 e 180 cartelle sono controllati per numero pagine e selezione; il PDF dimostrativo di 33 cartelle è in `evidenze-postcollaudo/cartelle-demo.pdf`. È stata esaminata visivamente la prima pagina del PDF e le schermate dimostrative del percorso, console, spareggio e celebrazioni. Le schermate del percorso sono in `evidenze-restyling/`; quelle del tabellone e delle celebrazioni in `evidenze-postcollaudo/`. Browser headless Chromium a 1366×768 e 1920×1080; il tabellone ordinario non presenta overflow in entrambi i formati.

La build continua a essere un singolo HTML autonomo; queste prove su `about:blank` non dimostrano funzionamento `file://`, assenza effettiva di rete o prestazioni su Windows. L'approvazione estetica non si deduce dagli screenshot. Il PoC storico è stato confrontato con il suo SHA-256 atteso.

## Checklist secondo collaudo aziendale

- [ ] Aprire la nuova build con doppio clic in Edge e Chrome sul PC aziendale e ripetere senza connessione Internet.
- [ ] Percorrere tutti e sei i passaggi, tornare indietro, salvare le modifiche, aggiungere cartelle e verificare il riepilogo delle disponibilità.
- [ ] Provare immagini locali e anteprima; confermare la leggibilità della console e delle notifiche.
- [ ] Eseguire una partita fisica e una digitale; verificare pausa, ripresa, revoca, annullamento e ritorno alla partita.
- [ ] Verificare assegnazioni dirette, spareggi manuali/digitali, più premi, recupero del backup durante lo spareggio, Tombolino e caso senza cartelle ammissibili.
- [ ] Aprire il tabellone sul secondo schermo, verificare privacy, disponibilità, categorie, riconnessione, celebrazioni, durata e movimento ridotto.
- [ ] Stampare fisicamente a colori e monocromatico, verificare griglia, tagli, selezione e pagina finale incompleta.
- [ ] Provare reset cartelle, conservazione dello storico, ripristino completo e importazione dei backup precedenti.
- [ ] Valutare e approvare esplicitamente estetica di console, tabellone, celebrazioni e cartelle.

Non effettuare merge né pubblicare una release senza autorizzazione. Audio e sintesi vocale restano esclusi dai criteri obbligatori.
