from pathlib import Path
import base64
root = Path(__file__).resolve().parent.parent
html = (root/'src/template.html').read_text(encoding='utf-8')
for marker, value in [('/*__CSS__*/',(root/'src/style.css').read_text(encoding='utf-8')),('/*__JS__*/',(root/'src/app.js').read_text(encoding='utf-8')),('__LOGO__',base64.b64encode((root/'assets/logo.webp').read_bytes()).decode('ascii'))]:
    html = html.replace(marker, value)
(root/'dist/TOMBOLA_POC.html').write_text(html,encoding='utf-8')
