const version='liaohe-phone-3642328ae4da'
const root=new URL('./',self.location.href).href
const release=root+'?v=92'
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(version)
  const doc=await fetch(release,{cache:'force-cache'})
  if(!doc.ok||!doc.headers.get('content-type')?.includes('text/html'))throw Error('Page not available')
  await cache.put(root,doc)
  await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('liaohe-phone-')&&key!==version)await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||!req.url.startsWith(root)||req.headers.has('range'))return
 const rel=u.pathname.slice(new URL(root).pathname.length)
 const home=rel===''||rel==='index.html'
 if(!home&&!/^(art|palm)\//.test(rel))return
 event.respondWith((async()=>{
   const key=home?root:req
   let cache,saved
   try{cache=await caches.open(version);saved=await cache.match(key)}catch{}
   if(saved&&req.cache!=='reload'&&(!u.search||req.url===release))return saved
   try{
    const r=await fetch(req)
    if(cache&&r.status===200&&(!u.search||req.url===release))await cache.put(key,r.clone()).catch(()=>{})
    return r.ok?r:saved||r
   }catch(e){if(saved)return saved;throw e}
 })())
})