# Architettura applicativa — Fase 01

Stato: Fase 01 chiusa e formalmente approvata dall'utente dopo A01–A08 PASS e revisione tecnica indipendente favorevole, come comunicato in `COLLAUDO_FASE_01.md`. `dist/TOMBOLA.html` è una build di sviluppo, non è utilizzabile per giocare. `dist/TOMBOLA_POC.html` rimane il riferimento storico della Fase 00. La build finale resta un solo HTML autonomo, offline, da aprire con doppio clic su Edge/Chrome Windows, senza server, installazioni o IT.

## Smorfia napoletana

Il tabellone recupera il testo dell’ultimo numero da `src/phase03/smorfia.js`, incorporato nella build con la tabella ufficiale di TOMBOLA. La fonte del numero è l’ultimo elemento di `draws` nello snapshot pubblico.

Il protocollo pubblico v5 invia in `presentation` i booleani `reducedMotion`, `showSmorfia` e `showSmorfiaTranslation`. Console e tabellone si aprono dallo stesso HTML. Il backup resta in versione 5 e accetta i due nuovi campi facoltativi. Il decoder completa ciascun campo assente con `true`. Le migrazioni dei backup v1–v4 applicano gli stessi valori iniziali.

## Aggiornamento Fase 03

La build candidata aggiunge motore puro `src/phase03/game.js`, presentazione/print/audio e modello versione 4. I backup v1/v2/v3 validi vengono migrati esplicitamente; backup v4 includono sessione, premi, immagini e storico. Import ed export hanno limite comune di 20.000.000 byte; foto locali fino a 1.000.000 byte, per limitare le dimensioni. Gli stati oltre il limite non sono applicati. I precedenti paragrafi descrivono le fasi storiche.

## Aggiornamento Fase 02

La Fase 02 introduce `src/phase02/cards.js`, validazione matematica, riserve e `schemaVersion: 3`; la descrizione dettagliata, la migrazione dal formato Fase 01 e i limiti sono in `CARD_GENERATOR.md`. Le sezioni seguenti descrivono la base storica della Fase 01, salvo dove indicato.

## Struttura e contratti

- `src/phase01/modules/model.js`: schema v2 e stato iniziale; integra `src/phase02/cards.js` per la validazione matematica. Le regole di eleggibilità e vincita non sono implementate.
- `modules/store.js`: `create(initial)` restituisce `get()`, `replace(state)` validato e `subscribe(fn)`; copie isolate evitano mutazioni accidentali esterne.
- `modules/persistence.js`: `encode`, `decode`, `save`, `load`; risultato esplicito `{ok,...}` e nessuna sostituzione dello stato in caso di importazione invalida.
- `modules/protocol.js`: proiezione pubblica, messaggi e validazione; `modules/board-link.js`: ciclo di vita, mittente e sincronizzazione delle due finestre.
- `modules/contracts.js`: confini tra cartelle, stampa (03), gioco (04), vincite (05), premi (06), impostazioni e audio (08). La generazione cartelle è operativa in `src/phase02/`; gli altri contratti non implementano le funzioni future.
- `ui/app.js`, `template.html`, `style.css`: navigazione console, finestra pubblica, recupero dati e presentazione iniziale. Il logo originale è incorporato, senza ridisegno. Le sei sezioni non rappresentano funzionalità complete.
- `build.py` unisce questi sorgenti nell'ordine dichiarato e incorpora il logo; nessuna dipendenza runtime o richiesta di rete. Python serve solo nello sviluppo. I sorgenti originali del PoC sono conservati separatamente in `src/`.

## Modello dati iniziale Fase 01 (storico: sostituito da v2)

Oggetto privato JSON `schemaVersion: 1` con campi obbligatori e chiavi esatte:

| Campo | Struttura architetturale |
|---|---|
| `event` | `{name}`; nessuna registrazione nominativa |
| `series` | `[{id, cardIds}]` |
| `cards` | `[{id, seriesId, active, grid}]`; matrice 3×9 di interi 1–90 o `null` |
| `game` | `null` oppure `{id, draws, paused, wins}` |
| `prizes` | `[{id, category, name, enabled}]` |
| `wins` | Per partita: `[{cardId, prizeId, drawIndex, confirmed}]`; non pubblicare candidati |
| `settings` | `{sound, voice}` booleani; il suono non è implementato |
| `history` | Elenco di partite nella stessa forma di `game` |

