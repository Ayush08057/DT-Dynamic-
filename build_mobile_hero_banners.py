import os
import sys
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PUB_IMG_DIR = os.path.join(BASE_DIR, 'FRONTEND', 'public', 'images')
ARTIFACT_DIR = r'C:\Users\HP\.gemini\antigravity\brain\66cbc4fa-b4c5-4020-9f38-c5fab7a38796'

W_MOB, H_MOB = 1000, 1250
DAYLIGHT_TONE = np.array([242, 246, 255], dtype=np.float32) # Soft luxury daylight

def create_mobile_banner(src_path, out_filename, crop_box, target_product_width=920, target_y=60, lift_shadows=False):
    if not os.path.exists(src_path):
        print(f"Error: {src_path} not found!")
        return None
        
    img = Image.open(src_path).convert('RGB')
    
    if lift_shadows:
        arr = np.array(img, dtype=np.float32)
        norm = arr / 255.0
        boosted = np.power(norm, 0.68) * 255.0
        lifted = (0.75 * boosted + 0.25 * arr).clip(0, 255).astype(np.uint8)
        img = Image.fromarray(lifted)
        enh = ImageEnhance.Color(img)
        img = enh.enhance(1.20)
        bright = ImageEnhance.Brightness(img)
        img = bright.enhance(1.12)
        
    # Crop the product region
    cropped = img.crop(crop_box)
    
    # Scale so it fits nicely in the upper portion of the 1000x1250 portrait canvas
    scale = min(target_product_width / cropped.width, 700 / cropped.height)
    new_w = int(cropped.width * scale)
    new_h = int(cropped.height * scale)
    resized = cropped.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Position product horizontally centered in the upper portion
    x_pos = (W_MOB - new_w) // 2
    y_pos = target_y
    
    # Analyze background colors from edges of the cropped product
    res_arr = np.array(resized, dtype=np.float32)
    top_color = np.mean(res_arr[:20, :, :], axis=(0, 1))
    bottom_color = np.mean(res_arr[-20:, :, :], axis=(0, 1))
    
    # Create canvas
    canvas_arr = np.zeros((H_MOB, W_MOB, 3), dtype=np.float32)
    
    # Vertical gradient from top daylight to bottom_color and back to soft luxury daylight at bottom
    for y in range(H_MOB):
        if y < y_pos + 40:
            t = y / max(1, y_pos + 40)
            canvas_arr[y, :, :] = DAYLIGHT_TONE * (1.0 - t) + top_color * t
        elif y < y_pos + new_h:
            t = (y - y_pos) / max(1, new_h)
            canvas_arr[y, :, :] = top_color * (1.0 - t) + bottom_color * t
        else:
            t = min(1.0, (y - (y_pos + new_h)) / 300.0)
            canvas_arr[y, :, :] = bottom_color * (1.0 - t) + DAYLIGHT_TONE * t
            
    canvas = Image.fromarray(canvas_arr.clip(0, 255).astype(np.uint8))
    
    # Feather edges of resized image so it blends seamlessly into canvas
    mask = Image.new('L', (new_w, new_h), 255)
    mask_arr = np.ones((new_h, new_w), dtype=np.float32) * 255.0
    fade = 25
    for i in range(fade):
        t = i / fade
        mask_arr[i, :] = np.minimum(mask_arr[i, :], 255.0 * t)
        mask_arr[-i-1, :] = np.minimum(mask_arr[-i-1, :], 255.0 * t)
        mask_arr[:, i] = np.minimum(mask_arr[:, i], 255.0 * t)
        mask_arr[:, -i-1] = np.minimum(mask_arr[:, -i-1], 255.0 * t)
    mask = Image.fromarray(mask_arr.astype(np.uint8))
    
    canvas.paste(resized, (x_pos, y_pos), mask)
    
    # Save optimized WebP
    out_path = os.path.join(PUB_IMG_DIR, out_filename)
    canvas.save(out_path, 'WEBP', quality=95, method=6)
    kb = os.path.getsize(out_path) // 1024
    print(f"MOBILE BANNER CREATED: {out_filename} -> {W_MOB}x{H_MOB}, {kb} KB")
    return out_path

def main():
    print("================================================================")
    print("  BUILDING 6 DEDICATED MOBILE HERO BANNERS (1000x1250 UNCROPPED)  ")
    print("================================================================")
    
    # 1. Soundbar (shows full soundbar, subwoofer, glowing rings, TV)
    create_mobile_banner(
        src_path=os.path.join(PUB_IMG_DIR, 'carousel-soundbar.jpg'),
        out_filename='hero-slide-soundbar-mobile.webp',
        crop_box=(460, 140, 1376, 768),
        target_product_width=940,
        target_y=50,
        lift_shadows=False
    )
    
    # 2. Flagship 65" QLED TV (shows full 65" TV, stand, console, living room)
    create_mobile_banner(
        src_path=os.path.join(PUB_IMG_DIR, 'dt-65qgt4k-lifestyle.jpg'),
        out_filename='hero-slide-tv-flagship-mobile.webp',
        crop_box=(540, 60, 1376, 768),
        target_product_width=920,
        target_y=40,
        lift_shadows=True
    )
    
    # 3. Arctic Inverter AC (shows full AC unit, 5-star label, airflow, wall)
    create_mobile_banner(
        src_path=os.path.join(PUB_IMG_DIR, 'carousel-ac.jpg'),
        out_filename='hero-slide-ac-mobile.webp',
        crop_box=(480, 80, 1200, 800),
        target_product_width=920,
        target_y=50,
        lift_shadows=False
    )
    
    # 4. Steam Care Washer (shows complete washing machine from top panel to feet)
    washer_src = os.path.join(ARTIFACT_DIR, 'dt_aura_steam_care_hero_1795773751090.jpg')
    if not os.path.exists(washer_src):
        washer_src = os.path.join(PUB_IMG_DIR, 'carousel-washing-machine.jpg')
    create_mobile_banner(
        src_path=washer_src,
        out_filename='hero-slide-washing-mobile.webp',
        crop_box=(720, 60, 1376, 768),
        target_product_width=720,
        target_y=30,
        lift_shadows=False
    )
    
    # 5. FrostGuard Refrigerator (shows complete open refrigerator with fruits/wine)
    create_mobile_banner(
        src_path=os.path.join(PUB_IMG_DIR, 'carousel-refrigerator.jpg'),
        out_filename='hero-slide-refrigerator-mobile.webp',
        crop_box=(480, 40, 1200, 896),
        target_product_width=760,
        target_y=25,
        lift_shadows=True
    )
    
    # 6. WebOS 4K QLED TV (shows complete 43" TV, alpine wallpaper, oak wall)
    webos_src = os.path.join(ARTIFACT_DIR, 'dt_aura_43_webos_qled_penthouse_hero_1795773756099.jpg')
    if not os.path.exists(webos_src):
        webos_src = os.path.join(PUB_IMG_DIR, 'dt-43wb4k.jpg')
    create_mobile_banner(
        src_path=webos_src,
        out_filename='hero-slide-webos-mobile.webp',
        crop_box=(700, 80, 1376, 768),
        target_product_width=900,
        target_y=40,
        lift_shadows=False
    )
    
    print("\n================================================================")
    print(" ALL 6 MOBILE HERO BANNERS SUCCESSFULLY GENERATED! ")
    print("================================================================")

if __name__ == '__main__':
    main()
