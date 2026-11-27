import os
import sys
from PIL import Image, ImageEnhance, ImageOps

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

# Target resolution: 1600x1000 (exact 16:10 ratio of ProductCard aspect-[16/10])
TARGET_SIZE = (1600, 1000)
BG_COLOR = (248, 250, 255) # Matches ProductCard bg-[#F8FAFF]

def fit_full_bleed(src_path, out_path, crop_focus='center'):
    """Fits an image into 1600x1000 full bleed (16:10) without any white borders."""
    if not os.path.exists(src_path):
        print(f"Warning: {src_path} not found")
        return
    img = Image.open(src_path).convert("RGB")
    target_w, target_h = TARGET_SIZE
    
    # Calculate scale to cover
    scale = max(target_w / img.width, target_h / img.height)
    new_w = int(img.width * scale)
    new_h = int(img.height * scale)
    resized = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Crop to exact 1600x1000
    if crop_focus == 'center':
        x = (new_w - target_w) // 2
        y = (new_h - target_h) // 2
    elif crop_focus == 'top':
        x = (new_w - target_w) // 2
        y = 0
    elif crop_focus == 'bottom':
        x = (new_w - target_w) // 2
        y = new_h - target_h
        
    cropped = resized.crop((x, y, x + target_w, y + target_h))
    cropped.save(out_path, "WEBP", quality=95, method=6)
    size_kb = os.path.getsize(out_path) // 1024
    print(f"Saved (Full-Bleed): {os.path.basename(out_path)} ({size_kb} KB, 1600x1000)")

def fit_isolated_product(src_path, out_path, height_fill=0.88, tint=None):
    """Fits an isolated product image prominently onto a 1600x1000 studio canvas."""
    if not os.path.exists(src_path):
        print(f"Warning: {src_path} not found")
        return
    img = Image.open(src_path).convert("RGBA")
    
    # Optional tinting
    if tint == 'cyan':
        enh = ImageEnhance.Color(img)
        img = enh.enhance(1.3)
    elif tint == 'warm_gold':
        enh = ImageEnhance.Color(img)
        img = enh.enhance(1.2)
    elif tint == 'graphite':
        enh = ImageEnhance.Color(img)
        img = enh.enhance(0.7)
    elif tint == 'ruby':
        enh = ImageEnhance.Color(img)
        img = enh.enhance(1.4)
    elif tint == 'silver':
        bright = ImageEnhance.Brightness(img)
        img = bright.enhance(1.08)
        
    canvas = Image.new("RGBA", TARGET_SIZE, (*BG_COLOR, 255))
    target_h = int(TARGET_SIZE[1] * height_fill)
    ratio = target_h / img.height
    target_w = int(img.width * ratio)
    if target_w > int(TARGET_SIZE[0] * 0.92):
        target_w = int(TARGET_SIZE[0] * 0.92)
        ratio = target_w / img.width
        target_h = int(img.height * ratio)
        
    resized = img.resize((target_w, target_h), Image.Resampling.LANCZOS)
    x = (TARGET_SIZE[0] - target_w) // 2
    y = (TARGET_SIZE[1] - target_h) // 2
    
    canvas.paste(resized, (x, y), resized)
    rgb = canvas.convert("RGB")
    rgb.save(out_path, "WEBP", quality=95, method=6)
    size_kb = os.path.getsize(out_path) // 1024
    print(f"Saved (Prominent Fit): {os.path.basename(out_path)} ({size_kb} KB, 1600x1000)")

# ==========================================
# 1. TELEVISIONS (11 MODELS - FULL BLEED 16:10)
# ==========================================
def process_televisions():
    print("\n--- Processing 11 Televisions (1600x1000 Full Bleed 16:10) ---")
    tv_map = {
        "dt-24512": os.path.join(PUB_IMG_DIR, "dt-24512.jpg"),
        "dt-32512": os.path.join(TV_DIR, "dt-32512-real.jpg"),
        "dt-43512": os.path.join(PUB_IMG_DIR, "dt-43512.jpg"),
        "dt-43gtvqfhd": os.path.join(PUB_IMG_DIR, "dt-43gtvqfhd.jpg"),
        "dt-43wb4k": os.path.join(PUB_IMG_DIR, "dt-43wb4k.jpg"),
        "dt-50qgt4k": os.path.join(TV_DIR, "dt-50qgt4k-real.jpg"),
        "dt-55qgt4k": os.path.join(PUB_IMG_DIR, "dt-55qgt4k.jpg"),
        "dt-65qgt4k": os.path.join(PUB_IMG_DIR, "dt-65qgt4k-front.jpg"),
        "dt-75qgt4k": os.path.join(PUB_IMG_DIR, "dt-75qgt4k.jpg"),
        "dt-86qgt4k": os.path.join(TV_DIR, "dt-86qgt4k-real.jpg"),
        "dt-100qgt4k": os.path.join(TV_DIR, "dt-100qgt4k-real.jpg"),
    }
    for file_id, src in tv_map.items():
        out = os.path.join(TV_DIR, f"{file_id}.webp")
        fit_full_bleed(src, out, crop_focus='center')

