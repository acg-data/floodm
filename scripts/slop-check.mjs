// Anti-slop check for the built site (dist/). Run after a build:
//
//   npm run slop                      summary, exit 1 on any failure
//   npm run slop -- --verbose         list every debt finding and the shared boilerplate
//   npm run slop -- --rule=em-dash    only one rule (implies --verbose)
//   npm run slop -- --update-baseline record today's debt as the new ceiling
//
// What it reads: every built English page for wording and structure, the saved
// Spanish strings (src/i18n/es.json) that the current build uses, and the
// Spanish search descriptions (src/i18n/es-meta-descriptions.json).
// Rules live in slop-rules.mjs; the reasoning is in .claude/skills/anti-slop/.
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'cheerio';
import { englishPages, collectStrings, normalize } from './locale-shared.mjs';
import {
  rules, spanishGlossary, spanishRegister, spanishKeep, allow, isContentPage, thinExempt,
  THIN_UNIQUE_WORDS, THIN_TOLERANCE, BOILERPLATE_MIN_WORDS, BOILERPLATE_MIN_PAGES,
} from './slop-rules.mjs';

const repo = fileURLToPath(new URL('../', import.meta.url));
process.chdir(repo);
const flag = (name) => process.argv.includes(`--${name}`);
const option = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=').slice(1).join('=');
const onlyRule = option('rule');
const verbose = flag('verbose') || Boolean(onlyRule);
const baselineFile = join(repo, 'scripts/slop-baseline.json');

// ── Text extraction ────────────────────────────────────────────────────────
// A "block" is the text a reader takes in as one unit: a paragraph, heading,
// list item or button, or a run of inline text sitting directly in a layout box.
const SKIP = new Set(['script', 'style', 'svg', 'noscript', 'template', 'iframe', 'select', 'textarea']);
const INLINE = new Set(['a', 'span', 'strong', 'b', 'em', 'i', 'small', 'abbr', 'cite', 'sup', 'sub', 'u', 'mark', 'time', 'q', 's', 'br', 'wbr', 'bdi', 'kbd', 'var', 'code', 'img', 'input']);
const isElement = (n) => n.type === 'tag';
const hidden = (n) => n.attribs?.['aria-hidden'] === 'true';
const skipped = (n) => !isElement(n) || SKIP.has(n.name) || hidden(n);

// Join text across element boundaries the way a reader sees it: a heading split
// by <br> or <span> is separate words, but a link followed by "." is not.
const glue = (parts) => parts.reduce((out, part) => {
  if (!part) return out;
  if (!out) return part;
  const gap = !/\s$/.test(out) && !/^\s/.test(part) && !/^[.,;:!?)\]’”%]/.test(part) && !/[(\[“‘¿¡]$/.test(out);
  return out + (gap ? ' ' : '') + part;
}, '');
function textOf(node) {
  if (node.type === 'text') return node.data;
  if (node.name === 'br') return ' ';
  if (skipped(node)) return '';
  return glue((node.children || []).map(textOf));
}
const hasBlockChild = (node) => (node.children || []).some((k) => isElement(k) && !skipped(k) && (!INLINE.has(k.name) || hasBlockChild(k)));

function blocksOf(root) {
  const out = [];
  const push = (text, node) => {
    const value = normalize(text);
    if (!/\p{L}/u.test(value)) return;
    let verbatim = false;
    for (let n = node; n; n = n.parent) if (n.name === 'blockquote' || n.attribs?.['data-verbatim'] !== undefined) verbatim = true;
    out.push({ text: value, verbatim });
  };
  const visit = (node) => {
    if (skipped(node)) return;
    if (!hasBlockChild(node)) return push(textOf(node), node);
    let run = [];
    const flush = () => { if (run.length) push(glue(run), node); run = []; };
    for (const kid of node.children || []) {
      if (kid.type === 'text') run.push(kid.data);
      else if (skipped(kid)) continue;
      else if (INLINE.has(kid.name) && !hasBlockChild(kid)) run.push(textOf(kid));
      else { flush(); visit(kid); }
    }
    flush();
  };
  if (root) visit(root);
  return out;
}

const words = (text) => text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

// ── Read the build ─────────────────────────────────────────────────────────
let files;
try { files = (await englishPages(join(repo, 'dist'))).filter((p) => !p.path.endsWith('.html')); }
catch { console.error('No build found. Run "npm run build" (or "npx astro build") first.'); process.exit(2); }
if (!files.length) { console.error('dist/ has no pages. Run a build first.'); process.exit(2); }

