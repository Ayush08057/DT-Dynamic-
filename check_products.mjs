import { seedProducts } from './BACKEND/data/seedProducts.js';
console.log('Total products:', seedProducts.length);
const imageCounts = {};
seedProducts.forEach(p => {
  const img = p.images?.primary;
  imageCounts[img] = (imageCounts[img] || 0) + 1;
});
console.log('\n--- Duplicated images count ---');
Object.entries(imageCounts).filter(([k,v]) => v > 1).forEach(([k,v]) => {
  console.log(v + ' products share: ' + k);
});

console.log('\n--- Products by category and their images ---');
seedProducts.forEach((p, idx) => {
  console.log(`[${idx+1}] Category: ${p.category} | Model: ${p.modelNumber} | Name: ${p.name.substring(0, 45)} -> Image: ${p.images?.primary}`);
});
