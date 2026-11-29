// Known good and bad sentences for the anti-slop rules. Run: npm run test:slop
// The bad examples were all live on the site in November 2026. When a rule
// flags something it should not (or misses something it should catch), fix the
// pattern in slop-rules.mjs and add both sentences here.
import test from 'node:test';
import assert from 'node:assert/strict';
import { rules, spanishGlossary, spanishRegister, spanishKeep, allow } from './slop-rules.mjs';

const hit = (id, text) => rules.find((r) => r.id === id).patterns.some((p) => p.test(text));
const errorsIn = (text) => rules.filter((r) => r.level === 'error' && r.patterns.some((p) => p.test(text))).map((r) => r.id);

const bad = {
  filler: [
    'A seamless, state-of-the-art drainage solution for your home.',
    'Enjoy peace of mind every time it rains.',
    'When it comes to drainage, we go above and beyond.',
    'Transform your yard into a backyard oasis.',
  ],
  'unbacked-claim': [
    'Top-rated drainage company in Houston.',
    'Houston’s best French drain installers.',
    'We are licensed and insured.',
    'Satisfaction guarantee on every job.',
    'Trusted by homeowners for 15+ years.',
    'Our system means your yard will never flood.',
  ],
  'implied-experience': [
    'Services Bellaire homeowners ask us about.',
    'Questions from Tanglewood homeowners.',
    'Neighborhoods where we often recommend it.',
    'We’ve installed drains across Katy.',
  ],
  'meta-commentary': [
    'This page describes service from our Houston business and does not represent an office in Tanglewood.',
    'Coverage confirmed by Flood Mitigators; local planning notes reviewed November 27, 2026.',
    'This guide walks through the zones you’ll see on a FEMA flood map.',
    'Advertising tags stay disabled on the preview website.',
  ],
  'defensive-negation': [
    'We do not promise that every wall is a permit-free landscape feature.',
    'Turf restoration does not imply replacement of every area of the property.',
    'Houston 311 is not a substitute for evaluating a private pipe.',
    'Private work cannot assume permission to modify shared infrastructure.',
  ],
  'ai-syntax': [
    'Your lot, your grade, your outlet — not a generic checklist.',
    'No sign-up, no sales pitch — just what we’d tell a neighbor.',
    'It’s not just a drain, but a complete system.',
    'Whether you’re in Katy or Kingwood, we can help.',
    'That’s where we come in.',
    'Moreover, the pipe must slope.',
  ],
  'template-seam': [
    'Request your yard & french drains estimate.',
    'Why root Re-Router matters here.',
    'Request your drainage assessment estimate.',
    'Check the the outlet.',
    'Call us today .',
  ],
  'scope-speak': [
    'Both still require conveyance and a viable outlet.',
    'Identify the receiving infrastructure before the design is finalized.',
    'Restoration limits belong in the estimate.',
  ],
  'em-dash': ['Call or text — any hour.'],
};

// The house voice. None of these may trip an error rule.
const good = [
  'A French drain gives that water a path. It’s a sloped trench lined with filter fabric, filled with washed gravel and bedded around a perforated pipe.',
  'Yard drainage handles the water that falls on and runs across your lot. It won’t hold back Buffalo Bayou, or any bayou, creek or street that’s overtopped.',
  'Roof water is usually best kept in its own solid line.',
  'The best collection point may not sit on the shortest route to the outlet.',
  'Kingwood lies along the West Fork of the San Jacinto River, and Harvey flooded thousands of homes and businesses here.',
  'Work that legally requires a licensed irrigator or backflow tester has to go to one.',
  'A map cannot tell you the outlet will stay clear during a flood.',
  'Drainage systems we install have a 3-year parts and labor limited warranty.',
  'We serve Tanglewood from our Houston location.',
  'Why French drains matter here.',
  'Why Root Re-Router matters here.',
  'Request your free estimate.',
  'Flood zones are a map of probabilities, not a promise.',
  'Ready to give the water somewhere to go?',
  'The pipe that leaves the basin is solid, not perforated.',
  'If your lot depends heavily on the pump, bring it up in your assessment so the plan accounts for it.',
  'That is why drainage belongs in the wall design.',
  'Standard homeowners policies usually don’t cover flood, so check your flood policy.',
];

for (const [id, examples] of Object.entries(bad)) {
  test(`${id} catches the known bad sentences`, () => {
    for (const text of examples) assert.ok(hit(id, text), `${id} should flag: ${text}`);
  });
}

test('the house voice passes every error rule', () => {
  for (const text of good) assert.deepEqual(errorsIn(text), [], `Should pass: ${text}`);
});

