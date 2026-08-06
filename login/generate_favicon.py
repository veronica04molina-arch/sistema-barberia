from pathlib import Path
from PIL import Image

img_path = Path('imagenes/icono.png')
if not img_path.exists():
    raise FileNotFoundError(f'No existe {img_path}')

orig = Image.open(img_path).convert('RGBA')
size = max(orig.width, orig.height, 256)
canvas = Image.new('RGBA', (size, size), (16, 41, 109, 255))
canvas.paste(orig, ((size - orig.width) // 2, (size - orig.height) // 2), orig)

out = Path('imagenes/icono-azul.png')
canvas.save(out)
print('guardado', out)
