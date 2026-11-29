// Cloudflare is the origin. All public pages and images are static assets.
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(url.hostname==='www.floodmitigators.com'||(url.hostname==='floodmitigators.com'&&url.protocol!=='https:')){
   url.hostname='floodmitigators.com';url.protocol='https:';
   return Response.redirect(url.href,301);
  }
  const response=await env.ASSETS.fetch(request);
  if(url.hostname.endsWith('.workers.dev')){
   const headers=new Headers(response.headers);headers.set('X-Robots-Tag','noindex, follow');
   return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
  }
  return response;
 }
};
