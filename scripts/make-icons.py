# 아이콘 생성: npm run icons → public/ 의 파비콘·앱 아이콘 전부
# 그림: 붉은 원형 인장 위의 契. 검색 결과·탭처럼 원으로 잘려 보이는 자리를 기준으로 그린다.
#  - 파비콘(16~96, .ico): 투명 바탕 위의 둥근 인장. 원으로 잘려도 모서리가 남지 않는다.
#    검색 결과에서는 26px 안팎으로 줄어들므로 테두리 없이 글자만 크고 굵게.
#  - 앱 아이콘(apple-touch, PWA): 붉은 바탕을 꽉 채우고 글자는 마스커블 안전 영역(가운데 80%) 안에.
# 필요: Python 3 + Pillow, 한자가 있는 명조 굵은체 (Windows의 HANBatangB.ttf 또는 batang.ttc).
import os
import sys

from PIL import Image, ImageDraw, ImageFont

RED = (196, 67, 47, 255)
CREAM = (240, 230, 214, 255)
GLYPH = '契'
SS = 8  # 슈퍼샘플링

FONT_CANDIDATES = [
    'C:/Windows/Fonts/HANBatangB.ttf',
    'C:/Windows/Fonts/batang.ttc',
    '/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc',
    '/System/Library/Fonts/Supplemental/AppleMyungjo.ttf',
]


def font_path() -> str:
    for p in FONT_CANDIDATES:
        if os.path.exists(p):
            return p
    sys.exit('한자 명조 글꼴을 찾지 못했다: FONT_CANDIDATES에 경로를 더할 것')


def draw_glyph(img: Image.Image, box_size: float, weight: float = 0.0, cy_shift: float = 0.0) -> None:
    """img 가운데에 글자의 실제 잉크 영역이 box_size가 되도록 그린다."""
    W = img.width
    d = ImageDraw.Draw(img)
    probe = ImageFont.truetype(font_path(), 1000)
    l, t, r, b = probe.getbbox(GLYPH)
    scale = box_size / max(r - l, b - t)
    f = ImageFont.truetype(font_path(), max(1, round(1000 * scale)))
    l, t, r, b = f.getbbox(GLYPH)
    x = (W - (r - l)) / 2 - l
    y = (W - (b - t)) / 2 - t + cy_shift * W
    sw = round(box_size * weight)  # 획 굵기 보강 (명조 굵은체도 작게 보면 가늘다)
    d.text((x, y), GLYPH, font=f, fill=CREAM, stroke_width=sw, stroke_fill=CREAM)


def seal_round(size: int) -> Image.Image:
    W = size * SS
    img = Image.new('RGBA', (W, W), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.ellipse((0, 0, W - 1, W - 1), fill=RED)
    draw_glyph(img, W * 0.60, weight=0.022)
    return img.resize((size, size), Image.LANCZOS)


def seal_square(size: int) -> Image.Image:
    W = size * SS
    img = Image.new('RGBA', (W, W), RED)
    d = ImageDraw.Draw(img)
    r = W * 0.36
    d.ellipse((W / 2 - r, W / 2 - r, W / 2 + r, W / 2 + r), outline=CREAM, width=round(W * 0.018))
    draw_glyph(img, W * 0.44, weight=0.015)
    return img.resize((size, size), Image.LANCZOS).convert('RGB')


os.makedirs('public', exist_ok=True)
for s in (32, 48, 96):
    seal_round(s).save(f'public/favicon-{s}.png', optimize=True)
seal_round(48).save('public/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)],
                    append_images=[seal_round(16), seal_round(32)])
seal_square(180).save('public/apple-touch-icon.png', optimize=True)
seal_square(192).save('public/icon-192.png', optimize=True)
seal_square(512).save('public/icon-512.png', optimize=True)
print('favicon.ico, favicon-32/48/96.png, apple-touch-icon.png, icon-192/512.png 생성')
