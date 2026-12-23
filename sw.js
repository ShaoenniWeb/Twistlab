const version='twistlab-124auto01',assets=["./", "./app.js", "./audit.js", "./cfop.js", "./cloud.js", "./config.js", "./core.js", "./data.js", "./drill12.js", "./free.js", "./goals.js", "./history.js", "./icon-192.png", "./icon-512.png", "./index.html", "./insights.js", "./manifest.webmanifest", "./maskable-512.png", "./motion.js", "./moyu-LICENSE.txt", "./moyu.js", "./offline.js", "./phases.js", "./practice.js", "./quick.js", "./reconstruct.js", "./routes.js", "./shell12.html", "./solver.js", "./stats-worker.js", "./storage.js", "./styles.css", "./timer.js", "./tracking.js", "./trainer.js", "./ux.js", "./validation.js", "./vendor/LICENSE", "./vendor/ble.js", "./view.js"]
const paths=new Set(assets.map(f=>new URL(f,self.registration.scope).href))
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version)
 await c.addAll(assets.filter(f=>f!=='./'&&f!=='./index.html').map(f=>new Request(f,{cache:'reload'})))
 // Both entry points must come from the same release, even if the CDN still has the old root.
 const shell=await c.match('./shell12.html')
 if(!(await shell.clone().text()).includes('src="cloud.js"'))throw Error('Incomplete shell')
 const expected={'timer.js':'function advance124','phases.js':'advance124()','ux.js':'free124=false','shell12.html':'操作說明 · V12.4','app.js':'魔方訓練室 V12.4','trainer.js':'function bottomMenu123','free.js':'fixedScr123.map(localMove122)','drill12.js':'stageBottom','motion.js':'!training&&free124','offline.js':'V12.4 離線','cloud.js':'V12.4 ·'}
 for(const [file,token] of Object.entries(expected)){
  const res=await c.match('./'+file)
  if(!res||!(await res.text()).includes(token))throw Error('Incomplete V12.4: '+file)
 }
 await c.put('./',shell.clone())
 await c.put('./index.html',shell)
 const previous='twistlab-d41794cc0e990b'
 if((await caches.keys()).includes(previous)){
  const old=await (await caches.open(previous)).match('./')
  if(old&&!(await old.text()).includes('src="cloud.js"'))await self.skipWaiting()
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
  if(url.href===new URL('./config.js',self.registration.scope).href){
   try{const res=await fetch(req,{cache:'no-store'});if(res.ok&&res.headers.get('content-type')?.includes('javascript')){await cache.put(url.href,res.clone());return res}}catch{}
  }
  return await cache.match(url.href)||fetch(req)
 })())
})
