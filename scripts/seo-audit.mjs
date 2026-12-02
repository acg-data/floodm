// Build-time SEO contract for both languages. No live credentials or network needed.
import {readFile,readdir,writeFile,mkdir,stat} from 'node:fs/promises';
import {join,relative} from 'node:path';
import {load} from 'cheerio';
const arg=name=>process.argv.find(x=>x.startsWith('--'+name+'='))?.split('=').slice(1).join('=');
const root=arg('dir')||'dist',environment=arg('environment')||'staging',origin='https://floodmitigators.com';
if(!['production','staging'].includes(environment))throw Error('Use --environment=production or staging');
const plan=JSON.parse(await readFile('seo/page-plan.json','utf8'));
const legacy=JSON.parse(await readFile('seo/legacy-urls.json','utf8'));
const campaignPaths=new Set(JSON.parse(await readFile('seo/ad-landing-pages.json','utf8')).paths);
const pages=[],errors=[],warnings=[];
const error=(path,issue)=>errors.push({path,issue});
async function walk(dir){for(const e of await readdir(dir,{withFileTypes:true})){const file=join(dir,e.name);if(e.isDirectory())await walk(file);else if(e.name.endsWith('.html')){
 const raw='/'+relative(root,file).replaceAll('\\','/'),path=raw.endsWith('/index.html')?raw.slice(0,-10):raw;
 const $=load(await readFile(file,'utf8')),canonical=$('link[rel=canonical]').attr('href'),isError=path.endsWith('404.html');
 pages.push({path,file,$,canonical,isError,title:$('head > title').text(),description:$('meta[name=description]').attr('content')||'',noindex:($('meta[name=robots]').attr('content')||'').includes('noindex'),lang:$('html').attr('lang'),alternates:$('link[rel=alternate][hreflang]').map((_i,e)=>({lang:$(e).attr('hreflang'),href:$(e).attr('href')})).get(),links:$('a[href]').map((_i,e)=>$(e).attr('href')).get()});
}}}await walk(root);
const byPath=new Map(pages.map(p=>[p.path,p])),byCanonical=new Map(pages.filter(p=>p.canonical).map(p=>[p.canonical,p]));
const isUtility=path=>/^\/(?:es\/)?(?:privacy|thank-you)\/$/.test(path)||campaignPaths.has(path);
const planByPath=new Map(plan.rows.flatMap(p=>[[p.path,p],[p.spanishPath,p]]));
for(const p of pages){
 const {$,path}=p;
 if($('h1').length!==1)error(path,'Expected exactly one H1');
 if(!p.title||p.title.length>70||p.title.length<10)error(path,'Search title outside editorial 10–70 character range');
 if(p.description.length<70||p.description.length>170)error(path,'Search description outside editorial 70–170 character range');
 if(p.lang!==(path.startsWith('/es/')?'es-US':'en-US'))error(path,'Document language mismatch');
 if($('meta[name=viewport]').attr('content')?.includes('width=device-width')!==true)error(path,'Missing responsive viewport');
 if($('meta[property="og:title"]').attr('content')!==p.title)error(path,'Social title does not match search title');
 if($('meta[property="og:description"]').attr('content')!==p.description)error(path,'Social description does not match search description');
 if(p.isError){
  if(!p.noindex)error(path,'404 must remain noindex');
  if(p.canonical||p.alternates.length)error(path,'404 must not publish canonical or language alternatives');
 }else{
  if(p.canonical!==origin+path)error(path,'Canonical must be absolute and match this language URL');
  if($('meta[property="og:url"]').attr('content')!==p.canonical)error(path,'Social URL/canonical mismatch');
  const expectedNoindex=environment==='staging'||isUtility(path);
  if(p.noindex!==expectedNoindex)error(path,'Indexing state does not match environment/utility policy');
  const entry=planByPath.get(path);
  if(!entry&&!campaignPaths.has(path))error(path,'Built page missing from the editorial inventory');
  if(environment==='production'&&entry&&!['existing','approved'].includes(entry.status))error(path,'Proposed page built before evidence approval');
  const english=path.startsWith('/es/')?path.slice(3):path;
  if(campaignPaths.has(path)&&p.alternates.length)error(path,'English-only campaign must not publish language alternatives');
  for(const [lang,href]of campaignPaths.has(path)?[]:[['en-US',origin+english],['es-US',origin+'/es'+english],['x-default',origin+english]]){
   if(!p.alternates.some(a=>a.lang===lang&&a.href===href))error(path,'Missing or incorrect '+lang+' alternate');
  }
  for(const a of p.alternates){
   const target=byCanonical.get(a.href);
   if(!target)error(path,'Language alternate has no built canonical destination');
   else if(a.lang!=='x-default'&&!target.alternates.some(r=>r.href===p.canonical))error(path,'Missing reciprocal language alternate');
  }
 }
 for(const el of $('img').toArray()){
  const image=$(el);
  if(image.attr('alt')===undefined)error(path,'Image missing alt attribute');
  if(!(Number(image.attr('width'))>0&&Number(image.attr('height'))>0))error(path,'Image missing positive dimensions');
  const urls=[image.attr('src'),...(image.attr('srcset')||'').split(',').map(s=>s.trim().split(/\s+/)[0])].filter(Boolean);
  for(const url of urls)if(url.startsWith('/')&&!url.startsWith('//')){try{await stat(join(root,url.split('?')[0]));}catch{error(path,'Image variant does not exist: '+url)}}
 }
 const ids=new Set();
 for(const e of $('[id]').toArray()){const id=$(e).attr('id');if(ids.has(id))error(path,'Duplicate ID '+id);ids.add(id);}
 for(const href of new Set(p.links)){
  if(!href||href.startsWith('//')||(!href.startsWith('/')&&!href.startsWith(origin)&&!href.startsWith('#')))continue;
  const url=new URL(href,origin+path),target=byPath.get(url.pathname);
  if(url.pathname.endsWith('.html')&&target)continue;
  if(target){if(url.hash&&!target.$('[id]').toArray().some(e=>target.$(e).attr('id')===decodeURIComponent(url.hash.slice(1))))error(path,'Link targets missing fragment '+href);}
  else if(!url.pathname.match(/\.[a-z0-9]+$/i))error(path,'Internal page does not exist: '+href);
  else{try{await stat(join(root,url.pathname));}catch{error(path,'Internal file does not exist: '+href)}}
 }
 for(const el of $('script[type="application/ld+json"]').toArray()){
  try{const data=JSON.parse($(el).text());if(!data['@context']||!data['@type'])error(path,'JSON-LD lacks context/type');}
  catch{error(path,'Invalid JSON-LD');}
 }
}
for(const field of ['title','description']){
 const seen=new Map();
 for(const p of pages){const previous=seen.get(p[field]);if(previous)error(p.path,'Duplicate '+field+' with '+previous);else seen.set(p[field],p.path);}
}
const xml=load(await readFile(join(root,'sitemap-0.xml'),'utf8'),{xmlMode:true});
const urls=xml('url > loc').map((_i,e)=>xml(e).text()).get();
if(new Set(urls).size!==urls.length)error('sitemap','Duplicate URLs');
for(const url of urls){const p=byCanonical.get(url);if(!p||p.isError||isUtility(p.path))error('sitemap','Non-content or missing canonical URL '+url);}
for(const p of pages)if(!p.isError&&!isUtility(p.path)&&!urls.includes(p.canonical))error(p.path,'Canonical content URL absent from sitemap');
const robots=await readFile(join(root,'robots.txt'),'utf8');
if(!robots.includes(origin+'/sitemap-index.xml'))error('robots.txt','Wrong sitemap origin/path');
const redirects=new Map((await readFile(join(root,'_redirects'),'utf8')).split(/\r?\n/).filter(l=>l.trim()&&!l.trim().startsWith('#')).map(l=>l.trim().split(/\s+/)).map(([from,to,status])=>[from,{to,status}]));
for(const old of legacy){if(byPath.has(old))continue;const redirect=redirects.get(old);if(!redirect||redirect.status!=='301'||!byPath.has(redirect.to))error(old,'Legacy URL lacks retained page or direct 301 to a built destination');}
const reachable=new Set(['/','/es/']);let changed=true;
while(changed){changed=false;for(const p of pages)if(reachable.has(p.path))for(const href of p.links){if(!href.startsWith('/')&&!href.startsWith(origin))continue;const path=new URL(href,origin).pathname;if(byPath.has(path)&&!reachable.has(path)){reachable.add(path);changed=true;}}}
for(const p of pages)if(!p.isError&&!isUtility(p.path)&&!reachable.has(p.path))error(p.path,'Content page is orphaned from home navigation');
if(new Set(plan.rows.flatMap(p=>[p.path,p.spanishPath])).size!==plan.rows.length*2)error('page-plan','Editorial inventory contains duplicate language paths');
if(environment==='production'&&urls.length<250)error('page-plan','Production target requires at least 250 indexable canonical content URLs');
const report={environment,pages:pages.length,contentUrls:urls.length,legacyUrls:legacy.length,errors,warnings,plannedPagePairs:plan.rows.length};
const out=arg('output')||'qa-bilingual/seo-mobile/seo-'+environment+'.json';
await mkdir(out.slice(0,out.lastIndexOf('/'))||'.',{recursive:true});await writeFile(out,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));if(errors.length)process.exitCode=1;
