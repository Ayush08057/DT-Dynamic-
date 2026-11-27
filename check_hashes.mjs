import fs from 'fs';
import crypto from 'crypto';

function checkHashes(dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);
  const hashes = {};
  for (const f of files) {
    const full = dir + '/' + f;
    if (fs.statSync(full).isFile()) {
      const data = fs.readFileSync(full);
      const hash = crypto.createHash('md5').update(data).digest('hex');
      const size = fs.statSync(full).size;
      hashes[hash] = hashes[hash] || [];
      hashes[hash].push({ file: f, size });
    }
  }
  console.log('=== ' + dir + ' ===');
  let dupCount = 0;
  for (const [h, list] of Object.entries(hashes)) {
    if (list.length > 1) {
      dupCount += list.length;
      console.log('Duplicate content (' + h.substring(0,8) + ') across ' + list.length + ' files:');
      list.forEach(item => console.log('   - ' + item.file + ' (' + item.size + ' bytes)'));
    }
  }
  if (dupCount === 0) console.log('All files in ' + dir + ' have unique binary content.');
}

checkHashes('FRONTEND/public/images/air-conditioners');
checkHashes('FRONTEND/public/images/speakers');
checkHashes('FRONTEND/public/images/soundbars');
checkHashes('FRONTEND/public/images/televisions');
checkHashes('FRONTEND/public/images/washing-machines');
checkHashes('FRONTEND/public/images/refrigerators');
