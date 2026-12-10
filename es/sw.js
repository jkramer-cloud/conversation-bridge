 'use strict';
const CACHE='conversation-bridge-bilingual-v1.1';
const SCOPE=new URL(self.registration.scope);
const ROOT=SCOPE.pathname.endsWith('/es/')?new URL('../',SCOPE):SCOPE;
const paths=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','es/index.html','es/manifest.webmanifest','es/icon-192.png','es/icon-512.png'];
const urls=paths.map(x=>new URL(x,ROOT).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(urls.map(x=>new Request(x,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const prefix=SCOPE.pathname.endsWith('/es/')?'conversation-bridge-es-':'conversation-bridge-shell-';for(const k of await caches.keys())if(k!==CACHE&&(k.startsWith(prefix)||k.startsWith('conversation-bridge-bilingual-')))await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==ROOT.origin)return;let match=null;if(r.mode==='navigate'){if(u.pathname===ROOT.pathname||u.pathname===new URL('index.html',ROOT).pathname)match=urls[0];else if(u.pathname===new URL('es/',ROOT).pathname||u.pathname===new URL('es/index.html',ROOT).pathname)match=urls[4]}else if(urls.includes(u.href))match=u.href;if(match)e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(match)||fetch(r)})())});
