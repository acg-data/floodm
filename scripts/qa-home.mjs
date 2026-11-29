import { chromium } from './browser.mjs';
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { startServer } from './serve.mjs';
const require = createRequire(import.meta.url);
const axe = await readFile(require.resolve('axe-core/axe.min.js'), 'utf8');
const directory = 'qa-bilingual/home-refresh';
await mkdir(directory, { recursive: true });
const server = await startServer(4394, '127.0.0.1');
const browser = await chromium.launch();
const results = { errors: [], accessibility: [], flows: [], screenshots: [], metrics: [] };
const assert = (value, message) => { if (!value) throw Error(message); };
// Measured before this approved simplification; no local QA artifact is required.
const baseline = [{width:1440,height:15536},{width:390,height:24921}];
async function accessibility(page, label) {
  await page.addScriptTag({content:axe});
  const issues=await page.evaluate(async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
  results.accessibility.push({label,issues});
}
try {
  const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
  page.on('pageerror',error=>results.errors.push(error.message));
  await page.route('mailto:*',route=>route.abort());
  // This suite retains explicit coverage of the optional unconfigured fallback.
  // The configured submission/receipt contract is covered in qa-ad-forms.mjs.
  await page.addInitScript(()=>document.addEventListener('DOMContentLoaded',()=>{document.body.dataset.leadEndpoint='';}));
  for(const language of ['en','es']){
    const prefix=language==='es'?'/es':'';
    const url='http://127.0.0.1:4394'+prefix+'/';
    await page.goto(url,{waitUntil:'networkidle'});
    await page.evaluate(async()=>{await document.fonts.ready;for(const image of document.images){image.loading='eager';await image.decode().catch(()=>{});}});
    assert(!await page.locator('#reports,#snapForm,#areas,.houston-coverage,#houston-facts,#runoff,#crew,#about,#credentials,.aftercare,.project-gallery,.res-grid,.trust').count(),'Removed home content remains');
    assert(!await page.locator('a[href*="/reports/"]').count(),'Home promotes remote reports');
    assert(await page.locator('.home-services .svc').count()===7,'Home must show all seven drainage installation options');
    assert((await page.locator('.home-services a[href$="/culvert-installation-houston/"] img').getAttribute('src')).includes('culvert-installation'),'Culvert card photo missing');
    assert(await page.locator('#eService option').count()===29,'Estimate form must include all 27 services plus prompt and help option');
    assert(await page.locator('.maintenance-options a').count()===4,'Home must show all four cleaning and maintenance options');
    assert(await page.locator('.home-root-care a').count()===1,'Root Re-Router soil-care option missing');
    for(const href of await page.locator('.home-services .svc,.maintenance-options a,.home-root-care a').evaluateAll(links=>links.map(a=>a.getAttribute('href')))) assert((await readFile('dist'+href+'index.html','utf8')).length>0,'Service link has no destination: '+href);
    assert(await page.locator('#faq details').count()===4,'Home must show four FAQs');
    assert(await page.locator('.home-hero + .mini-credentials .credential-pop-row li').count()===6,'Six credentials must sit directly below the hero');
    assert(!await page.locator('.home-hero-wave').count(),'Decorative wave remains behind credentials');
    assert(await page.locator('.credential-pop-row').evaluate(el=>{const hero=document.querySelector('.home-hero').getBoundingClientRect();return el.getBoundingClientRect().top>=hero.bottom&&parseFloat(getComputedStyle(el).marginTop)>=0}),'Credential row overlaps hero');
    assert(await page.locator('.credential-pop-row a').evaluateAll(links=>links.every(el=>{const s=getComputedStyle(el);return s.boxShadow==='none'&&s.backgroundColor==='rgba(0, 0, 0, 0)'&&s.transform==='none'})),'Credentials still have decorated tiles');
    assert(await page.locator('.mini-credentials + .interactive-home').count()===1,'Interactive house is not the next feature');
    assert(await page.locator('[data-house-spot]').count()===18,'Eleven problems and seven system parts missing');
    assert((await page.locator('[data-house-group="problems"] img').getAttribute('src')).includes('houston-drainage-problems-v2-1600.webp'),'Cutaway problem image missing');
    assert((await page.locator('[data-review-card] blockquote').allTextContents()).join('|')==='“John and Manny were incredibly helpful from day one”|“the communication was great. He was very knowledgeable.”|“their integrity and transparency”','Original review excerpts changed');
    assert(!await page.locator('details.reviews-location').count(),'Google location must not be a dropdown');
    assert(await page.locator('.reviews-location iframe[data-google-business-map]').isVisible(),'Google location must be visible');
    assert(await page.locator('iframe[data-google-business-map]').count()===1,'Google Business widget missing');
    assert(await page.locator('#dd-locations a').count()===18,'Locations dropdown missing communities');
    assert(!await page.locator('a').evaluateAll(a=>a.some(el=>getComputedStyle(el).textDecorationLine.includes('underline'))),'Link underlines returned');
    for(const width of [1789,1440,1280,1081,1024,768,414,390,375,320]){
      await page.setViewportSize({width,height:844});
      for(const [mode,total] of [['problems',11],['system',7]]){
        await page.locator('[data-house-view="'+mode+'"]').click();
        const group=page.locator('[data-house-group="'+mode+'"]');
        await group.waitFor({state:'visible'});
        assert(await group.locator('img').evaluate(img=>img.complete&&img.naturalWidth>0),'Picture not decoded');
        for(let i=0;i<total;i++){
          await group.locator('select').selectOption(String(i));
          assert(await group.locator('[data-house-panel="'+i+'"]').isVisible(),'Selection failed '+language+' '+mode+' '+i+' at '+width);
          assert(await page.locator('[data-house-panel]:visible').count()===1,'Multiple explanations');
          const pin=group.locator('[data-house-spot="'+i+'"]');
          assert(await pin.isVisible()&&await pin.getAttribute('aria-pressed')==='true','Selected marker missing');
          assert(await group.locator('[data-house-scene]').evaluate(el=>el.style.transform.includes('scale(')&&!el.style.transform.endsWith('scale(1)')),'Picture does not zoom');
          const href=await group.locator('[data-house-panel="'+i+'"] a').getAttribute('href');
          assert(language==='es'?href.startsWith('/es/'):!href.startsWith('/es/'),'Link language mismatch');
          const targets=await group.locator('[data-house-spot]:visible').evaluateAll(pins=>pins.map(p=>{const r=p.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height};}));
          assert(targets.every(p=>p.w>=43&&p.h>=43),'Marker touch target too small');
          for(let a=0;a<targets.length;a++)for(let b=a+1;b<targets.length;b++){
            const p=targets[a],q=targets[b];
            assert(!(p.x<q.x+q.w&&p.x+p.w>q.x&&p.y<q.y+q.h&&p.y+p.h>q.y),'Marker targets overlap '+width);
          }
          if(width<=900){
            const bounds=await group.locator('[data-house-panel="'+i+'"]').evaluate(el=>{const r=el.getBoundingClientRect();return{top:r.top,bottom:r.bottom};});
            assert(bounds.top>=80&&bounds.bottom<=844,'Phone explanation off-screen '+language+' '+mode+' '+i+' at '+width+': '+JSON.stringify(bounds));
          }
        }
        await group.locator('[data-house-reset]').click();
        assert(await group.locator('[data-house-overview]').isVisible(),'Whole home reset failed');
        assert(await group.locator('[data-house-scene]').evaluate(el=>el.style.transform.endsWith('scale(1)')),'Reset left image cropped');
        // Every marker visible in the overview has an actual click action.
        const indices=await group.locator('[data-house-spot]:visible').evaluateAll(p=>p.map(x=>x.dataset.houseSpot));
        for(const index of indices){
          await group.locator('[data-house-spot="'+index+'"]').click();
          assert(await group.locator('[data-house-panel="'+index+'"]').isVisible(),'Marker click failed');
          await group.locator('[data-house-reset]').click();
        }
        if([1440,390].includes(width)){
          await accessibility(page,language+' '+mode+' overview '+width);
          const whole=directory+'/cutaway-'+language+'-'+mode+'-'+width+'.png';
          await page.locator('.interactive-home').screenshot({path:whole});results.screenshots.push(whole);
          await group.locator('[data-house-basement]').click();
          const expected=mode==='problems'?'10':'3';
          assert(await group.locator('select').inputValue()===expected,'Basement button failed');
          const close=directory+'/basement-'+language+'-'+mode+'-'+width+'.png';
          await page.locator('.interactive-home').screenshot({path:close});results.screenshots.push(close);
          await accessibility(page,language+' '+mode+' basement '+width);
          await group.locator('[data-house-reset]').click();
        }
      }
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow at '+width+' '+language);
      if([1440,390].includes(width)){
        const metrics=await page.evaluate(width=>({width,height:document.documentElement.scrollHeight,sections:document.querySelectorAll('main section').length,words:document.querySelector('main').innerText.split(/\s+/).length}),width);
        results.metrics.push({language,...metrics});
        assert(metrics.height<baseline.find(v=>v.width===width).height*.65,'Home no longer substantially shorter');
      }
    }
    await page.setViewportSize({width:390,height:844});
    await page.locator('[data-house-view="problems"]').click();
    const group=page.locator('[data-house-group="problems"]');
    await group.waitFor({state:'visible'});
    await group.locator('[data-house-spot="0"]').focus();await page.keyboard.press('End');
    assert(await group.locator('select').inputValue()==='10','End key failed');
    await page.keyboard.press('ArrowRight');
    assert(await group.locator('select').inputValue()==='0','Arrow wrap failed');
    await page.keyboard.press('ArrowDown');
    assert(await group.locator('select').inputValue()==='1','ArrowDown failed');
    await group.locator('[data-house-next]').click();
    assert(await group.locator('select').inputValue()==='2','Next failed');
    await group.locator('[data-house-prev]').click();
    assert(await group.locator('select').inputValue()==='1','Previous failed');
    await page.evaluate(()=>{
      document.querySelector('[data-house-view="system"]').click();
      document.querySelector('[data-house-view="problems"]').click();
      document.querySelector('[data-house-view="system"]').click();
    });
    await page.locator('[data-house-group="system"]').waitFor({state:'visible'});
    assert(await page.locator('[data-house-view="system"]').getAttribute('aria-pressed')==='true','Rapid mode switching race');
    await page.locator('.reviews-location').scrollIntoViewIfNeeded();
    assert(await page.locator('iframe[data-google-business-map]').isVisible(),'Google map is not visible');
    await accessibility(page,language+' visible Google location');
    for(const width of [1280,390]){
      await page.setViewportSize({width,height:900});await page.evaluate(()=>scrollTo(0,0));
      if(width===390)await page.locator('#menuBtn').click();
      await page.locator('[aria-controls="dd-locations"]').click();
      assert(await page.locator('#dd-locations').isVisible(),'Locations did not open');
      await page.keyboard.press('Escape');
      assert(await page.locator('#dd-locations').isHidden(),'Locations did not close');
      if(width===390)await page.keyboard.press('Escape');
    }
    results.flows.push(language+': 18 selections and visible marker clicks at ten widths; real image switch; basement zoom; whole home reset; adjacent visible phone results; no overlapping 44px targets; keyboard; race handling; localized links; Google map and Locations');
    const submit = page.locator('#estimateForm button[type=submit]');
    await submit.click();
    assert((await page.locator('#estimateErr').innerText()).startsWith(language==='es'?'Elige':'Choose'), 'Service validation language');
    await page.locator('#eService').selectOption('Yard drainage & French drains');
    await page.locator('#eAddress').fill('abc'); await submit.click();
    assert(await page.locator('#eAddress').getAttribute('aria-invalid')==='true', 'Missing address validation');
    await page.locator('#eAddress').fill('123 Main St, Houston, TX');
    await page.locator('#eName').fill('Preview Test');
    await page.locator('#eEmail').fill('invalid'); await submit.click();
    assert(await page.locator('#eEmail').getAttribute('aria-invalid')==='true', 'Missing email validation');
    await page.locator('#eEmail').fill('test@example.com');
    await page.locator('#ePhone').fill('123'); await submit.click();
    assert(await page.locator('#ePhone').getAttribute('aria-invalid')==='true', 'Missing phone validation');
    await page.locator('#ePhone').fill('2815550100'); await submit.click();
    assert(await page.locator('#eConsent').getAttribute('aria-invalid')==='true', 'Missing contact consent validation');
    await page.locator('#eConsent').check(); await submit.click();
    await page.locator('#estimateDone').waitFor();
    assert((await page.locator('#estimateDoneH').innerText())===(language==='es'?'Un último paso.':'One last step.'), 'Email-app fallback falsely claims receipt');
    results.flows.push(`${language}: validation and honest email-app fallback`);

    // Exercise the new UI's failure/retry state without sending data externally.
    await page.goto(url, { waitUntil:'networkidle' });
    await page.evaluate(() => { document.body.dataset.leadEndpoint='/qa-estimate'; });
    let fail = true; let payload;
    await page.route('**/qa-estimate', async route => { payload=route.request().postDataJSON(); await route.fulfill({status:fail?503:202,contentType:'application/json',body:JSON.stringify(fail?{ok:false}:{ok:true,accepted:true,leadId:'isolated-home-form-test',testMode:true})}); });
    await page.locator('#eService').selectOption('Sump pumps');
    await page.locator('#eAddress').fill('123 Main St, Houston, TX');
    await page.locator('#eName').fill('Preview Test');
    await page.locator('#ePhone').fill('2815550100');
    await page.locator('#eConsent').check(); await submit.click();
    await page.locator('#estimateErr').waitFor();
    assert(await submit.isEnabled(),'Submit cannot retry after server failure');
    fail=false; await submit.click(); await page.locator('#estimateDone').waitFor();
    assert((await page.locator('#estimateDoneH').innerText())===(language==='es'?'Recibimos tu solicitud.':'Your request is in.'), 'Sent confirmation language');
    assert(payload.address==='123 Main St, Houston, TX' && payload.phone==='2815550100' && !!payload.consent,'Estimate payload incomplete');
    assert(payload.service===(await page.locator('#eService option:checked').textContent()).trim(),'Localized service label not submitted');
    await page.unroute('**/qa-estimate');
    results.flows.push(`${language}: server failure, retry and successful confirmation (mock endpoint)`);
    await page.goto('http://127.0.0.1:4394'+prefix+'/resources/houston-rainfall-flood-facts/',{waitUntil:'networkidle'});
    assert(await page.locator('.houston-fact').count()===4,'Sourced rainfall facts were lost');
    const summary=page.locator('.rain-data summary');await summary.focus();await page.keyboard.press('Enter');
    assert(await page.locator('.rain-data table').isVisible(),'Rainfall table keyboard failed');
    const monthly=await page.locator('.rain-data tbody td').allTextContents();
    assert(monthly.length===12&&Math.abs(monthly.reduce((sum,v)=>sum+Number(v),0)-51.84)<.001,'Rainfall totals changed');
    await accessibility(page,language+' relocated rainfall facts');
    await page.goto('http://127.0.0.1:4394'+prefix+'/runoff-calculator/',{waitUntil:'networkidle'});
    await page.locator('[data-rain="10"]').click();
    assert(await page.locator('#gal').innerText()==='14,952','Calculator changed after relocation');
    results.flows.push(language+': rainfall facts, table and calculator preserved on dedicated pages');
    const fallback=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
    const noJs=await fallback.newPage();await noJs.goto(url);
    assert(await noJs.locator('[data-house-panel]:visible').count()===18,'No-JavaScript explanations missing');
    assert(await noJs.locator('[data-house-group]:visible').count()===2,'No-JavaScript illustrations missing');
    assert(await noJs.locator('[data-house-spot]').first().isHidden(),'Inert hotspots shown without JavaScript');
    await fallback.close();
  }
  // A failed second picture leaves the first usable, with an explicit retry.
  const failure=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});
  const failingPage=await failure.newPage();let failImage=true;
  await failingPage.route(/\/assets\/(?:photos\/houston-drainage-system-v2-\d+|optimized\/houses\/system-\d+-[a-z0-9]+)\.webp(?:\?.*)?$/,route=>failImage?route.abort():route.continue());
  await failingPage.goto('http://127.0.0.1:4394/',{waitUntil:'networkidle'});
  await failingPage.locator('[data-house-view="system"]').click();
  await failingPage.locator('[data-house-error]').waitFor({state:'visible'});
  assert(await failingPage.locator('[data-house-group="problems"]').isVisible(),'Failed load hid usable view');
  failImage=false;
  await failingPage.locator('[data-house-retry]').click();
  await failingPage.locator('[data-house-group="system"]').waitFor({state:'visible'});
  assert(await failingPage.locator('[data-house-error]').isHidden(),'Retry did not clear error');
  await failure.close();
  // Verify loading feedback while a picture is genuinely pending, then cancel it.
  const delayed=await browser.newContext({viewport:{width:390,height:844}});
  const delayPage=await delayed.newPage();let release;const gate=new Promise(resolve=>release=resolve);
  await delayPage.route(/\/assets\/(?:photos\/houston-drainage-system-v2-\d+|optimized\/houses\/system-\d+-[a-z0-9]+)\.webp(?:\?.*)?$/,async route=>{await gate;await route.continue();});
  await delayPage.goto('http://127.0.0.1:4394/',{waitUntil:'domcontentloaded'});
  await delayPage.locator('[data-house-view="system"]').click();
  await delayPage.locator('[data-house-loading]').waitFor({state:'visible'});
  await delayPage.locator('[data-house-view="problems"]').click();
  release();
  await delayPage.waitForLoadState('networkidle');
  assert(await delayPage.locator('[data-house-group="problems"]').isVisible(),'Stale load overrode latest choice');
  await delayed.close();
  results.flows.push('Image loading status, failed-load recovery, retry and cancellation of a pending view verified');
  await writeFile(directory+'/results.json',JSON.stringify(results,null,2));
  assert(!results.errors.length,'Page errors: '+results.errors.join('; '));
  assert(!results.accessibility.some(v=>v.issues.length),'Accessibility: '+JSON.stringify(results.accessibility.filter(v=>v.issues.length)));
  console.log('Short home passed: complete cutaway, 18 selections, two real views, basement close-up, keyboard/touch controls, visible phone results, ten widths, loading/error/retry, bilingual estimate flows, no-JavaScript fallback, Google widget, facts/calculator and accessibility.');
  console.log(JSON.stringify(results.metrics));
}finally{await browser.close();server.close();}