const pages = [];
for (const { file, path } of files) {
  const $ = load(await readFile(file, 'utf8'));
  const head = [
    { text: normalize($('head > title').text()), verbatim: false, where: 'search title' },
    { text: normalize($('meta[name=description]').attr('content') || ''), verbatim: false, where: 'search description' },
  ].filter((b) => b.text);
  const alts = $('img[alt]').map((_, el) => normalize($(el).attr('alt'))).get().filter(Boolean).map((text) => ({ text, verbatim: false, where: 'image description' }));
  const all = [...blocksOf($('body')[0]), ...alts];
  // Main content only, for the uniqueness measure: no forms, dialogs or menus.
  const $main = load($.html($('main')));
  $main('form, dialog, nav, .estimate-panel, .lp-form-panel, .crumbs').remove();
  const own = normalize($('.crumbs li').last().text());
  pages.push({ path, head, all, main: blocksOf($main('main')[0]), own });
}

// One entry per distinct block of text, with the pages it appears on.
const seen = new Map();
// A page's own name (its last breadcrumb) is masked when grouping, so a templated
// line such as "Do you serve Katy?" / "Do you serve Bellaire?" is reported once.
const mask = (text, own) => (own.length > 2 ? text.split(new RegExp(own.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')).join('⟨name⟩') : text);
for (const page of pages) {
  for (const block of [...page.head, ...page.all]) {
    const entry = seen.get(block.text) || { text: block.text, key: mask(block.text, page.own), verbatim: block.verbatim, where: block.where, pages: [] };
    if (!entry.pages.includes(page.path)) entry.pages.push(page.path);
    seen.set(block.text, entry);
  }
}

// ── Wording rules ──────────────────────────────────────────────────────────
// Every variant is tested, then variants of one templated line are merged.
const allowed = (rule, entry) => allow.some((a) => a.rule === rule.id && a.text.test(entry.text) && (!a.page || entry.pages.some((p) => a.page.test(p))));
const merged = new Map();
for (const entry of seen.values()) {
  if (entry.verbatim) continue;
  for (const rule of rules) {
    if (onlyRule && rule.id !== onlyRule) continue;
    const hits = rule.patterns.map((p) => entry.text.match(p)?.[0].trim()).filter(Boolean);
    if (!hits.length || allowed(rule, entry)) continue;
    const id = `${rule.id}\u0000${entry.key}`;
    const found = merged.get(id) || { rule, text: entry.text, where: entry.where, pages: [], hits: [] };
    found.pages.push(...entry.pages.filter((p) => !found.pages.includes(p)));
    found.hits.push(...hits.filter((h) => !found.hits.includes(h)));
    merged.set(id, found);
  }
}
const findings = [...merged.values()];

// ── Structure: unique content per page, shared boilerplate ─────────────────
// Measured on the masked text, so a sentence that differs only by the page's
// own name counts as shared.
const shared = new Map();
for (const page of pages) {
  page.masked = page.main.map((b) => mask(b.text, page.own));
  for (const text of new Set(page.masked)) shared.set(text, (shared.get(text) || 0) + 1);
}
for (const page of pages) {
  page.total = page.masked.reduce((n, t) => n + words(t), 0);
  page.unique = page.masked.reduce((n, t) => n + (shared.get(t) === 1 ? words(t) : 0), 0);
}
const thin = pages.filter((p) => isContentPage(p.path) && !thinExempt.has(p.path) && p.unique < THIN_UNIQUE_WORDS).sort((a, b) => a.unique - b.unique);
const boilerplate = [...shared.entries()].filter(([t, n]) => n >= BOILERPLATE_MIN_PAGES && words(t) >= BOILERPLATE_MIN_WORDS).sort((a, b) => b[1] * words(b[0]) - a[1] * words(a[0]));

// ── Spanish: glossary and register, on the strings this build actually uses ─
const es = JSON.parse(await readFile(join(repo, 'src/i18n/es.json'), 'utf8'));
const active = (await collectStrings()).filter((key) => es[key] !== undefined);
const glossaryHits = [];
const formal = [];
// Spanish search descriptions are saved per page; pair each with the English description it replaces.
const metaEs = JSON.parse(await readFile(join(repo, 'src/i18n/es-meta-descriptions.json'), 'utf8'));
const spanishPairs = [
  ...active.map((key) => ({ key, value: es[key] })),
  ...pages.filter((p) => metaEs[p.path]).map((p) => ({ key: p.head.find((h) => h.where === 'search description')?.text || '', value: metaEs[p.path] })),
];
for (const { key, value } of spanishPairs) {
  for (const g of spanishGlossary) if (g.en.test(key) && g.bad.test(value) && !g.unless?.test(key)) glossaryHits.push({ g, key, value, hit: value.match(g.bad)[0] });
  const { yourNouns, formalImperative, explicit } = spanishRegister;
  if (explicit.test(value) || formalImperative.test(value) || (/\byour\b/i.test(key) && yourNouns.test(value))) formal.push({ key, value });
}

// Place names: each service area's own name, plus the list in the rules.
const places = [...new Set([...pages.filter((p) => /^\/service-areas\/[^/]+\/$/.test(p.path)).map((p) => p.own), ...spanishKeep])];
const translatedNames = places.flatMap((name) => [name, `${name}, TX`]).filter((key) => es[key] !== undefined && es[key] !== key).map((key) => ({ key, value: es[key] }));

// ── Baseline (the ratchet) ─────────────────────────────────────────────────
const baseline = await readFile(baselineFile, 'utf8').then(JSON.parse, () => ({ debt: {}, thinPages: {} }));
const debtRules = rules.filter((r) => r.level === 'debt');
const debt = Object.fromEntries(debtRules.map((r) => [r.id, findings.filter((f) => f.rule.id === r.id).length]));
debt[spanishRegister.id] = formal.length;

if (flag('update-baseline')) {
  if (onlyRule) { console.error('Run --update-baseline without --rule so every ceiling is recorded together.'); process.exit(2); }
  const next = {
    note: 'Ceilings for scripts/slop-check.mjs. Lower them as debt is paid down; raising one needs the owner’s sign-off. Regenerate with: npm run slop -- --update-baseline',
    debt,
    thinPages: Object.fromEntries(thin.map((p) => [p.path, p.unique])),
  };
  await writeFile(baselineFile, JSON.stringify(next, null, 2) + '\n');
  console.log(`Baseline saved: ${Object.entries(debt).map(([k, v]) => `${k} ${v}`).join(', ')}, thin pages ${thin.length}.`);
  process.exit(0);
}

// ── Report ─────────────────────────────────────────────────────────────────
// Where in src/ a phrase comes from, to save a search. Interpolated text has no single source line.
const sources = [];
async function index(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const file = join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'i18n') await index(file); }
    else if (/\.(astro|ts|md)$/.test(e.name)) (await readFile(file, 'utf8')).split('\n').forEach((line, i) => sources.push({ file: relative(repo, file), line: i + 1, text: line }));
  }
}
await index(join(repo, 'src'));
const sourceOf = (phrase) => {
  const variants = [phrase, phrase.replaceAll('&', '&amp;'), phrase.replaceAll('’', '&rsquo;'), phrase.replaceAll('’', "'")];
  const found = sources.filter((s) => variants.some((v) => s.text.includes(v))).slice(0, 3);
  return found.length ? found.map((s) => `${s.file}:${s.line}`).join(', ') : 'built by a template (search src/ for the surrounding words)';
};
const clip = (text, n = 150) => (text.length > n ? text.slice(0, n - 1) + '…' : text);
const where = (f) => `${f.where ? f.where + ', ' : ''}${f.pages.length === 1 ? f.pages[0] : `${f.pages.length} pages, e.g. ${f.pages[0]}`}`;
const failures = [];

