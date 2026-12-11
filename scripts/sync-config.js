const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PRICING_JSON_PATH = path.join(ROOT, 'public', 'pricing.json');
const LLMS_TXT_PATH = path.join(ROOT, 'public', 'llms.txt');
const README_PATH = path.join(ROOT, 'README.md');

function main() {
  if (!fs.existsSync(PRICING_JSON_PATH)) {
    console.error('[ERROR] Single Source of Truth missing:', PRICING_JSON_PATH);
    process.exit(1);
  }

  const pricing = JSON.parse(fs.readFileSync(PRICING_JSON_PATH, 'utf8'));
  const countries = pricing.countries || {};
  const countryCount = Object.keys(countries).length;
  const inRate = countries.IN ? countries.IN.formatted_standard_price : '₹400 INR';
  const usRate = countries.US ? countries.US.formatted_standard_price : '$25 USD';

  console.log('====================================================');
  console.log('  FrankPass Single Source of Truth Sync (pricing.json)');
  console.log('====================================================');
  console.log(`Version: ${pricing.version || 'unknown'} | Countries: ${countryCount} | IN: ${inRate} | US: ${usRate}`);

  const targets = [LLMS_TXT_PATH, README_PATH];
  let updatedCount = 0;

  for (const filePath of targets) {
    if (!fs.existsSync(filePath)) continue;
    const orig = fs.readFileSync(filePath, 'utf8');
    let next = orig
      .replace(/\b228 countries\b/gi, `${countryCount} countries`)
      .replace(/\b228 Countries\b/g, `${countryCount} Countries`);

    if (next !== orig) {
      fs.writeFileSync(filePath, next, 'utf8');
      updatedCount++;
      console.log(`[SYNCED] ${path.relative(ROOT, filePath)}`);
    } else {
      console.log(`[OK]     ${path.relative(ROOT, filePath)} already matches ${countryCount} countries.`);
    }
  }

  console.log(`\nDone. Files updated: ${updatedCount}`);
}

main();
