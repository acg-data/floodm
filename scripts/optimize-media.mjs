// Generate content-hashed delivery assets; originals remain intact.
// Run after changing a source or adding a photo to the lists below.
import sharp from 'sharp';
import {createHash} from 'node:crypto';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
const manifest={cards:{},badges:{},houses:{},brand:{},photos:{}};
const cards={
 'french-drain':'/assets/source/drainage-system.webp',
 'sump-pump':'/assets/source/pump-excavation.webp',
 'grading':'/assets/img/service-grading.jpg',
 'downspout':'/assets/img/service-downspout-catch-basin.jpg',
 'surface-drain':'/assets/img/service-surface-drain.jpg',
 'dry-creek':'/assets/img/service-dry-creek.jpg',
 'culvert-installation':'/assets/source/culvert-installation.webp',
 'root-rerouter':'/assets/source/restored-lawn.webp'
};
async function generate(role,name,src,widths,quality,ratio){
 const bytes=await readFile('public'+src),meta=await sharp(bytes).metadata();
 const hash=createHash('sha256').update(bytes).update(JSON.stringify({role,widths,quality,ratio,version:1})).digest('hex').slice(0,10);
 const actual=[...new Set(widths.map(w=>Math.min(w,meta.width)))].sort((a,b)=>a-b),variants=[];
 await mkdir('public/assets/optimized/'+role,{recursive:true});
 for(const width of actual){
  const file='/assets/optimized/'+role+'/'+name+'-'+width+'-'+hash+'.webp';
  const height=ratio?Math.round(width/ratio):undefined;
  await sharp(bytes).resize({width,height,fit:'cover',withoutEnlargement:true}).webp({quality,effort:5}).toFile('public'+file);
  variants.push({src:file,width,height:height||Math.round(width*meta.height/meta.width)});
 }
 const fallback=variants.find(v=>v.width>=640)||variants.at(-1);
 manifest[role][src]={...fallback,srcset:variants.map(v=>v.src+' '+v.width+'w').join(', ')};
}
for(const [name,src]of Object.entries(cards))await generate('cards',name,src,[320,640,960],78,2.2);
for(const name of ['nds-certified','bbb','ghba','nahb','texas-builders','tfma'])await generate('badges',name,'/assets/source/'+name+'.webp',[120,240],85);
// 1200 is for phones with dense screens, which would otherwise take the 1600px original for the overview.
for(const view of ['problems','system'])await generate('houses',view,'/assets/photos/houston-drainage-'+view+'-v2-1600.webp',[400,800,1200],82);
// The header logo is drawn 260px wide; the source PNG is 1919px and over 800 KB.
await generate('brand','logo','/assets/brand/flood-mitigators-logo.png',[260,520,780],90);
// Project photographs: every file in projectPhotos (src/data/media.ts), the service photos in
// src/data/types.ts that live under /assets/source/, and the van photo used on the crew section.
const projectSection=(await readFile('src/data/media.ts','utf8')).split('export const sourceMedia')[0];
const servicePhotos=await readFile('src/data/types.ts','utf8');
const photoSources=[...new Set([...projectSection.matchAll(/"file": "(\/assets\/source\/[^"]+\.webp)"/g),...servicePhotos.matchAll(/src: '(\/assets\/source\/[^']+\.webp)'/g)].map(m=>m[1]).concat('/assets/source/van-at-work.webp'))].sort();
for(const src of photoSources)await generate('photos',src.split('/').pop().replace('.webp',''),src,[480,960],76);
await writeFile('src/data/image-variants.json',JSON.stringify(manifest,null,2)+'\n');
console.log('Generated responsive cards, badges, house overviews, the logo and '+photoSources.length+' project photographs with content-hashed filenames.');
