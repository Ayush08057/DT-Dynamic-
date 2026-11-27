import os
import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PUB_IMG_DIR = os.path.join(BASE_DIR, 'FRONTEND', 'public', 'images')

TV_DIR = os.path.join(PUB_IMG_DIR, 'televisions')
AC_DIR = os.path.join(PUB_IMG_DIR, 'air-conditioners')
SB_DIR = os.path.join(PUB_IMG_DIR, 'soundbars')
SPK_DIR = os.path.join(PUB_IMG_DIR, 'speakers')
WM_DIR = os.path.join(PUB_IMG_DIR, 'washing-machines')
RF_DIR = os.path.join(PUB_IMG_DIR, 'refrigerators')

for d in [TV_DIR, AC_DIR, SB_DIR, SPK_DIR, WM_DIR, RF_DIR]:
    os.makedirs(d, exist_ok=True)

SIZE = (2000, 2000)

def create_studio_canvas():
    """Generates a high-end 2000x2000 clean studio white canvas with subtle studio lighting and ground contact shadow."""
    canvas = Image.new("RGBA", SIZE, (255, 255, 255, 255))
    
    # Subtle gradient vignette at corners
    overlay = Image.new("RGBA", SIZE, (244, 248, 255, 0))
    odraw = ImageDraw.Draw(overlay)
    # Contact shadow on ground
    cx, cy = SIZE[0] // 2, int(SIZE[1] * 0.86)
    sw, sh = int(SIZE[0] * 0.70), int(SIZE[1] * 0.08)
    
    odraw.ellipse([cx - sw//2, cy - sh//2, cx + sw//2, cy + sh//2], fill=(23, 107, 255, 12))
    odraw.ellipse([cx - int(sw*0.4), cy - int(sh*0.35), cx + int(sw*0.4), cy + int(sh*0.35)], fill=(16, 27, 53, 30))
    overlay = overlay.filter(ImageFilter.GaussianBlur(radius=45))
    
    canvas = Image.alpha_composite(canvas, overlay)
    return canvas

def add_badge(img, text, color=(23, 107, 255), x=120, y=120, width=280, height=70):
    """Draws a subtle, premium glass badge on the studio canvas."""
    badge = Image.new("RGBA", img.size, (0, 0, 0, 0))
    bdraw = ImageDraw.Draw(badge)
    bdraw.rounded_rectangle([x, y, x + width, y + height], radius=35, fill=(255, 255, 255, 220), outline=color, width=3)
    try:
        font = ImageFont.truetype("arial.ttf", 26)
    except:
        font = ImageFont.load_default()
    
    # Calculate text position
    bbox = font.getbbox(text) if hasattr(font, 'getbbox') else (0, 0, 100, 20)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    tx = x + (width - tw) // 2
    ty = y + (height - th) // 2
    bdraw.text((tx, ty), text, fill=color, font=font)
    return Image.alpha_composite(img, badge)

def add_corner_branding(img, model_code):
    """Adds small elegant DT Dynamic model identifier in top-right."""
    badge = Image.new("RGBA", img.size, (0, 0, 0, 0))
    bdraw = ImageDraw.Draw(badge)
    try:
        font_brand = ImageFont.truetype("arial.ttf", 28)
        font_model = ImageFont.truetype("arial.ttf", 22)
    except:
        font_brand = font_model = ImageFont.load_default()
    
    bdraw.text((SIZE[0] - 320, 120), "DT DYNAMIC", fill=(16, 27, 53, 200), font=font_brand)
    bdraw.text((SIZE[0] - 320, 155), f"AURA • {model_code}", fill=(23, 107, 255, 220), font=font_model)
    return Image.alpha_composite(img, badge)

print("Base generator helpers ready.")
