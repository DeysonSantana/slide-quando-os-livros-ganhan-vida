#!/usr/bin/env python3
"""
Gera a versão portátil em arquivo único da Versão 3 (Canvas Unificado Coeso + Vídeos Integrados)
com CSS, JS e todas as 16 imagens embutidas em Base64.
Preserva integralmente as Versões 1 e 2.
"""
import base64
import os
import re
import shutil

PROJECT_DIR = "/home/dsjs2000/.gemini/antigravity/scratch/quando-os-livros-ganham-vida-v3"
OUTPUT_FILENAME = "Quando_os_Livros_Ganham_Vida_v3_Integrado.html"
OUTPUT_PROJECT = os.path.join(PROJECT_DIR, OUTPUT_FILENAME)
OUTPUT_HOME = os.path.join("/home/dsjs2000", OUTPUT_FILENAME)


def encode_image(rel_path: str) -> str:
    abs_path = os.path.join(PROJECT_DIR, rel_path)
    if not os.path.exists(abs_path):
        raise FileNotFoundError(f"Imagem não encontrada: {abs_path}")
    with open(abs_path, "rb") as f:
        b64 = base64.b64encode(f.read()).decode("ascii")
    ext = os.path.splitext(rel_path)[1].lower().lstrip(".")
    mime = "jpeg" if ext in ("jpg", "jpeg") else ext
    return f"data:image/{mime};base64,{b64}"


def build():
    with open(os.path.join(PROJECT_DIR, "index.html"), "r", encoding="utf-8") as f:
        html = f.read()
    with open(os.path.join(PROJECT_DIR, "styles.css"), "r", encoding="utf-8") as f:
        css = f.read()
    with open(os.path.join(PROJECT_DIR, "slides-data.js"), "r", encoding="utf-8") as f:
        slides_js = f.read()
    with open(os.path.join(PROJECT_DIR, "app.js"), "r", encoding="utf-8") as f:
        app_js = f.read()

    image_paths = sorted(set(re.findall(r'assets/images/[a-zA-Z0-9_.-]+\.(?:jpg|jpeg|png|webp)', slides_js)))
    for rel_path in image_paths:
        data_uri = encode_image(rel_path)
        slides_js = slides_js.replace(f'"{rel_path}"', f'"{data_uri}"')

    leftover = re.findall(r'assets/images/[a-zA-Z0-9_.-]+', slides_js)
    if leftover:
        raise RuntimeError(f"Restaram referências não embutidas: {leftover}")

    safe_slides_js = slides_js.replace("</script>", "<\\/script>")
    safe_app_js = app_js.replace("</script>", "<\\/script>")

    html = html.replace('<link rel="stylesheet" href="styles.css" />', f"<style>\n{css}\n</style>")
    html = html.replace('<script src="slides-data.js"></script>', f"<script>\n{safe_slides_js}\n</script>")
    html = html.replace('<script src="app.js"></script>', f"<script>\n{safe_app_js}\n</script>")

    with open(OUTPUT_PROJECT, "w", encoding="utf-8") as f:
        f.write(html)

    shutil.copy2(OUTPUT_PROJECT, OUTPUT_HOME)
    size_mb = os.path.getsize(OUTPUT_PROJECT) / (1024 * 1024)
    print(f"Imagens embutidas com sucesso: {len(image_paths)}")
    print(f"Arquivo portátil v3 gerado: {OUTPUT_PROJECT} ({size_mb:.2f} MB)")
    print(f"Cópia salva em: {OUTPUT_HOME}")


if __name__ == "__main__":
    build()
