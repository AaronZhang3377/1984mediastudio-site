'use strict';
const CACHE='bible-atlas-v4-shell', SCOPE=self.registration.scope;
const SHELL=['./','./index.html','./style.css','./app.js','./favicon.svg','./assets/atlas-rare-glyphs.otf','./corrections.html','./assets/books.json','./assets/places.json','./assets/daniel.webp','./assets/satellite.jpg','./assets/DAN.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('bible-atlas-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(SCOPE))return;
const url=new URL(e.request.url);if(url.search||(!/\.(?:json|webp|jpg|svg|css|js|html|otf|txt)$/.test(url.pathname)&&e.request.mode!=='navigate'))return;
e.respondWith((async()=>{let cache=await caches.open(CACHE);try{let res=await fetch(e.request);if(res.ok&&res.type==='basic')await cache.put(e.request,res.clone());return res}catch(err){let stored=await cache.match(e.request);if(stored)return stored;if(e.request.mode==='navigate'){stored=await cache.match(new URL('index.html',SCOPE).href);if(stored)return stored}throw err}})())});
