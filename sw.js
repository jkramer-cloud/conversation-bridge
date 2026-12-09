'use strict';
const CACHE='conversation-bridge-shell-v1.0';
const assets=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const urls=assets.map(x=>new URL(x,self.registration.scope).href);
const index=urls[0];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(urls.map(x=>new Request(x,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith('conversation-bridge-shell-')&&key!==CACHE)await caches.delete(key)}await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;const scope=new URL(self.registration.scope);if(r.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===new URL(index).pathname)){event.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(index);return hit||fetch(r)})());return}if(urls.includes(u.href)){event.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(r)||fetch(r)})())}});
