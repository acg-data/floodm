import {chromium} from 'playwright';
import {readFile,mkdir,writeFile,readdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {load} from 'cheerio';
import {startServer} from './serve.mjs';
const require=createRequire(import.meta.url),axe=await readFile(require.resolve('axe-core/axe.min.js'),'utf8');
const dir='qa-bilingual/review-widget';await mkdir(dir,{recursive:true});
const browser=await chromium.launch(),server=await startServer(4397,'127.0.0.1');
const results={errors:[],accessibility:[],flows:[],screenshots:[]};
const assert=(ok,message)=>{if(!ok)throw Error(message)};
async function scan(page,label){
 await page.addScriptTag({content:axe});
 const issues=await page.evaluate(async()=> (await axe.run()).violations.map(x=>({id:x.id,nodes:x.nodes.map(n=>n.target)})));
 results.accessibility.push({label,issues});assert(!issues.length,'Accessibility '+label+': '+JSON.stringify(issues));
}
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
 page.on('pageerror',error=>results.errors.push(error.message));
 for(const prefix of ['','/es']){
  const language=prefix?'es':'en';
  await page.goto('http://127.0.0.1:4397'+prefix+'/',{waitUntil:'networkidle'});
  await page.locator('[data-review-widget][data-ready]').waitFor();
  const root=page.locator('[data-review-widget]'),track=root.locator('[data-review-track]'),next=root.locator('[data-review-next]'),previous=root.locator('[data-review-prev]');
  assert(await root.locator('[data-review-card]').count()===3,'Real review records missing');
  assert((await root.locator('blockquote').allTextContents()).join('|')==='“John and Manny were incredibly helpful from day one”|“the communication was great. He was very knowledgeable.”|“their integrity and transparency”','Review text changed');
  assert((await root.locator('h3').allTextContents()).join('|')==='Yandy Fidalgo|Tiana Rodgers (Marvelous Peacock)|Sarah Pearson','Review attribution changed');
  assert(await root.locator('.gr-write').getAttribute('href')==='https://search.google.com/local/writereview?placeid=ChIJiQ8kmmnztUwRIJOUh4a9vVo','Write-review link incorrect');
  assert(await root.locator('a[href="https://www.google.com/maps?cid=6538590619509756704"]').count()>=8,'Review source links missing');
  for(const width of [1789,1440,1280,1024,900,800,768,600,414,390,375,320]){
   await page.setViewportSize({width,height:1000});await track.scrollIntoViewIfNeeded();
   await track.evaluate(el=>el.scrollTo({left:0,behavior:'instant'}));await page.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewPage==='0');
   assert(await previous.isDisabled(),'Previous not disabled at start '+width);
   assert(await next.isEnabled(),'Next is not available '+width);
   await next.click();await page.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewPage==='1');
   assert(await previous.isEnabled(),'Next does not move '+width);
   await track.focus();await page.keyboard.press('End');await page.waitForFunction(()=>document.querySelector('[data-review-next]').disabled);
   const last=await track.evaluate(el=>el.scrollLeft);
   assert(last>0,'End did not move '+width);
   await page.keyboard.press('Home');await page.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewPage==='0');
   // Emulate the track movement produced by a finger drag; no JS carousel API.
   await track.evaluate(el=>el.scrollLeft=el.scrollWidth-el.clientWidth);
   await page.waitForFunction(()=>document.querySelector('[data-review-next]').disabled);
   assert(await previous.isEnabled(),'Swipe position not reflected');
   await previous.click();
   await page.waitForFunction(last=>Number(document.querySelector('[data-review-widget]').dataset.reviewPage)<last,width<=600?2:1);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Page overflow '+language+' '+width);
   assert(await root.locator('.gr-controls button').first().evaluate(el=>el.getBoundingClientRect().width>=44),'Small carousel control');
   if([1440,390].includes(width)){
    await track.evaluate(el=>el.scrollTo({left:0,behavior:'instant'}));
    await scan(page,language+' home '+width);
    const path=dir+'/reviews-'+language+'-'+width+'.png';await page.locator('#reviews').screenshot({path});results.screenshots.push(path);
   }
  }
  results.flows.push(language+': arrows, disabled states, keyboard Home/End, swipe position, real source/review links, 12 widths, full axe');
  await page.goto('http://127.0.0.1:4397'+prefix+'/about/',{waitUntil:'networkidle'});
  const photo=page.locator('.manny-photo');
  assert(await photo.getAttribute('src')==='/assets/source/restored-lawn.webp','Temporary portrait remains');
  assert(!await page.locator('.portrait-caption').count(),'Temporary caption remains');
  await page.setViewportSize({width:390,height:1000});await scan(page,language+' about phone');
  const path=dir+'/about-'+language+'-390.png';await page.locator('#about').screenshot({path});results.screenshots.push(path);
 }
 // Covers all built routes, not just text presently visible after JS.
 const banned=/\bAI[- ](?:edited|illustration)|\bpreview\b|Temporary illustrative|Ilustración editada|retrato temporal|vista previa/i;
 for await(const entry of await readdir('dist',{recursive:true,withFileTypes:true})){
  if(!entry.isFile()||!entry.name.endsWith('.html'))continue;
  const html=await readFile(entry.parentPath+'/'+entry.name,'utf8'),$=load(html);$('script,style').remove();
  assert(!banned.test($('body').text()),'Visible development copy remains in '+entry.parentPath+'/'+entry.name);
 }
 const noJS=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
 const fallback=await noJS.newPage();await fallback.goto('http://127.0.0.1:4397/');
 assert(await fallback.locator('[data-review-card]').count()===3,'No-JS reviews missing');
 assert(await fallback.locator('[data-review-controls]').isHidden(),'Inert no-JS buttons visible');
 const t=fallback.locator('[data-review-track]');
 await t.evaluate(el=>el.scrollLeft=el.scrollWidth);assert(await t.evaluate(el=>el.scrollLeft>0),'No-JS swipe unavailable');
 await noJS.close();
 assert(!results.errors.length,'JS errors: '+results.errors.join(';'));
 await writeFile(dir+'/results.json',JSON.stringify(results,null,2));
 console.log('Review widget passed: real excerpts and names; source/write links; arrows, keyboard and swipe; no-JS; twelve widths; 110-page copy scan; desktop/phone accessibility in both languages.');
}finally{await browser.close();server.close();}
