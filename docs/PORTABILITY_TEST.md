# Scheda collaudo aziendale — Fase 00

**Stato: APPROVATO.** L'utente ha comunicato formalmente P01–P08 PASS, nessuna anomalia e l'approvazione della chiusura della Fase 00. Fonte: comunicazione dell'utente nella sessione del 09/12/2026. I risultati sono riportati come comunicati, senza osservazione diretta da parte dello sviluppatore.

- Data effettiva del collaudo: non comunicata.
- SHA-256 del PoC di riferimento nel progetto: `d05459b04788bbded112acc28156378221a94d7ca2cff05431fd11a52e33e7ba`. Hash del file effettivamente collaudato: non comunicato.
- Windows, browser e versioni: non comunicati.
- Dettagli su account, percorso, display, disconnessione e singole evidenze: non comunicati.

| Test | Procedura sintetica | Esito comunicato | Note |
|---|---|---|---|
| P01 | Doppio clic, avvio senza installazione | PASS | Secondo comunicazione dell'utente |
| P02 | Offline, logo, copia percorso diverso | PASS | Secondo comunicazione dell'utente |
| P03 | Apri tabellone, Win+P Estendi, fullscreen | PASS | Secondo comunicazione dell'utente |
| P04 | 20 aggiornamenti, undo/reset, chiudi/riapri | PASS | Secondo comunicazione dell'utente |
| P05 | Refresh/chiusura, persistenza e avvisi | PASS | Secondo comunicazione dell'utente |
| P06 | Backup download, import e verifica | PASS | Secondo comunicazione dell'utente |
| P07 | Stampa/Salva PDF, A4 6 cartelle demo | PASS | Secondo comunicazione dell'utente |
| P08 | Audio/voce se disponibili, no permessi extra | PASS | Secondo comunicazione dell'utente; il PoC non implementa audio o voce |

Anomalie comunicate: nessuna. Limitazioni accettate o azioni correttive: non comunicate.

**Decisione gate:** APPROVATO formalmente dall'utente; Fase 00 chiusa. L'approvazione riguarda il PoC, non la futura build finale: ripetere P01–P08 sulla build finale secondo `ACCEPTANCE_CRITERIA.md`.
