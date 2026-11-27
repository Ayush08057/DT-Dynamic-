const fs = require('fs');
const path = require('path');
const { seedProducts } = require('./BACKEND/data/seedProducts.js');

// Map each product model to its dedicated 2000x2000 WebP image
const imageMap = {
  // 1. Televisions (11)
  "DT 24512": "/images/televisions/dt-24512.webp",
  "DT 32512": "/images/televisions/dt-32512.webp",
  "DT 43512": "/images/televisions/dt-43512.webp",
  "DT 43GTVQFHD": "/images/televisions/dt-43gtvqfhd.webp",
  "DT 43WB4K": "/images/televisions/dt-43wb4k.webp",
  "DT 50QGT4K": "/images/televisions/dt-50qgt4k.webp",
  "DT 55QGT4K": "/images/televisions/dt-55qgt4k.webp",
  "DT 65QGT4K": "/images/televisions/dt-65qgt4k.webp",
  "DT 75QGT4K": "/images/televisions/dt-75qgt4k.webp",
  "DT 86QGT4K": "/images/televisions/dt-86qgt4k.webp",
  "DT 100QGT4K": "/images/televisions/dt-100qgt4k.webp",

  // 2. Air Conditioners (6)
  "DT AC-103S": "/images/air-conditioners/dt-ac-103s.webp",
  "DT AC-105S": "/images/air-conditioners/dt-ac-105s.webp",
  "DT AC-153S": "/images/air-conditioners/dt-ac-153s.webp",
  "DT AC-155S": "/images/air-conditioners/dt-ac-155s.webp",
  "DT AC-203S": "/images/air-conditioners/dt-ac-203s.webp",
  "DT AC-205S": "/images/air-conditioners/dt-ac-205s.webp",

  // 3. Washing Machines - Fully Automatic (8)
  "DT WM-FA75": "/images/washing-machines/dt-wm-fa75.webp",
  "DT WM-FA80": "/images/washing-machines/dt-wm-fa80.webp",
  "DT WM-FA85": "/images/washing-machines/dt-wm-fa85.webp",
  "DT WM-FA90": "/images/washing-machines/dt-wm-fa90.webp",
  "DT WM-FA100": "/images/washing-machines/dt-wm-fa100.webp",
  "DT WM-FA105": "/images/washing-machines/dt-wm-fa105.webp",
  "DT WM-FA120": "/images/washing-machines/dt-wm-fa120.webp",
  "DT WM-FA125": "/images/washing-machines/dt-wm-fa125.webp",

  // 3b. Washing Machines - Semi Automatic (8)
  "DT WM-SA75": "/images/washing-machines/dt-wm-sa75.webp",
  "DT WM-SA80": "/images/washing-machines/dt-wm-sa80.webp",
  "DT WM-SA85": "/images/washing-machines/dt-wm-sa85.webp",
  "DT WM-SA90": "/images/washing-machines/dt-wm-sa90.webp",
  "DT WM-SA100": "/images/washing-machines/dt-wm-sa100.webp",
  "DT WM-SA105": "/images/washing-machines/dt-wm-sa105.webp",
  "DT WM-SA120": "/images/washing-machines/dt-wm-sa120.webp",
  "DT WM-SA125": "/images/washing-machines/dt-wm-sa125.webp",

  // 4. Refrigerators (11)
  "DT RF-MB48": "/images/refrigerators/dt-rf-mb48.webp",
  "DT RF-MB50": "/images/refrigerators/dt-rf-mb50.webp",
  "DT RF-CD92": "/images/refrigerators/dt-rf-cd92.webp",
  "DT RF-DC100": "/images/refrigerators/dt-rf-dc100.webp",
  "DT RF-DC165": "/images/refrigerators/dt-rf-dc165.webp",
  "DT RF-DC170": "/images/refrigerators/dt-rf-dc170.webp",
  "DT RF-DC180": "/images/refrigerators/dt-rf-dc180.webp",
  "DT RF-DC188": "/images/refrigerators/dt-rf-dc188.webp",
  "DT RF-DC190": "/images/refrigerators/dt-rf-dc190.webp",
  "DT RF-FF215": "/images/refrigerators/dt-rf-ff215.webp",
  "DT RF-FF230": "/images/refrigerators/dt-rf-ff230.webp",

  // 5. Audio & Sound (7)
  "DT SB-120W": "/images/soundbars/dt-sb-120w.webp",
  "DT SB-240W": "/images/soundbars/dt-sb-240w.webp",
  "DT SB-500W": "/images/soundbars/dt-sb-500w.webp",
  "DT PS-300": "/images/speakers/dt-ps-300.webp",
  "DT PS-500": "/images/speakers/dt-ps-500.webp",
  "DT TS-160": "/images/speakers/dt-ts-160.webp",
  "DT TS-300": "/images/speakers/dt-ts-300.webp"
};

// 1. Build JSON mapping array
const productMappings = seedProducts.map(p => {
  const primaryImg = imageMap[p.modelNumber] || p.images?.primary;
  return {
    id: p._id,
    sku: p.modelNumber.replace(/\s+/g, '-').toUpperCase(),
    modelNumber: p.modelNumber,
    name: p.name,
    category: p.category,
    image: primaryImg,
    resolution: "2000x2000",
    format: "webp",
    aspectRatio: "1:1"
  };
});

fs.writeFileSync(
  path.join(__dirname, 'FRONTEND', 'public', 'product-image-mapping.json'),
  JSON.stringify(productMappings, null, 2)
);
fs.writeFileSync(
  path.join(__dirname, 'BACKEND', 'data', 'productImageMapping.json'),
  JSON.stringify(productMappings, null, 2)
);

console.log(`Generated mapping for ${productMappings.length} products.`);

// 2. Update seedProducts.js with the unique images
const updatedProducts = seedProducts.map(p => {
  const primaryImg = imageMap[p.modelNumber];
  if (!primaryImg) {
    console.warn("Missing unique image mapping for:", p.modelNumber);
    return p;
  }
  return {
    ...p,
    images: {
      primary: primaryImg,
      front: primaryImg,
      lifestyle: p.images?.lifestyle || primaryImg,
      side: p.images?.side || primaryImg,
      back: p.images?.back || primaryImg
    }
  };
});

const fileContent = `// DT Dynamic Televisions – Complete Aura Series Catalog
// 51 Production Models (11 TVs, 6 ACs, 16 Washers, 11 Refrigerators, 7 Audio)
// Every individual model has a unique 2000x2000 WebP product image with 1:1 aspect ratio.

export const seedCategories = [
  { id: 'cat-tv', name: 'Televisions', slug: 'televisions', count: 11, image: '/images/televisions/dt-65qgt4k.webp' },
  { id: 'cat-ac', name: 'Air Conditioners', slug: 'air-conditioners', count: 6, image: '/images/air-conditioners/dt-ac-155s.webp' },
  { id: 'cat-washing', name: 'Washing Machines', slug: 'washing-machines', count: 16, image: '/images/washing-machines/dt-wm-fa105.webp' },
  { id: 'cat-refrigerator', name: 'Refrigerators', slug: 'refrigerators', count: 11, image: '/images/refrigerators/dt-rf-ff230.webp' },
  { id: 'cat-audio', name: 'Audio & Sound', slug: 'audio', count: 7, image: '/images/soundbars/dt-sb-240w.webp' }
];

export const seedProducts = ${JSON.stringify(updatedProducts, null, 2)};
`;

fs.writeFileSync(path.join(__dirname, 'BACKEND', 'data', 'seedProducts.js'), fileContent);
console.log("Updated BACKEND/data/seedProducts.js with 51 unique image mappings!");
