import {chromium} from './browser.mjs';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {startServer} from './serve.mjs';
const require=createRequire(import.meta.url),axe=await readFile(require.resolve('axe-core/axe.min.js'),'utf8');
await mkdir('launch/screenshots',{recursive:true});
const server=await startServer(4401,'127.0.0.1'),browser=await chromium.launch();
const origin='http://127.0.0.1:4401',results={errors:[],pages:[],accessibility:[],performance:[]};
const plan=JSON.parse(await readFile('seo/page-plan.json','utf8'));
const paths=plan.rows.flatMap(r=>[r.path,r.spanishPath]);
const representatives=['/','/services/','/resources/','/retaining-walls-houston/','/irrigation-houston/','/excavation-houston/','/paving-houston/','/service-areas/cinco-ranch/','/service-areas/spring-valley-village/','/resources/french-drain-vs-catch-basin/','/flood-tips-faq/'];
let next=0;
try{
 await Promise.all(Array.from({length:4},async()=>{
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  await page.route('https://**/*',r=>r.abort());
  page.on('pageerror',e=>results.errors.push(e.message));
  while(next<paths.length){const path=paths[next++];
   const r=await page.goto(origin+path,{waitUntil:'load'});if(r.status()!==200)results.errors.push(`${path}: HTTP ${r.status()}`);
   const item={path,widths:[]};
   for(const width of [320,390,1081,1440]){
    await page.setViewportSize({width,height:900});
    const state=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,header:document.querySelector('#hdr .wrap').getBoundingClientRect().height,h1:document.querySelectorAll('h1').length,logo:document.querySelector('.header .brand-logo')?.naturalWidth}));
    item.widths.push({width,...state});
    if(state.overflow>1||state.header>91||state.h1!==1||!state.logo)results.errors.push(`${path}@${width}: ${JSON.stringify(state)}`);
   }
   results.pages.push(item);
  }await page.close();
 }));
 const p=await browser.newPage({reducedMotion:'reduce'});
 await p.route('https://**/*',r=>r.abort());
 for(const path of representatives)for(const prefix of ['', '/es']){
  await p.setViewportSize({width:390,height:844});await p.goto(origin+prefix+path,{waitUntil:'networkidle'});
  await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,10));}scrollTo(0,0)});
  await p.addScriptTag({content:axe});const violations=await p.evaluate(async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})));
  results.accessibility.push({path:prefix+path,violations});
  const broken=await p.evaluate(()=>[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src));if(broken.length)results.errors.push(`${prefix+path}: broken images ${broken}`);
  const label=(prefix+path).replaceAll('/','_')||'home';
  if(!prefix){await p.screenshot({path:`launch/screenshots/${label}-mobile.png`,fullPage:true});await p.setViewportSize({width:1440,height:1000});await p.screenshot({path:`launch/screenshots/${label}-desktop.png`,fullPage:true});}
 }
 await p.addInitScript(()=>{
  window.__perf={lcp:0,cls:0,longTasks:0};
  new PerformanceObserver(l=>{for(const e of l.getEntries())window.__perf.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});
  new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__perf.cls+=e.value}).observe({type:'layout-shift',buffered:true});
  new PerformanceObserver(l=>{for(const e of l.getEntries())window.__perf.longTasks+=Math.max(0,e.duration-50)}).observe({type:'longtask',buffered:true});
 });
 for(const path of ['/','/retaining-walls-houston/','/resources/french-drain-vs-catch-basin/']){
  await p.setViewportSize({width:390,height:844});const cdp=await p.context().newCDPSession(p);await cdp.send('Network.enable');await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:93750});await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});await p.goto(origin+path,{waitUntil:'networkidle'});await p.waitForTimeout(700);
  results.performance.push({path,conditions:'Local HTTP, 1.6 Mbps download, 150 ms latency, 4x CPU slowdown; external embeds blocked',...await p.evaluate(()=>({lcpMs:window.__perf.lcp,cls:window.__perf.cls,tbtProxyMs:window.__perf.longTasks,domContentLoadedMs:performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd}))});await cdp.detach();
 }
 await writeFile('launch/browser-qa.json',JSON.stringify(results,null,2)+'\n');
 const failures=results.accessibility.filter(x=>x.violations.length);console.log(JSON.stringify({pages:results.pages.length,errors:results.errors,accessibilityScans:results.accessibility.length,accessibilityFailures:failures,performance:results.performance},null,2));
 if(results.errors.length||failures.length)process.exitCode=1;
}finally{await browser.close();server.close();}
