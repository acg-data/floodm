const ORIGINS=new Set(['https://floodmitigators.com','https://www.floodmitigators.com','https://floodmitigators-preview.justin-b75.workers.dev']);
const LIVE=new Set(['https://floodmitigators.com','https://www.floodmitigators.com']);
const RECIPIENTS=['info@floodmitigators.com','john@floodmitigators.com','justin@aryocg.com'];
const FROM='leads@alerts.homeservicesecretshopper.com';
const RETENTION=90*86400;
const clean=(v,n=200)=>typeof v==='string'?v.trim().slice(0,n):'';
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function reply(data,status,origin){return Response.json(data,{status,headers:{'Access-Control-Allow-Origin':origin,'Vary':'Origin','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});}
async function boundedBody(request){
 const reader=request.body?.getReader();if(!reader)return '';
 let size=0;const chunks=[];
 try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>16384){await reader.cancel();throw Error('too_large');}chunks.push(value);}}
 finally{reader.releaseLock();}
 return new TextDecoder().decode(Uint8Array.from(chunks.flatMap(c=>Array.from(c))));
}
const safeAttributes=value=>Object.fromEntries(Object.entries(value&&typeof value==='object'?value:{}).filter(([k,v])=>/^(utm_(source|medium|campaign|content|term|id)|gclid|gbraid|wbraid|fbclid)$/.test(k)&&typeof v==='string').map(([k,v])=>[k,v.slice(0,250)]));
export async function notify(lead,env){
 if(lead.testMode||lead.notification?.status==='accepted')return;
 const rows={Name:lead.name,Phone:lead.phone,Email:lead.email,'Property address':lead.address,ZIP:lead.zip,Service:lead.service,Request:lead.kind,Notes:lead.notes,'Landing page':lead.landingPage,'Submitted page':lead.page,...lead.attribution,'Lead ID':lead.id,'Contact consent':lead.consentText};
 try{
  const result=await env.EMAIL.send({from:{email:FROM,name:'Flood Mitigators'},to:RECIPIENTS,replyTo:lead.email||FROM,subject:`[Flood Mitigators] ${lead.service||'Property request'} — ${lead.name}`.replace(/[\r\n]/g,' ').slice(0,180),text:Object.entries(rows).filter(([,v])=>v).map(([k,v])=>`${k}: ${v}`).join('\n'),html:`<h1>Flood Mitigators property request</h1><table>${Object.entries(rows).filter(([,v])=>v).map(([k,v])=>`<tr><th align="left">${escape(k)}</th><td>${escape(v)}</td></tr>`).join('')}</table>`});
  if(!result.messageId)throw Error('email_acceptance_unconfirmed');
  lead.notification={status:'accepted',messageId:result.messageId,attempts:(lead.notification?.attempts||0)+1,at:new Date().toISOString()};
  await env.LEADS.put('lead:'+lead.id,JSON.stringify(lead),{expirationTtl:RETENTION});
  await env.LEADS.delete('pending:'+lead.id);
 }catch(error){
  lead.notification={status:'pending',attempts:(lead.notification?.attempts||0)+1,at:new Date().toISOString()};
  await env.LEADS.put('lead:'+lead.id,JSON.stringify(lead),{expirationTtl:RETENTION});
  console.error(JSON.stringify({event:'fm_lead_notification_pending',leadId:lead.id,errorCode:clean(error?.code,80)}));
 }
}
export default {
 async fetch(request,env,ctx){
  const url=new URL(request.url),origin=request.headers.get('origin')||'';
  if(url.pathname==='/health'&&request.method==='GET')return Response.json({ok:!!env.LEADS&&!!env.EMAIL});
  if(url.pathname!=='/api/leads')return new Response('Not found',{status:404});
  if(!ORIGINS.has(origin))return reply({ok:false,error:'origin_not_allowed'},403,'null');
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type, Accept','Access-Control-Max-Age':'600','Vary':'Origin'}});
  if(request.method!=='POST')return reply({ok:false,error:'method_not_allowed'},405,origin);
  if(env.LIMITER&&!(await env.LIMITER.limit({key:request.headers.get('cf-connecting-ip')||'unknown'})).success)return reply({ok:false,error:'rate_limited'},429,origin);
  let data;
  try{const raw=await boundedBody(request);data=request.headers.get('content-type')?.includes('application/json')?JSON.parse(raw):Object.fromEntries(new URLSearchParams(raw));}
  catch(error){return reply({ok:false,error:error.message==='too_large'?'payload_too_large':'invalid_request'},error.message==='too_large'?413:400,origin);}
  if(!data||typeof data!=='object'||Array.isArray(data))return reply({ok:false,error:'invalid_request'},400,origin);
  if(clean(data.company)||clean(data.fax))return reply({ok:true,accepted:false},200,origin);
  const name=clean(data.name||data.fullName,160),email=clean(data.email,254),phone=clean(data.phone,40),address=clean(data.address,300),zip=clean(data.zip,10),service=clean(data.service||data.request||'Onsite property assessment',150);
  const snapshotRequest=clean(data.kind,160).includes('Snapshot')&&address.length>=6;
  if((name.length<2&&!snapshotRequest)||(!email&&!phone)||(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))||(phone&&!/^1?\d{10}$/.test(phone.replace(/\D/g,'')))||(zip&&!/^\d{5}(?:-\d{4})?$/.test(zip)))return reply({ok:false,error:'invalid_contact',message:'Check your name, contact details and property ZIP code.'},400,origin);
  if(data.contactConsent!==true&&data.contactConsent!=='yes')return reply({ok:false,error:'contact_consent_required'},400,origin);
  const id=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(data.submissionId||'')?data.submissionId:crypto.randomUUID();
  const existing=await env.LEADS.get('lead:'+id,'json');
  if(existing){if(!existing.testMode&&existing.notification?.status==='pending')ctx.waitUntil(notify(existing,env));return reply({ok:true,accepted:true,leadId:existing.id,testMode:existing.testMode,duplicate:true},202,origin);}
  const testMode=!LIVE.has(origin);
  const safePage=v=>{try{const u=new URL(v,origin);return ORIGINS.has(u.origin)?u.origin+u.pathname:origin+'/';}catch{return origin+'/';}};
  const lead={id,receivedAt:new Date().toISOString(),name,email,phone,address,zip,service,kind:clean(data.kind,160),notes:clean(data.notes||data.issue,4000),page:safePage(data.page),landingPage:safePage(data.landingPage||data.page),attribution:safeAttributes(data.attribution),testMode,consentText:'Permission to contact about this property request by phone or email.',notification:{status:testMode?'test_no_notification':'pending',attempts:0}};
  try{await env.LEADS.put('lead:'+id,JSON.stringify(lead),{expirationTtl:RETENTION});if(!testMode)await env.LEADS.put('pending:'+id,id,{expirationTtl:RETENTION});}
  catch{return reply({ok:false,error:'save_failed'},503,origin);}
  if(!testMode)ctx.waitUntil(notify(lead,env));
  if(!request.headers.get('accept')?.includes('application/json'))return Response.redirect(`${origin}/thank-you/`,303);
  return reply({ok:true,accepted:true,leadId:id,testMode},202,origin);
 },
 async scheduled(_event,env,ctx){
  ctx.waitUntil((async()=>{const pending=await env.LEADS.list({prefix:'pending:',limit:10});for(const item of pending.keys){const lead=await env.LEADS.get(item.name.replace('pending:','lead:'),'json');if(!lead||lead.testMode){await env.LEADS.delete(item.name);continue;}if((lead.notification?.attempts||0)<5)await notify(lead,env);}})());
 }
};
