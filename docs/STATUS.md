# Stato progetto

- Fasi 00 e 01: concluse e approvate.
- Fase 02: chiusa e approvata dall’utente; riferimento `d1e822d8b08897cdf843719e9b3da6153b9023e7`. Collaudo pratico comunicato positivo per avvio locale, generazione, riserve, emissioni incrementali, stabilità, stati, modalità partecipanti, input invalidi, protezione da emissioni accidentali, persistenza, export e import; nessuna anomalia segnalata. Non sono riferiti esiti di altre prove manuali.
- Fase 03: build candidata v1.0 realizzata sulla PR #3, non formalmente approvata; collaudo finale aziendale ancora necessario. SHA-256 `165bf0a34342b80ef1a1feb0d5b43a98231c6a6017e4442ac101f680dff7d36a`.
- Fase 04: collaudo finale e distribuzione, successiva.
- Prodotto finale: un unico `TOMBOLA.html` autonomo e offline. PoC storico invariato.

- Limiti: il browser Cloud blocca le prove `file://`; il dialogo e la stampa fisica sul PC aziendale restano da verificare. Dettagli in `REPORT_FASE_03.md`.

## Intervento post-collaudo della candidata

Il primo collaudo pratico della baseline `1ba398b0ecec779ec8981363e3291accdb66765a` è stato comunicato come complessivamente positivo nel perimetro descritto in `POST_COLLAUDO_V1.md`, con richieste di correzione e nuove regole. L'intervento successivo è in corso sulla PR #3; la build precedente indicata sopra è storica. La nuova build non è stata ancora approvata né collaudata sul PC aziendale. Sono ancora richiesti il secondo collaudo, le approvazioni estetiche e la revisione. Nessun merge autorizzato.

## Restyling successivo

La preparazione in sei passaggi e la revisione grafica della candidata sono documentate in `REPORT_RESTYLING_V1.md`. Il primo collaudo comunicato resta riferito alla baseline precedente; la nuova build richiede il secondo collaudo e l'approvazione estetica e funzionale dell'utente. Nessun merge o rilascio definitivo autorizzato.

## Secondo collaudo e correzioni

L'utente ha comunicato l'esito positivo nel perimetro documentato in `CORREZIONI_SECONDO_COLLAUDO.md` e ha approvato esteticamente le celebrazioni, con le modifiche puntuali richieste. La nuova candidata richiede la breve verifica finale e l'approvazione esplicita prima del rilascio.

## Collaudo finale e rifiniture

L'utente ha comunicato esito positivo del collaudo finale per il funzionamento generale della candidata precedente. La verifica visiva delle quattro rifiniture su stampa e tabellone è ancora richiesta prima di approvare merge e rilascio: vedere `RIFINITURE_PRE_RILASCIO.md`.
