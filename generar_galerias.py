import json
from pathlib import Path

raiz = Path(__file__).parent
extensiones = {".jpg", ".jpeg", ".png", ".webp"}

galerias = {
    carpeta.name: sorted(f.name for f in carpeta.iterdir() if f.suffix.lower() in extensiones)
    for carpeta in (raiz / "images").iterdir() if carpeta.is_dir()
}

contenido = json.dumps(galerias, ensure_ascii=False, indent=2)
(raiz / "galerias.js").write_text(f"export const galerias = {contenido};\n", encoding="utf-8")