// Apply the English advertising layout after locale generation so Spanish stays unchanged.
import {readFile,writeFile} from 'node:fs/promises';
import {load} from 'cheerio';
import {services} from '../src/data/services.ts';
import {expandedServices} from '../src/data/expansion.ts';
import {englishPages} from './locale-shared.mjs';

const servicePaths=new Set([...services,...expandedServices].map(s=>`/${s.slug}/`));
let serviceCount=0,areaCount=0;
for(const {file,path} of await englishPages()){
 const service=servicePaths.has(path),area=/^\/service-areas\/[^/]+\/$/.test(path);
 const englishOnly=(await readFile(file,'utf8')).includes('data-english-only-landing="true"');
 if(!service&&!area&&!englishOnly)continue;
 const html=(await readFile(file,'utf8')).replaceAll('(281) 849-1082','(346) 522-4469').replaceAll('+12818491082','+13465224469');
 const $=load(html);
 $('body').attr('data-focused-landing','english');
 if(englishOnly){
  $('.topbar,.language-switch').remove();
  $('.mbar [data-book]').replaceWith('<a class="btn btn-primary" href="#request-estimate">Request estimate</a>');
 }
 const call=$('#nav .nav-phone').clone().removeClass('nav-phone navlink').addClass('lp-header-call');
 $('#nav,#menuBtn').remove();
 $('#hdr > .wrap').append(call);
 $('#hdr .brand').each((_,el)=>{const brand=$(el);brand.replaceWith($('<div class="brand"></div>').append(brand.contents()));});
 $('footer.footer').replaceWith('<footer class="footer lp-focused-footer"><div class="wrap"><p>Flood Mitigators · Houston, TX</p><p><a href="tel:+13465224469">(346) 522-4469</a> · <a href="/privacy/" target="_blank" rel="noopener">Privacy policy</a></p></div></footer>');
 // Keep calls, form actions, in-page anchors, privacy, and the same page's language switch.
 $('a[href]').each((_,el)=>{
  const a=$(el),href=a.attr('href')||'';
  if(href.startsWith('tel:')||href.startsWith('#')||a.is('[data-language]'))return;
  if(href==='/privacy/'){a.attr({target:'_blank',rel:'noopener'});return;}
  if(a.is('.btn')){const button=$('<button type="button" data-book="install"></button>').attr('class',a.attr('class')||'').append(a.contents());a.replaceWith(button);}
  else a.replaceWith(a.contents());
 });
 $('head style[data-focused-landing-style]').remove();
 $('head').append('<style data-focused-landing-style>#hdr>.wrap{display:flex;align-items:center;justify-content:space-between;gap:12px}.lp-header-call{white-space:nowrap}.lp-focused-footer .wrap{display:block;padding-top:24px;padding-bottom:24px}.lp-focused-footer p{margin:6px 0}@media(max-width:420px){.lp-header-call{font-size:12px;padding:10px}.header .brand-logo{max-width:165px}}@media(max-width:360px){.header .brand-logo{max-width:132px}.lp-header-call svg{display:none}}</style>');
 await writeFile(file,$.html());if(service)serviceCount++;else if(area)areaCount++;
}
console.log(`Prepared ${serviceCount} English service LPs and ${areaCount} English location LPs with tracking phone (346) 522-4469.`);
