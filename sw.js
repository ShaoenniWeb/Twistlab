const version='twistlab-3b9a619f1bdc26',assets=["./", "./app.js", "./audit.js", "./cfop.js", "./core.js", "./data.js", "./free.js", "./history.js", "./icon-192.png", "./icon-512.png", "./index.html", "./insights.js", "./manifest.webmanifest", "./maskable-512.png", "./moyu-LICENSE.txt", "./moyu.js", "./offline.js", "./phases.js", "./practice.js", "./quick.js", "./reconstruct.js", "./routes.js", "./shell11.html", "./solver.js", "./stats-worker.js", "./storage.js", "./styles.css", "./timer.js", "./tracking.js", "./trainer.js", "./ux.js", "./validation.js", "./vendor/LICENSE", "./vendor/ble.js", "./vendor/cube.js", "./vendor/solve.js", "./view.js"]
const paths=new Set(assets.map(f=>new URL(f,self.registration.scope).href))
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version)
 await c.addAll(assets.filter(f=>f!=='./'&&f!=='./index.html').map(f=>new Request(f,{cache:'reload'})))
 // Both entry points must come from the same release, even if the CDN still has the old root.
 const shell=await c.match('./shell11.html')
 if(!(await shell.clone().text()).includes('src="ux.js"'))throw Error('Incomplete shell')
 await c.put('./',shell.clone())
 await c.put('./index.html',shell)
 const previous='twistlab-d41794cc0e990b'
 if((await caches.keys()).includes(previous)){
  const old=await (await caches.open(previous)).match('./')
  if(old&&!(await old.text()).includes('src="ux.js"'))await self.skipWaiting()
 }
})()))
self.addEventListener('message',e=>{if(e.data==='activate')self.skipWaiting()})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('twistlab-')&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==location.origin)return
 url.search=''
 if(!paths.has(url.href))return
 e.respondWith((async()=>{
  const cache=await caches.open(version)
  return await cache.match(url.href)||fetch(req)
 })())
})
