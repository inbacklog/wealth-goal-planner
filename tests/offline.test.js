/* Unit tests for service-worker behaviour in a mocked Cache API.
 * Does not substitute for a real HTTPS deployment/install test.
 */
'use strict';
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const scope='https://inbacklog.github.io/wealth-goal-planner/';
const callbacks={};let offline=false;const buckets=new Map();
const other='unrelated-other-app-v7';buckets.set(other,new Map());
const old='wealth-goal-planner-/wealth-goal-planner/-0.9.0';buckets.set(old,new Map());
function resolve(url){return new URL(typeof url==='string'?url:url.url,scope).href;}
const caches={
 async keys(){return [...buckets.keys()];},
 async delete(key){return buckets.delete(key);},
 async open(key){if(!buckets.has(key))buckets.set(key,new Map());const store=buckets.get(key);return {
  async addAll(items){for(const item of items){const rel=item==='./'?'index.html':item.replace(/^\.\//,'');assert.ok(fs.existsSync(path.join(root,rel)),`Missing offline asset: ${rel}`);store.set(resolve(item),{body:fs.readFileSync(path.join(root,rel),'utf8'),source:'cache'});}},
  async match(request,options){const url=new URL(resolve(request));if(options&&options.ignoreSearch)url.search='';return store.get(url.href);}
 };}
};
const context={URL,caches,console,self:{registration:{scope},location:{origin:new URL(scope).origin},clients:{async claim(){}},addEventListener:(type,fn)=>callbacks[type]=fn},async fetch(request){if(offline)throw new Error('offline');return{source:'network',url:resolve(request)};}};
vm.runInNewContext(fs.readFileSync(path.join(root,'sw.js'),'utf8'),context,{filename:'sw.js'});
let count=0;
function passed(name){count++;console.log('PASS',name);}
async function lifecycle(type){let promise;callbacks[type]({waitUntil:p=>promise=p});await promise;}
async function get(url,mode='cors',method='GET'){let promise;callbacks.fetch({request:{url,mode,method},respondWith:p=>promise=p});return promise===undefined?null:await promise;}
(async()=>{
 await lifecycle('install');passed('All offline shell assets exist and are cached');
 await lifecycle('activate');assert.ok(buckets.has(other));assert.ok(!buckets.has(old));passed('Only this app’s old cache is removed; other apps preserved');
 offline=true;
 const home=await get(scope,'navigate');assert.ok(home.body.includes('Wealth Goal Planner'));passed('Offline navigation returns cached HTML');
 assert.equal(await get(scope+'sitemap.xml','navigate'),null);passed('Sitemap requests bypass the offline app shell');
 assert.equal((await get(scope+'index.html?from=link','navigate')).body,home.body);passed('Explicit index links still work offline');
 const script=await get(scope+'app.js');assert.ok(script.body.includes('COFFEE_URL'));passed('Offline JS served from app cache');
 const css=await get(scope+'styles.css?test=1');assert.ok(css.body.includes(':root'));passed('Cached shell assets tolerate query strings');
 assert.equal(await get('https://buymeacoffee.com/inbacklog','navigate'),null);passed('External donation service is not intercepted');
 assert.equal(await get('https://inbacklog.github.io/databricks-genai-cert-prep-app/','navigate'),null);passed('Other GitHub Pages apps are out of scope');
 assert.equal(await get(scope+'index.html','cors','POST'),null);passed('Non-GET requests are not intercepted');
 const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8'));
 assert.equal(manifest.start_url,'./');assert.equal(manifest.scope,'./');assert.ok(manifest.icons.some(i=>i.sizes==='192x192'));assert.ok(manifest.icons.some(i=>i.sizes==='512x512'));passed('Manifest is valid with relative scope and required icon sizes');
 console.log(`\n${count} offline/packaging unit checks passed.`);
})().catch(e=>{console.error(e);process.exit(1);});
