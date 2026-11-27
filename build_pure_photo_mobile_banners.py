import os
from PIL import Image

W_MOB, H_MOB = 1000, 1250
PUB_DIR = r'e:\DT Electronics\FRONTEND\public\images'
BRAIN_DIR = r'C:\Users\HP\.gemini\antigravity\brain\66cbc4fa-b4c5-4020-9f38-c5fab7a38796'

def process_pure_photo(src_path, out_filename, crop_x_center):
    im = Image.open(src_path).convert('RGB')
    scale = H_MOB / im.height
    new_w = int(im.width * scale)
    scaled = im.resize((new_w, H_MOB), Image.Resampling.LANCZOS)
    
    # Calculate crop box of size 1000x1250
    scaled_center_x = int(crop_x_center * scale)
    x1 = scaled_center_x - (W_MOB // 2)
    # Clamp bounds
    if x1 < 0:
        x1 = 0
    if x1 + W_MOB > new_w:
        x1 = new_w - W_MOB
    x2 = x1 + W_MOB
    
    cropped = scaled.crop((x1, 0, x2, H_MOB))
    out_path = os.path.join(PUB_DIR, out_filename)
    cropped.save(out_path, 'WEBP', quality=96)
    print(f'PURE PHOTO GENERATED: {out_filename} -> {cropped.size} from x={x1}..{x2}')
    return out_path

def main():
    print('Generating 6 100% Pure Photo Mobile Banners (No Cutouts, No Feathering)...')
    
    # 1. AC: carousel-ac.jpg (1200x896)
    # AC center in 1200x896 is around x=670
    process_pure_photo(
        src_path=os.path.join(PUB_DIR, 'carousel-ac.jpg'),
        out_filename='hero-slide-ac-mobile.webp',
        crop_x_center=660
    )
    
    # 2. Refrigerator: carousel-refrigerator.jpg (1200x896)
    # Fridge center is x=600
    process_pure_photo(
        src_path=os.path.join(PUB_DIR, 'carousel-refrigerator.jpg'),
        out_filename='hero-slide-refrigerator-mobile.webp',
        crop_x_center=600
    )
    
    # 3. Washing Machine: dt_aura_steam_care_hero_1795773751090.jpg (1376x768)
    # Washing machine center is around x=1020
    process_pure_photo(
        src_path=os.path.join(BRAIN_DIR, 'dt_aura_steam_care_hero_1795773751090.jpg'),
        out_filename='hero-slide-washing-mobile.webp',
        crop_x_center=1010
    )
    
    # 4. WebOS 43 inch TV: dt_aura_43_webos_qled_penthouse_hero_1795773756099.jpg (1376x768)
    # TV center is around x=1120
    process_pure_photo(
        src_path=os.path.join(BRAIN_DIR, 'dt_aura_43_webos_qled_penthouse_hero_1795773756099.jpg'),
        out_filename='hero-slide-webos-mobile.webp',
        crop_x_center=1100
    )
    
    # 5. Flagship 65 inch TV: dt-65qgt4k-lifestyle.jpg (1376x768)
    # TV center is x=688
    process_pure_photo(
        src_path=os.path.join(PUB_DIR, 'dt-65qgt4k-lifestyle.jpg'),
        out_filename='hero-slide-tv-flagship-mobile.webp',
        crop_x_center=688
    )
    
    # 6. Soundbar: carousel-soundbar.jpg (1376x768)
    # Soundbar center is x=688
    process_pure_photo(
        src_path=os.path.join(PUB_DIR, 'carousel-soundbar.jpg'),
        out_filename='hero-slide-soundbar-mobile.webp',
        crop_x_center=688
    )

    print('ALL 6 PURE PHOTO MOBILE BANNERS SUCCESSFULLY SAVED!')

if __name__ == '__main__':
    main()