console.log(`Anti-slop check: ${pages.length} English pages, ${seen.size} distinct text blocks, ${active.length} Spanish strings in use.\n`);

const errors = findings.filter((f) => f.rule.level === 'error');
if (errors.length) {
  console.log(`ERRORS (${errors.length}). These must be zero.`);
  for (const rule of rules.filter((r) => r.level === 'error')) {
    const group = errors.filter((f) => f.rule.id === rule.id);
    if (!group.length) continue;
    console.log(`\n  ${rule.id} (${group.length}): ${rule.why}`);
    for (const f of group) {
      console.log(`    “${clip(f.text)}”`);
      console.log(`      matched: ${f.hits.map((h) => `“${h}”`).join(', ')}   ${where(f)}`);
      console.log(`      source:  ${sourceOf(f.hits[0])}`);
    }
  }
  console.log('');
  failures.push(`${errors.length} wording error${errors.length === 1 ? '' : 's'}`);
}

if (glossaryHits.length && (!onlyRule || onlyRule === 'es-glossary')) {
  console.log(`SPANISH GLOSSARY ERRORS (${glossaryHits.length}). Fix the saved translation in src/i18n/es.json and src/i18n/es-overrides.json.`);
  for (const g of spanishGlossary) {
    const group = glossaryHits.filter((h) => h.g === g);
    if (!group.length) continue;
    console.log(`\n  ${g.term} (${group.length}): use ${g.use}`);
    for (const h of group.slice(0, verbose ? Infinity : 4)) console.log(`    EN “${clip(h.key, 90)}”\n    ES “${clip(h.value, 90)}”  ← “${h.hit}”`);
    if (!verbose && group.length > 4) console.log(`    … and ${group.length - 4} more (--verbose lists them all)`);
  }
  console.log('');
  failures.push(`${glossaryHits.length} Spanish glossary error${glossaryHits.length === 1 ? '' : 's'}`);
}

