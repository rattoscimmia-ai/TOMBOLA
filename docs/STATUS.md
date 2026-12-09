# Stato progetto

- Fase 00: CHIUSA. L'utente ha comunicato P01–P08 PASS, nessuna anomalia e approvazione formale del gate; vedere `PORTABILITY_TEST.md`.
- Gate di portabilità del PoC: APPROVATO. Non equivale al collaudo della build finale.
- Architettura finale confermata: unico `TOMBOLA.html` autonomo, offline e avviabile con doppio clic, senza installazioni o servizi sul PC aziendale.
- Gestione dello sviluppo: Codex Cloud e repository GitHub privato `rattoscimmia-ai/TOMBOLA`.
- Fase 01: CHIUSA e APPROVATA formalmente. L'utente comunica revisione tecnica indipendente favorevole, A01–A08 PASS e nessuna anomalia; vedere `COLLAUDO_FASE_01.md`. Fase 02 autorizzata e in revisione, non formalmente approvata; Fase 03 non avviata e richiede autorizzazione esplicita.
- Build Fase 01 storica (non la build attuale): SHA-256 di riferimento: `7a1cddb2a7046415d458e1239114ee442ff3ad79eac69269d13ecd2b195149ea`. L'hash del file effettivamente collaudato non è stato comunicato.
- Fase 02: validazione matematica implementata e testata automaticamente; collaudo aziendale e approvazione ancora necessari. Osservazioni non bloccanti successive: recupero tabellone dopo riavvio console nella Fase 07, adeguatezza limite import backup 5 MB nella Fase 09. Vedere `DECISION_LOG.md`.
- PoC: `dist/TOMBOLA_POC.html`, SHA-256 `d05459b04788bbded112acc28156378221a94d7ca2cff05431fd11a52e33e7ba`.

- Build corrente `dist/TOMBOLA.html`: sviluppo Fase 02, SHA-256 `56e880058a2d52da72dd30ffc89926696cc411602aa8988b33631e49632cca37`, non utilizzabile per una partita; collaudo finale e collaudo Fase 02 necessari. Vedere `CARD_GENERATOR.md`, `REPORT_FASE_02.md` e `COLLAUDO_FASE_02.md`.

- PR #3: correzioni F02-R01–R03 implementate e testate nell’ambiente di sviluppo; collaudo aziendale e approvazione formale della Fase 02 restano da eseguire.
