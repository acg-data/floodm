import {test} from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker.production.mjs';
test('www redirects to the canonical HTTPS domain with path and query intact',async()=>{
 const response=await worker.fetch(new Request('https://www.floodmitigators.com/services/?utm_source=test'),{});
 assert.equal(response.status,301);assert.equal(response.headers.get('location'),'https://floodmitigators.com/services/?utm_source=test');
});
test('preview hosts remain noindex and asset response status is preserved',async()=>{
 const response=await worker.fetch(new Request('https://example.workers.dev/missing/'),{ASSETS:{fetch:async()=>new Response('Missing',{status:404})}});
 assert.equal(response.status,404);assert.equal(response.headers.get('x-robots-tag'),'noindex, follow');
});
test('public production assets preserve the built indexing policy',async()=>{
 const response=await worker.fetch(new Request('https://floodmitigators.com/services/'),{ASSETS:{fetch:async()=>new Response('Page')}});
 assert.equal(response.status,200);assert.equal(response.headers.get('x-robots-tag'),null);
});
test('retired WordPress paths never contact the former host',async()=>{
 const original=globalThis.fetch;
 try{globalThis.fetch=async()=>{throw Error('Former host must not be contacted')};const request=new Request('https://floodmitigators.com/wp-login.php');const response=await worker.fetch(request,{ASSETS:{fetch:async()=>new Response('Not found',{status:404})}});assert.equal(response.status,404);}
 finally{globalThis.fetch=original;}
});
