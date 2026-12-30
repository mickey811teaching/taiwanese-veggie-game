const fs = require('fs');
const path = require('path');

const projDir = __dirname;
const template = fs.readFileSync(path.join(projDir, 'app_template.html'), 'utf8');
const vocab = JSON.parse(fs.readFileSync(path.join(projDir, 'vocabulary.json'), 'utf8').trim());

const images = {};
for (const v of vocab) {
  const num = String(v.id).padStart(2, '0');
  const imgPath = path.join(projDir, 'images', `veg_${num}.png`);
  if (!fs.existsSync(imgPath)) {
    throw new Error(`Missing image: ${imgPath}`);
  }
  const b64 = fs.readFileSync(imgPath).toString('base64');
  images[String(v.id)] = `data:image/png;base64,${b64}`;
}

const outHtml = template
  .replace('/*__VOCAB_JSON__*/[]', JSON.stringify(vocab))
  .replace('/*__VEG_IMAGES_JSON__*/{}', JSON.stringify(images));

const outFile = path.join(projDir, '台語蔬菜配對遊戲.html');
fs.writeFileSync(outFile, outHtml, 'utf8');
const sizeKB = (fs.statSync(outFile).size / 1024).toFixed(1);
console.log(`Built standalone file: ${outFile} (${sizeKB} KB)`);
