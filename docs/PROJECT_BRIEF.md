# Project brief — TOMBOLA v1.0

## Scopo
Organizzare una tombola natalizia aziendale Bioggio Pharma Manufacture con circa 40 partecipanti (stima, non limite). I partecipanti utilizzano cartelle fisiche; l'organizzatore usa un PC e, se disponibile, un proiettore/TV collegato allo stesso PC. Nessuna anagrafica partecipanti.

## Risultato atteso
Applicazione locale riutilizzabile, in italiano, con generazione e stampa cartelle, gioco fisico/digitale, premi, verifica vincite, tabellone pubblico, salvataggio e storico. Avvio tramite doppio clic del file unico `TOMBOLA.html` dal browser esistente. Nessuna installazione, diritti amministrativi, richiesta IT, rete, runtime o server. Deve poter essere copiata anche su USB; testare effettivamente il percorso di esecuzione. Sviluppo con Codex Cloud e repository GitHub privato `rattoscimmia-ai/TOMBOLA`; tali strumenti riguardano lo sviluppo, non il funzionamento del prodotto sul PC aziendale.

## Schermate
1. Preparazione/generazione cartelle e stampa.
2. Configurazione premi.
3. Console organizzatore.
4. Tabellone pubblico separato (proiezione).
5. Storico e recupero partite.
6. Impostazioni audio/animazioni.

## Vincoli e rischi
Il requisito è funzionare sui normali PC aziendali Windows senza intervento IT, non aggirare restrizioni di sicurezza. Popup, JavaScript locale, salvataggio browser, stampa PDF e fullscreen possono dipendere dalle policy e dal browser. La Fase 00 è stata approvata sulla base del collaudo aziendale comunicato dall’utente; ripetere P01–P08 sulla build finale. Una prova sul computer di sviluppo non sostituisce quella aziendale. Il file HTML non deve contenere dati personali o inviare informazioni all'esterno.

## Fuori perimetro
Hosting del prodotto, sincronizzazione tra PC diversi, app installabili, database server, account, password, anagrafica partecipanti, acquisto cartelle o gestione di denaro. Nessun uso operativo dei numeri presenti nei mockup.
