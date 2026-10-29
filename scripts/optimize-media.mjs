// Generate content-hashed delivery assets; originals remain intact.
// Run after changing a source or adding a photo to the list below.
import sharp from 'sharp';
import {createHash} from 'node:crypto';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
const manifest={cards:{},badges:{},houses:{}};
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
for(const view of ['problems','system'])await generate('houses',view,'/assets/photos/houston-drainage-'+view+'-v2-1600.webp',[400,800],82);
await writeFile('src/data/image-variants.json',JSON.stringify(manifest,null,2)+'\n');
console.log('Generated responsive cards, badges and house overviews with content-hashed filenames.');
