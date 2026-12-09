# Handover tecnico storico

Questa copia conserva il README precedente alla presentazione della versione ufficiale. Le indicazioni di stato e collaudo al suo interno sono storiche; per lo stato corrente vedere `STATUS.md`.

# TOMBOLA — Handover per Codex

Baseline di progettazione v1.0 · 9 dicembre 2026 · Bioggio Pharma Manufacture

Applicazione aziendale per una tombola tradizionale con cartelle cartacee, console organizzatore e tabellone pubblico. Circa 40 partecipanti, quantità di cartelle variabile. Sviluppo con Codex Cloud e repository privato `rattoscimmia-ai/TOMBOLA`; il prodotto finale resta locale e offline.

## Stato e ripresa del lavoro
La Fase 00 è chiusa: l'utente ha comunicato P01–P08 PASS, nessuna anomalia e approvazione formale del gate. Vedere `docs/PORTABILITY_TEST.md` e `docs/REPORT_FASE_00.md`. La Fase 01 è chiusa e formalmente approvata: l'utente ha comunicato A01–A08 PASS, nessuna anomalia e revisione tecnica indipendente favorevole; vedere `docs/COLLAUDO_FASE_01.md`. La Fase 02 è chiusa e approvata con collaudo pratico positivo comunicato dall’utente. La Fase 03 per l’applicazione completa non è formalmente approvata. Il primo collaudo aziendale ha riguardato la baseline `1ba398b0ecec779ec8981363e3291accdb66765a`; il successivo intervento su premi, spareggi e interfaccia richiede un secondo collaudo. Vedere `docs/POST_COLLAUDO_V1.md` e `docs/REGOLAMENTO_PREMI.md`.

Consultare `AGENTS.md`, i documenti in `docs/` e gli asset prima di riprendere il lavoro. `PROMPT_CODEX_FASE_00.md` è una consegna storica, non un'istruzione per ripetere la fase.

## Fonti del progetto
- `docs/PROJECT_BRIEF.md`: obiettivo, vincoli e perimetro.
- `docs/REQUIREMENTS.md`: requisiti funzionali e logiche operative.
- `docs/GAME_RULES.md`: regole matematiche e regole di gioco, incluse decisioni ancora da confermare.
- `docs/DESIGN_GUIDELINES.md`: stile approvato e correzioni obbligatorie ai mockup.
- `docs/ACCEPTANCE_CRITERIA.md`: criteri di accettazione e collaudi.
- `docs/ROADMAP.md`: fasi, gate e deliverable.
- `docs/DECISION_LOG.md`: decisioni approvate, proposte e punti aperti.
- `docs/PORTABILITY_TEST.md`: scheda prova della Fase 00 sul PC aziendale.
- `docs/COLLAUDO_FASE_01.md`: esiti comunicati e approvazione della Fase 01.
- `docs/ARCHITECTURE.md` e `docs/REPORT_FASE_01.md`: architettura, verifiche e limiti.
- `docs/CARD_GENERATOR.md`, `docs/REPORT_FASE_02.md`, `docs/COLLAUDO_FASE_02.md`: generatore, test e collaudo.
- `assets/`: logo originale e due mockup approvati come riferimento estetico, non cartelle valide da usare.

La build `dist/TOMBOLA.html` è una versione di sviluppo post-collaudo, non ancora approvata; sorgenti e test sono in `src` e `tests`. `dist/TOMBOLA_POC.html` è dimostrativo, non è l'applicazione definitiva.

## Distribuzione attesa
Architettura finale approvata: un solo file `dist/TOMBOLA.html` completamente autonomo, apribile con doppio clic nel browser già presente, senza installazione, rete o servizi. Qualunque incompatibilità con policy aziendali va documentata; nessuna soluzione può aggirarle o garantire compatibilità universale. Nessun cambio di architettura senza approvazione.

## Build e test di sviluppo

`python3 src/phase01/build.py` produce `dist/TOMBOLA.html`; `node --test tests/cards.test.cjs tests/architecture.test.cjs tests/full_game.test.cjs` esegue i test del generatore e dell’architettura. Python e Node servono solo nello sviluppo. Dettagli in `docs/ARCHITECTURE.md` e `docs/REPORT_FASE_01.md`.

## Prova rapida

Copiare `dist/TOMBOLA.html` sul PC aziendale e aprirlo offline con doppio clic. Generare alcune cartelle, selezionarle e aprire Stampa/Salva come PDF; configurare i premi; avviare una partita e provare estrazione, verifica di una dichiarazione e tabellone pubblico. Esportare e reimportare un backup di prova. Non usare ancora per un evento senza il collaudo finale.

Per il percorso di preparazione unificato, le evidenze grafiche e la checklist del secondo collaudo vedere `docs/REPORT_RESTYLING_V1.md`. Il primo collaudo non si estende automaticamente alle build successive.

Il secondo collaudo e la verifica finale mirata delle correzioni sono descritti in `docs/CORREZIONI_SECONDO_COLLAUDO.md`. Le sole cartelle premiate sono pubbliche; le celebrazioni terminano dalla console.

La stampa corrente usa tre cartelle A4 a tutta larghezza per foglio; una serie matematica resta composta da sei cartelle. Le ultime rifiniture e la verifica visiva prima del rilascio sono documentate in `docs/RIFINITURE_PRE_RILASCIO.md`.
