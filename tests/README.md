`node --test tests/cards.test.cjs tests/architecture.test.cjs` verifica generatore, 10.000 serie, architettura e integrità del PoC con Node e Python già disponibili nello sviluppo. Simulazioni browser e limiti in `docs/REPORT_FASE_02.md`; Playwright e Chromium non servono sul PC di destinazione. Non modificare policy per i test.

## Smorfia napoletana

Dalla radice del repository:

```sh
python3 src/phase01/build.py
node --test tests/*.test.cjs
node tests/smorfia_browser.cjs
```

Il test browser usa Playwright e Chromium di sviluppo. Se la policy Cloud blocca `file://`, impostare `TOMBOLA_SMORFIA_ABOUT_BLANK=1` per caricare l’HTML in due finestre e simulare lo storage della console. Impostare `TOMBOLA_SMORFIA_SCREENSHOTS` per salvare i quattro screenshot in una directory scelta.
