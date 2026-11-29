// Hand-written Spanish, without a translation service.
//
//   npm run translations:missing > new-es.json     English strings the last build could not find, as {"English": ""}
//   npm run translations:add -- new-es.json        merge {"English": "Spanish"} into the saved translations
//
// A build that meets an English string with no Spanish stops and writes
// translation-missing.json. Fill in the Spanish by hand (see
// .claude/skills/anti-slop/references/spanish.md), add it, and build again.
// Added strings also go to es-overrides.json, which marks them as reviewed and
// protects them if the machine-translation sync is ever run.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { normalize } from './locale-shared.mjs';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const read = async (file, fallback) => { try { return JSON.parse(await readFile(file, 'utf8')); } catch (error) { if (fallback !== undefined && error.code === 'ENOENT') return fallback; throw error; } };
const save = (file, data) => writeFile(file, JSON.stringify(data, null, 2) + '\n');
const [command, source] = process.argv.slice(2);

if (command === 'missing') {
  const missing = await read('translation-missing.json', []);
  if (!missing.length) console.error('No missing strings recorded. Run "npm run build" first; it writes translation-missing.json when Spanish is missing.');
  console.log(JSON.stringify(Object.fromEntries(missing.map((text) => [text, ''])), null, 2));
} else if (command === 'add' && source) {
  const pairs = await read(source);
  if (!pairs || typeof pairs !== 'object' || Array.isArray(pairs)) throw Error(`${source} must be a JSON object of {"English": "Spanish"}.`);
  const empty = Object.entries(pairs).filter(([, spanish]) => typeof spanish !== 'string' || !spanish.trim()).map(([english]) => english);
  if (empty.length) throw Error(`${empty.length} string(s) have no Spanish yet, starting with: ${empty[0].slice(0, 80)}`);
  const translations = await read('src/i18n/es.json'), overrides = await read('src/i18n/es-overrides.json', {});
  let added = 0, changed = 0;
  for (const [english, spanish] of Object.entries(pairs)) {
    const key = normalize(english), value = normalize(spanish);
    if (translations[key] === undefined) added++; else if (translations[key] !== value) changed++;
    translations[key] = value; overrides[key] = value;
  }
  // Same key order as translations:sync, so the diff stays small.
  await save('src/i18n/es.json', Object.fromEntries(Object.entries(translations).sort(([a], [b]) => a.localeCompare(b))));
  await save('src/i18n/es-overrides.json', overrides);
  console.log(`${added} added, ${changed} changed, ${Object.keys(pairs).length - added - changed} already saved. Now run "npm run build" and read the slop check.`);
} else {
  console.error('Usage:\n  node scripts/add-translations.mjs missing > new-es.json\n  node scripts/add-translations.mjs add new-es.json');
  process.exit(2);
}
