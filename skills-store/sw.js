/* Skills Store phone app offline shell: pages + index cached, shards runtime-cached */
var C='skills-store-v2-20261228';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){
 return c.addAll(['./','index.html','skill.html','database.html','generator.html','accessible.txt',
 'skills.css','skills.js','manifest.webmanifest','data/manifest.json',
 'data/index-00.json','data/index-01.json','data/index-02.json','data/index-03.json']);
}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){
 return Promise.all(ks.filter(function(k){return k!==C;}).map(function(k){return caches.delete(k);}));
}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(function(r){var copy=r.clone();
  caches.open(C).then(function(c){c.put(e.request,copy);});return r;
 }).catch(function(){return caches.match(e.request);}));});
