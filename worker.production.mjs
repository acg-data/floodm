// A route deployment preserves the existing WordPress origin for old media
// URLs and administration. The public website is served from static assets.
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(url.hostname==='www.floodmitigators.com'||(url.hostname==='floodmitigators.com'&&url.protocol!=='https:')){
   url.hostname='floodmitigators.com';url.protocol='https:';
   return Response.redirect(url.href,301);
  }
  if(url.hostname==='floodmitigators.com'&&/^\/(?:wp-content(?:\/|$)|wp-includes(?:\/|$)|wp-admin(?:\/|$)|wp-json(?:\/|$)|wp-login\.php$|xmlrpc\.php$)/.test(url.pathname)){
   // Route subrequests reach the existing origin without invoking this Worker.
   return fetch(request,{cf:{resolveOverride:'wordpress-origin.floodmitigators.com'}});
  }
  const response=await env.ASSETS.fetch(request);
  if(url.hostname.endsWith('.workers.dev')){
   const headers=new Headers(response.headers);headers.set('X-Robots-Tag','noindex, follow');
   return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
  }
  return response;
 }
};
