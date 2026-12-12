/* عامل الخدمة: يجعل الموقع يعمل بدون إنترنت بعد أول زيارة
   - ملفات الموقع: من الشبكة أولًا (حتى تصل التحديثات فورًا)، ومن النسخة المحفوظة عند انقطاع الإنترنت
   - الخطوط وبيانات الخرائط من مواقع خارجية: من النسخة المحفوظة أولًا لأنها لا تتغير */
const CACHE='studybh-v12';
const CORE=['./','index.html','css/style.css','js/engine.js','js/written.js','js/written_12.js','js/written_sci12.js','js/sims3.js','js/sims.js','js/sims2.js','js/app.js',
 'js/subjects/math152.js','js/subjects/physics102.js','js/subjects/chemistry102.js','js/subjects/biology102.js','js/subjects/arabic102.js',
 'js/subjects/english102.js','js/subjects/islamic302.js','js/subjects/geography102.js','js/subjects/economics101.js',
 'js/subjects/math364.js','js/subjects/math365.js','js/subjects/arabic301.js','js/subjects/islamic301.js','js/subjects/english301.js','js/subjects/art211.js','js/subjects/history103.js','js/subjects/citizenship201.js','js/subjects/citizenship301.js','js/subjects/physics31x.js','js/subjects/chemistry31x.js','js/subjects/biology316.js','icons/icon-192.png'];

self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});

self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;
 const url=new URL(req.url),same=url.origin===location.origin;
 if(same){
  e.respondWith(fetch(req).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return res})
   .catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
 }else if(/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(url.host)){
  e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp));return res})));
 }
});
