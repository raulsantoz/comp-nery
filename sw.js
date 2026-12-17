// Aumente o número da versão a cada atualização do app para forçar a renovação do cache.
const PREFIXO='nery-compensacao-',VERSAO=PREFIXO+'v1';
const ARQUIVOS=['./','./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting()))});
// Só apaga caches antigos DESTE projeto (não mexe nos de outros projetos do mesmo usuário).
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIXO)&&k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Abre do cache (funciona offline) e atualiza em segundo plano quando houver internet.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.open(VERSAO).then(ch=>ch.match(e.request,{ignoreSearch:true}).then(c=>{
  const rede=fetch(e.request).then(r=>{if(r&&r.ok)ch.put(e.request,r.clone());return r}).catch(()=>c||ch.match('./index.html'));
  return c||rede})))});
