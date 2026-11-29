// Rules for scripts/slop-check.mjs. The reasoning behind them, with examples
// from this site, is in .claude/skills/anti-slop/SKILL.md.
//
//   level 'error'  any hit fails the check.
//   level 'debt'   hits are counted. The check fails only when a rule's count
//                  rises above the ceiling saved in slop-baseline.json, so
//                  existing debt can be paid down but never added to.
//
// Patterns run against the visible text of the built pages, one block at a
// time (a paragraph, heading, list item, button, search title or description).
// Customer quotes inside <blockquote> are never checked: those words are not ours.

/** A page with fewer unique words than this in its main content is "thin". */
export const THIN_UNIQUE_WORDS = 150;
/** A thin page already in the baseline may drift this many words before failing. */
export const THIN_TOLERANCE = 10;
/** Shared paragraphs at least this long, on at least this many pages, are reported as boilerplate. */
export const BOILERPLATE_MIN_WORDS = 20;
export const BOILERPLATE_MIN_PAGES = 10;

/** Pages measured for thin content: every service, area, guide and report page. */
export const isContentPage = (path) =>
  /^\/(service-areas|resources|reports)\/[^/]+\/$/.test(path) || /^\/[^/]+-houston\/$/.test(path) || path === '/rootrerouter/';
/** Interactive tools carry their value in the tool, not in paragraphs. */
export const thinExempt = new Set(['/resources/hurricane-season-checklist/']);

