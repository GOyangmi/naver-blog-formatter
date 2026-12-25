"""The pictures of the Bloom or Gloom introduction pages, cut from the app's own screens.

    python tools/bloom-media.py C:/project/second

Every plant, sky and screen comes from the app as its store pictures were taken (builds/store/shots/free, made by apps/mobile/scripts/store_shots.py).
Nothing is drawn by hand. The name is an outline of the app's record typeface (Gowun Batang, OFL): this site's policy loads no fonts.
Needs Pillow and fontTools. The results are committed, so the site builds without this script.
"""
import json, os, sys
from concurrent.futures import ThreadPoolExecutor
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from PIL import Image

APP = sys.argv[1]
SHOTS = f'{APP}/builds/store/shots/free/phone'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'bloom-or-gloom', 'media')
INK, LIGHT = '#2b2620', '#f4efe6'
os.makedirs(OUT, exist_ok=True)


def save(image, name, width, quality=82):
    image.resize((width, round(image.height * width / image.width)), Image.LANCZOS).save(f'{OUT}/{name}.webp', quality=quality, method=6)


def scene(name): return Image.open(f'{SHOTS}/_scenes/{name}.png').convert('RGB')


# one plant for each hour of the page's day (the same five and the same hours as the store banner)
for n, plant in enumerate(('shiitake', 'opuntia', 'dandelion', 'sunflower', 'rice')):
    save(scene(f'banner{n}').crop((930, 60, 1870, 1800)), f'hour-{plant}', 680)
# a sunflower at its 3rd, 11th, 18th and 21st record
for n, record in enumerate((3, 11, 18, 21)):
    save(scene(f'grow{n}').crop((0, 240, 1080, 1840)), f'record-{record}', 640)
# the page's last hour: the rice at night, with room for words on both sides of it
save(scene('banner4').crop((0, 100, 2800, 1840)), 'night', 1900, 86)
# one prickly pear in both gardens
for name in ('clear', 'storm'): save(scene(name).crop((0, 200, 1080, 2000)), name, 960)
# one dandelion, a quarter from each hour of its day
day = [scene(f'day{n}').crop((0, 250, 1080, 1950)) for n in range(4)]
whole = Image.new('RGB', day[0].size)
for n, one in enumerate(day): whole.paste(one.crop((270 * n, 0, 270 * (n + 1), one.height)), (270 * n, 0))
save(whole, 'day', 1080)
# the app's screens in every language; the home page of this site shows the first screen too
def screens(lang):
    for name in ('reveal', 'book') + (('today',) if lang in ('ko', 'en') else ()):
        save(Image.open(f'{SHOTS}/{lang}/{name}.png').convert('RGB').crop((0, 0, 1080, 2012)), f'{name}-{lang}', 640, 82)
    save(Image.open(f'{SHOTS}/{lang}/widget.png').convert('RGB'), f'widget-{lang}', 800, 82)


with ThreadPoolExecutor(4) as pool:
    list(pool.map(screens, json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'bloom-words.json'), encoding='utf-8'))))

# the picture a shared link shows, and the icon
share = Image.new('RGB', (1200, 630), LIGHT)
for n in range(5):
    strip = scene(f'banner{n}').crop((950, 90, 1850, 90 + round(900 * 630 / 235))).resize((235, 630), Image.LANCZOS)
    share.paste(strip, (round(n * 241.25), 0))
share.save(f'{OUT}/share.jpg', quality=88, optimize=True)
Image.open(f'{APP}/apps/mobile/assets/icon.png').convert('RGB').resize((192, 192), Image.LANCZOS).save(f'{OUT}/icon.png', optimize=True)

font = TTFont(f'{APP}/apps/mobile/assets/fonts/GowunBatang-Regular.ttf')
glyphs, cmap, em = font.getGlyphSet(), font.getBestCmap(), font['head'].unitsPerEm


k, x, pen = 100 / em, 0, SVGPathPen(glyphs, ntos=lambda v: f'{v:.1f}'.rstrip('0').rstrip('.'))
for letter in 'Bloom or Gloom':
    glyph = cmap[ord(letter)]
    glyphs[glyph].draw(TransformPen(pen, (k, 0, 0, -k, x, 88)))
    x += glyphs[glyph].width * k
with open(f'{OUT}/name.svg', 'w', encoding='utf-8', newline='\n') as f:
    f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {round(x)} 100" width="{round(x)}" height="100"><title>Bloom or Gloom</title><path fill="{INK}" d="{pen.getCommands()}"/></svg>\n')
print(len(os.listdir(OUT)), 'files,', sum(os.path.getsize(f'{OUT}/{f}') for f in os.listdir(OUT)) // 1024, 'KB')
