# TOMBOLA — Handover per Codex

Baseline di progettazione v1.0 · 9 dicembre 2026 · Bioggio Pharma Manufacture

Applicazione aziendale per una tombola tradizionale con cartelle cartacee, console organizzatore e tabellone pubblico. Circa 40 partecipanti, quantità di cartelle variabile. Progetto locale, senza GitHub.

## Avvio del lavoro
1. Estrarre lo ZIP in una cartella locale sul computer di sviluppo.
2. Aprire la cartella `TOMBOLA` in Codex in modalità locale.
3. Leggere `AGENTS.md` e incollare il testo di `PROMPT_CODEX_FASE_00.md` in una nuova sessione Codex.
4. Far produrre il prototipo `dist/TOMBOLA_POC.html` e provarlo su un PC aziendale reale, come utente standard, offline, con Edge/Chrome e proiettore in modalità Estendi.
5. Registrare gli esiti in `docs/PORTABILITY_TEST.md` e approvare esplicitamente il gate prima di iniziare la fase 01.

## Fonti del progetto
- `docs/PROJECT_BRIEF.md`: obiettivo, vincoli e perimetro.
- `docs/REQUIREMENTS.md`: requisiti funzionali e logiche operative.
- `docs/GAME_RULES.md`: regole matematiche e regole di gioco, incluse decisioni ancora da confermare.
- `docs/DESIGN_GUIDELINES.md`: stile approvato e correzioni obbligatorie ai mockup.
- `docs/ACCEPTANCE_CRITERIA.md`: criteri di accettazione e collaudi.
- `docs/ROADMAP.md`: fasi, gate e deliverable.
- `docs/DECISION_LOG.md`: decisioni approvate, proposte e punti aperti.
- `docs/PORTABILITY_TEST.md`: scheda prova sul PC aziendale.
- `assets/`: logo originale e due mockup approvati come riferimento estetico, non cartelle valide da usare.

Le directory `src`, `tests` e `dist` sono predisposte per Codex. Questo pacchetto contiene specifiche e asset, non l'applicazione né un prototipo già collaudato.

## Distribuzione attesa
Un solo file `dist/TOMBOLA.html` apribile con doppio clic nel browser già presente, senza installazione, rete o servizi. Qualunque incompatibilità con policy aziendali va documentata; nessuna soluzione può aggirarle o garantire compatibilità universale. Nessun cambio di architettura senza approvazione.
