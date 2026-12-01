from pathlib import Path
from PIL import Image, ImageOps
try:
    import pillow_avif  # noqa: F401  (solo hace falta en versiones viejas de Pillow)
except ImportError:
    pass

ENTRADA = Path("fotos-originales")
SALIDA = Path("img")
ANCHO_MAX = 1920   # px; las fotos más grandes se reducen
CALIDAD = 55       # 0-100; 50-60 es un buen equilibrio peso/calidad

SALIDA.mkdir(exist_ok=True)
for f in sorted(ENTRADA.iterdir()):
    if f.suffix.lower() not in (".jpg", ".jpeg", ".png", ".webp"):
        continue
    im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")  # respeta la rotación de fotos de celular
    if im.width > ANCHO_MAX:
        im = im.resize((ANCHO_MAX, round(im.height * ANCHO_MAX / im.width)), Image.LANCZOS)
    destino = SALIDA / (f.stem + ".avif")
    im.save(destino, format="AVIF", quality=CALIDAD)
    if f.stem == "hero":  # imagen para compartir en WhatsApp/redes (no leen AVIF)
        ImageOps.fit(im, (1200, 630), Image.LANCZOS).save(SALIDA / "og.jpg", quality=82)
    print(f"{f.name}: {f.stat().st_size//1024} KB -> {destino.name}: {destino.stat().st_size//1024} KB")