export const rules = [
  {
    id: 'filler',
    level: 'error',
    why: 'Marketing filler. It could describe any company, so it tells a homeowner nothing. Name the pipe, the slope, the outlet or the step instead.',
    patterns: [
      /\bseamless(ly)?\b/i, /\bcutting[- ]edge\b/i, /\bstate[- ]of[- ]the[- ]art\b/i, /\bworld[- ]class\b/i,
      /\bbest[- ]in[- ]class\b/i, /\bnext[- ]level\b/i, /\bindustry[- ]leading\b/i, /\bunparalleled\b/i,
      /\bunmatched\b/i, /\bunrivall?ed\b/i, /\bgame[- ]chang(er|ing)\b/i, /\brevolutioni[sz]\w*/i,
      /\bsynerg\w+/i, /\bholistic(ally)?\b/i, /\bbespoke\b/i, /\bturnkey\b/i, /\bone[- ]stop\b/i,
      /\bsupercharg\w+/i, /\bempower\w*/i, /\bdelv(e|es|ed|ing)\b/i, /\btapestry\b/i, /\btestament to\b/i,
      /\bever[- ]evolving\b/i, /\bfast[- ]paced\b/i, /\bin today[’']s\b/i, /\bpeace of mind\b/i,
      /\blook no further\b/i, /\bsecond to none\b/i, /\babove and beyond\b/i, /\brest assured\b/i,
      /\bpride ourselves\b/i, /\btakes? (great )?pride in\b/i, /\bcommitted to (excellence|quality|providing|delivering)\b/i,
      /\byour trusted\b/i, /\btrusted partner\b/i, /\bpassionate about\b/i,
      /\bnavigat(e|es|ing) the (complexit|challeng|world)\w*/i, /\bwhen it comes to\b/i,
      /\bit(’s|'s| is) (important|worth) (to note|noting)\b/i, /\bneedless to say\b/i, /\bat the end of the day\b/i,
      /\blast but not least\b/i, /\bin conclusion\b/i, /\blet[’']s dive\b/i, /\bdive (deep(er)? )?into\b/i,
      /\bwithout further ado\b/i, /\b(hassle|stress|worry)[- ]free\b/i, /\bunlock (the|your)\b/i, /\belevate your\b/i,
      /\bto the next level\b/i, /\btransform(s|ing)? your (yard|home|outdoor|property|space|lawn)\b/i,
      /\bdream (yard|home|backyard|lawn)\b/i, /\boasis\b/i, /\bsanctuary\b/i, /\bcomprehensive (solution|suite|range|approach)s?\b/i,
      /\b(robust|innovative|tailored|customi[sz]ed|personali[sz]ed) solutions?\b/i,
    ],
  },
  {
    id: 'unbacked-claim',
    level: 'error',
    why: 'A ranking, guarantee, credential or number the business has not supplied evidence for. Every claim needs a source the owner can point to (see docs/ for the recorded ones).',
    patterns: [
      /(^|[^\w-])#1\b/, /\bnumber[- ]one\b/i, /\btop[- ]rated\b/i, /\baward[- ]winning\b/i, /\bmost trusted\b/i,
      /\bhouston[’']s (best|leading|premier|finest|top|favorite)\b/i,
      /\b(best|leading|premier|top) (drainage|flood|contractor|company|provider|experts?|team|crew|price|value|choice)\b/i,
      /\bbest in (houston|texas|town|the business)\b/i,
      /\b(we|our team|flood mitigators) guarantees?\b/i, /\b(satisfaction|money[- ]back|lifetime|price|100%) guarantee\b/i,
      /(?<!\b(not|never|cannot be|isn[’']t|aren[’']t|no) )\bguaranteed (results?|protection|to|dry|for life|satisfaction|lowest|best)\b/i,
      /\b100% (satisfaction|waterproof|dry|flood)\w*/i, /\bflood[- ]proof\b/i,
      /\b(will|can) never flood\b/i, /\bnever (floods?|worry) again\b/i,
      /\b(served|helped|protected|completed|installed|trusted by) (over |more than )?(hundreds|thousands) of\b/i,
      /\b\d+\+? years[’']? (of )?experience\b/i, /\b\d[\d,]*\+ (homes|customers|projects|yards|reviews|installs|installations|years)\b/i,
      /\b(licensed|bonded|insured),? (and|&) (licensed|bonded|insured)\b/i, /\bfully (licensed|bonded|insured)\b/i,
      /\bwe(’re|'re| are) (licensed|bonded|insured)\b/i,
    ],
  },
  {
    id: 'implied-experience',
    level: 'error',
    why: 'Sounds like a record of local jobs or customer conversations. Unless the owner has supplied that record, describe the service or the yard instead.',
    patterns: [
      /\bhomeowners (ask|call|tell) us\b/i, /\bquestions from .{1,40}homeowners\b/i,
      /\bwe (often|frequently|commonly|regularly|typically|usually) (recommend|see|find|install|hear)\b/i,
      /\bour (\w+ )?(customers|clients|neighbors) in\b/i, /\bwe(’ve|'ve| have) (helped|served|completed|installed|built|fixed)\b/i,
      /\b(trusted|loved|chosen) by\b/i,
    ],
  },
  {
    id: 'meta-commentary',
    level: 'error',
    why: 'Copy that talks about the page, the site or how it was checked. That is written for an auditor. Talk to the homeowner about their yard.',
    patterns: [
      /\bthis page\b/i, /\ba neighborhood page\b/i, /\b(does|do) not represent an? (additional |local |separate )?office\b/i,
      /\bcoverage confirmed by\b/i, /\b(production|preview|staging) (web)?site\b/i, /\bas an ai\b/i, /\bin this (article|guide|post|section),? we\b/i,
      /\bthis (article|guide|post) (will|aims|is intended|explores|covers|discusses|walks)\b/i, /\bwe hope (this|you)\b/i,
      /\bplaceholder\b/i, /\blorem ipsum\b/i, /\bTODO\b/, /\bTBD\b/, /\bcoming soon\b/i,
    ],
  },
  {
    id: 'defensive-negation',
    level: 'error',
    why: 'Denies a claim nobody made, or hedges in legal-sounding language. State the limit plainly, once, where the homeowner needs it ("Yard drainage won’t hold back a bayou").',
    patterns: [
      /\bwe (do not|don[’']t) (promise|treat|assume|imply|claim|suggest|pretend)\b/i,
      /\b(does|do) not (imply|establish|constitute)\b/i, /\bis not a substitute for\b/i,
      /\b(is|are) not sufficient\b/i, /\bcannot assume\b/i, /\bshould not be (designed|treated|assumed)\b/i,
      /\brather than (promising|assuming)\b/i,
    ],
  },
  {
    id: 'ai-syntax',
    level: 'error',
    why: 'Sentence shapes that read as machine-written. Rewrite as a plain statement of what happens.',
    patterns: [
      /\bnot just\b[^.?!]*\bbut\b/i, /\b(isn[’']t|aren[’']t|wasn[’']t|is not|are not) just\b/i, /\bmore than just\b/i,
      /\bnot only\b[^.?!]*\bbut\b/i, /—\s*not\b/i,
      /\bno [\w’'-]+( [\w’'-]+)?, no [\w’'-]+( [\w’'-]+)?\s*(,|—|–|\.)\s*(just|only)\b/i,
      /\bwhether you(’re|'re| are)\b/i,
      /(^|[.!?]\s)(Moreover|Furthermore|Additionally|Ultimately|Essentially|Importantly|Notably|In essence|Simply put|Overall),/,
      /^(Looking for|Tired of|Imagine|Picture this|Say goodbye to|Gone are the days)\b/i,
      /\bthat[’']s where\b[^.?!]*\bcomes? in\b/i, /\bthe (result|bottom line|truth|reality|best part)\?\s/i,
      /\b(here[’']s the thing|let[’']s be honest|the truth is)\b/i,
    ],
  },
  {
    id: 'template-seam',
    level: 'error',
    why: 'A template joined two pieces of text badly. Fix the template so every page it builds reads as a sentence someone wrote.',
    patterns: [
      /\bfrench drains?\b/, /\b[Rr]oot re-[Rr]outer\b/, /\broot Re-Router\b/,
      /\b(the|a|an|of|to|in|on|and|or|your|our|is|for|with) \1\b/i,
      /\b(assessment|inspection|quote|consultation) estimate\b/i,
      /\bundefined\b/, /\bNaN\b/, /\[object Object\]/, /\{\{|\}\}|\$\{/,
      /\w [,.;:!?](\s|$)/, /([,;:])\1/, /(?<!\.)\.\.(?!\.)/,
    ],
  },
  {
    id: 'scope-speak',
    level: 'debt',
    why: 'Abstract specification language where a plain noun would do. A homeowner has a wet side yard, not a "collection area with a receiving outlet".',
    patterns: [
      /\b(defined|actual|agreed) scope\b/i, /\bviable (outlet|discharge|route)\b/i,
      /\breceiving (street|outlet|route|infrastructure|condition|system|ditch|drainage)\b/i,
      /\baddress-level\b/i, /\bsite-specific\b/i, /\bparcel\b/i, /\bconveyance\b/i, /\baccessible components?\b/i,
      /\bapplicable requirements?\b/i, /\bappropriately qualified\b/i, /\bspecialist input\b/i,
      /\b(appropriate|relevant|responsible) (official |local |public )?(resource|review|authority|outlet|service|professional)s?\b/i,
      /\b(is|are) (established|confirmed|specified|identified|reviewed) (before|for|with)\b/i, /\brestoration limits?\b/i,
      /\bdrainage components?\b/i, /\bcollection (route|method|area)\b/i, /\bdischarge (plan|location)\b/i,
      /\b(wall|base) assembly\b/i, /\bwater relief\b/i, /\bsurcharge loads?\b/i, /\boperating cycle\b/i,
    ],
  },
  {
    id: 'em-dash',
    level: 'debt',
    why: 'Em dashes pile up fast in generated copy. Use a period or a comma. Keep one only where the pause earns it.',
    patterns: [/—/],
  },
];

/**
 * Spanish terminology. When the English string matches `en` and its saved
 * translation matches `bad`, the translation is a known machine-translation
 * mistake. `unless` (tested on the English) skips sentences where the flagged
 * word is legitimately meant. `use` is the house term, as in
 * .claude/skills/anti-slop/references/spanish.md.
 */
export const spanishGlossary = [
  { term: 'bayou', en: /\bbayous?\b/i, bad: /\bpantanos?\b/i, use: 'bayou / bayous (a bayou is not a swamp)' },
  { term: 'swale', en: /\bswales?\b/i, bad: /\bpantanos?\b/i, use: 'zanja de drenaje' },
  { term: 'yard', en: /\byards?\b/i, bad: /\byardas?\b/i, use: 'jardín / jardines (a "yarda" is three feet)' },
  { term: 'Spring, the city', en: /\bSpring\b/, bad: /\bprimavera\b/i, unless: /\bspring (storms?|rains?|season|and fall)\b/i, use: 'Spring (place names are not translated)' },
  { term: 'grading', en: /\b(re)?grad(e|es|ed|ing)\b/i, bad: /\b(clasificaci[oó]n|calificaci[oó]n|gradaci[oó]n|grados?|reclasific\w+|recalific\w+)\b/i, use: 'nivelación / pendiente' },
  { term: 'inlet', en: /\binlets?\b/i, bad: /\bensenadas?\b/i, use: 'entrada de agua / rejilla (an "ensenada" is a cove)' },
  { term: 'outlet', en: /\boutlets?\b/i, bad: /\b(tomacorrientes?|enchufes?|toma de corriente)\b/i, unless: /\boutlets?, extension cords\b/i, use: 'salida / punto de descarga' },
  { term: 'crew', en: /\bcrews?\b/i, bad: /\btripulaci[oó]n(es)?\b/i, use: 'equipo' },
  { term: 'catch basin', en: /\bcatch basins?\b/i, bad: /\bcuencas?\b|\brecipientes?\b|\bcaptador(a|as|es)?\b|\bcolector(a|as|es)?\b/i, use: 'caja de captación' },
  { term: 'catch basin', en: /\bcatch basins?\b/i, bad: /\bsumideros?\b/i, unless: /\bsump\b/i, use: 'caja de captación ("sumidero" is kept for the sump)' },
  { term: 'basin', en: /\bbasins?\b/i, bad: /\blavabos?\b/i, use: 'caja de captación / pozo de la bomba (a "lavabo" is a washbasin)' },
  { term: 'French drain', en: /\bFrench drains?\b/i, bad: /\bdesag[üu]es? frances(es)?\b/i, use: 'drenaje francés / drenajes franceses' },
  { term: 'channel drain', en: /\bchannel drains?\b/i, bad: /\bcanal(es)? de drenaje\b|\b(drenajes?|desag[üu]es?) de canal(es)?\b/i, use: 'canaleta de drenaje' },
  { term: 'hydro jetting', en: /\bhydro[- ]jet/i, bad: /\bhidro(jets?|chorros?)\b/i, use: 'limpieza con agua a presión' },
  { term: 'planting bed', en: /\b(flower)?beds?\b/i, bad: /\bcamas?\b/i, use: 'jardinera(s)' },
  { term: 'cleanout', en: /\bcleanouts?\b/i, bad: /\blimpiezas accesibles\b|\bespacios de limpieza\b|\bconductos de limpieza\b/i, use: 'registro de limpieza' },
  { term: 'storm line', en: /\bstorm (lines?|drains?|inlets?|sewers?)\b/i, bad: /\bde tormentas?\b/i, use: 'pluvial' },
  { term: 'pooling water', en: /\bpool(ing|ed)\b|\bwater pools\b/i, bad: /\bpiscinas?\b/i, unless: /\bpool (deck|equipment|plumbing)|swimming pool|\bthe pool\b/i, use: 'el agua se acumula' },
  { term: 'drain run', en: /\bruns?\b/i, bad: /\bcarreras?\b/i, use: 'tramo / recorrido' },
  { term: 'sod', en: /\bsod\b/i, bad: /césped y césped/i, use: 'césped' },
  { term: 'property', en: /\bpropert(y|ies)\b/i, bad: /\binmobiliari[oa]s?\b/i, use: 'para tu propiedad ("inmobiliario" means real estate)' },
  { term: 'serve', en: /^Do you serve\b/i, bad: /\bsirven?\b/i, use: '¿Dan servicio en …?' },
];

/**
 * Names that are never translated. Machine translation turned Tanglewood into
 * "madera de enredo" and Rice Village into "Pueblo de arroz". Every service-area
 * name is protected automatically (the checker reads them from the built pages);
 * this list adds neighborhoods, creeks and bayous that have no page of their own.
 */
export const spanishKeep = [
  'Buffalo Bayou', 'Brays Bayou', 'White Oak Bayou', 'Armand Bayou', 'Clear Creek', 'Cypress Creek', 'Little Cypress Creek', 'Spring Creek', 'Oyster Creek',
  'Memorial Villages', 'Carlton Woods', 'Memorial Park', 'Frostwood', 'Highland Village', 'Southgate', 'Lakes of Parkway', 'Magnolia', 'Tomball', 'Royal Oaks',
  'Afton Oaks', 'Greenway', 'Museum District', 'Texas Medical Center', 'Rice Village', 'Klein', 'Washington Avenue', 'Richmond', 'Rosenberg',
];

/**
 * Spanish register. The site addresses the reader as "tú" (see the forms and
 * the hand-written overrides). A translation that pairs English "your …" with
 * "su …", or opens a sentence with a formal imperative, has slipped to "usted".
 */
export const spanishRegister = {
  id: 'es-register',
  why: 'Machine translation mixed formal "usted" into a site written in "tú". Readers notice the switch within a page.',
  yourNouns: /\bsus? (propiedad|casa|hogar|jard[ií]n|patio|lote|terreno|techo|tel[eé]fono|presupuesto|solicitud|direcci[oó]n|sistema|equipo|vecino|calle|cimentaci[oó]n|cimientos|entrada|garaje|c[eé]sped|bomba|drenaje|desag[üu]e|plan|evaluaci[oó]n|proyecto|seguro|p[oó]liza|acuerdo|bajantes?|canaletas?|canalones)\b/i,
  formalImperative: /(^|[.!?¿¡:]\s*)(Llame|Llámenos|Solicite|Envíe|Envíenos|Consulte|Verifique|Mantenga|Revise|Confirme|Pregunte|Identifique|Registre|Describa|Comparta|Utilice|Lleve|Pida|Planifique|Guarde|Camine|Observe|Localice|Anote|Separe|Ubique|Retire|Limpie|Prepare|Coordine|Defina|Mida|Cuéntenos|Díganos|Elija|Agregue|Escriba|Ingrese|Seleccione|Programe|Obtenga|Descubra|Proteja|Vea|Lea|Conozca|Hable|Contáctenos|Comuníquese|Tome|Busque|Asegúrese|Evite|Deje|Haga|Use|Compare|Pruebe)\b/,
  explicit: /\b(usted|ustedes)\b/i,
};

/**
 * Accepted exceptions. Each needs a reason a reviewer can check. `text` is
 * matched against the whole block; `page` (optional) limits it to matching paths.
 */
export const allow = [
  {
    rule: 'unbacked-claim',
    text: /^Top-Rated [\w ]+ Services in Houston, TX$/,
    reason: 'Search titles carried over word for word from the previous site to keep rankings (docs/launch-2026-11-27.md). New copy must not use "top-rated".',
  },
];
