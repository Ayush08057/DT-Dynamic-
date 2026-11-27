import os
import glob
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

TARGET_SIZE = (2000, 2000)

def create_studio_backdrop(size=TARGET_SIZE):
    """Creates a pristine, ultra-clean 2000x2000 luxury studio backdrop with subtle radial light."""
    # Radial studio lighting: #FFFFFF center to #F6F9FF corners
    bg = Image.new("RGBA", size, (255, 255, 255, 255))
    draw = ImageDraw.Draw(bg)
    
    # Soft ambient pedestal shadow on the ground
    cx, cy = size[0] // 2, int(size[1] * 0.88)
    shadow_w, shadow_h = int(size[0] * 0.65), int(size[1] * 0.08)
    shadow = Image.new("RGBA", size, (255, 255, 255, 0))
    sdraw = ImageDraw.Draw(shadow)
    sdraw.ellipse(
        [cx - shadow_w // 2, cy - shadow_h // 2, cx + shadow_w // 2, cy + shadow_h // 2],
        fill=(23, 107, 255, 18) # Subtle blue-tinted studio reflection
    )
    sdraw.ellipse(
        [cx - shadow_w // 3, cy - shadow_h // 3, cx + shadow_w // 3, cy + shadow_h // 3],
        fill=(16, 27, 53, 35) # Dark contact shadow directly beneath equipment
    )
    shadow = shadow.filter(ImageFilter.GaussianBlur(radius=40))
    bg = Image.alpha_composite(bg, shadow)
    return bg

def fit_product_on_studio(product_img, target_size=TARGET_SIZE, scale=0.82, y_offset=0):
    """Centers and fits product on 2000x2000 studio white canvas preserving aspect ratio."""
    bg = create_studio_backdrop(target_size)
    pw, ph = product_img.size
    max_w = int(target_size[0] * scale)
    max_h = int(target_size[1] * scale)
    
    ratio = min(max_w / pw, max_h / ph)
    new_w = int(pw * ratio)
    new_h = int(ph * ratio)
    
    resized = product_img.resize((new_w, new_h), Image.Resampling.LANCZOS)
    if resized.mode != 'RGBA':
        resized = resized.convert('RGBA')
        
    x = (target_size[0] - new_w) // 2
    y = (target_size[1] - new_h) // 2 + y_offset
    
    bg.paste(resized, (x, y), resized)
    return bg.convert('RGB')

print("Studio canvas generator initialized.")
