// Guarda o app no aparelho para abrir sem internet.
// Com internet, pergunta ao servidor se algum arquivo mudou e só então baixa de novo: a novidade aparece na abertura seguinte.
const N='missalp6-',C=N+'v1';
const F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(N)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
async function confere(c,k,g){
  const h=await fetch(k,{method:'HEAD',cache:'no-store'}),a=g.headers.get('last-modified'),b=h.headers.get('last-modified');
  if(!h.ok||h.redirected||(a&&a===b))return;
  const r=await fetch(k,{cache:'reload'});
  if(r.ok&&!r.redirected)await c.put(k,r);
}
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const k=u.origin+u.pathname.replace(/index\.html$/,'');
  const resp=caches.open(C).then(async c=>({c,g:await c.match(k)}));
  e.respondWith(resp.then(({g})=>g?g.clone():fetch(e.request)));
  e.waitUntil(resp.then(({c,g})=>g&&confere(c,k,g)).catch(()=>{}));
});
