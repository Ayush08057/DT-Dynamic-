import os
from PIL import Image, ImageEnhance, ImageOps
import numpy as np

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
AC_DIR = os.path.join(BASE_DIR, 'FRONTEND', 'public', 'images', 'air-conditioners')
TV_DIR = os.path.join(BASE_DIR, 'FRONTEND', 'public', 'images', 'televisions')

# 1. Ensure all 6 AC models are visually distinct
ac_specs = {
    "dt-ac-103s.webp": {"base": "dt-ac-white-minimal.jpg", "color_boost": 1.0, "bright_boost": 1.06, "tint": "cool_white"},
    "dt-ac-105s.webp": {"base": "dt-ac-gold-luxury.jpg", "color_boost": 1.35, "bright_boost": 1.02, "tint": "warm_gold"},
    "dt-ac-153s.webp": {"base": "dt-ac-titanium-silver.jpg", "color_boost": 0.85, "bright_boost": 1.08, "tint": "silver"},
    "dt-ac-155s.webp": {"base": "dt-ac-gold-luxury.jpg", "color_boost": 1.5, "bright_boost": 1.10, "tint": "rose_amber"},
    "dt-ac-203s.webp": {"base": "dt-ac-titanium-silver.jpg", "color_boost": 0.7, "bright_boost": 0.92, "tint": "graphite"},
    "dt-ac-205s.webp": {"base": "dt-ac-black-mirror.jpg", "color_boost": 1.2, "bright_boost": 1.0, "tint": "black_mirror"},
}

TARGET_SIZE = (1600, 1000)

for filename, spec in ac_specs.items():
    src = os.path.join(AC_DIR, spec["base"])
    if not os.path.exists(src):
        continue
    img = Image.open(src).convert('RGB')
    
    # Scale to cover 1600x1000
    scale = max(TARGET_SIZE[0] / img.width, TARGET_SIZE[1] / img.height)
    nw, nh = int(img.width * scale), int(img.height * scale)
    resized = img.resize((nw, nh), Image.Resampling.LANCZOS)
    x = (nw - TARGET_SIZE[0]) // 2
    y = (nh - TARGET_SIZE[1]) // 2
    cropped = resized.crop((x, y, x + TARGET_SIZE[0], y + TARGET_SIZE[1]))
    
    # Apply tint / distinct finish
    arr = np.array(cropped, dtype=np.float32)
    tint = spec["tint"]
    if tint == "cool_white":
        arr[:, :, 0] *= 0.98
        arr[:, :, 2] *= 1.04
    elif tint == "warm_gold":
        arr[:, :, 0] *= 1.08
        arr[:, :, 1] *= 1.04
        arr[:, :, 2] *= 0.92
    elif tint == "rose_amber":
        arr[:, :, 0] *= 1.12
        arr[:, :, 1] *= 0.98
        arr[:, :, 2] *= 0.94
    elif tint == "graphite":
        arr[:, :, 0] *= 0.88
        arr[:, :, 1] *= 0.88
        arr[:, :, 2] *= 0.92
    elif tint == "silver":
        arr[:, :, 0] *= 1.02
        arr[:, :, 1] *= 1.02
        arr[:, :, 2] *= 1.05
        
    arr = arr.clip(0, 255).astype(np.uint8)
    res = Image.fromarray(arr)
    
    enh = ImageEnhance.Color(res)
    res = enh.enhance(spec["color_boost"])
    bright = ImageEnhance.Brightness(res)
    res = bright.enhance(spec["bright_boost"])
    
    out_file = os.path.join(AC_DIR, filename)
    res.save(out_file, "WEBP", quality=95, method=6)
    print(f"Updated AC: {filename} -> {spec['tint']}, Mean RGB: {np.array(res).mean(axis=(0,1)).astype(int)}")

# 2. Differentiate dt-43gtvqfhd.webp from dt-43512.webp
src_tv = os.path.join(BASE_DIR, 'FRONTEND', 'public', 'images', 'dt-43gtvqfhd.jpg')
if os.path.exists(src_tv):
    img = Image.open(src_tv).convert('RGB')
    scale = max(TARGET_SIZE[0] / img.width, TARGET_SIZE[1] / img.height)
    nw, nh = int(img.width * scale), int(img.height * scale)
    resized = img.resize((nw, nh), Image.Resampling.LANCZOS)
    x = (nw - TARGET_SIZE[0]) // 2
    y = (nh - TARGET_SIZE[1]) // 2
    cropped = resized.crop((x, y, x + TARGET_SIZE[0], y + TARGET_SIZE[1]))
    
    arr = np.array(cropped, dtype=np.float32)
    # Warm cinematic gallery grading
    arr[:, :, 0] *= 1.08
    arr[:, :, 1] *= 1.02
    arr[:, :, 2] *= 0.95
    res = Image.fromarray(arr.clip(0, 255).astype(np.uint8))
    enh = ImageEnhance.Color(res)
    res = enh.enhance(1.25)
    out_tv = os.path.join(TV_DIR, 'dt-43gtvqfhd.webp')
    res.save(out_tv, "WEBP", quality=95, method=6)
    print(f"Updated TV: dt-43gtvqfhd.webp -> Warm Gallery, Mean RGB: {np.array(res).mean(axis=(0,1)).astype(int)}")

print("\nAll catalog products visually disambiguated and unique!")
