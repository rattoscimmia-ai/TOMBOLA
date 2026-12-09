# Intervento successivo al primo collaudo aziendale

Baseline collaudata comunicata: commit `1ba398b0ecec779ec8981363e3291accdb66765a`, Windows e Microsoft Edge con apertura locale. Positivi nel rispettivo perimetro: apertura, recupero e generazione cartelle, riserve, ricerca, PDF 33 cartelle/6 pagine, configurazione premi e foto, estrazioni fisiche e digitali, categorie e Tombolino, ex aequo, conferma/revoca, annullamento, pausa, sincronizzazione e fullscreen, privacy, conclusione, persistenza, backup, storico e nuova partita. La simulazione fisica comunicata: Ambo 001 alla 2; Terno 001 e 008 alla 5; Quaterna 001 alla 6; Cinquina 001 alla 7; Tombola 001 alla 17; Tombolino 008 alla 25. Totale 25 estrazioni, 7 vincite confermate. Non si estendono tali risultati alla nuova build.

| ID | Soluzione introdotta / stato |
|---|---|
| FUN-01 | Reset cartelle dopo archivio, backup e ripristino confermati; snapshot storici autonomi. |
| FUN-02 | Disponibilità congelate, dichiarazioni/assegnazioni distinte, spareggi registrati, esclusione Tombolino; generatore tradizionale mantenuto dopo confronto statistico. |
| UX-01 | Comandi disabilitati distinguibili e privi di hover attivo. |
| UX-02 | Schede premi con disponibilità e salvaguardia modifiche non salvate. |
| UX-03 | Estrazioni e chiusura disabilitate durante verifica. |
| UX-04 | Campo numerico più ampio, Enter e ripristino focus. |
| UX-05 | Avvisi informativi temporanei. |
| UX-06 | Avvisi in posizione fissa e distinguibili per testo. |
| UX-07 | Layout pubblico dimensionato per 1366×768 e 1920×1080. |
| UX-08 | Schermate dedicate a spareggio e singolo premio finalizzato, durata regolabile, movimento ridotto. |
| UX-09 | Griglia di stampa A4 con contorni ad alto contrasto; PDF dimostrativo. |

Gli screenshot sono dati dimostrativi e non costituiscono approvazione estetica. Restano necessari verifica visiva complessiva, collaudo aziendale e approvazione utente. Alcune evidenze grafiche e prove specifiche possono richiedere completamento; non attribuire un PASS solo perché una funzione è stata implementata.

## Schema dati

Schema privato 5: per ciascuna partita archiviata conserva copia di cartelle, serie, premi e metadati di assegnazione; disponibilità e spareggio sono congelati per partita. Lo storico precedente viene mantenuto con snapshot della configurazione disponibile; non si inventano metadati originariamente assenti. Backup versioni precedenti validi vengono migrati; per preservare gli ex aequo preesistenti si usa disponibilità illimitata per tali partite. Le nuove configurazioni partono da premio unico. Protocollo pubblico versione 3 con whitelist e soli conteggi aggregati.

## Verifiche eseguite e limiti

- Test Node: 37 superati, compreso lo stress di 10.000 serie / 60.000 cartelle e test di esclusione del perdente della Tombola, uno e due posti in spareggio, migrazione e reset.
- Browser Chromium headless `about:blank`: otto simulazioni superate per generazione, recupero, navigazione, popup, partita, ripristino, spareggi digitali e manuali, recupero prima e dopo il risultato, bozze e schermate premio; nessuna prova diretta `file://` della nuova build. Le simulazioni non provano Windows, Edge o Chrome del PC aziendale, stampa fisica e proiezione.
- PDF prodotti per 1, 6, 7, 33, 120, 180 cartelle: rispettivamente 1, 1, 2, 6, 20, 30 pagine; controllati conteggio e riserve escluse. PDF 33 in `evidenze-postcollaudo/cartelle-demo.pdf`. Ispezionate visivamente prima e ultima pagina di ciascuno dei sei PDF; non è stata verificata ogni pagina intermedia.
- Tabellone ordinario: dimensioni documentate senza overflow a 1366×768 e 1920×1080 in Chromium headless; test su proiettore non eseguito.
- Studio: `STUDIO_GENERATORE.md` e `STUDIO_DATI.json`; 120.000 simulazioni, metodo e limiti dichiarati.

Nuovo collaudo aziendale richiesto prima dell'approvazione: offline effettivo, Edge e Chrome con doppio clic, stato vuoto, cartelle/riserve/reset, backup/migrazione e ripristino, configurazione premi e modifiche non salvate, modalità digitali e fisiche, spareggi manuali/digitali inclusi più premi, recupero durante spareggio, Tombolino e caso senza cartelle ammissibili, partita completa e regressione, secondo schermo e privacy, ricollegamento, schermate e animazioni, stampa selettiva/fisica e valutazione estetica. Audio e voce non obbligatori. Nessun merge o rilascio definitivo autorizzato.

## Limiti residui al termine del primo intervento (storico)

Questa sezione descrive il precedente intervento e non la revisione successiva: per lo stato corrente consultare `REPORT_RESTYLING_V1.md`.

La preparazione delle cartelle e la configurazione dei premi restano in due sezioni: non è stato realizzato un unico percorso guidato di configurazione dell’evento. Il restyling ha interessato controlli, schede, tabellone, overlay e contrasto di stampa, ma non costituisce una riprogettazione integrale delle schermate e va sottoposto a valutazione estetica. La stampa fisica e la rilettura grafica di ogni singola pagina dei PDF più lunghi non sono state effettuate. La nuova build non è pronta per approvazione finale finché tali punti e il collaudo aziendale non saranno completati.

SHA-256 della build generata: `b6da044ed1cabc37d1828052766c21c71b24be32cc50cf918ac31712973ad808`. SHA-256 del PoC storico: `d05459b04788bbded112acc28156378221a94d7ca2cff05431fd11a52e33e7ba`, invariato rispetto al valore atteso. Questi hash identificano i file qui generati e non il file effettivamente usato nel primo collaudo aziendale, il cui hash non è stato comunicato.

## Aggiornamento del registro dopo il restyling

Il successivo intervento riprende tutti gli undici punti con il percorso di preparazione a sei passaggi, schede premi riorganizzate, console compatta, tabellone e celebrazioni riprogettati, anteprima e cartelle stampabili coordinate. Per verifiche, limiti e checklist correnti consultare `REPORT_RESTYLING_V1.md`. Le conferme rimangono native del browser e l'approvazione estetica è riservata all'utente.
