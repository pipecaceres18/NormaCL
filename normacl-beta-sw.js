// Scope específico de la biblioteca beta. No interfiere con la PWA estable.
const own = new URL('./biblioteca.html', self.location.href);
const version = new URL('./normacl-version.json', self.location.href);
self.addEventListener('install', event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event=>event.waitUntil(self.clients.claim()));
// Solo actualiza la navegación beta y el marcador de versión desde la red.
// No se guarda contenido, consultas, códigos, respuestas, reportes ni legislación.
self.addEventListener('fetch', event=>{
  const r=event.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==own.origin)return;
  if((r.mode==='navigate'&&u.pathname===own.pathname)||u.pathname===version.pathname){
    event.respondWith(fetch(r,{cache:'no-store'}));
  }
});