# ==========================================
# 2. AIR CONDITIONERS (6 MODELS - FULL BLEED 16:10)
# ==========================================
def process_air_conditioners():
    print("\n--- Processing 6 Air Conditioners (1600x1000 Full Bleed 16:10) ---")
    ac_map = {
        "dt-ac-103s": os.path.join(AC_DIR, "dt-ac-white-minimal.jpg"),
        "dt-ac-105s": os.path.join(AC_DIR, "dt-ac-gold-luxury.jpg"),
        "dt-ac-153s": os.path.join(AC_DIR, "dt-ac-titanium-silver.jpg"),
        "dt-ac-155s": os.path.join(AC_DIR, "dt-ac-gold-luxury.jpg"),
        "dt-ac-203s": os.path.join(AC_DIR, "dt-ac-titanium-silver.jpg"),
        "dt-ac-205s": os.path.join(AC_DIR, "dt-ac-black-mirror.jpg"),
    }
    for file_id, src in ac_map.items():
        out = os.path.join(AC_DIR, f"{file_id}.webp")
        fit_full_bleed(src, out, crop_focus='center')

# ==========================================
# 3. AUDIO & SOUND (7 MODELS)
# ==========================================
def process_audio():
    print("\n--- Processing 7 Audio Products (1600x1000) ---")
    # Soundbars - Full bleed showroom
    soundbars = {
        "dt-sb-120w": os.path.join(PUB_IMG_DIR, "audio-soundbar.jpg"),
        "dt-sb-240w": os.path.join(PUB_IMG_DIR, "carousel-soundbar.jpg"),
        "dt-sb-500w": os.path.join(PUB_IMG_DIR, "carousel-soundbar.jpg"),
    }
    for file_id, src in soundbars.items():
        out = os.path.join(SB_DIR, f"{file_id}.webp")
        fit_full_bleed(src, out, crop_focus='center')
        
    # Speakers - Prominent fit on studio background
    speakers = {
        "dt-ps-300": (os.path.join(SPK_DIR, "dt-ps-real.jpg"), 0.90, 'cyan'),
        "dt-ps-500": (os.path.join(SPK_DIR, "dt-ps-real.jpg"), 0.92, None),
        "dt-ts-160": (os.path.join(SPK_DIR, "dt-ts-real.jpg"), 0.90, 'silver'),
        "dt-ts-300": (os.path.join(SPK_DIR, "dt-ts-real.jpg"), 0.92, None),
    }
    for file_id, (src, h_fill, tint) in speakers.items():
        out = os.path.join(SPK_DIR, f"{file_id}.webp")
        fit_isolated_product(src, out, height_fill=h_fill, tint=tint)

