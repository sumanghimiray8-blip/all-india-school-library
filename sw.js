const CACHE='all-india-school-library-v5';
const CORE=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./terms.html','./privacy.html','./student-guide.html','./papers.html','./contact.html'];

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)));
});

self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))));
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;

  event.respondWith(caches.match(request).then(cached=>{
    if(cached)return cached;
    return fetch(request).catch(error=>{
      if(request.mode==='navigate')return caches.match('./index.html');
      throw error;
    });
  }));
});