test('the retained "Top-Rated" search titles are the only allowed exception', () => {
  assert.equal(allow.length, 1);
  assert.ok(allow[0].text.test('Top-Rated French Drain Installation Services in Houston, TX'));
  assert.ok(!allow[0].text.test('Top-rated drainage company in Houston'));
  assert.ok(allow.every((a) => a.reason.length > 20), 'Every exception needs a reason someone can check');
});

const glossaryHit = (english, spanish) => spanishGlossary.filter((g) => g.en.test(english) && g.bad.test(spanish) && !g.unless?.test(english)).map((g) => g.term);

test('Spanish glossary catches the published mistranslations', () => {
  const published = [
    ['Houston yards.', 'Yardas de Houston.'],
    ['Common fixes in Spring', 'Correcciones comunes en primavera'],
    ['Floodwater from the street or a bayou can overwhelm the outlet.', 'El agua de la calle o de un pantano puede abrumar la salida.'],
    ['Dry creek bed or grass swale?', '¿Lecho de arroyo seco o pantano de pasto?'],
    ['See our crew and drainage work.', 'Vea nuestra tripulación y trabajos de drenaje.'],
    ['Confirm the outlet can be inspected and maintained.', 'Confirme que el tomacorriente pueda ser inspeccionado y mantenido.'],
    ['Site preparation & grading', 'Preparación y calificación del sitio'],
    ['French drain or catch basin?', '¿Drenaje francés o cuenca colectora?'],
    ['debris in the basin', 'escombros en el lavabo'],
    ['create a path out of the bed', 'cree un camino fuera de la cama'],
    ['Water pools in the yard', 'Piscinas de agua en el patio.'],
    ['Design the run', 'Diseñar la carrera'],
    ['Houston property services', 'Servicios inmobiliarios de Houston'],
    ['Do you serve Bellaire?', 'Sirve para Bellaire?'],
    ['Storm lines and inlets cleaned out before the heavy rain.', 'Las líneas de tormenta y las ensenadas se limpiaron antes de la lluvia.'],
    ['Hydro jetting in Houston', 'Hidrojet en Houston'],
    ['Channel drain or French drain?', '¿Drenaje de canal o desagüe francés?'],
    ['Our crew regrades, compacts, ties in any drains and restores turf and beds.', 'Nuestro equipo reclasifica, compacta y restaura el césped.'],
  ];
  for (const [english, spanish] of published) assert.ok(glossaryHit(english, spanish).length > 0, `Should flag: ${spanish}`);
});

test('Spanish glossary accepts the house terms', () => {
  const house = [
    ['Houston yards.', 'Jardines de Houston.'],
    ['Common fixes in Spring', 'Soluciones comunes en Spring'],
    ['Floodwater from the street or a bayou can overwhelm the outlet.', 'El agua de la calle o de un bayou puede superar la salida.'],
    ['Dry creek bed or grass swale?', '¿Cauce seco de piedra o zanja de drenaje con césped?'],
    ['French drain or catch basin?', '¿Drenaje francés o caja de captación?'],
    ['Pool deck drainage', 'Drenaje del área de la piscina'],
    ['Do you serve Bellaire?', '¿Dan servicio en Bellaire?'],
    ['A good habit is checking grates and basins after the heavy leaf drop in fall.', 'Un buen hábito es revisar las rejillas después de la caída de hojas en el otoño.'],
    ['Keep away from flooded areas with outlets, extension cords, pool equipment or outdoor panels.', 'Aléjate de las áreas inundadas con enchufes, extensiones, equipo de piscina o paneles exteriores.'],
    ['A sump basin with a catch basin upstream', 'Un sumidero con una caja de captación aguas arriba'],
  ];
  for (const [english, spanish] of house) assert.deepEqual(glossaryHit(english, spanish), [], `Should pass: ${spanish}`);
});

test('Spanish register separates tú from usted', () => {
  const { explicit, formalImperative, yourNouns } = spanishRegister;
  const formal = (english, spanish) => explicit.test(spanish) || formalImperative.test(spanish) || (/\byour\b/i.test(english) && yourNouns.test(spanish));
  assert.ok(formal('Tell us about your property.', 'Cuéntenos sobre su propiedad.'));
  assert.ok(formal('Call us any time.', 'Llame a cualquier hora.'));
  assert.ok(formal('Our team will contact you.', 'Nuestro equipo se comunicará con usted.'));
  assert.ok(!formal('Tell us about your property.', 'Cuéntanos sobre tu propiedad.'));
  assert.ok(!formal('The pump and its float', 'La bomba y su flotador'));
  assert.ok(!formal('Call us any time.', 'Llama a cualquier hora.'));
});

test('protected place names are plain strings', () => {
  assert.ok(spanishKeep.includes('Rice Village'));
  assert.ok(spanishKeep.every((name) => typeof name === 'string' && name.trim() === name && name.length > 2));
});
