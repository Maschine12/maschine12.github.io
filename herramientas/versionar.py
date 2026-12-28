"""Pone una versión (según su contenido) a cada CSS y JS en index.html.
Así el navegador nunca mezcla archivos nuevos con otros guardados.
Uso, antes de publicar: python herramientas/versionar.py"""
import hashlib, json, re
from pathlib import Path

raiz = Path(__file__).resolve().parent.parent
pagina = raiz / "index.html"

def version(ruta):
    datos = (raiz / ruta).read_bytes().replace(b"\r\n", b"\n")
    return f"{ruta}?v={hashlib.sha256(datos).hexdigest()[:8]}"

html = pagina.read_bytes().decode("utf-8")
html = re.sub(r'href="(css/[\w-]+\.css)(?:\?v=\w+)?"', lambda m: f'href="{version(m[1])}"', html)
html = re.sub(r'src="(js/main\.js)(?:\?v=\w+)?"', lambda m: f'src="{version(m[1])}"', html)

modulos = sorted(p.relative_to(raiz).as_posix() for p in (raiz / "js").rglob("*.js") if p.name != "main.js")
mapa = {"imports": {f"./{m}": f"./{version(m)}" for m in modulos}}
bloque = f'<script type="importmap">{json.dumps(mapa, separators=(",", ":"))}</script>'
if "importmap" in html:
    html = re.sub(r'<script type="importmap">.*?</script>', lambda _: bloque, html, flags=re.S)
else:
    html = html.replace("</head>", bloque + "\n</head>", 1)
pagina.write_bytes(html.encode("utf-8"))
print(len(modulos), "módulos versionados")
