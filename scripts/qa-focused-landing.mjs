import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {load} from 'cheerio';
import {chromium} from 'playwright';
import {services} from '../src/data/services.ts';
import {expandedServices} from '../src/data/expansion.ts';
import {englishPages} from './locale-shared.mjs';
import {startServer} from './serve.mjs';
const servicePages=[...services,...expandedServices];let focused=0;
for(const {file,path} of await englishPages()){
 const html=await fs.readFile(file,'utf8'),$=load(html);
 if(!$('body[data-focused-landing]').length)continue;focused++;
 assert(!$('#nav,#menuBtn').length,path+' has navigation');
 assert(html.includes('+13465224469')&&!html.includes('+12818491082')&&!html.includes('(281) 849-1082'),path+' phone mismatch');
 assert.equal($('[data-landing-lead]').length,1,path+' form missing');
 for(const el of $('a[href]').toArray()){const a=$(el),href=a.attr('href');assert(href.startsWith('tel:')||href.startsWith('#')||href==='/privacy/'||a.is('[data-language]'),path+' exit: '+href);}
}
assert.equal(focused,62);
for(const file of ['dist/index.html','dist/es/retaining-walls-houston/index.html']){const html=await fs.readFile(file,'utf8');assert(!html.includes('data-focused-landing="english"'));assert(html.includes('tel:+12818491082'));}
const server=await startServer(4412,'127.0.0.1');
const browser=await chromium.launch().catch(()=>chromium.launch({channel:'chrome'}));
let submissions=0;
try{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 await page.route('https://**/*',async route=>{
  if(route.request().url().endsWith('/api/leads')){submissions++;await route.fulfill({status:202,contentType:'application/json',body:JSON.stringify({ok:true,accepted:true,leadId:crypto.randomUUID(),testMode:true})});}
  else await route.abort();
 });
 for(const service of servicePages){
  await page.goto('http://127.0.0.1:4412/'+service.slug+'/',{waitUntil:'networkidle'});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),service.slug+' overflows mobile');
  const form=page.locator('[data-landing-lead]');
  await form.locator('[name=name]').fill('QA Isolated Test');await form.locator('[name=phone]').fill('2025550199');await form.locator('[name=zip]').fill('77063');await form.locator('[name=contactConsent]').check();
  await form.locator('button[type=submit]').click();await page.locator('.lp-form-success').waitFor({state:'visible'});
 }
 assert.equal(submissions,27);
 await page.goto('http://127.0.0.1:4412/retaining-walls-houston/',{waitUntil:'networkidle'});
 await page.screenshot({path:'launch/focused-lp-mobile.png',fullPage:true});
 await page.setViewportSize({width:1440,height:1000});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 await page.locator('#hdr').screenshot({path:'launch/focused-lp-header.png'});
 console.log(JSON.stringify({focusedEnglishPages:focused,servicePages:servicePages.length,isolatedFormSubmissions:submissions,mobileAndDesktopOverflow:false,spanishAndHomepageUnchanged:true}));
}finally{await browser.close();server.close();}
