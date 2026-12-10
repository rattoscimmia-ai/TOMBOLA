# Requisiti funzionali — TOMBOLA

## RF-01 Preparazione e stampa
- Impostare numero partecipanti stimato e cartelle per partecipante (proposte UI 1/2/3/6; 40 × 3 = 120 come esempio, non limite). Mostrare totale cartelle, fogli A4 e serie complete. Consentire quantità variabile.
- Generare cartelle valide univoche, numerate progressivamente (001, 002 …), organizzate in serie di 6 quando possibile. Vedere GAME_RULES.
- PDF A4 verticale, 3 cartelle per foglio in un’unica colonna, a tutta larghezza, pronto da stampare e ritagliare. Le serie matematiche restano composte da 6 cartelle. Il browser può usare Stampa/Salva come PDF; non promettere salvataggio silenzioso né richiedere una stampante PDF installata in aggiunta. Eventuale PDF diretto incorporato va valutato solo se offline, senza runtime e conforme all'impaginazione.
- Attivare automaticamente tutte le cartelle generate per la stampa; il numero stampato fisicamente o consegnato non è rilevabile automaticamente. Mostrare conteggio, permettere disattivazione delle non distribuite.
- Generare nuove cartelle per partecipanti aggiuntivi, senza alterare ID o contenuto di quelle esistenti; ristampare senza crearne di nuove. Conservare il legame esatto ID-contenuto nel salvataggio e backup. Bloccare o gestire esplicitamente le variazioni a partita iniziata (decisione da confermare, proposta: congelare l'insieme attivo all'avvio).
- Più partite consecutive con le stesse cartelle, senza ristampa. Non riutilizzare identificativi per contenuti diversi all'interno dello stesso set.

## RF-02 Premi
- Configurare Ambo, Terno, Quaterna, Cinquina, Tombola, Tombolino facoltativo. Abilitazione/disabilitazione per tipologia; nome, descrizione facoltativa, immagine facoltativa locale del premio.
- Stato premio e assegnazioni per partita; registrare cartelle vincitrici ed ex aequo senza dati nominativi.
- Visualizzare il premio in palio e gli ID delle sole cartelle effettivamente premiate sul tabellone; conservare il riepilogo fino all’archiviazione. Non trasmettere candidati, ammessi o perdenti dello spareggio. La celebrazione si chiude esclusivamente dalla console.

## RF-03 Partita
- Selezione modalità fisica/digitale a inizio partita. Digitale: estrazione casuale tra numeri residui; fisica: inserimento manuale di intero 1–90, controllo duplicati. Nessun timer di estrazione automatica; un comando esplicito per numero.
- Mostrare ultimo numero, conteggio, tabellone 1–90 e cronologia in ordine di estrazione. Consentire annullamento dell'ultima estrazione e ricalcolo coerente; se coinvolge una vincita confermata, prevedere salvaguardia esplicita (vedi GAME_RULES).
- Pausa/ripresa; nuova partita azzera estrazioni e assegnazioni, non cancella set cartelle e storico. Conservare le impostazioni riutilizzabili.
- Animazioni brevi (~2 s), sobrie; audio e lettura vocale opzionali, disattivabili. Funzione voce solo se disponibile offline, nessuna voce remota; nessuna dipendenza dall'audio per giocare.

## RF-04 Vincite
- Dopo ogni estrazione verificare automaticamente tutte le cartelle attive per i premi abilitati, con segnalazione privata all'organizzatore.
- Il partecipante dichiara la vincita; l'organizzatore inserisce ID e tipologia, controlla combinazione e conferma. Rilevare candidati simultanei; consentire gestione ex aequo e registrare tutte le conferme pertinenti. Non assegnare automaticamente premi o mostrare l'ID candidato sul pubblico.
- Evidenziare numeri e riga/e vincenti nella console; impedire conferme invalide e duplicazioni accidentali. Ricontrollare al momento della conferma.
- Regole dettagliate e casi ambigui: GAME_RULES.md.

## RF-05 Doppio schermo
- Console con pulsante «Apri tabellone pubblico»; seconda finestra dello stesso browser, senza server. Windows+P → Estendi; utente sposta manualmente la finestra sul secondo monitor e la mette a schermo intero. Nessuna autorizzazione monitor aggiuntiva richiesta.
- Stato autorevole nella console; tabellone passivo, riceve soltanto informazioni pubbliche. Sincronizzare avvio, estrazioni, annullamenti, pausa, premi confermati, nuova partita. Niente dati riservati nel payload pubblico.
- Apertura/riapertura a partita in corso con snapshot completo; aggiornamenti ordinati, handshake, stato connessione, gestione chiusura accidentale e popup bloccati. La console continua a funzionare anche senza proiettore. Ripristino dopo refresh se supportato.

- Sotto l’ultimo estratto, mostrare la denominazione della Smorfia e la traduzione italiana quando disponibile. Entrambe le preferenze sono attive inizialmente e si salvano in **Impostazioni → Visualizzazione e animazioni**. Disattivare la Smorfia nasconde entrambe le diciture e conserva la preferenza per la traduzione.

## RF-06 Persistenza e storico
- Salvataggio automatico dopo ogni modifica significativa (estrazione, undo, premio, set cartelle, impostazioni, nuova partita) se il browser lo consente. Segnalare errori e modalità non persistente, senza far credere che il salvataggio sia riuscito.
- Export/import backup JSON versionato che includa set, cartelle attive, stato partita, premi, storico, impostazioni e risorse locali necessarie. Validazione prima di importare; rifiutare corruzioni e incoerenze, evitare perdita accidentale dello stato corrente. Non richiedere collegamenti esterni.
- Storico delle partite, numeri estratti in ordine, vincite e premi assegnati; possibilità di riprendere la partita corrente. La persistenza automatica tra sessioni e dopo spostamento del file non è garantita su `file://`; backup portabile esplicito come salvaguardia.

## RF-07 Usabilità
Interfaccia italiana, pochi comandi chiari, leggibilità a distanza, conferme per azioni distruttive, messaggi di errore comprensibili, utilizzo normale anche senza audio, Internet o secondo schermo. Grafica come DESIGN_GUIDELINES.md.
