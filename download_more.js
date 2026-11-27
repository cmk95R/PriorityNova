const fs = require('fs');
const https = require('https');
const path = require('path');

const urls = JSON.parse(fs.readFileSync('C:\\Users\\CMK-DEV\\.gemini\\antigravity\\brain\\f44ccc95-4d20-4f2b-a625-7d58d488005e\\scratch\\li_media_urls.json', 'utf8'));

const outDir = 'C:\\Users\\CMK-DEV\\Music\\Antigravity Priority\\public\\images\\nova';

urls.slice(15).forEach((imgUrl, i) => {
  const idx = i + 16;
  const ext = imgUrl.includes('png') ? '.png' : '.jpg';
  const destPath = path.join(outDir, `post_${idx}${ext}`);
  
  const file = fs.createWriteStream(destPath);
  https.get(imgUrl, (res) => {
    if (res.statusCode === 200) {
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Saved post_${idx}`);
      });
    } else {
      console.log(`Skip ${idx}: ${res.statusCode}`);
    }
  }).on('error', () => {});
});
