# Rifiniture grafiche prima del rilascio

L'utente ha riferito esito positivo del collaudo finale aziendale e ha approvato il funzionamento generale, inclusi dialoghi interni, fullscreen, ID pubblici dei soli premiati, fotografie, celebrazioni manuali, blocco estrazioni, sincronizzazione e preparazione in cinque passaggi. Tale esito riguarda la candidata già collaudata; la nuova build attende la verifica visiva delle quattro rifiniture. Non fare merge né pubblicare la release senza approvazione esplicita.

| ID | Intervento |
|---|---|
| GFX-01 | Palette ispirata al logo originale: lime, verde e grigi; sfondi chiari, celle numerate bianche e vuote colorate, testo scuro, logo e ID valorizzati. Anteprima coordinata. |
| GFX-02 | A4 verticale, una colonna e tre cartelle a tutta larghezza. Conteggi e riepilogo aggiornati; le serie matematiche restano di sei cartelle. |
| UI-01 | Il messaggio pubblico di connessione riuscita è nascosto, mentre gli avvisi di disconnessione restano disponibili. Il protocollo non cambia. |
| UI-02 | Il pulsante fullscreen è visibile solo fuori dal fullscreen; `fullscreenchange` sincronizza la visibilità con lo stato effettivo del browser. Nessuna riattivazione automatica. |

Esempi di stampa: 3 → 1 foglio; 6 → 2; 10 → 4; 30 → 10; 60 → 20; 90 → 30. Il conteggio riguarda le cartelle selezionate o, nel riepilogo generale, tutte le emesse; non modifica composizione o riserve delle serie.

La pagina PDF a colori, una sua conversione simulata in scala di grigi e gli screenshot del tabellone sono stati esaminati visivamente; le evidenze dimostrative sono in `evidenze-rifiniture/`, compreso un PDF di due pagine con sei cartelle. Il browser di stampa può comunque applicare proprie preferenze ai colori: la stampa fisica e la resa in scala di grigi sul dispositivo aziendale restano da verificare. Il controllo di uscita fullscreen con ESC non è riproducibile nel Chromium headless disponibile; è stato verificato il ritorno della visibilità dopo uscita comandata dal browser tramite API, che emette `fullscreenchange`. La verifica reale tramite ESC spetta al PC aziendale. La suite automatica ha superato 41 test, compreso lo stress di 10.000 serie; le prove browser hanno controllato i conteggi 1, 3, 6, 7, 10, 30, 60 e 90, la selezione e le riserve, l’assenza del testo di connessione e il cambiamento di stato fullscreen. La build ha SHA-256 `68915449ba7ea004a571aa0c0b742881572f960c4135ece599802713e8d2a671`; il PoC storico rimane invariato a `d05459b04788bbded112acc28156378221a94d7ca2cff05431fd11a52e33e7ba`.

## Verifica visiva finale richiesta

- [ ] Aprire il PDF, controllare colore, leggibilità e tre cartelle a tutta larghezza per foglio.
- [ ] Verificare il conteggio fogli e una pagina finale incompleta; se utile stampare a colori o in scala di grigi.
- [ ] Aprire il tabellone, controllare che il testo di connessione non sia visibile e il pulsante fullscreen sia presente.
- [ ] Entrare in fullscreen, verificare che il pulsante scompaia, uscire con ESC e verificare che riappaia.

## Approvazione dell'utente

L'utente ha comunicato che le quattro rifiniture GFX-01, GFX-02, UI-01 e UI-02 funzionano come richiesto e ha approvato il risultato grafico e funzionale complessivo. Ha autorizzato merge e release stabile v1.0.0. La comunicazione non specifica se abbia eseguito stampa fisica, proiezione o prova offline dell'ultima build: non si attribuisce un esito a queste singole prove.
