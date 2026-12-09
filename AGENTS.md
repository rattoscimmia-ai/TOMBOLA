# Istruzioni permanenti per Codex — TOMBOLA

## Autorità e perimetro
- Leggere README, tutti i documenti in `docs/` e i riferimenti grafici prima di implementare.
- `docs/DECISION_LOG.md` distingue decisioni approvate (vincolanti) da proposte e punti da confermare. In caso di conflitto, prevalgono i vincoli di portabilità e le decisioni approvate più recenti. Non inventare approvazioni.
- Sviluppo autorizzato con Codex Cloud e repository GitHub privato `rattoscimmia-ai/TOMBOLA`; il precedente divieto di GitHub e Cloud per la gestione del progetto è superato. Usare il repository privato per sorgenti, documentazione e asset del progetto; non caricare dati di gioco o personali né usare telemetria. Non pubblicare il repository o gli asset e non effettuare merge senza autorizzazione esplicita.
- Fase 00 chiusa: P01–P08 PASS e gate approvato dall'utente, come da comunicazione registrata in `docs/PORTABILITY_TEST.md`. Non inventare dettagli dei test. La Fase 01 è chiusa e formalmente approvata dall'utente sulla base degli esiti A01–A08 PASS comunicati; vedere `docs/COLLAUDO_FASE_01.md`. La Fase 02 è chiusa e approvata; la Fase 03 completa è autorizzata secondo la roadmap semplificata. La Fase 03 e il risultato funzionale e grafico sono stati approvati dall’utente, che ha autorizzato il merge e la release v1.0.0.

## Vincoli tecnici non negoziabili
- Deliverable finale: un unico HTML autonomo, doppio clic, `file://`, offline, browser Windows Edge/Chrome già installato, utente standard.
- Nessuna installazione, runtime aggiuntivo, server anche locale, porta di rete, servizio Windows, configurazione IT, modifica a registro o policy, eccezione antivirus o flag di sicurezza del browser.
- Incorporare JS, CSS, logo e altre risorse nel file finale. Nessun CDN, font remoto, fetch di file locali, dipendenza runtime da Node/Python/.NET, service worker o API che richieda origine HTTP/HTTPS.
- Strumenti di sviluppo in Codex Cloud o locali ammessi se disponibili o esplicitamente autorizzati; non devono essere richiesti sul PC di destinazione. Sorgenti modulari e build riproducibile; documentare i comandi.
- Comunicazione console/tabellone: prima scelta `window.open` e `postMessage`, con handshake, verifica della finestra sorgente e protocollo di messaggi validato. Con origini `file://` opache può essere necessario `targetOrigin='*'`; inviare solo proiezioni pubbliche dei dati, non lo stato privato. Evitare dipendenza da BroadcastChannel, storage events o origine condivisa senza prova empirica.
- Salvataggio automatico locale best effort, testato; esportazione/importazione JSON esplicita come recupero portabile. Non promettere scrittura silenziosa su disco o persistenza universale. Gestire eccezioni di storage e popup, con messaggi chiari in italiano.
- Non introdurre librerie o architetture che compromettano questi vincoli. Se una verifica futura fallisce, spiegare la causa e proporre alternative conformi, senza cambiare unilateralmente la tecnologia.

## Qualità e metodo
- UI e documentazione utente in italiano; codice leggibile, funzioni pure per regole matematiche e motore di gioco, separazione stato/viste.
- Test automatici deterministici per generatore e motore, con test di regressione; casualità reale separata dal seed di test. Nessun dato fittizio presentato come dato reale.
- Usare il logo originale `assets/logo.webp` senza ridisegnarlo. Mockup solo come direzione visiva, non come fonte di numeri o testi definitivi.
- Titolo solo `TOMBOLA`. Vietate le diciture `Corporate Christmas Edition`, `Powered by Rattoscimmia` e `TOMBOLA AZIENDALE` nell'interfaccia e nelle stampe.
- Non aggiungere account, registrazione nominativa, denaro, servizi web o funzioni fuori perimetro.
- A fine fase aggiornare `docs/STATUS.md`, `docs/DECISION_LOG.md` (senza falsificare approvazioni), documentare file modificati, test eseguiti/esiti, limiti, passaggi manuali e prossima fase. Non occultare fallimenti o compromessi.

## Regole approvate dopo il primo collaudo della candidata
- Le disponibilità dei premi sono uniche, limitate o illimitate e si congelano all’avvio; gli spareggi e la distinzione fra validazione e assegnazione sono descritti in `docs/REGOLAMENTO_PREMI.md`. Tutte le Tombole confermate sono escluse dal Tombolino.
- L’azzeramento delle cartelle deve conservare snapshot storici autonomi. Il generatore tradizionale rimane attivo in seguito allo studio `docs/STUDIO_GENERATORE.md`.
- Il primo collaudo comunicato riguarda soltanto la baseline identificata in `docs/POST_COLLAUDO_V1.md`; non attribuirlo a build successive. Il secondo collaudo è stato riferito positivo nel perimetro di `docs/CORREZIONI_SECONDO_COLLAUDO.md`; le celebrazioni sono state approvate esteticamente, salvo le modifiche richieste. La verifica finale e l’approvazione al rilascio sono state comunicate dall’utente.

## Decisioni successive al secondo collaudo
- Sono pubblici gli identificativi delle sole cartelle assegnatarie, compresi nel riepilogo; candidati e perdenti restano privati. Non trasmettere lo stato privato completo.
- La celebrazione resta attiva fino alla chiusura dalla console; bloccare le operazioni incompatibili. La durata delle vecchie configurazioni è ignorata.
- Non effettuare merge o rilascio senza approvazione esplicita; il secondo collaudo positivo riguarda soltanto il perimetro comunicato.

## Decisione successiva al collaudo finale
- L'utente ha approvato il funzionamento generale della candidata collaudata; le quattro rifiniture GFX-01, GFX-02, UI-01 e UI-02 sono state verificate e approvate dall’utente, che autorizza merge e rilascio v1.0.0.
- Stampa A4 verticale: tre cartelle a tutta larghezza per foglio; le serie matematiche restano composte da sei. Non modificare generatore, PoC o meccanismo di sincronizzazione per questa rifinitura.
