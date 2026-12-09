# Studio comparativo del generatore

## Metodo e decisione

Confrontati il generatore tradizionale e un prototipo offline **best-of-two**: genera due set con semi indipendenti, sceglie quello con meno ripetizioni di coppie di numeri nella stessa riga. Non usa estrazioni future, non modifica cartelle esistenti, non pondera ID o partecipanti; le estrazioni restano indipendenti. Il prototipo non è incorporato nell'applicazione.

Per ogni scenario: 40 coppie indipendenti di set × 250 sequenze comuni = **10.000 partite per algoritmo**, 120.000 complessive nei sei scenari. Il criterio di confronto è fissato prima della valutazione finale; prove preliminari e valutazione finale usano semi disgiunti. Si assume che tutti i candidati dichiarino. La simulazione considera soglie per riga, sequenza dei premi, esclusione Tombolino di tutte le Tombole confermate e quantità disponibili; una categoria che non raggiunge candidati termina la partita a 90. Gli esiti di spareggi non alterano estrazioni o esclusioni. Codice e semi sono in `scripts/compare_generators.cjs`; risultati dettagliati, istogrammi delle estrazioni, frequenze per categoria, numero medio e massimo di vincitori e conteggi per cartella/posizione in `STUDIO_DATI.json`.

Gli intervalli al 95% qui sotto sono calcolati sulle 40 coppie di set indipendenti (media delle differenze appaiate tra numero di spareggi per partita ± 1,96 errori standard tra set). Sono indicativi, non dimostrano equità assoluta; il disegno con 40 set limita la precisione sulle singole posizioni. Nessuna informazione personale utilizzata.

| Cartelle / disponibilità | Spareggi medi tradizionale | Best-of-two | Differenza best − trad. (IC 95%) | Partite senza spareggi trad. / best | Massimo vincitori trad. / best |
|---|---:|---:|---:|---:|---:|
| 18, uno ciascuno | 0,5937 | 0,5806 | −0,0131 [−0,0289; +0,0027] | 53,49% / 54,05% | 3 / 3 |
| 33, uno ciascuno | 0,8100 | 0,7891 | −0,0209 [−0,0409; −0,0009] | 41,13% / 42,21% | 5 / 5 |
| 60, uno ciascuno | 1,0303 | 1,0112 | −0,0191 [−0,0389; +0,0007] | 30,57% / 32,16% | 7 / 7 |
| 120, uno ciascuno | 1,2713 | 1,2567 | −0,0146 [−0,0356; +0,0064] | 21,15% / 21,55% | 11 / 11 |
| 120, limitata differenziata | 0,8699 | 0,8691 | −0,0008 [−0,0158; +0,0142] | 32,54% / 32,89% | 9 / 9 |
| 180, mista | 0,3173 | 0,3151 | −0,0022 [−0,0094; +0,0050] | 71,33% / 71,49% | 12 / 11 |

Per 120 cartelle/un premio, frequenze ex aequo per categoria tradizionale / best: Ambo 53,5% / 52,5%; Terno 20,5% / 20,0%; Quaterna 12,3% / 12,1%; Cinquina 8,5% / 8,4%; Tombola 10,9% / 11,0%; Tombolino 21,3% / 21,6%. Le medie dei vincitori per evento sono rispettivamente 1,921/1,902; 1,257/1,250; 1,138/1,138; 1,095/1,094; 1,126/1,127; 1,269/1,275. Le estrazioni medie dell'evento sono 2,5/2,5; 6,9/6,9; 14,7/14,8; 27,4/27,5; 65,7/65,7; 69,9/69,9. Per posizioni 1–6 delle serie, il numero medio di vincite per esposizione è circa 0,064–0,066 in entrambi gli algoritmi; i conteggi per ogni ID e gli istogrammi completi sono nel JSON. Questi dati non escludono squilibri più piccoli.

**Decisione: mantenere il generatore tradizionale.** La riduzione media è piccola e gli intervalli includono zero in cinque scenari; l'unico intervallo appena inferiore a zero non dimostra utilità pratica o assenza di squilibri in una famiglia di confronti. Sono quindi inconcludenti i criteri di vantaggio e di equità; non si promette l'eliminazione degli ex aequo.

Durata totale dello studio Node su Cloud: 10,848 s; tempi per scenario nel JSON. Una prova esplorativa Chromium headless, 10 ripetizioni da 120 cartelle con `crypto.getRandomValues`, ha misurato medie 43,25 ms tradizionale e 40,16 ms best-of-two con possibili effetti di riscaldamento: valori non sufficienti per un confronto robusto, non trasferibili al PC aziendale. Non è una verifica `file://` o una certificazione delle prestazioni sul target.
