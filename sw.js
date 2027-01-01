/* Offline shell. A unique, scope-specific cache never clears other apps.
 * Increment VERSION whenever changing app files in a future release.
 */
'use strict';
const VERSION = '1.0.3';
const PREFIX = 'wealth-goal-planner-' + new URL(self.registration.scope).pathname + '-';
const CACHE = PREFIX + VERSION;
const ASSETS = ['./','./index.html','./styles.css','./engine.js','./app.js','./manifest.webmanifest','./assets/icon.svg','./assets/icon-192.png','./assets/icon-512.png','./assets/icon-maskable.png'];
ASSETS.push(...['buymeacoffee','wallet-of-satoshi','bitcoin-onchain','usdb-spark'].map(name=>'./assets/'+name+'-qr.png'));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)));
  // An update waits for old tabs to close to avoid mixing incompatible assets.
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url),scope=self.registration.scope;
  if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(scope))return;
  // Serve a consistent, versioned app shell; installation of new sw.js preloads
  // the new release atomically. A normal tab-close and reopen activates updates.
  if(request.mode==='navigate'){
    // Leave the sitemap and other static documents to the server.
    if(url.pathname!==new URL(scope).pathname&&url.pathname!==new URL('index.html',scope).pathname)return;
    event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match('./index.html'))||fetch(request)));
    return;
  }
  event.respondWith(caches.open(CACHE).then(async cache=>{
    const cached=await cache.match(request,{ignoreSearch:true});
    return cached||fetch(request);
  }));
});
