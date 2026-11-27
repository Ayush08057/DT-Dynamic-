import os
import numpy as np
from PIL import Image, ImageFilter

W_MOB, H_MOB = 1000, 1250
PUB_DIR = r'e:\DT Electronics\FRONTEND\public\images'
BRAIN_DIR = r'C:\Users\HP\.gemini\antigravity\brain\66cbc4fa-b4c5-4020-9f38-c5fab7a38796'

def smooth_seam(canvas, seam_y, radius=12):
    # Apply a gentle Gaussian blur specifically across the horizontal seam region
    y1 = max(0, seam_y - radius)
    y2 = min(H_MOB, seam_y + radius)
    strip = Image.fromarray(canvas[y1:y2, :, :])
    blurred = strip.filter(ImageFilter.GaussianBlur(radius=5))
    canvas[y1:y2, :, :] = np.array(blurred)

def build_all():
    # 1. AC: carousel-ac.jpg (1200x896)
    im_ac = Image.open(os.path.join(PUB_DIR, 'carousel-ac.jpg')).convert('RGB')
    crop_ac = im_ac.crop((120, 0, 1200, 896)) # width 1080
    r_w, r_h = 1000, int(896 * 1000 / 1080) # 1000x829
    res_ac = crop_ac.resize((r_w, r_h), Image.Resampling.LANCZOS)
    canvas_ac = np.zeros((H_MOB, W_MOB, 3), dtype=np.uint8)
    canvas_ac[:r_h, :, :] = np.array(res_ac)
    bot_profile = np.array(res_ac)[-25:, :, :].astype(np.float32).mean(axis=0)
    for y in range(r_h, H_MOB):
        t = (y - r_h) / (H_MOB - r_h)
        canvas_ac[y, :, :] = (bot_profile * (1.0 - 0.25 * t) + np.array([246, 248, 252]) * (0.25 * t)).clip(0, 255).astype(np.uint8)
    smooth_seam(canvas_ac, r_h, radius=15)
    Image.fromarray(canvas_ac).save(os.path.join(PUB_DIR, 'hero-slide-ac-mobile.webp'), 'WEBP', quality=95)
    print('1. AC mobile banner saved.')

    # 2. Refrigerator: carousel-refrigerator.jpg (1200x896)
    im_fr = Image.open(os.path.join(PUB_DIR, 'carousel-refrigerator.jpg')).convert('RGB')
    r_w, r_h = 1000, int(896 * 1000 / 1200) # 1000x747
    res_fr = im_fr.resize((r_w, r_h), Image.Resampling.LANCZOS)
    canvas_fr = np.zeros((H_MOB, W_MOB, 3), dtype=np.uint8)
    y_start = 110
    canvas_fr[y_start:y_start+r_h, :, :] = np.array(res_fr)
    canvas_fr[:y_start, :, :] = np.tile(np.array(res_fr)[0:1, :, :], (y_start, 1, 1))
    bot_strip = np.array(res_fr)[-40:, :, :]
    rem_h = H_MOB - (y_start + r_h)
    tiled = []
    while sum(x.shape[0] for x in tiled) < rem_h:
        tiled.append(bot_strip[::-1, :, :])
        tiled.append(bot_strip)
    canvas_fr[y_start+r_h:, :, :] = np.vstack(tiled)[:rem_h, :, :]
    Image.fromarray(canvas_fr).save(os.path.join(PUB_DIR, 'hero-slide-refrigerator-mobile.webp'), 'WEBP', quality=95)
    print('2. Refrigerator mobile banner saved.')

    # 3. Washing Machine: dt_aura_steam_care_hero_1795773751090.jpg (1376x768)
    im_wm = Image.open(os.path.join(BRAIN_DIR, 'dt_aura_steam_care_hero_1795773751090.jpg')).convert('RGB')
    crop_wm = im_wm.crop((440, 0, 1376, 768)) # width 936
    r_w, r_h = 1000, int(768 * 1000 / 936) # 1000x820
    res_wm = crop_wm.resize((r_w, r_h), Image.Resampling.LANCZOS)
    canvas_wm = np.zeros((H_MOB, W_MOB, 3), dtype=np.uint8)
    canvas_wm[:r_h, :, :] = np.array(res_wm)
    bot_strip_wm = np.array(res_wm)[-30:, :, :].astype(np.float32).mean(axis=0)
    for y in range(r_h, H_MOB):
        t = (y - r_h) / (H_MOB - r_h)
        canvas_wm[y, :, :] = (bot_strip_wm * (1.0 - 0.2 * t) + np.array([245, 248, 255]) * (0.2 * t)).clip(0, 255).astype(np.uint8)
    smooth_seam(canvas_wm, r_h, radius=15)
    Image.fromarray(canvas_wm).save(os.path.join(PUB_DIR, 'hero-slide-washing-mobile.webp'), 'WEBP', quality=95)
    print('3. Washing Machine mobile banner saved.')

    # 4. WebOS 43 inch TV: dt_aura_43_webos_qled_penthouse_hero_1795773756099.jpg (1376x768)
    im_wo = Image.open(os.path.join(BRAIN_DIR, 'dt_aura_43_webos_qled_penthouse_hero_1795773756099.jpg')).convert('RGB')
    crop_wo = im_wo.crop((440, 0, 1376, 768)) # width 936
    r_w, r_h = 1000, int(768 * 1000 / 936) # 1000x820
    res_wo = crop_wo.resize((r_w, r_h), Image.Resampling.LANCZOS)
    canvas_wo = np.zeros((H_MOB, W_MOB, 3), dtype=np.uint8)
    canvas_wo[:r_h, :, :] = np.array(res_wo)
    bot_strip_wo = np.array(res_wo)[-30:, :, :].astype(np.float32).mean(axis=0)
    for y in range(r_h, H_MOB):
        t = (y - r_h) / (H_MOB - r_h)
        canvas_wo[y, :, :] = (bot_strip_wo * (1.0 - 0.25 * t) + np.array([245, 248, 252]) * (0.25 * t)).clip(0, 255).astype(np.uint8)
    smooth_seam(canvas_wo, r_h, radius=15)
    Image.fromarray(canvas_wo).save(os.path.join(PUB_DIR, 'hero-slide-webos-mobile.webp'), 'WEBP', quality=95)
    print('4. WebOS TV mobile banner saved.')

    # 5. Flagship 65 inch TV: dt-65qgt4k-lifestyle.jpg (1376x768)
    im_tv = Image.open(os.path.join(PUB_DIR, 'dt-65qgt4k-lifestyle.jpg')).convert('RGB')
    crop_tv = im_tv.crop((200, 0, 1200, 768)) # width 1000
    res_tv = crop_tv.resize((1000, 768), Image.Resampling.LANCZOS)
    canvas_tv = np.zeros((H_MOB, W_MOB, 3), dtype=np.uint8)
    canvas_tv[:768, :, :] = np.array(res_tv)
    bot_strip_tv = np.array(res_tv)[-30:, :, :].astype(np.float32).mean(axis=0)
    for y in range(768, H_MOB):
        t = (y - 768) / (H_MOB - 768)
        canvas_tv[y, :, :] = (bot_strip_tv * (1.0 - 0.25 * t) + np.array([245, 248, 252]) * (0.25 * t)).clip(0, 255).astype(np.uint8)
    smooth_seam(canvas_tv, 768, radius=15)
    Image.fromarray(canvas_tv).save(os.path.join(PUB_DIR, 'hero-slide-tv-flagship-mobile.webp'), 'WEBP', quality=95)
    print('5. Flagship TV mobile banner saved.')

    # 6. Soundbar: carousel-soundbar.jpg (1376x768)
    im_sb = Image.open(os.path.join(PUB_DIR, 'carousel-soundbar.jpg')).convert('RGB')
    crop_sb = im_sb.crop((200, 0, 1200, 768)) # width 1000
    res_sb = crop_sb.resize((1000, 768), Image.Resampling.LANCZOS)
    canvas_sb = np.zeros((H_MOB, W_MOB, 3), dtype=np.uint8)
    canvas_sb[:768, :, :] = np.array(res_sb)
    bot_strip_sb = np.array(res_sb)[-30:, :, :].astype(np.float32).mean(axis=0)
    for y in range(768, H_MOB):
        t = (y - 768) / (H_MOB - 768)
        canvas_sb[y, :, :] = (bot_strip_sb * (1.0 - 0.25 * t) + np.array([245, 248, 252]) * (0.25 * t)).clip(0, 255).astype(np.uint8)
    smooth_seam(canvas_sb, 768, radius=15)
    Image.fromarray(canvas_sb).save(os.path.join(PUB_DIR, 'hero-slide-soundbar-mobile.webp'), 'WEBP', quality=95)
    print('6. Soundbar mobile banner saved.')

    print('\nALL 6 SEAMLESS FULL-BLEED MOBILE HERO BANNERS SUCCESSFULLY CREATED!')

if __name__ == '__main__':
    build_all()
