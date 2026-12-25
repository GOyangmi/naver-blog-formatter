"""The picture a shared link to the company page shows (1200 x 630) and the site's icon: python tools/share-image.py

The picture is four of the site's own product pictures side by side, without words. The icon is the small square that stands behind the name in the
page's header - the company has no logo on file, and this is not presented as one. The results are committed; the site builds without this script.
"""
import os
from PIL import Image, ImageDraw

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PARTS = [('assets/products/byeongyeokfit-home.webp', 0.0), ('assets/products/robin-boss-ko.webp', 0.55), ('assets/products/pengulp-gameplay.webp', 0.4), ('bloom-or-gloom/media/today-ko.webp', 0.12)]
WIDTHS, GAP = [230, 260, 436, 256], 6
share, x = Image.new('RGB', (1200, 630), 'white'), 0
for (file, down), width in zip(PARTS, WIDTHS):
    image = Image.open(f'{ROOT}/{file}').convert('RGB')
    scale = max(width / image.width, 630 / image.height)
    image = image.resize((round(image.width * scale), round(image.height * scale)), Image.LANCZOS)
    left, top = round((image.width - width) * (0.28 if 'pengulp' in file else 0.5)), round((image.height - 630) * down)
    share.paste(image.crop((left, top, left + width, top + 630)), (x, 0)); x += width + GAP
share.save(f'{ROOT}/assets/share.jpg', quality=88, optimize=True)
icon = Image.new('RGB', (192, 192), 'white'); ImageDraw.Draw(icon).rectangle((52, 52, 139, 139), fill='#ca6245')
icon.save(f'{ROOT}/assets/icon.png', optimize=True); icon.save(f'{ROOT}/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