La validazione controlla schema e tipi, identificativi univoci nei rispettivi elenchi, riferimenti serie/cartella/premio/vincita, ordine di grandezza e numeri estratti distinti. **Non certifica** cartelle valide, completezza delle serie, correttezza delle vincite o politiche aperte: queste richiedono le fasi e i test dedicati. La forma 1 è un contratto di sviluppo da evolvere, non una decisione sulle regole aperte. Estensioni future richiedono nuova versione, validatori e migrazioni esplicite: versioni sconosciute sono rifiutate senza sovrascrivere lo stato.

## Pubblico e doppio schermo

La console è autorevole. `window.open` apre lo stesso file in modalità tabellone. Il tabellone invia `hello` periodici; la console accetta soltanto eventi la cui sorgente è la finestra aperta e risponde con snapshot intero. Il tabellone verifica `event.source === window.opener`, schema e revisione monotona prima di aggiornare. Messaggi rigorosamente validati: `{channel:'TOMBOLA_BOARD', version:1, type:'hello'}` e `{channel,version,type:'snapshot',revision,publicState}`. Si usa `targetOrigin='*'` perché `file://` può avere origine opaca; la proiezione ammette solo `draws`, `paused` e `confirmedCount`, mai cartelle, premi privati, candidati, impostazioni o stato completo. Le informazioni pubbliche dettagliate di premi e vincite sono da progettare nelle rispettive fasi.

Un heartbeat rileva chiusura e disconnessione; il popup bloccato è segnalato e la console rimane disponibile. Dopo riavvio/refresh della console il riferimento alla vecchia finestra non è recuperato: questa segnala la perdita e l'organizzatore deve riaprire il tabellone dalla console. Il nuovo collegamento riceve uno snapshot dello stato ripristinato da storage o da backup. Nessuna garanzia di recupero automatico a cambio percorso/profilo. L'utente ha comunicato l'esito A03–A04 PASS senza dettagli sulle singole procedure; la gestione del recupero dopo riavvio della console resta un'osservazione non bloccante per la Fase 07. Le build successive richiederanno nuove verifiche.

## Persistenza e recupero (base Fase 01; per v2 vedere CARD_GENERATOR.md)

`localStorage` è best effort, con lettura e scrittura protette e avvisi; dopo ogni sostituzione valida lo store tenta il salvataggio. Lo stato iniziale non sovrascrive un eventuale dato corrotto o non leggibile. Backup JSON `{format:'TOMBOLA_BACKUP',version:1,state}` con controlli rigorosi prima della conferma e della sostituzione. Versioni future o dati invalidi sono rifiutati, senza perdita dello stato corrente. Nella Fase 01 la migrazione non era implementata; la Fase 02 introduce la migrazione esplicita descritta sotto. L'adeguatezza dell'attuale limite di importazione di 5 MB sarà verificata in Fase 09. La scrittura automatica non implica persistenza garantita. Il backup esplicito usa il download nativo e il file picker. Il formato PoC della Fase 00 è separato e non importabile nella build architetturale. La build Fase 02 applica migrazione esplicita v1→v3 per i soli dati senza cartelle e v2→v3 per dati validi, come descritto in `CARD_GENERATOR.md`.

## Build e test

Dalla radice del progetto, su macchina di sviluppo con Python 3 e Node già disponibili:

```sh
python3 src/phase01/build.py
node --test tests/cards.test.cjs tests/architecture.test.cjs
```

Il secondo comando verifica anche che due build producano byte identici e che il PoC abbia l'hash originale. I test di browser facoltativi richiedono Playwright/Chromium già presenti nello sviluppo; comandi e limiti in `REPORT_FASE_01.md`. Non usare server o strumenti di sviluppo sul PC aziendale. Nessuna dipendenza viene scaricata dalla pipeline.
