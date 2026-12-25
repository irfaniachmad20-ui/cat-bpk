// Situs ditutup: hapus salinan lama lalu lepaskan service worker ini.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cat-bpk-v')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister()));});
