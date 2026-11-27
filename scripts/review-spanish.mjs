import {readFile,writeFile} from 'node:fs/promises';
import {newAreas} from '../src/data/new-areas.ts';
const overrides=JSON.parse(await readFile('src/i18n/es-overrides.json','utf8'));
const dictionary=JSON.parse(await readFile('src/i18n/es.json','utf8'));
for(const area of newAreas){overrides[`${area.name} yards,`]=`Drenaje en ${area.name}.`;overrides[`${area.name} Drainage & Flood Mitigation | Flood Mitigators`]=`Drenaje en ${area.name} | Flood Mitigators`;}
overrides['drained right.']='Con un plan para su propiedad.';
Object.assign(dictionary,overrides);
await writeFile('src/i18n/es-overrides.json',JSON.stringify(overrides,null,2)+'\n');
await writeFile('src/i18n/es.json',JSON.stringify(dictionary,null,2)+'\n');
console.log('Reviewed local Spanish headings and shortened place titles.');
