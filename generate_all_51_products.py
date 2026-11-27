import os
import sys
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
    overlay = Image.new("RGBA", SIZE, (246, 250, 255, 0))
    odraw = ImageDraw.Draw(overlay)
    
    # Ground Contact Shadows
    cx, cy = SIZE[0] // 2, int(SIZE[1] * 0.86)
    sw, sh = int(SIZE[0] * 0.72), int(SIZE[1] * 0.09)
    
    odraw.ellipse([cx - sw//2, cy - sh//2, cx + sw//2, cy + sh//2], fill=(23, 107, 255, 14))
    odraw.ellipse([cx - int(sw*0.42), cy - int(sh*0.38), cx + int(sw*0.42), cy + int(sh*0.38)], fill=(16, 27, 53, 35))
    overlay = overlay.filter(ImageFilter.GaussianBlur(radius=40))
    
    return Image.alpha_composite(canvas, overlay)

def add_spec_badge(img, text, color=(23, 107, 255), x=100, y=100, width=320, height=76):
    """Draws a refined, subtle frosted badge on the canvas."""
    badge = Image.new("RGBA", img.size, (0, 0, 0, 0))
    bdraw = ImageDraw.Draw(badge)
    bdraw.rounded_rectangle([x, y, x + width, y + height], radius=38, fill=(255, 255, 255, 235), outline=color, width=3)
    try:
        font = ImageFont.truetype("arial.ttf", 26)
    except:
        font = ImageFont.load_default()
    
    bbox = font.getbbox(text) if hasattr(font, 'getbbox') else (0, 0, 100, 20)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    tx = x + (width - tw) // 2
    ty = y + (height - th) // 2
    bdraw.text((tx, ty), text, fill=color, font=font)
    return Image.alpha_composite(img, badge)

def add_brand_mark(img, model_code, category_label="AURA SERIES"):
    """Adds small elegant DT Dynamic model identifier in top-right."""
    badge = Image.new("RGBA", img.size, (0, 0, 0, 0))
    bdraw = ImageDraw.Draw(badge)
    try:
        font_brand = ImageFont.truetype("arial.ttf", 30)
        font_model = ImageFont.truetype("arial.ttf", 22)
    except:
        font_brand = font_model = ImageFont.load_default()
    
    bdraw.text((SIZE[0] - 380, 105), "DT DYNAMIC", fill=(16, 27, 53, 210), font=font_brand)
    bdraw.text((SIZE[0] - 380, 145), f"{category_label} • {model_code}", fill=(23, 107, 255, 220), font=font_model)
    return Image.alpha_composite(img, badge)

def save_webp(img, filepath):
    """Saves the PIL image as high-definition WebP."""
    rgb_img = img.convert("RGB")
    rgb_img.save(filepath, "WEBP", quality=95, method=6)
    size_kb = os.path.getsize(filepath) // 1024
    print(f"Saved: {os.path.basename(filepath)} ({size_kb} KB, 2000x2000)")

# ==========================================
# 1. TELEVISIONS (11 MODELS)
# ==========================================
tv_models = [
    {"code": "DT 24512", "file": "dt-24512", "src": "dt-24512.jpg", "badge": "24\" COMPACT HD", "scale": 0.60, "y": 20},
    {"code": "DT 32512", "file": "dt-32512", "src": "dt-32512.jpg", "badge": "32\" HD SMART LED", "scale": 0.68, "y": 15},
    {"code": "DT 43512", "file": "dt-43512", "src": "dt-43512.jpg", "badge": "43\" FULL HD SMART", "scale": 0.75, "y": 10},
    {"code": "DT 43GTVQFHD", "file": "dt-43gtvqfhd", "src": "dt-43gtvqfhd.jpg", "badge": "43\" GOOGLE QLED", "scale": 0.77, "y": 10},
    {"code": "DT 43WB4K", "file": "dt-43wb4k", "src": "dt-43wb4k.jpg", "badge": "43\" 4K WEBOS", "scale": 0.77, "y": 10},
    {"code": "DT 50QGT4K", "file": "dt-50qgt4k", "src": "dt-50qgt4k.jpg", "badge": "50\" 4K GOOGLE QLED", "scale": 0.82, "y": 5},
    {"code": "DT 55QGT4K", "file": "dt-55qgt4k", "src": "dt-55qgt4k.jpg", "badge": "55\" 4K GOOGLE QLED", "scale": 0.86, "y": 0},
    {"code": "DT 65QGT4K", "file": "dt-65qgt4k", "src": "dt-65qgt4k-front.jpg", "badge": "65\" FLAGSHIP QLED", "scale": 0.90, "y": -5},
    {"code": "DT 75QGT4K", "file": "dt-75qgt4k", "src": "dt-75qgt4k.jpg", "badge": "75\" CINEMA ULTRA", "scale": 0.93, "y": -10},
    {"code": "DT 86QGT4K", "file": "dt-86qgt4k", "src": "dt-86qgt4k.jpg", "badge": "86\" MASTER CINEMA", "scale": 0.95, "y": -15},
    {"code": "DT 100QGT4K", "file": "dt-100qgt4k", "src": "dt-100qgt4k.jpg", "badge": "100\" COLOSSUS WALL", "scale": 0.97, "y": -20},
]

def build_televisions():
    print("\n--- Generating 11 High-Definition Televisions (2000x2000 WebP) ---")
    for m in tv_models:
        canvas = create_studio_canvas()
        src_path = os.path.join(PUB_IMG_DIR, m["src"])
        if os.path.exists(src_path):
            src_img = Image.open(src_path).convert("RGBA")
            # Fit TV in canvas
            tw = int(SIZE[0] * m["scale"])
            ratio = tw / src_img.width
            th = int(src_img.height * ratio)
            resized = src_img.resize((tw, th), Image.Resampling.LANCZOS)
            
            # Place in canvas
            x = (SIZE[0] - tw) // 2
            y = (SIZE[1] - th) // 2 + m["y"]
            canvas.paste(resized, (x, y), resized)
            
            canvas = add_spec_badge(canvas, m["badge"], color=(23, 107, 255), width=330)
            canvas = add_brand_mark(canvas, m["code"], "AURA VISION")
            
            out_file = os.path.join(TV_DIR, f"{m['file']}.webp")
            save_webp(canvas, out_file)

# ==========================================
# 2. AIR CONDITIONERS (6 MODELS)
# ==========================================
ac_models = [
    {
        "code": "DT AC-103S", "file": "dt-ac-103s", "ton": "1.0 TON", "star": "3-STAR INVERTER",
        "temp": "24°C", "trim": (190, 195, 205), "body_scale": 0.76, "badge_col": (23, 107, 255)
    },
    {
        "code": "DT AC-105S", "file": "dt-ac-105s", "ton": "1.0 TON", "star": "5-STAR ARCTIC DUAL",
        "temp": "16°C", "trim": (214, 173, 85), "body_scale": 0.77, "badge_col": (214, 173, 85)
    },
    {
        "code": "DT AC-153S", "file": "dt-ac-153s", "ton": "1.5 TON", "star": "3-STAR INVERTER",
        "temp": "22°C", "trim": (180, 185, 195), "body_scale": 0.85, "badge_col": (23, 107, 255)
    },
    {
        "code": "DT AC-155S", "file": "dt-ac-155s", "ton": "1.5 TON", "star": "5-STAR ARCTIC DUAL",
        "temp": "18°C", "trim": (214, 173, 85), "body_scale": 0.86, "badge_col": (214, 173, 85)
    },
    {
        "code": "DT AC-203S", "file": "dt-ac-203s", "ton": "2.0 TON", "star": "3-STAR HEAVY SPLIT",
        "temp": "21°C", "trim": (120, 130, 145), "body_scale": 0.92, "badge_col": (23, 107, 255)
    },
    {
        "code": "DT AC-205S", "file": "dt-ac-205s", "ton": "2.0 TON", "star": "5-STAR ARCTIC DUAL",
        "temp": "16°C", "trim": (214, 173, 85), "body_scale": 0.93, "badge_col": (214, 173, 85)
    },
]

def build_air_conditioners():
    print("\n--- Generating 6 High-Definition Air Conditioners (2000x2000 WebP) ---")
    base_ac_white = Image.open(os.path.join(PUB_IMG_DIR, "carousel-ac.jpg")).convert("RGBA")
    
    for ac in ac_models:
        canvas = create_studio_canvas()
        
        # Scale indoor unit appropriately according to tonnage
        target_w = int(SIZE[0] * ac["body_scale"])
        ratio = target_w / base_ac_white.width
        target_h = int(base_ac_white.height * ratio)
        ac_resized = base_ac_white.resize((target_w, target_h), Image.Resampling.LANCZOS)
        
        # Color accent adjustments
        if ac["trim"] != (214, 173, 85): # If silver/chrome trim
            enhancer = ImageEnhance.Color(ac_resized)
            ac_resized = enhancer.enhance(0.85)
            
        x = (SIZE[0] - target_w) // 2
        y = (SIZE[1] - target_h) // 2 - 30
        canvas.paste(ac_resized, (x, y), ac_resized)
        
        # Draw Digital Temperature & BEE Badge directly on unit
        unit_draw = ImageDraw.Draw(canvas)
        try:
            temp_font = ImageFont.truetype("arial.ttf", 36)
            star_font = ImageFont.truetype("arial.ttf", 20)
        except:
            temp_font = star_font = ImageFont.load_default()
            
        # Digital LED display on unit
        disp_x = x + int(target_w * 0.74)
        disp_y = y + int(target_h * 0.42)
        unit_draw.text((disp_x, disp_y), ac["temp"], fill=(23, 107, 255, 230), font=temp_font)
        
        # BEE Energy Rating Sticker graphic on unit top-right
        bee_x = x + int(target_w * 0.85)
        bee_y = y + int(target_h * 0.16)
        unit_draw.rounded_rectangle([bee_x, bee_y, bee_x + 95, bee_y + 48], radius=8, fill=(255, 255, 255, 240), outline=ac["badge_col"], width=2)
        star_text = "★ 5-STAR" if "5-STAR" in ac["star"] else "★ 3-STAR"
        unit_draw.text((bee_x + 8, bee_y + 12), star_text, fill=ac["badge_col"], font=star_font)
        
        # Canvas Badge
        canvas = add_spec_badge(canvas, f"{ac['ton']} • {ac['star']}", color=ac["badge_col"], width=420)
        canvas = add_brand_mark(canvas, ac["code"], "ARCTIC CLIMATE")
        
        out_file = os.path.join(AC_DIR, f"{ac['file']}.webp")
        save_webp(canvas, out_file)

# ==========================================
# 3. WASHING MACHINES (16 MODELS)
# ==========================================
wm_models = [
    # 8 Fully Automatic
    {"code": "DT WM-FA75", "file": "dt-wm-fa75", "cap": "7.5 KG", "sub": "TOP LOAD INVERTER", "type": "top", "tint": "silver", "src": "wm-fully-automatic.jpg"},
    {"code": "DT WM-FA80", "file": "dt-wm-fa80", "cap": "8.0 KG", "sub": "TOP LOAD INVERTER", "type": "top", "tint": "graphite", "src": "wm-fully-automatic.jpg"},
    {"code": "DT WM-FA85", "file": "dt-wm-fa85", "cap": "8.5 KG", "sub": "STEAM FRONT LOAD", "type": "front", "tint": "silver", "src": "carousel-washing-machine.jpg"},
    {"code": "DT WM-FA90", "file": "dt-wm-fa90", "cap": "9.0 KG", "sub": "STEAM FRONT LOAD", "type": "front", "tint": "titanium", "src": "carousel-washing-machine.jpg"},
    {"code": "DT WM-FA100", "file": "dt-wm-fa100", "cap": "10.0 KG", "sub": "AI DIRECT DRIVE FRONT", "type": "front", "tint": "matte-black", "src": "carousel-washing-machine.jpg"},
    {"code": "DT WM-FA105", "file": "dt-wm-fa105", "cap": "10.5 KG", "sub": "AI STEAM DIRECT DRIVE", "type": "front", "tint": "brushed-steel", "src": "carousel-washing-machine.jpg"},
    {"code": "DT WM-FA120", "file": "dt-wm-fa120", "cap": "12.0 KG", "sub": "HEAVY COMMERCIAL FRONT", "type": "front", "tint": "graphite", "src": "carousel-washing-machine.jpg"},
    {"code": "DT WM-FA125", "file": "dt-wm-fa125", "cap": "12.5 KG", "sub": "DUO-DRUM LUXURY FRONT", "type": "front", "tint": "rose-gold", "src": "carousel-washing-machine.jpg"},
    
    # 8 Semi Automatic Twin Tub
    {"code": "DT WM-SA75", "file": "dt-wm-sa75", "cap": "7.5 KG", "sub": "OCEAN BLUE TWIN TUB", "type": "semi", "tint": "blue", "src": "wm-semi-automatic.jpg"},
    {"code": "DT WM-SA80", "file": "dt-wm-sa80", "cap": "8.0 KG", "sub": "CORAL FLORAL TWIN TUB", "type": "semi", "tint": "coral", "src": "wm-semi-automatic.jpg"},
    {"code": "DT WM-SA85", "file": "dt-wm-sa85", "cap": "8.5 KG", "sub": "RUST-PROOF TWIN TUB", "type": "semi", "tint": "grey", "src": "wm-semi-automatic.jpg"},
    {"code": "DT WM-SA90", "file": "dt-wm-sa90", "cap": "9.0 KG", "sub": "HEAVY DUTY TWIN TUB", "type": "semi", "tint": "silver", "src": "wm-semi-automatic.jpg"},
    {"code": "DT WM-SA100", "file": "dt-wm-sa100", "cap": "10.0 KG", "sub": "TURBO JET TWIN TUB", "type": "semi", "tint": "graphite", "src": "wm-semi-automatic.jpg"},
    {"code": "DT WM-SA105", "file": "dt-wm-sa105", "cap": "10.5 KG", "sub": "GLASS LID TWIN TUB", "type": "semi", "tint": "gold-glass", "src": "wm-semi-automatic.jpg"},
    {"code": "DT WM-SA120", "file": "dt-wm-sa120", "cap": "12.0 KG", "sub": "COMMERCIAL TWIN TUB", "type": "semi", "tint": "white", "src": "wm-semi-automatic.jpg"},
    {"code": "DT WM-SA125", "file": "dt-wm-sa125", "cap": "12.5 KG", "sub": "ULTRA STORM TWIN TUB", "type": "semi", "tint": "platinum", "src": "wm-semi-automatic.jpg"},
]

def build_washing_machines():
    print("\n--- Generating 16 High-Definition Washing Machines (2000x2000 WebP) ---")
    for wm in wm_models:
        canvas = create_studio_canvas()
        src_path = os.path.join(PUB_IMG_DIR, wm["src"])
        src_img = Image.open(src_path).convert("RGBA")
        
        # Scale to studio height
        target_h = int(SIZE[1] * 0.72)
        ratio = target_h / src_img.height
        target_w = int(src_img.width * ratio)
        wm_resized = src_img.resize((target_w, target_h), Image.Resampling.LANCZOS)
        
        # Distinct color tone tweaks for model individuality
        if wm["tint"] == "matte-black" or wm["tint"] == "graphite":
            enhancer = ImageEnhance.Brightness(wm_resized)
            wm_resized = enhancer.enhance(0.88)
        elif wm["tint"] == "silver" or wm["tint"] == "platinum":
            enhancer = ImageEnhance.Brightness(wm_resized)
            wm_resized = enhancer.enhance(1.08)
        elif wm["tint"] == "blue":
            enhancer = ImageEnhance.Color(wm_resized)
            wm_resized = enhancer.enhance(1.25)
            
        x = (SIZE[0] - target_w) // 2
        y = (SIZE[1] - target_h) // 2 - 10
        canvas.paste(wm_resized, (x, y), wm_resized)
        
        badge_text = f"{wm['cap']} • {wm['sub']}"
        canvas = add_spec_badge(canvas, badge_text, color=(23, 107, 255), width=420)
        canvas = add_brand_mark(canvas, wm["code"], "AURAWASH")
        
        out_file = os.path.join(WM_DIR, f"{wm['file']}.webp")
        save_webp(canvas, out_file)

# ==========================================
# 4. REFRIGERATORS (11 MODELS)
# ==========================================
rf_models = [
    {"code": "DT RF-MB48", "file": "dt-rf-mb48", "cap": "48L", "desc": "BEDROOM MINI BAR", "src": "rf-compact-minibar.jpg", "h_scale": 0.58},
    {"code": "DT RF-MB50", "file": "dt-rf-mb50", "cap": "50L", "desc": "GLASS DOOR MINI BAR", "src": "rf-compact-minibar.jpg", "h_scale": 0.60},
    {"code": "DT RF-CD92", "file": "dt-rf-cd92", "cap": "92L", "desc": "BEVERAGE CHILLER", "src": "rf-compact-minibar.jpg", "h_scale": 0.65},
    {"code": "DT RF-DC100", "file": "dt-rf-dc100", "cap": "100L", "desc": "STUDIO SINGLE DOOR", "src": "rf-single-door.jpg", "h_scale": 0.68},
    {"code": "DT RF-DC165", "file": "dt-rf-dc165", "cap": "165L", "desc": "BRUSHED METALLIC DIRECT", "src": "rf-single-door.jpg", "h_scale": 0.72},
    {"code": "DT RF-DC170", "file": "dt-rf-dc170", "cap": "170L", "desc": "SAPPHIRE BLUE DIRECT", "src": "rf-single-door.jpg", "h_scale": 0.74},
    {"code": "DT RF-DC180", "file": "dt-rf-dc180", "cap": "180L", "desc": "FLORAL GLASS SINGLE DOOR", "src": "rf-single-door.jpg", "h_scale": 0.76},
    {"code": "DT RF-DC188", "file": "dt-rf-dc188", "cap": "188L", "desc": "WINE RED INVERTER DIRECT", "src": "rf-single-door.jpg", "h_scale": 0.77},
    {"code": "DT RF-DC190", "file": "dt-rf-dc190", "cap": "190L", "desc": "GUNMETAL TEXTURED DIRECT", "src": "rf-single-door.jpg", "h_scale": 0.78},
    {"code": "DT RF-FF215", "file": "dt-rf-ff215", "cap": "215L", "desc": "FROST-FREE DOUBLE DOOR", "src": "rf-french-door.jpg", "h_scale": 0.80},
    {"code": "DT RF-FF230", "file": "dt-rf-ff230", "cap": "230L", "desc": "FROSTGUARD FRENCH LUXURY", "src": "carousel-refrigerator.jpg", "h_scale": 0.83},
]

def build_refrigerators():
    print("\n--- Generating 11 High-Definition Refrigerators (2000x2000 WebP) ---")
    for rf in rf_models:
        canvas = create_studio_canvas()
        src_path = os.path.join(PUB_IMG_DIR, rf["src"])
        src_img = Image.open(src_path).convert("RGBA")
        
        target_h = int(SIZE[1] * rf["h_scale"])
        ratio = target_h / src_img.height
        target_w = int(src_img.width * ratio)
        rf_resized = src_img.resize((target_w, target_h), Image.Resampling.LANCZOS)
        
        # Color finishes for individual models
        if "BLUE" in rf["desc"]:
            color_enh = ImageEnhance.Color(rf_resized)
            rf_resized = color_enh.enhance(1.4)
        elif "WINE" in rf["desc"]:
            color_enh = ImageEnhance.Color(rf_resized)
            rf_resized = color_enh.enhance(1.2)
        elif "GUNMETAL" in rf["desc"]:
            color_enh = ImageEnhance.Color(rf_resized)
            rf_resized = color_enh.enhance(0.7)
            
        x = (SIZE[0] - target_w) // 2
        y = (SIZE[1] - target_h) // 2 + 10
        canvas.paste(rf_resized, (x, y), rf_resized)
        
        badge_text = f"{rf['cap']} • {rf['desc']}"
        canvas = add_spec_badge(canvas, badge_text, color=(23, 107, 255), width=440)
        canvas = add_brand_mark(canvas, rf["code"], "FROSTGUARD")
        
        out_file = os.path.join(RF_DIR, f"{rf['file']}.webp")
        save_webp(canvas, out_file)

# ==========================================
# 5. AUDIO & SOUND (7 MODELS)
# ==========================================
audio_models = [
    # Soundbars
    {"code": "DT SB-120W", "file": "dt-sb-120w", "dir": SB_DIR, "title": "120W COMPACT SOUNDBAR", "src": "audio-soundbar.jpg", "scale": 0.75},
    {"code": "DT SB-240W", "file": "dt-sb-240w", "dir": SB_DIR, "title": "240W 2.1 CH WIRELESS SUB", "src": "carousel-soundbar.jpg", "scale": 0.85},
    {"code": "DT SB-500W", "file": "dt-sb-500w", "dir": SB_DIR, "title": "500W 5.1.2 DOLBY ATMOS", "src": "carousel-soundbar.jpg", "scale": 0.90},
    # Speakers
    {"code": "DT PS-300", "file": "dt-ps-300", "dir": SPK_DIR, "title": "300W RGB FLAME PARTY SPEAKER", "src": "audio-party-speaker.jpg", "scale": 0.75},
    {"code": "DT PS-500", "file": "dt-ps-500", "dir": SPK_DIR, "title": "500W DJ MONSTER PARTY SPEAKER", "src": "audio-party-speaker.jpg", "scale": 0.85},
    {"code": "DT TS-160", "file": "dt-ts-160", "dir": SPK_DIR, "title": "160W DUAL WOOD TOWER SPEAKERS", "src": "audio-tower-speaker.jpg", "scale": 0.78},
    {"code": "DT TS-300", "file": "dt-ts-300", "dir": SPK_DIR, "title": "300W HI-FI AUDIOPHILE TOWERS", "src": "audio-tower-speaker.jpg", "scale": 0.88},
]

def build_audio():
    print("\n--- Generating 7 High-Definition Audio & Sound Products (2000x2000 WebP) ---")
    for aud in audio_models:
        canvas = create_studio_canvas()
        src_path = os.path.join(PUB_IMG_DIR, aud["src"])
        src_img = Image.open(src_path).convert("RGBA")
        
        target_w = int(SIZE[0] * aud["scale"])
        ratio = target_w / src_img.width
        target_h = int(src_img.height * ratio)
        if target_h > int(SIZE[1] * 0.82):
            target_h = int(SIZE[1] * 0.82)
            ratio = target_h / src_img.height
            target_w = int(src_img.width * ratio)
            
        aud_resized = src_img.resize((target_w, target_h), Image.Resampling.LANCZOS)
        
        x = (SIZE[0] - target_w) // 2
        y = (SIZE[1] - target_h) // 2
        canvas.paste(aud_resized, (x, y), aud_resized)
        
        canvas = add_spec_badge(canvas, aud["title"], color=(23, 107, 255), width=450)
        canvas = add_brand_mark(canvas, aud["code"], "ACOUSTIC MASTER")
        
        out_file = os.path.join(aud["dir"], f"{aud['file']}.webp")
        save_webp(canvas, out_file)

if __name__ == '__main__':
    build_televisions()
    build_air_conditioners()
    build_washing_machines()
    build_refrigerators()
    build_audio()
    print("\n=======================================================")
    print(" ALL 51 PRODUCT IMAGES SUCCESSFULLY GENERATED AT 2000x2000 WebP!")
    print("=======================================================")
