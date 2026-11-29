# Spanish on floodmitigators.com

The Spanish pages (`/es/…`) are the English pages with every text string swapped for a saved translation. The first draft of those translations came from a machine and was published without review. This file is the standard for fixing it and for everything written from here on.

## Contents

- [How the Spanish build works](#how-the-spanish-build-works)
- [Adding or changing a translation](#adding-or-changing-a-translation)
- [Register: tú](#register-tú)
- [Glossary](#glossary)
- [Place names](#place-names)
- [What machine translation got wrong here](#what-machine-translation-got-wrong-here)
- [What is still owed](#what-is-still-owed)

## How the Spanish build works

- `scripts/build-locales.mjs` reads each built English page, finds every text node and a few attributes (`alt`, `aria-label`, `placeholder`, the search title and description), and replaces each with `src/i18n/es.json[English text]`.
- The key is the English text exactly as it appears in the HTML between two tags. A paragraph with a link in the middle is three keys: the text before the link, the link text, and the text after. Change one English word and the key changes, so the string needs a new Spanish entry.
- A missing key stops the build and writes the list to `translation-missing.json`. That is deliberate. The alternative is English sentences on Spanish pages.
- `src/i18n/es-overrides.json` holds the strings a person wrote or checked. It wins over anything machine-made.
- `src/i18n/es-meta-descriptions.json` sets the Spanish search description per page, by path. When you change a page's English description, update its Spanish one here too, or the old one stays live.
- Text set by JavaScript (form errors, confirmations, calculator output) is translated in the component with `tr('English', 'Spanish')`.
- Customer review excerpts stay in English on Spanish pages. Do not translate them.

## Adding or changing a translation

```bash
npm run build                                # stops if Spanish is missing
npm run translations:missing > new-es.json   # {"English string": ""} for each missing one
# write the Spanish by hand in new-es.json
npm run translations:add -- new-es.json      # saves to es.json and es-overrides.json
npm run build                                # the slop check reads the result
```

Delete `new-es.json` afterward. It is a working file.

Three habits keep the translations sound:

1. **Translate the meaning, with the page open.** A text node is often a fragment ("anywhere in", "so the work fixes the real source of the water."). Read the full English sentence on the page, write the full Spanish sentence, then split it at the same places. Spanish word order sometimes forces a fragment to carry an article or preposition the English one did not ("Atendemos el" + "Gran Houston" + "desde una sola sede…").
2. **For a line that repeats per area or per service, write the pattern once.** "Do you serve {area}?" is "¿Dan servicio en {area}?" for all 35 areas. Generate the 35 entries from that one pattern so they cannot drift apart.
3. **Do not use `npm run translations:sync` as a shortcut.** It sends strings to a translation service. Its output is a draft that needs the same line-by-line review as anything else, against the glossary below. Every mistake in the last section of this file came from publishing that draft.

## Register: tú

The site speaks to one homeowner, informally: "Cuéntanos sobre tu propiedad", "Solicita tu presupuesto gratis", "Llama o envía un mensaje". The forms, buttons and menus were written this way from the start.

- Use tú forms and "tu / tus", never "usted", "su propiedad" or formal commands ("Llame", "Solicite", "Verifique").
- Check commands especially. English imperatives carry no register, so a machine picks one at random: "Check the gutter" came back as "Revise la canaleta" (usted). It is "Revisa la canaleta".
- "Su" is correct when it means his, her, its or their ("la bomba y su flotador"). The checker only flags "su" + a noun where the English says "your".
- List items and step titles that are labels, not commands to the reader, take the infinitive ("Diseñar el recorrido", "Planificar la nueva pendiente").
- For "we", the crew is "nosotros": "Revisamos", "Diseñamos", "Te explicamos".

The checker counts strings still in "usted" as `es-register` debt. When you touch a string for any reason, move it to tú.

## Glossary

One Spanish term per English term, every time. The third column lists the wrong translations the checker rejects; each one was found on the live site.

| English | Use | The checker rejects |
| --- | --- | --- |
| yard | jardín (backyard: patio trasero; side yard: jardín lateral) | yarda (three feet) |
| lot | terreno | |
| French drain | drenaje francés | desagüe francés |
| catch basin | caja de captación | cuenca, colector, recipiente, captador, lavabo; sumidero unless the sentence is about a sump |
| sump pump | bomba de sumidero | |
| sump basin | pozo de la bomba | lavabo |
| channel drain | canaleta de drenaje | canal de drenaje, drenaje de canal |
| gutter | canaleta | |
| downspout | bajante (la bajante, las bajantes) | |
| swale | zanja de drenaje (grass swale: zanja de drenaje con césped) | pantano |
| dry creek bed | cauce seco (de piedra) | |
| planting bed, flowerbed | jardinera | cama |
| grading, regrading | nivelación, renivelar | clasificación, calificación, reclasificar |
| grade, slope, fall | pendiente | grado, calificación |
| outlet | salida | tomacorriente, enchufe |
| inlet | entrada de agua (or rejilla, when it is the grate) | ensenada |
| grate | rejilla | |
| cleanout | registro de limpieza | limpiezas accesibles, conductos de limpieza |
| culvert | alcantarilla | |
| ditch, trench | zanja | |
| run (of pipe) | recorrido, tramo | carrera |
| storm line, storm inlet | línea pluvial, entrada pluvial | de tormenta |
| hydro jetting | limpieza con agua a presión | hidrojet, hidrochorro |
| water pools / pooling | el agua se acumula | piscina (that is a swimming pool) |
| bayou | bayou, bayous | pantano |
| crew | equipo | tripulación |
| equipment (machines) | maquinaria, because "equipo" already means the crew | |
| estimate | presupuesto (free: gratis / gratuito) | |
| assessment | evaluación | |
| onsite | en tu propiedad, en persona (plainer than "in situ") | |
| property services | servicios para tu propiedad | servicios inmobiliarios (real estate) |
| homeowners | propietarios | |
| foundation / slab | cimientos / losa | |
| retaining wall | muro de contención | |
| sod, turf | césped | césped y césped |
| survey (the document) | plano de tu propiedad (not "estudio") | |
| driveway | entrada de autos | |
| Greater Houston | Gran Houston | |

When a term is missing from this table, look for it in `es-overrides.json` first. If it is not there either, choose one, add a row here, and add a rule to `spanishGlossary` in `scripts/slop-rules.mjs` if there is an obvious wrong translation to guard against.

## Place names

Place names are never translated: neighborhoods, cities, creeks, bayous, streets. The Spanish for "Tanglewood" is "Tanglewood". Rivers and reservoirs take the Spanish common noun and keep the name ("Río Brazos", "Embalse Barker").

The checker protects every service-area name automatically and the extra names in `spanishKeep` (`scripts/slop-rules.mjs`). When a new place name appears in copy, add it to that list.

## What machine translation got wrong here

All of these were live on the Spanish pages in November 2026. They are the reason for the rules above.

| English | Published Spanish | What it says |
| --- | --- | --- |
| Houston yards. Drained right. | Yardas de Houston. | Yards, the unit of length |
| Tanglewood | madera de enredo | "wood of tangle" |
| Rice Village | Pueblo de arroz | "village of rice" |
| Spring Valley Village | Pueblo del valle de primavera | "town of the valley of springtime" |
| Common fixes in Spring | Correcciones comunes en primavera | "common corrections in springtime" |
| the bayou | el pantano | the swamp |
| our crew | nuestra tripulación | a ship's or aircraft's crew |
| the outlet | el tomacorriente | the electrical outlet |
| debris in the basin | escombros en el lavabo | rubble in the washbasin |
| create a path out of the bed | …fuera de la cama | out of the bed you sleep in |
| Site preparation & grading | Preparación y calificación del sitio | grading, as in school marks |
| Water pools in the yard | Piscinas de agua en el patio | swimming pools of water |
| Design the run | Diseñar la carrera | design the race |
| A snake pokes a hole through a clog. | Una serpiente hace un agujero en un zueco. | A serpent makes a hole in a wooden shoe. |
| Houston property services | Servicios inmobiliarios de Houston | Houston real-estate services |
| Do you serve Bellaire? | Sirve para Bellaire? | Is it of use for Bellaire? |
| Storm lines and inlets cleaned out | …y las ensenadas se limpiaron | the coves were cleaned |

Two lessons. A term that is ambiguous in English (bed, grade, run, outlet, pool, crew) will be translated wrong somewhere, so it belongs in the glossary. And unclear English makes worse Spanish, so fix the English sentence first.

## What is still owed

- **Register.** A few hundred strings are still in "usted", mostly body paragraphs on the original service pages, the long guides and the November pages. The count is in `scripts/slop-baseline.json` and `npm run slop -- --rule=es-register` lists them. The most repeated ones (menus, forms, process steps, per-area lines) are done.
- **A fluent read.** These rules catch known mistakes. They do not make the Spanish good. A native speaker should read the Spanish home page, one service page and one area page from top to bottom.
