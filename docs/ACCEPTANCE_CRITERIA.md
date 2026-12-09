# Criteri di accettazione

Per ciascun test annotare ambiente, procedura, risultato, evidenza ed eventuali anomalie quando disponibili. I test locali automatici non sostituiscono l'accettazione sul PC aziendale. Per AC-00 l'utente ha comunicato P01–P08 PASS e nessuna anomalia; dettagli e approvazione in `PORTABILITY_TEST.md`. Gli altri criteri restano da verificare nelle rispettive fasi.

## AC-00 — Gate portabilità (obbligatorio prima della fase 01)
- P01: copiare unico `TOMBOLA_POC.html` su PC Windows aziendale, utente standard; doppio clic, avvio nel browser esistente da `file://`, senza prompt di installazione o admin.
- P02: offline senza server né traffico esterno richiesto; tutte le risorse, logo compreso, si caricano. Verificare anche copia in percorso diverso (spazi/caratteri non ASCII) e, se consentito, USB.
- P03: aprire tabellone tramite click; spostare su display esteso, fullscreen con interazione utente. Nessun setting/policy da cambiare. Provare Edge e Chrome se disponibili, indicare browser realmente testato.
- P04: almeno 20 aggiornamenti (estrazione mock, undo, reset, pausa, vincita demo), console e tabellone coerenti. Riaprire finestra a partita in corso e verificare stato completo. Nessun candidato privato nel payload pubblico. Gestire popup bloccato senza arresto.
- P05: chiudere/riaprire file e verificare persistenza locale nel percorso e profilo effettivi; test refresh, percorso modificato, storage indisponibile. Se non persistente, non dichiarare recupero automatico garantito: segnalare e testare backup esplicito. Richiede approvazione utente di qualsiasi limitazione.
- P06: esportare backup JSON tramite download nativo, importarlo con file picker in sessione pulita; stato identico, import invalido rifiutato. Nessun accesso a cartelle protette. Test copia backup a un altro percorso.
- P07: aprire dialogo stampa, A4, 6 riquadri con griglia demo, logo, senza clipping, verificare Salva come PDF (se disponibile) e stampa reale. Nessuna installazione.
- P08: audio/voce opzionale solo offline; se indisponibile, gioco comunque operativo. Confermare che nessun permesso o modifica IT sia richiesto.
Gate Fase 00: APPROVATO formalmente dall'utente sulla base dei PASS comunicati. L'approvazione riguarda il PoC e non sostituisce il collaudo della build finale; ripetere P01–P08 nella fase 10. Eventuali limitazioni future richiedono accettazione esplicita o redesign conforme.

## AC-02/03 — Cartelle e stampa
- Quantità 1, 5, 6, 7, 40, 120 e altre quantità ragionevoli; esattamente il numero richiesto emesso/attivo, ogni cartella valida secondo GAME_RULES; ogni serie completa copre 1–90 una volta; nessun duplicato. Eseguire test ripetuti su molte serie e seed.
- Aggiunta cartelle mantiene ID e contenuto preesistenti; ristampa identica, nessuna nuova cartella; disattivazione aggiorna rilevamento; backup ripristina mapping ID → griglia.
- 120 cartelle → 20 fogli A4; 7 → 2 fogli, nessun riquadro extra attivo. Nessun taglio di griglia, ID o logo; leggibilità fisica dopo ritaglio. Verificare PDF e stampa effettiva.

## AC-04/05 — Motore e vincite
- Digitale: 90 estrazioni tutte distinte 1–90; comando 91 bloccato. Manuale: 0, 91, decimali, stringhe, duplicati rifiutati senza mutazione. Undo ripristina numero disponibile e stato.
- Test controllati per ogni categoria: combinazione corretta su stessa riga, falsa combinazione tra righe, Tombola con 14/15, 15/15, cartella inattiva, ID inesistente, candidati simultanei, premio disabilitato, duplicato conferma. Testare politiche approvate per dichiarazioni tardive, sequenza, tombolino e revoca.
- Candidati solo console; pubblico riceve esclusivamente conferme. Stato coerente dopo ogni annullamento. Più partite senza ristampa e storico intatto.

## AC-06/07/08 — Esperienza e doppio schermo
- Console utilizzabile senza proiettore; seconda finestra sincronizzata, riapertura e refresh gestiti; stop popup/chiusura tabellone non causa perdita stato. Comandi protetti da doppi click durante animazione/pausa/validazione quando applicabile.
- Logo originale, titolo esatto TOMBOLA, nessuna dicitura vietata; stile pulito, numeri grandi e visibili da fondo sala. Proiettore 16:9, finestra piccola, scala Windows e stampa. Nessun elemento tagliato o sovrapposto.
- Premio con/senza immagine, audio disabilitato e voce non disponibile: tutte le funzioni essenziali operative. Animazioni brevi e disattivabili ove opportuno.

## AC-09/10 — Recupero e rilascio
- Backup versionato include dati necessari; import valido ripristina stato, invalido non sovrascrive dati esistenti; gestire quota/errori browser; mostrare avviso se mancato salvataggio.
- Storico conserva partite concluse e vincite; nuova partita non altera cartelle o storico; eventuali reset distruttivi con conferma.
- Build finale un solo `TOMBOLA.html`, nessuna dipendenza runtime, zero richieste esterne necessarie, doppio clic PC aziendale standard offline, nessuna installazione o intervento IT. Ripetere P01–P08 sulla build finale. Consegnare guida e report con limiti reali.
