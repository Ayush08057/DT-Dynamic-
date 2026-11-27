import os
import sys
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PUB_IMG_DIR = os.path.join(BASE_DIR, 'FRONTEND', 'public', 'images')
ARTIFACT_DIR = r'C:\Users\HP\.gemini\antigravity\brain\66cbc4fa-b4c5-4020-9f38-c5fab7a38796'

W, H = 2400, 1000
DAYLIGHT_TONE = np.array([242, 246, 255], dtype=np.float32) # Soft ice-blue luxury daylight #F2F6FF

def build_panoramic_slide(src_path, out_filename, scale_factor=1.0, lift_shadows=False, custom_bg=None, fade_width=320):
    if not os.path.exists(src_path):
        print(f"Error: {src_path} not found!")
        return None
        
    img = Image.open(src_path).convert('RGB')
    
    if lift_shadows:
        # Tone mapping: Lift dark shadows while preserving highlights
        arr = np.array(img, dtype=np.float32)
        norm = arr / 255.0
        # Gentle gamma curve: boost midtones and shadows
        boosted = np.power(norm, 0.68) * 255.0
        # Blend with original
        lifted = (0.75 * boosted + 0.25 * arr).clip(0, 255).astype(np.uint8)
        img = Image.fromarray(lifted)
        # Enhance color vibrancy
        enh = ImageEnhance.Color(img)
        img = enh.enhance(1.20)
        # Enhance brightness
        bright = ImageEnhance.Brightness(img)
        img = bright.enhance(1.12)
        
    # Scale image to match height H * scale_factor
    target_h = int(H * scale_factor)
    scale = target_h / img.height
    new_w = int(img.width * scale)
    new_h = target_h
    resized = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Calculate position on right side of the 2400x1000 canvas
    # Keep the product comfortably placed between 40% and 100% of canvas width
    x_pos = max(W - new_w, int(W * 0.32))
    y_pos = (H - new_h) // 2
    
    # Analyze the left edge colors of the resized product image
    crop_w = min(120, new_w)
    left_strip = resized.crop((0, 0, crop_w, new_h))
    left_strip_arr = np.array(left_strip, dtype=np.float32)
    # Column-wise average along Y
    edge_profile = np.mean(left_strip_arr[:, :25, :], axis=(0, 1))
    
    # Generate background: smooth gradient from DAYLIGHT_TONE on the far left to edge_profile at x_pos
    bg_canvas = np.zeros((H, W, 3), dtype=np.float32)
    transition_end = min(W, x_pos + 120)
    for x in range(W):
        if x < transition_end:
            t = (x / max(1, transition_end)) ** 1.2
            bg_canvas[:, x, :] = DAYLIGHT_TONE * (1.0 - t) + edge_profile * t
        else:
            bg_canvas[:, x, :] = edge_profile
            
    # Add subtle vertical room shading (slightly brighter near top daylight, soft floor reflection near bottom)
    y_grad = np.linspace(1.04, 0.96, H).reshape((H, 1, 1))
    bg_canvas = (bg_canvas * y_grad).clip(0, 255).astype(np.uint8)
    canvas = Image.fromarray(bg_canvas)
    
    # Create smooth curved feather mask for the resized image's left boundary
    actual_fade = min(fade_width, new_w // 2)
    mask_arr = np.ones((new_h, new_w), dtype=np.float32) * 255.0
    for i in range(actual_fade):
        # Smooth hermite cubic s-curve for invisible feathering
        t = i / actual_fade
        smooth_t = t * t * (3.0 - 2.0 * t)
        mask_arr[:, i] = 255.0 * smooth_t
    mask = Image.fromarray(mask_arr.astype(np.uint8))
    
    # Composite resized image over the panoramic daylight background
    canvas.paste(resized, (x_pos, y_pos), mask)
    
    # Save optimized WebP
    out_path = os.path.join(PUB_IMG_DIR, out_filename)
    canvas.save(out_path, 'WEBP', quality=95, method=6)
    kb = os.path.getsize(out_path) // 1024
    mean_b = np.array(canvas).mean()
    print(f"SUCCESS: {out_filename} -> ({W}x{H}), {kb} KB, Mean Brightness: {mean_b:.1f}")
    return out_path

def main():
    print("================================================================")
    print("  BUILDING 6 MASTER PANORAMIC DAYLIGHT LUXURY HERO BANNERS (2400x1000)  ")
    print("================================================================")
    
    # Slide 1: Soundbar & Subwoofer Showroom
    build_panoramic_slide(
        src_path=os.path.join(PUB_IMG_DIR, 'carousel-soundbar.jpg'),
        out_filename='hero-slide-soundbar-panoramic.webp',
        scale_factor=1.02,
        lift_shadows=False,
        fade_width=350
    )
    
    # Slide 2: Flagship 65" QLED TV Penthouse Living Room
    build_panoramic_slide(
        src_path=os.path.join(PUB_IMG_DIR, 'dt-65qgt4k-lifestyle.jpg'),
        out_filename='hero-slide-tv-flagship-panoramic.webp',
        scale_factor=1.02,
        lift_shadows=True,
        fade_width=380
    )
    
    # Slide 3: Arctic Inverter Split AC Master Suite
    build_panoramic_slide(
        src_path=os.path.join(PUB_IMG_DIR, 'carousel-ac.jpg'),
        out_filename='hero-slide-ac-panoramic.webp',
        scale_factor=1.02,
        lift_shadows=False,
        fade_width=320
    )
    
    # Slide 4: Steam Care Washing Machine (Newly Generated Daylight Luxury Laundry Showroom)
    washer_src = os.path.join(ARTIFACT_DIR, 'dt_aura_steam_care_hero_1795773751090.jpg')
    if not os.path.exists(washer_src):
        washer_src = os.path.join(PUB_IMG_DIR, 'carousel-washing-machine.jpg')
    build_panoramic_slide(
        src_path=washer_src,
        out_filename='hero-slide-washing-panoramic.webp',
        scale_factor=1.02,
        lift_shadows=False,
        fade_width=360
    )
    
    # Slide 5: FrostGuard Refrigerator (Lifted daylight open kitchen)
    build_panoramic_slide(
        src_path=os.path.join(PUB_IMG_DIR, 'carousel-refrigerator.jpg'),
        out_filename='hero-slide-refrigerator-panoramic.webp',
        scale_factor=1.04,
        lift_shadows=True,
        fade_width=400
    )
    
    # Slide 6: WebOS 4K QLED TV (Newly Generated Daylight Penthouse Living Suite)
    webos_src = os.path.join(ARTIFACT_DIR, 'dt_aura_43_webos_qled_penthouse_hero_1795773756099.jpg')
    if not os.path.exists(webos_src):
        webos_src = os.path.join(PUB_IMG_DIR, 'dt-43wb4k.jpg')
    build_panoramic_slide(
        src_path=webos_src,
        out_filename='hero-slide-webos-panoramic.webp',
        scale_factor=1.02,
        lift_shadows=False,
        fade_width=350
    )
    
    print("\n================================================================")
    print(" ALL 6 MASTER PANORAMIC DAYLIGHT HERO BANNERS READY!")
    print("================================================================")

if __name__ == '__main__':
    main()
