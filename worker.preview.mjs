import forms from './worker.forms.mjs';
export default {
 async fetch(request,env,ctx){
  const path=new URL(request.url).pathname;
  if(path==='/api/leads'||path==='/health')return forms.fetch(request,env,ctx);
  const response=await env.ASSETS.fetch(request);
  const headers=new Headers(response.headers);headers.set('X-Robots-Tag','noindex, follow');
  return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
 },
 scheduled:forms.scheduled
};