# ==========================================
# 4. WASHING MACHINES (16 MODELS)
# ==========================================
def process_washing_machines():
    print("\n--- Processing 16 Washing Machines (1600x1000) ---")
    wm_map = {
        # Top Load
        "dt-wm-fa75": (os.path.join(WM_DIR, "wm-top-load-real.jpg"), 0.90, None),
        "dt-wm-fa80": (os.path.join(WM_DIR, "wm-top-load-real.jpg"), 0.92, 'silver'),
        # Front Load
        "dt-wm-fa85": (os.path.join(PUB_IMG_DIR, "carousel-washing-machine.jpg"), 0.92, 'silver'),
        "dt-wm-fa90": (os.path.join(PUB_IMG_DIR, "carousel-washing-machine.jpg"), 0.92, None),
        "dt-wm-fa100": (os.path.join(PUB_IMG_DIR, "carousel-washing-machine.jpg"), 0.92, 'graphite'),
        "dt-wm-fa105": (os.path.join(PUB_IMG_DIR, "carousel-washing-machine.jpg"), 0.92, 'warm_gold'),
        "dt-wm-fa120": (os.path.join(PUB_IMG_DIR, "carousel-washing-machine.jpg"), 0.94, 'graphite'),
        "dt-wm-fa125": (os.path.join(PUB_IMG_DIR, "carousel-washing-machine.jpg"), 0.94, None),
        # Semi Automatic
        "dt-wm-sa75": (os.path.join(PUB_IMG_DIR, "wm-semi-automatic.jpg"), 0.90, None),
        "dt-wm-sa80": (os.path.join(PUB_IMG_DIR, "wm-semi-automatic.jpg"), 0.90, 'ruby'),
        "dt-wm-sa85": (os.path.join(PUB_IMG_DIR, "wm-semi-automatic.jpg"), 0.92, 'ruby'),
        "dt-wm-sa90": (os.path.join(PUB_IMG_DIR, "wm-semi-automatic.jpg"), 0.92, 'silver'),
        "dt-wm-sa100": (os.path.join(PUB_IMG_DIR, "wm-semi-automatic.jpg"), 0.92, 'graphite'),
        "dt-wm-sa105": (os.path.join(PUB_IMG_DIR, "wm-semi-automatic.jpg"), 0.92, 'warm_gold'),
        "dt-wm-sa120": (os.path.join(PUB_IMG_DIR, "wm-semi-automatic.jpg"), 0.94, None),
        "dt-wm-sa125": (os.path.join(PUB_IMG_DIR, "wm-semi-automatic.jpg"), 0.94, 'silver'),
    }
    for file_id, (src, h_fill, tint) in wm_map.items():
        out = os.path.join(WM_DIR, f"{file_id}.webp")
        fit_isolated_product(src, out, height_fill=h_fill, tint=tint)

# ==========================================
# 5. REFRIGERATORS (11 MODELS)
# ==========================================
def process_refrigerators():
    print("\n--- Processing 11 Refrigerators (1600x1000) ---")
    rf_map = {
        # Mini Bars
        "dt-rf-mb48": (os.path.join(RF_DIR, "rf-compact-minibar-real.jpg"), 0.88, None),
        "dt-rf-mb50": (os.path.join(RF_DIR, "rf-compact-minibar-real.jpg"), 0.90, 'cyan'),
        "dt-rf-cd92": (os.path.join(RF_DIR, "rf-compact-minibar-real.jpg"), 0.92, 'graphite'),
        "dt-rf-dc100": (os.path.join(RF_DIR, "rf-compact-minibar-real.jpg"), 0.92, 'silver'),
        # Single Door
        "dt-rf-dc165": (os.path.join(PUB_IMG_DIR, "rf-single-door.jpg"), 0.92, 'ruby'),
        "dt-rf-dc170": (os.path.join(PUB_IMG_DIR, "rf-single-door.jpg"), 0.92, None),
        "dt-rf-dc180": (os.path.join(PUB_IMG_DIR, "rf-single-door.jpg"), 0.92, 'silver'),
        "dt-rf-dc188": (os.path.join(PUB_IMG_DIR, "rf-single-door.jpg"), 0.94, 'graphite'),
        "dt-rf-dc190": (os.path.join(PUB_IMG_DIR, "rf-single-door.jpg"), 0.94, None),
        # Double Door
        "dt-rf-ff215": (os.path.join(PUB_IMG_DIR, "carousel-refrigerator.jpg"), 0.92, None),
        "dt-rf-ff230": (os.path.join(PUB_IMG_DIR, "carousel-refrigerator.jpg"), 0.94, 'graphite'),
    }
    for file_id, (src, h_fill, tint) in rf_map.items():
        out = os.path.join(RF_DIR, f"{file_id}.webp")
        fit_isolated_product(src, out, height_fill=h_fill, tint=tint)

if __name__ == '__main__':
    process_televisions()
    process_air_conditioners()
    process_audio()
    process_washing_machines()
    process_refrigerators()
    print("\n=======================================================")
    print(" ALL 51 PRODUCT ASSETS CONVERTED TO PERFECT 16:10 FIT!")
    print("=======================================================")
