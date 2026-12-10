"""Build riproducibile, solo libreria standard Python; nessun requisito a runtime."""
from pathlib import Path
import base64

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'src' / 'phase01'
modules = ['../phase02/model-v1.js', '../phase02/cards.js', '../phase03/model-v3.js', '../phase04/model-v4.js', '../phase04/model.js', 'modules/store.js', 'modules/persistence.js',
           'modules/protocol.js', 'modules/board-link.js', 'modules/contracts.js', '../phase02/preparation.js', '../phase03/game.js', '../phase03/audio.js', '../phase03/print.js', 'ui/dialog.js', '../phase03/smorfia.js', '../phase03/views.js', 'ui/app.js']
scripts = "'use strict';\nconst T = {};\n" + '\n'.join((SOURCE / name).read_text(encoding='utf-8') for name in modules) + '\nT.app.start();\n'
if '</script' in scripts.lower():
    raise ValueError('Chiusura script vietata nei sorgenti incorporati')
html = (SOURCE / 'template.html').read_text(encoding='utf-8')
for marker, value in [('/*__STYLE__*/', (SOURCE / 'style.css').read_text(encoding='utf-8')), ('/*__SCRIPTS__*/', scripts), ('__LOGO__', base64.b64encode((ROOT / 'assets/logo.webp').read_bytes()).decode('ascii'))]:
    if html.count(marker) != 1:
        raise ValueError('Marcatore mancante o duplicato: ' + marker)
    html = html.replace(marker, value)
(ROOT / 'dist/TOMBOLA.html').write_bytes(html.encode('utf-8'))
