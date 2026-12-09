# Istruzioni permanenti per Codex — TOMBOLA

## Autorità e perimetro
- Leggere README, tutti i documenti in `docs/` e i riferimenti grafici prima di implementare.
- `docs/DECISION_LOG.md` distingue decisioni approvate (vincolanti) da proposte e punti da confermare. In caso di conflitto, prevalgono i vincoli di portabilità e le decisioni approvate più recenti. Non inventare approvazioni.
- Lavorare esclusivamente nella cartella locale del progetto. Nessun GitHub, remote, push, servizio cloud, telemetria, upload degli asset o dei dati. Non inizializzare Git senza richiesta esplicita.
- Fase 00 bloccante: produrre e documentare il PoC; non passare alla fase 01 prima della prova reale e dell'approvazione dell'utente. Non dichiarare test sul PC aziendale mai effettuati.

## Vincoli tecnici non negoziabili
- Deliverable finale: un unico HTML autonomo, doppio clic, `file://`, offline, browser Windows Edge/Chrome già installato, utente standard.
- Nessuna installazione, runtime aggiuntivo, server anche locale, porta di rete, servizio Windows, configurazione IT, modifica a registro o policy, eccezione antivirus o flag di sicurezza del browser.
- Incorporare JS, CSS, logo e altre risorse nel file finale. Nessun CDN, font remoto, fetch di file locali, dipendenza runtime da Node/Python/.NET, service worker o API che richieda origine HTTP/HTTPS.
- Strumenti di sviluppo locali ammessi se già disponibili o esplicitamente autorizzati; non devono essere richiesti sul PC di destinazione. Sorgenti modulari e build riproducibile; documentare i comandi.
- Comunicazione console/tabellone: prima scelta `window.open` e `postMessage`, con handshake, verifica della finestra sorgente e protocollo di messaggi validato. Con origini `file://` opache può essere necessario `targetOrigin='*'`; inviare solo proiezioni pubbliche dei dati, non lo stato privato. Evitare dipendenza da BroadcastChannel, storage events o origine condivisa senza prova empirica.
- Salvataggio automatico locale best effort, testato; esportazione/importazione JSON esplicita come recupero portabile. Non promettere scrittura silenziosa su disco o persistenza universale. Gestire eccezioni di storage e popup, con messaggi chiari in italiano.
- Non introdurre librerie o architetture che compromettano questi vincoli. Se la fase 00 fallisce, spiegare la causa e proporre alternative conformi, senza cambiare unilateralmente la tecnologia.

## Qualità e metodo
- UI e documentazione utente in italiano; codice leggibile, funzioni pure per regole matematiche e motore di gioco, separazione stato/viste.
- Test automatici deterministici per generatore e motore, con test di regressione; casualità reale separata dal seed di test. Nessun dato fittizio presentato come dato reale.
- Usare il logo originale `assets/logo.webp` senza ridisegnarlo. Mockup solo come direzione visiva, non come fonte di numeri o testi definitivi.
- Titolo solo `TOMBOLA`. Vietate le diciture `Corporate Christmas Edition`, `Powered by Rattoscimmia` e `TOMBOLA AZIENDALE` nell'interfaccia e nelle stampe.
- Non aggiungere account, registrazione nominativa, denaro, servizi web o funzioni fuori perimetro.
- A fine fase aggiornare `docs/STATUS.md`, `docs/DECISION_LOG.md` (senza falsificare approvazioni), documentare file modificati, test eseguiti/esiti, limiti, passaggi manuali e prossima fase. Non occultare fallimenti o compromessi.
