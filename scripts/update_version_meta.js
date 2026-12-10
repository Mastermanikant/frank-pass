const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const version = 'v' + pkg.version;

// Format current time in IST (UTC+5:30) as DD/MM/YYYY HH:MM IST
const now = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
const dd = String(now.getUTCDate()).padStart(2, '0');
const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
const yyyy = now.getUTCFullYear();
const hh = String(now.getUTCHours()).padStart(2, '0');
const min = String(now.getUTCMinutes()).padStart(2, '0');
const istStamp = `${dd}/${mm}/${yyyy} ${hh}:${min} IST`;

const targets = [
  path.join(root, 'public', 'en', 'about-us.html'),
  path.join(root, 'public', 'hi', 'about-us.html')
];

for (const file of targets) {
  if (!fs.existsSync(file)) continue;
  let html = fs.readFileSync(file, 'utf8');
  html = html.replace(/<span id="fp-version-num">[^<]*<\/span>/, `<span id="fp-version-num">${version}</span>`);
  html = html.replace(/<span id="fp-last-updated">[^<]*<\/span>/, `<span id="fp-last-updated">${istStamp}</span>`);
  fs.writeFileSync(file, html, 'utf8');
}

console.log(`Updated about-us.html (EN & HI): ${version} | ${istStamp}`);
