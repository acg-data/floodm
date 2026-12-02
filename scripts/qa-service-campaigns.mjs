import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';
import {load} from 'cheerio';
import {chromium} from 'playwright';
import {campaigns,campaignPhone} from '../src/data/campaigns.ts';
import {startServer} from './serve.mjs';
const require=createRequire(import.meta.url),axe=await fs.readFile(require.resolve('axe-core/axe.min.js'),'utf8');
await fs.mkdir('launch/service-campaigns',{recursive:true});
const report={pages:[],submissions:0,tracking:[]};
for(const slug of Object.keys(campaigns)){
 const html=await fs.readFile(`dist/${slug}/index.html`,'utf8'),$=load(html);
 assert.equal($('h1').length,1);assert.equal($('form').length,1);
 assert(!$('nav,#menuBtn,.language-switch,[data-language],iframe').length);
 assert.equal($('link[rel=canonical]').attr('href'),`https://floodmitigators.com/${slug}/`);
 assert(!$('link[hreflang]').length);assert($('meta[name=robots]').attr('content').includes('noindex'));
 assert(!html.includes('(281) 849-1082')&&!html.includes('+12818491082'));
 const schema=$('script[type="application/ld+json"]').map((_,el)=>JSON.parse($(el).text())).get();
 assert(schema.some(x=>x['@type']==='Service'));assert(schema.some(x=>x.telephone===campaignPhone.e164));
 for(const el of $('a[href]').toArray()){const href=$(el).attr('href');assert(href===campaignPhone.href||href.startsWith('#')||href==='/privacy/','Unexpected navigation '+href);}
}
const server=await startServer(4413,'127.0.0.1'),browser=await chromium.launch().catch(()=>chromium.launch({channel:'chrome'}));
try{for(const slug of Object.keys(campaigns)){
 const page=await browser.newPage(),sent=[],errors=[];let fail=true;
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://**/*',async route=>{
  if(route.request().url().endsWith('/api/leads')){
   sent.push(route.request().postDataJSON());report.submissions++;
   await route.fulfill({status:fail?503:202,contentType:'application/json',body:JSON.stringify(fail?{ok:false}:{ok:true,accepted:true,leadId:crypto.randomUUID(),testMode:true})});
  }else await route.abort();
 });
 await page.goto(`http://127.0.0.1:4413/${slug}/?utm_source=google&utm_campaign=qa`,{waitUntil:'networkidle'});
 const sizes=[];
 for(const width of [320,390,768,1440]){
  await page.setViewportSize({width,height:900});
  const metrics=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,firstField:document.querySelector('#lp-service').getBoundingClientRect().top}));
  assert(metrics.overflow<=1,`${slug} overflows at ${width}`);if(width<=390)assert(metrics.firstField<700,`${slug}: mobile form is too low`);
  sizes.push({width,...metrics});
 }
 await page.setViewportSize({width:390,height:844});await page.screenshot({path:`launch/service-campaigns/${slug}-mobile.png`});
 const card=page.locator('[data-campaign-choice]').first(),value=await card.getAttribute('data-campaign-choice');await card.click();
 assert.equal(await page.locator('#lp-service').inputValue(),value);
 const form=page.locator('[data-landing-lead]');await form.locator('[name=name]').fill('QA isolated campaign test');await form.locator('[name=phone]').fill('2025550199');await form.locator('[name=zip]').fill('77063');await form.locator('[name=contactConsent]').check();
 await form.locator('[type=submit]').click();await page.locator('.lp-form-error').waitFor({state:'visible'});
 assert((await page.locator('.lp-form-error').innerText()).includes(campaignPhone.display));
 assert(!(await page.locator('.lp-form-error').innerText()).includes('281'));
 fail=false;await form.locator('[type=submit]').click();await page.locator('.lp-form-success').waitFor({state:'visible'});
 assert.equal(sent.length,2);assert.equal(sent[0].submissionId,sent[1].submissionId);assert.equal(sent[1].service,value);assert.equal(sent[1].attribution.utm_source,'google');assert.equal(sent[1].phone,'2025550199');
 await page.reload({waitUntil:'networkidle'});
 await page.locator('.campaign-visual').scrollIntoViewIfNeeded();
 await page.waitForFunction(()=>[...document.querySelectorAll('.campaign-visual img')].every(i=>i.complete&&i.naturalWidth>0));
 await page.addScriptTag({content:axe});
 const accessibility=await page.evaluate(async()=>{const r=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}));});
 assert.equal(accessibility.length,0,JSON.stringify(accessibility));assert.equal(errors.length,0,errors.join('; '));
 await page.setViewportSize({width:1440,height:1000});await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:`launch/service-campaigns/${slug}-desktop.png`,fullPage:true});
 report.pages.push({slug,sizes,failedRequestKeepsData:true,retryIsIdempotent:true,trackingPhone:true,serviceSelection:true,accessibility,errors});await page.close();
}
 // Run production-host tracking against intercepted local assets and mocked providers.
 for(const slug of Object.keys(campaigns)){
  const page=await browser.newPage();let accepted=false;const leadId=crypto.randomUUID();
  await page.route('https://**/*',async route=>{
   const url=new URL(route.request().url());
   if(url.pathname==='/api/leads')return route.fulfill({status:accepted?202:503,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'https://floodmitigators.com'},body:JSON.stringify(accepted?{ok:true,accepted:true,leadId,testMode:false}:{ok:false})});
   if(url.hostname!=='floodmitigators.com')return route.fulfill({body:'',contentType:'application/javascript'});
   try{let file=path.join('dist',url.pathname);if((await fs.stat(file)).isDirectory())file=path.join(file,'index.html');const type=file.endsWith('.html')?'text/html':file.endsWith('.js')?'application/javascript':file.endsWith('.css')?'text/css':undefined;await route.fulfill({status:200,body:await fs.readFile(file),contentType:type});}catch{await route.fulfill({status:404,body:'Not found'});}
  });
  await page.goto(`https://floodmitigators.com/${slug}/?utm_source=google&gclid=isolated-test`,{waitUntil:'networkidle'});
  const counts=()=>page.evaluate(()=>({google:(window.dataLayer||[]).filter(x=>Object.prototype.toString.call(x)==='[object Arguments]'&&x[0]==='event'&&x[1]==='conversion').length,meta:(window.fbq?.queue||[]).filter(x=>x[0]==='trackSingle'&&x[2]==='Lead').length}));
  assert.deepEqual(await counts(),{google:0,meta:0});
  const form=page.locator('[data-landing-lead]');await form.locator('select').selectOption({index:1});await form.locator('[name=name]').fill('QA private test');await form.locator('[name=phone]').fill('2025550199');await form.locator('[name=zip]').fill('77063');await form.locator('[name=contactConsent]').check();
  await form.locator('[type=submit]').click();await page.locator('.lp-form-error').waitFor({state:'visible'});assert.deepEqual(await counts(),{google:0,meta:0});
  accepted=true;await form.locator('[type=submit]').click();await page.locator('.lp-form-success').waitFor({state:'visible'});assert.deepEqual(await counts(),{google:1,meta:1});
  const events=await page.evaluate(()=>JSON.stringify(window.dataLayer)+JSON.stringify(window.fbq?.queue));assert(!events.includes('2025550199')&&!events.includes('QA private test'));
  report.tracking.push({slug,failedRequestExcluded:true,acceptedReceiptOnly:true,counts:await counts(),contactDetailsExcluded:true});await page.close();
 }
}finally{await browser.close();server.close();await fs.writeFile('launch/service-campaigns/results.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));}
