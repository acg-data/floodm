import {chromium} from './browser.mjs';
import {readFile,mkdir,writeFile,readdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {load} from 'cheerio';
import {startServer} from './serve.mjs';
const require=createRequire(import.meta.url),axe=await readFile(require.resolve('axe-core/axe.min.js'),'utf8');
const dir='qa-bilingual/review-widget';await mkdir(dir,{recursive:true});
const browser=await chromium.launch(),server=await startServer(4397,'127.0.0.1');
const results={errors:[],accessibility:[],flows:[],screenshots:[]},origin='http://127.0.0.1:4397';
const assert=(ok,message)=>{if(!ok)throw Error(message)};
const index=page=>page.locator('[data-review-widget]').getAttribute('data-review-page');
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
  await page.goto(origin+prefix+'/',{waitUntil:'networkidle'});
  await page.locator('[data-review-widget][data-ready]').waitFor();
  const root=page.locator('[data-review-widget]'),track=root.locator('[data-review-track]');
  assert(await root.locator('[data-review-card]').count()===3,'Real review records missing');
  assert(await root.locator('[data-review-clone]').count()===6,'Loop buffers missing');
  assert((await root.locator('[data-review-card] blockquote').allTextContents()).join('|')==='“John and Manny were incredibly helpful from day one”|“the communication was great. He was very knowledgeable.”|“their integrity and transparency”','Review text changed');
  assert((await root.locator('[data-review-card] h3').allTextContents()).join('|')==='Yandy Fidalgo|Tiana Rodgers (Marvelous Peacock)|Sarah Pearson','Review attribution changed');
  assert(!await root.locator('.gr-proof,.gr-widget-footer,.gr-write,.gr-score,.gr-warranty').count(),'Removed review footer remains');
  assert(!await page.locator('details.reviews-location,.reviews-location summary').count(),'Location still uses a dropdown');
  assert(await page.locator('.reviews-location iframe[data-google-business-map]').isVisible(),'Location map is not immediately visible');
  assert(await root.locator('[data-review-clone] a').evaluateAll(links=>links.every(a=>a.tabIndex===-1&&a.closest('[aria-hidden=true]'))),'Duplicate reviews enter keyboard tree');
  assert(await root.locator('[data-review-toggle]').isHidden(),'Reduced motion autoplay control should be hidden');
  for(const width of [1789,1440,1280,1024,960,900,800,768,600,414,390,320]){
   await page.setViewportSize({width,height:1000});await track.scrollIntoViewIfNeeded();
   await track.focus();await page.keyboard.press('Home');assert(await index(page)==='0','Home failed '+width);
   await root.locator('[data-review-prev]').click();assert(await index(page)==='2','Previous wrap failed '+width);
   await root.locator('[data-review-next]').click();assert(await index(page)==='0','Next wrap failed '+width);
   await track.focus();await page.keyboard.press('End');assert(await index(page)==='2','End failed '+width);
   await page.keyboard.press('ArrowRight');assert(await index(page)==='0','Arrow wrap failed '+width);
   await page.keyboard.press('ArrowLeft');assert(await index(page)==='2','Arrow left failed '+width);
   await page.keyboard.press('Home');
   await track.evaluate(el=>{const cards=el.querySelectorAll('[data-review-card]'),step=cards[1].getBoundingClientRect().left-cards[0].getBoundingClientRect().left;el.scrollLeft=step*4;});
   await page.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewPage==='1');
   await root.locator('[data-review-prev]').click();assert(await index(page)==='0','Native swipe position ignored');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Page overflow '+language+' '+width);
   assert(await root.locator('.gr-controls button:visible').evaluateAll(els=>els.every(el=>el.getBoundingClientRect().width>=44&&el.getBoundingClientRect().height>=44)),'Small controls '+language+' '+width);
   if([1440,390].includes(width)){
    await scan(page,language+' '+width);
    await page.mouse.move(0,0);await page.evaluate(()=>document.activeElement.blur());
    await root.locator('img').evaluateAll(async imgs=>{for(const img of imgs){img.loading='eager';await img.decode();}});
    if(process.argv.includes('--screenshots')){
     const path=dir+'/reviews-'+language+'-'+width+'.png';
     await page.locator('#reviews').screenshot({path});results.screenshots.push(path);
    }
   }
  }
  for(const width of [320,390]){
   await page.setViewportSize({width,height:844});
   const style=await page.addStyleTag({content:'html{font-size:200%!important}'});
   assert(await root.evaluate(el=>el.getBoundingClientRect().right<=innerWidth&&[...el.querySelectorAll('.gr-controls,.gr-conversion')].every(child=>child.scrollWidth<=child.clientWidth+1)),'200% review text overflow '+language+' '+width);
   await style.evaluate(el=>el.remove());
  }
  results.flows.push(language+': real records/links; twelve widths; arrows wrap both directions, keyboard, native scroll, review controls at 200% text, reduced motion and axe');
 }
 // Actual motion runs only while visible and free of reading/interaction holds.
 for(const prefix of ['','/es']){
  const moving=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'no-preference'});
  moving.on('pageerror',error=>results.errors.push(error.message));
  await moving.goto(origin+prefix+'/',{waitUntil:'networkidle'});
  const root=moving.locator('[data-review-widget]'),track=root.locator('[data-review-track]'),toggle=root.locator('[data-review-toggle]');
  await root.waitFor();await moving.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewState==='offscreen');
  await track.scrollIntoViewIfNeeded();await moving.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewState==='playing');
  const first=await track.evaluate(el=>el.scrollLeft);await moving.waitForTimeout(500);
  assert(await track.evaluate(el=>el.scrollLeft)>first+5,'Autoplay not moving');
  await toggle.tap();await moving.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewState==='paused');
  const paused=await track.evaluate(el=>el.scrollLeft);await moving.waitForTimeout(180);
  assert(Math.abs(await track.evaluate(el=>el.scrollLeft)-paused)<1,'Pause failed');
  // Repeated crossings of the visual boundary must wrap into the identical group.
  for(let loop=0;loop<3;loop++){
   await track.evaluate(el=>{const c=el.querySelectorAll('[data-review-card]'),step=c[1].getBoundingClientRect().left-c[0].getBoundingClientRect().left;el.scrollLeft=step*6-4;});
   await toggle.tap();await moving.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewState==='playing');
   await moving.waitForFunction(()=>{const t=document.querySelector('[data-review-track]'),c=t.querySelectorAll('[data-review-card]'),cycle=(c[1].getBoundingClientRect().left-c[0].getBoundingClientRect().left)*3;return t.scrollLeft<cycle*1.5&&t.scrollLeft>=cycle-1;});
   await toggle.tap();
  }
  await toggle.tap();
  const beforeSwipe=await track.evaluate(el=>el.scrollLeft),bounds=await track.boundingBox();
  const input=await moving.context().newCDPSession(moving);
  const startX=Math.round(bounds.x+bounds.width*.75),y=Math.round(bounds.y+bounds.height*.5);
  await input.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:startX,y}]});
  for(let distance=15;distance<=150;distance+=15){
   await input.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:startX-distance,y}]});
   await moving.waitForTimeout(20);
  }
  await input.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await input.detach();
  await moving.waitForTimeout(300); // Let the browser finish native touch momentum.
  await moving.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewState==='paused');
  assert(Math.abs(await track.evaluate(el=>el.scrollLeft)-beforeSwipe)>30,'Real phone swipe failed');
  await toggle.tap();
  await moving.mouse.move(0,0); // Clear any synthetic mouse hover left by touch emulation.
  await moving.evaluate(()=>document.activeElement.blur());
  await moving.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewState==='playing');
  await track.focus();await moving.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewState==='paused');
  const held=await track.evaluate(el=>el.scrollLeft);await moving.waitForTimeout(180);assert(Math.abs(await track.evaluate(el=>el.scrollLeft)-held)<1,'Keyboard reading not held');
  await moving.evaluate(()=>document.activeElement.blur());await moving.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewState==='playing');
  await moving.evaluate(()=>scrollTo(0,0));await moving.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewState==='offscreen');
  await moving.emulateMedia({reducedMotion:'reduce'});await track.scrollIntoViewIfNeeded();await moving.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewState==='reduced-motion');
  assert(await toggle.isHidden(),'Motion preference change not applied');
  await root.locator('.gr-conversion .btn').tap();
  await moving.waitForURL('**/#estimate');
  await moving.waitForFunction(()=>{const r=document.querySelector('#eService').getBoundingClientRect();return r.top>80&&r.bottom<innerHeight;});
  results.flows.push((prefix?'es':'en')+': actual phone autoplay, pause/play, three repeated seamless wraps, focus hold, offscreen stop and runtime reduced motion');
  await moving.close();
 }
 // Mouse hover holds motion; leaving the cards resumes it.
 await page.emulateMedia({reducedMotion:'no-preference'});await page.setViewportSize({width:1440,height:1000});await page.goto(origin+'/',{waitUntil:'networkidle'});
 const t=page.locator('[data-review-track]');await t.scrollIntoViewIfNeeded();await page.mouse.move(0,0);
 await page.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewState==='playing');
 await t.hover();await page.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewState==='paused');
 await page.mouse.move(0,0);await page.waitForFunction(()=>document.querySelector('[data-review-widget]').dataset.reviewState==='playing');
 const banned=/\bAI[- ](?:edited|illustration)|\bpreview\b|Temporary illustrative|Ilustración editada|retrato temporal|vista previa/i;
 for(const entry of await readdir('dist',{recursive:true,withFileTypes:true})){
  if(!entry.isFile()||!entry.name.endsWith('.html'))continue;
  const $=load(await readFile(entry.parentPath+'/'+entry.name,'utf8'));$('script,style').remove();
  assert(!banned.test($('body').text()),'Visible development copy in '+entry.parentPath+'/'+entry.name);
 }
 const noJS=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
 const fallback=await noJS.newPage();await fallback.goto(origin+'/');
 assert(await fallback.locator('[data-review-card]').count()===3,'No-JS reviews missing');
 assert(await fallback.locator('[data-review-controls]').isHidden(),'Inert no-JS buttons visible');
 const ft=fallback.locator('[data-review-track]');await ft.evaluate(el=>el.scrollLeft=el.scrollWidth);assert(await ft.evaluate(el=>el.scrollLeft>0),'No-JS swipe unavailable');
 await noJS.close();assert(!results.errors.length,'JS errors: '+results.errors.join(';'));
 await writeFile(dir+'/results.json',JSON.stringify(results,null,2));
 console.log('Review widget passed: bilingual source records, twelve widths, repeated continuous loop, phone swipe/controls/estimate link, reading/offscreen/reduced-motion pauses, keyboard, no-JS, enlarged review text, axe and public-copy scan.');
}finally{await browser.close();server.close();}