if (translatedNames.length && !onlyRule) {
  console.log(`TRANSLATED PLACE NAMES (${translatedNames.length}). A place name reads the same in Spanish. Set each one to itself in src/i18n/es.json and src/i18n/es-overrides.json.`);
  for (const n of translatedNames) console.log(`    “${n.key}” was saved as “${n.value}”`);
  console.log('');
  failures.push(`${translatedNames.length} translated place name${translatedNames.length === 1 ? '' : 's'}`);
}

console.log('DEBT (may shrink, may not grow)              now   ceiling');
const row = (label, now, ceiling) => {
  const over = ceiling !== undefined && now > ceiling;
  console.log(`  ${label.padEnd(42)} ${String(now).padStart(5)}   ${String(ceiling ?? 'unset').padStart(7)}${over ? '   ← over' : now < ceiling ? '   (lower the ceiling: npm run slop -- --update-baseline)' : ''}`);
  if (over) failures.push(`${label} rose from ${ceiling} to ${now}`);
  if (ceiling === undefined && now > 0) failures.push(`${label} has no saved ceiling (run with --update-baseline once the count is agreed)`);
};
for (const rule of debtRules) if (!onlyRule || onlyRule === rule.id) row(`${rule.id} (text blocks)`, debt[rule.id], baseline.debt?.[rule.id]);
if (!onlyRule || onlyRule === spanishRegister.id) row(`${spanishRegister.id} (Spanish strings in "usted")`, formal.length, baseline.debt?.[spanishRegister.id]);

if (!onlyRule) {
  const known = baseline.thinPages || {};
  const fresh = thin.filter((p) => known[p.path] === undefined);
  const worse = thin.filter((p) => known[p.path] !== undefined && p.unique < known[p.path] - THIN_TOLERANCE);
  const over = fresh.length + worse.length > 0;
  console.log(`  ${`thin pages (< ${THIN_UNIQUE_WORDS} unique words)`.padEnd(42)} ${String(thin.length).padStart(5)}   ${String(Object.keys(known).length).padStart(7)}${over ? '   ← over' : ''}`);
  for (const p of fresh) { console.log(`    new thin page: ${p.path} (${p.unique} unique of ${p.total} words)`); }
  for (const p of worse) { console.log(`    thinner than before: ${p.path} (${known[p.path]} → ${p.unique} unique words)`); }
  if (fresh.length) failures.push(`${fresh.length} new thin page${fresh.length === 1 ? '' : 's'}`);
  if (worse.length) failures.push(`${worse.length} page${worse.length === 1 ? '' : 's'} lost unique content`);
  const contentPages = pages.filter((p) => isContentPage(p.path));
  const share = Math.round(100 * contentPages.reduce((n, p) => n + p.unique, 0) / contentPages.reduce((n, p) => n + p.total, 0));
  console.log(`\nAcross ${contentPages.length} service, area, guide and report pages, ${share}% of the words are unique to their page. ${boilerplate.length} paragraphs of ${BOILERPLATE_MIN_WORDS}+ words repeat on ${BOILERPLATE_MIN_PAGES}+ pages.`);
}

if (verbose) {
  for (const rule of debtRules) {
    const group = findings.filter((f) => f.rule.id === rule.id);
    if (!group.length) continue;
    console.log(`\n${rule.id} (${group.length}): ${rule.why}`);
    for (const f of group) console.log(`  “${clip(f.text, 170)}”\n      ${f.hits.map((h) => `“${h}”`).join(', ')}   ${where(f)}`);
  }
  if (formal.length && (!onlyRule || onlyRule === spanishRegister.id)) {
    console.log(`\n${spanishRegister.id} (${formal.length}): ${spanishRegister.why}`);
    for (const f of formal) console.log(`  EN “${clip(f.key, 80)}”\n  ES “${clip(f.value, 120)}”`);
  }
  if (!onlyRule) {
    console.log(`\nThin pages (${thin.length}): unique words / total words in main content`);
    for (const p of thin) console.log(`  ${String(p.unique).padStart(4)} / ${String(p.total).padStart(4)}  ${p.path}`);
    console.log(`\nShared boilerplate (${boilerplate.length} paragraphs):`);
    for (const [text, n] of boilerplate) console.log(`  ×${n}  “${clip(text, 160)}”`);
  }
}

console.log(failures.length ? `\nFAIL: ${failures.join('; ')}.` : '\nPASS.');
process.exit(failures.length ? 1 : 0);
