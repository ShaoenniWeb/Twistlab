// The guest vault and each signed-in vault are separate even when offline.
let client12,email12='',syncTimer,busySync=false,progress12='',usage12,loadingAuth='',recover12=false
const dbName=()=>accountId?'TwistlabDB:'+accountId:'TwistlabDB'
const configured=()=>/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(cloudConfig.url)&&/^sb_publishable_/.test(cloudConfig.publishableKey)
const settingsKeys=['pad','dec','ins','twistPadsWide','twistPadsTall','twistPads','twistTheme','tlSub','tlPolicy','tlGain','tlSmooth']
function settings12(){return Object.fromEntries(settingsKeys.filter(k=>prefs12[k]!=null).map(k=>[k,prefs12[k]]))}
function restoreSettings(s){
 for(const k of settingsKeys){
  const v=s?.[k]
  if(typeof v!=='string'||v.length>1024)continue
  if(k.startsWith('twistPads')){
   try{
    const p=JSON.parse(v)
    if(![p.keys,p.padPositions,p.sizes||[1,1,1,1]].every(x=>Array.isArray(x)&&x.length===4)||!p.padPositions.every(x=>Array.isArray(x)&&x.length===2&&x.every(Number.isFinite))||!p.keys.every(x=>/^[A-Za-z0-9]+$/.test(x))||p.sizes&&!p.sizes.every(Number.isFinite))continue
   }catch{continue}
  }
  prefs12[k]=v
 }
 refreshSettings()
}
function refreshSettings(){
 four=prefs12.pad==='4';inspect=prefs12.ins==='1';digits=prefs12.dec==='3'?3:2
 gyroGain=Math.max(.5,Math.min(1.5,Number(prefs12.tlGain)||1))
 gyroSmooth=Math.min(.92,Math.max(0,Number(prefs12.tlSmooth??.4)||0))
 theme11(prefs12.twistTheme==='black')
 reloadPads()
}
async function prepareAccount(){
 if(!configured())return
 try{
  await new Promise((ok,no)=>{
   const s=document.createElement('script');s.src='./vendor/supabase.js';s.onload=ok;s.onerror=no;document.head.append(s)
  })
  client12=window.supabase.createClient(cloudConfig.url,cloudConfig.publishableKey,{auth:{flowType:'pkce',persistSession:true,detectSessionInUrl:true}})
  client12.auth.onAuthStateChange((event,session)=>{
   if(event==='PASSWORD_RECOVERY')recover12=true
   if(['SIGNED_OUT','SIGNED_IN'].includes(event)&&vault&&(session?.user.id||'')!==accountId)location.reload()
  })
  let {data,error}=await client12.auth.getSession()
  if(error)throw error
  accountId=data.session?.user.id||'';email12=data.session?.user.email||''
  if(accountId){group=+prefs12.sessionNo||1;refreshSettings();tiles=JSON.parse(prefs12.twistDraft||'null')||emptyTiles()}
 }catch(e){loadingAuth='登入服務暫時無法使用，已進入訪客模式。';client12=null;accountId=''}
}
function cloudStart(){
 $('#account12').textContent=accountId?'我的帳號':'訪客 · 登入'
 if(recover12)accountPane()
 if(accountId){
  scheduleSync()
  window.addEventListener('online',scheduleSync)
  window.addEventListener('focus',scheduleSync)
  document.addEventListener('change',scheduleSync)
  document.addEventListener('click',()=>{if(!busySync&&JSON.stringify(settings12())!==prefs12.settingsSeen)scheduleSync()})
  setInterval(()=>{if(!document.hidden&&!busySync)syncNow()},180000)
 }
}
function scheduleSync(){
 if(!accountId||!client12)return
 clearTimeout(syncTimer);syncTimer=setTimeout(syncNow,2400)
}
function accountPane(){
 const d=popup('<div class="stack" id="myAccount"></div>')
 const box=d.querySelector('#myAccount')
 const url=location.origin+location.pathname
 box.innerHTML='<h2>'+(accountId?'我的帳號':'訪客模式')+'</h2>'
 if(!configured()||!client12){
  box.innerHTML+='<p>'+(loadingAuth||'此站尚未設定 Supabase。Google、Email 登入和跨裝置同步尚未啟用。')+'</p><small>成績、設定和重播只保留在此瀏覽器，清除網站資料前請先備份。</small><button onclick="download()">完整備份 JSON</button>'
  return
 }
 if(!accountId){
  box.innerHTML+='<p>登入後使用獨立資料庫，訪客成績會保留，可於登入後匯入。</p><button class="primary" id="google12">使用 Google 登入</button><form class="stack"><input autocomplete="email" type="email" placeholder="Email" required><input type="password" autocomplete="current-password" minlength="8" placeholder="密碼（至少 8 碼）" required><div class="wrap"><button>登入</button><button value="signup">註冊</button><button type="button" id="reset12">忘記密碼</button></div></form><small role="status"></small>'
  const [email,password]=box.querySelectorAll('input')
  const handle=async (fn,msg)=>{
   const el=box.querySelector('[role=status]');el.textContent='處理中…'
   try{const {data,error}=await fn();if(error)throw error
    if(data.session)location.reload();else el.textContent=msg
   }catch(e){el.textContent=e.message}
  }
  box.querySelector('#google12').onclick=()=>handle(()=>client12.auth.signInWithOAuth({provider:'google',options:{redirectTo:url}}),'請完成 Google 登入')
  box.querySelector('form').onsubmit=e=>{
   e.preventDefault();const cred={email:email.value.trim(),password:password.value}
   if(e.submitter?.value==='signup')handle(()=>client12.auth.signUp({...cred,options:{emailRedirectTo:url}}),'請在同一瀏覽器開啟驗證信。')
   else handle(()=>client12.auth.signInWithPassword(cred),'請確認 Email')
  }
  box.querySelector('#reset12').onclick=()=>{if(email.reportValidity())handle(()=>client12.auth.resetPasswordForEmail(email.value.trim(),{redirectTo:url}),'請在同一瀏覽器開啟密碼重設信。')}
  return
 }
 box.innerHTML+=`<b>${esc(email12)}</b>
 <div id="usage12"></div><small id="progress12" role="status"></small>
 <label>雲端姿態保留範圍 <select id="keep12">${[['local','只存在本機'],['100','最近 100 次'],['500','最近 500 次'],['1000','最近 1000 次'],['star','僅 PB 與收藏'],['all','全部']].map(([v,t])=>'<option value="'+v+'" '+((prefs12.tlPolicy||'500')===v?'selected':'')+'>'+t+'</option>').join('')}</select></label>
 <small>最近筆數模式另保留歷次個人最佳與收藏。縮小範圍會移除超出範圍的雲端姿態，保留本機副本及轉序。</small>
 <div class="wrap"><button class="primary" onclick="syncNow(true)">立即同步</button><button onclick="download()">完整備份</button><button id="merge12">匯入本機訪客紀錄</button></div>
 <details><summary>更新密碼</summary><form class="stack"><input type="password" autocomplete="new-password" minlength="8" required placeholder="新密碼"><button>儲存新密碼</button></form></details>
 <button id="logout12">登出並回到訪客模式</button>`
 if(recover12)box.querySelector('details').open=true
 box.querySelector('form').onsubmit=async e=>{
  e.preventDefault();let {error}=await client12.auth.updateUser({password:e.target.querySelector('input').value})
  if(error)setCloudStatus(error.message);else{recover12=false;d.close();toast('密碼已更新')}
 }
 $('#keep12').onchange=e=>{
  const prev=prefs12.tlPolicy||'500'
  if(confirm('套用新的雲端姿態保留範圍？已超出範圍的雲端姿態會移除。')){prefs12.tlPolicy=e.target.value;scheduleSync()}else e.target.value=prev
 }
 $('#logout12').onclick=async()=>{await writing;const {error}=await client12.auth.signOut({scope:'local'});if(error)setCloudStatus(error.message);else location.reload()}
 $('#merge12').onclick=async()=>{
  try{await importGuest12();d.close()}catch(e){setCloudStatus(e.message)}
 }
 setCloudStatus(progress12);showUsage()
}
async function importGuest12(){
 if(!confirm('將本機訪客的成績、練習和公式複製到目前帳號？原始訪客資料會保留。'))return
 const req=indexedDB.open('TwistlabDB')
 req.onupgradeneeded=()=>req.transaction.abort()
 const db=await requestValue(req)
 try{
  const tx=db.transaction([...db.objectStoreNames])
  const store=k=>tx.objectStore(k)
  const [rows,groups,profile,drills,replays,keys,poses,poseIDs]=await Promise.all([store('solves').getAll(),store('meta').get('groups'),store('meta').get('profile'),store('trainer').getAll(),store('replays').getAll(),store('replays').getAllKeys(),...db.objectStoreNames.contains('poses')?[store('poses').getAll(),store('poses').getAllKeys()]:[]].map(requestValue))
  const turns=new Map(keys.map((k,i)=>[k,replays[i]])),angles=new Map(poseIDs?.map((k,i)=>[k,poses[i]]))
  let data={twistlab:12,groups,profile,drills,solves:rows.map(r=>reframe({...r,steps:turns.get(r.id),gyro:angles.get(r.id)}))}
  go(3);await previewImport({text:async()=>JSON.stringify(data)})
 }finally{db.close()}
}
function showUsage(){
 const el=$('#usage12');if(!el)return
 el.textContent=(usage12?'我的資料約 '+(usage12.bytes/1e6).toFixed(2)+' MB · '+usage12.solves+' 筆成績 · '+usage12.poses+' 筆姿態。'+(usage12.total?'專案已用約 '+(usage12.total/1e6).toFixed(1)+' MB，以 500 MB 估算尚餘 '+Math.max(0,500-usage12.total/1e6).toFixed(1)+' MB。':'')+'實際額度以後台為準。':'尚無用量資訊。')+' 上次同步 '+(prefs12.lastSync?new Date(+prefs12.lastSync).toLocaleString('zh-TW'):'尚未同步')
}
function setCloudStatus(t){progress12=t;if($('#progress12'))$('#progress12').textContent=t}
function validPose(a){
 return Array.isArray(a)&&a.length>1&&a.length<=60000&&a.every((r,i)=>Array.isArray(r)&&r.length===5&&r.every(Number.isFinite)&&r[0]>=0&&r[0]<4294967296&&(!i||r[0]>=a[i-1][0])&&r.slice(1).every(n=>Math.abs(n)<=32767)&&Math.hypot(...r.slice(1))>30000)
}
function packPose(a){
 const data=new DataView(new ArrayBuffer(a.length*12))
 a.forEach(([t,...q],i)=>{data.setUint32(12*i,t);q.forEach((x,j)=>data.setInt16(12*i+4+2*j,x))})
 let str='',bytes=new Uint8Array(data.buffer)
 for(let i=0;i<bytes.length;i+=8192)str+=String.fromCharCode(...bytes.subarray(i,i+8192))
 return btoa(str)
}
function unpackPose(s){
 const raw=atob(s)
 if(raw.length%12||raw.length>720000)throw Error('姿態格式錯誤')
 const dv=new DataView(Uint8Array.from(raw,c=>c.charCodeAt(0)).buffer)
 const list=Array.from({length:raw.length/12},(_,i)=>[dv.getUint32(i*12),...A.concat(3).map(j=>dv.getInt16(i*12+4+2*j))])
 if(!validPose(list))throw Error('姿態格式錯誤')
 return list
}
// The dirty keys commit atomically with each local edit, including deletes.
function trackedStore(getStore){
 return name=>{
  const s=getStore(name),prefix={solves:'s:',trainer:'d:',meta:'m:'}[name]
  if(!prefix)return s
  const mark=k=>{
   if(name==='meta'&&!['groups','profile'].includes(k))return
   const item=prefix+k
   getStore('pending').put({item,token:unique()},item)
  }
  return {put(v,k){mark(k);return s.put(v,k)},delete(k){mark(k);return s.delete(k)},get:k=>s.get(k)}
 }
}
async function checked(call){
 const {error,data}=await call
 if(error)throw error
 return data
}
function remoteTable(){return client12.from('twistlab_v12').select('item,payload,rev').eq('owner',accountId)}
async function fetchPose(r){
 if(!client12||!accountId)throw Error('請先登入')
 const row=await checked(remoteTable().eq('item','p:'+r.id).single())
 if(!row?.payload)throw Error('找不到雲端姿態')
 r.gyro=unpackPose(row.payload)
 await requestValue(vault.transaction('poses','readwrite').objectStore('poses').put(r.gyro,r.id))
 r.hasGyro=true
}
function chosenPoses(){
 const policy=prefs12.tlPolicy||'500',keep=new Set(),pb=new Map()
 for(const r of records.slice().reverse()){
  if(!r.hasGyro&&!r.cloudGyro)continue
  let k=r.mode+'/'+r.group
  if(actual(r)<(pb.get(k)??Infinity)){pb.set(k,actual(r));keep.add(r.id)}
  if(r.favorite)keep.add(r.id)
 }
 if(policy==='local')return new Set()
 const list=records.filter(x=>x.hasGyro||x.cloudGyro)
 for(const r of list.slice(0,policy==='all'?list.length:Number(policy)||0))keep.add(r.id)
 for(const r of records)if(r.hidePose)keep.delete(r.id)
 return keep
}
async function saveCloudMeta(k,v){return requestValue(vault.transaction('meta','readwrite').objectStore('meta').put(v,k))}
async function push12(batch){
 if(!batch.length)return
 await checked(client12.rpc('twistlab_push',{batch}))
}
async function syncNow(manual=false){
 if(busySync||!accountId||!client12)return
 if(navigator.onLine===false){setCloudStatus('離線中，已保留本機變更。');return}
 if(training||start!=null||inspAt!=null||held.size||editingPads){setCloudStatus('請結束練習後再同步。');scheduleSync();return}
 busySync=true;setCloudStatus('同步中…')
 try{
  await writing
  if((await client12.auth.getSession()).data.session?.user.id!==accountId)throw Error('登入已過期，請重新登入。')
  const baseRevision=revision
  const dirty=await requestValue(vault.transaction('pending').objectStore('pending').getAll())
  const rById=new Map(records.map(r=>[r.id,r])),dById=new Map(drills.map(r=>[r.id,r]))
  const first=!prefs12.lastSync,settings=JSON.stringify(settings12())
  const pushSettings=!first&&settings!==prefs12.settingsSeen
  let cursor=(await readKey('meta','cursor12'))||0
  let remote=[],last=cursor
  for(;;){
   const chunk=await checked(remoteTable().not('item','like','p:%').gt('rev',last).order('rev').limit(150))
   if(!chunk.length)break
   remote.push(...chunk);last=chunk.at(-1).rev
  }
  const pendingKeys=new Set(dirty.map(x=>x.item))
  let remoteSettings,nextGroups=groups,nextProfile=profile,changed=false
  const poses=await readKey('meta','sent12')||{}
  const mutations=[]
  for(const {item,payload:v} of remote){
   if(pendingKeys.has(item))continue
   const id=item.slice(2)
   if(item==='m:settings'){if(!pushSettings&&v)remoteSettings=v;continue}
   if(item==='m:groups'&&v&&Object.keys(v).length&&Object.keys(v).every(k=>/^[1-9]\d*$/.test(k))){
    nextGroups=Object.fromEntries(Object.entries(v).map(([k,name])=>[k,String(name).slice(0,40)]));changed=true
   }
   if(item==='m:profile'&&v){nextProfile=restorePractice({profile:v}).profile;changed=true}
   if(item.startsWith('d:')&&v&&!dById.has(id)){
    const d=restorePractice({drills:[{...v,id}]}).drills[0]
    if(d){mutations.push(s=>s('trainer').put(d,id));dById.set(id,d);changed=true}
   }
   if(item.startsWith('g:')){
    if(v)poses[id]=1;else delete poses[id]
    const r=rById.get(id)
    if(r){const local=!!(r.hasGyro||!v&&await readKey('poses',id));const next={...r,cloudGyro:!!v,hasGyro:local}
     rById.set(id,next);mutations.push(s=>writeRow(s,next));changed=true}
   }
   if(!item.startsWith('s:'))continue
   if(!v){
    rById.delete(id);mutations.push(s=>{for(const n of ['solves','replays','poses'])s(n).delete(id)});changed=true;continue
   }
   const r=cleanRow(v,Number(v.group)||1)
   r.id=id;r.hasGyro=!!rById.get(id)?.hasGyro;r.cloudGyro=!!poses[id]
   if(r.mode===2&&Number.isInteger(v.spinCount)&&Number.isFinite(v.spinMs)){
    r.spinCount=v.spinCount;r.spinMs=v.spinMs;r.turns=Array.isArray(v.turns)?v.turns.filter(t=>Number.isFinite(t?.t)&&typeof t.move==='string'):[]
   }
   rById.set(id,r);mutations.push(s=>writeRow(s,r));changed=true
  }
  if(revision!==baseRevision||training||start!=null||inspAt!=null||settings!==JSON.stringify(settings12())){scheduleSync();return}
  if(remote.length){
   for(const r of rById.values())if(!nextGroups[r.group])nextGroups={...nextGroups,[r.group]:'組別 '+r.group}
   await transaction(s=>{
    mutations.forEach(f=>f(s));s('meta').put(last,'cursor12')
    s('meta').put(nextGroups,'groups');s('meta').put(nextProfile,'profile');s('meta').put(poses,'sent12')
   },true)
   revision++;groups=nextGroups;profile=nextProfile
   if(changed){
    records=Array.from(rById.values()).sort((a,b)=>b.date-a.date)
    drills=Array.from(dById.values()).sort((a,b)=>b.date-a.date)
    if(!groups[group])group=+Object.keys(groups)[0]
    if(page===3&&!$('#detailReport')&&!picked.size)analysisPage()
    if(!page&&!training&&start==null){if(mode===3)recentPure();else historyPanel()}
   }
   if(remoteSettings){restoreSettings(remoteSettings);if(!page&&!bt&&mode===3&&!timerWide&&start==null&&!held.size&&!editingPads)purePage()}
  }
  const captured=JSON.stringify(settings12())
  if(pushSettings||first&&!remoteSettings)await push12([{item:'m:settings',payload:settings12()}])
  prefs12.settingsSeen=captured
  for(let i=0;i<dirty.length;i+=40){
   const part=dirty.slice(i,i+40),batch=[]
   for(const {item} of part){
    let id=item.slice(2),payload=null
    if(item.startsWith('s:')){
     const r=rById.get(id)
     if(r){
      payload={...r};delete payload.gyro;delete payload.hasGyro;delete payload.cloudGyro
      if(r.hasReplay&&!r.steps)payload.steps=await readKey('replays',id)
     }
    }else payload=item.startsWith('d:')?dById.get(id)??null:id==='groups'?groups:profile
    batch.push({item,payload})
   }
   await push12(batch)
   await new Promise((ok,no)=>{
    const tx=vault.transaction('pending','readwrite'),pending=tx.objectStore('pending')
    tx.oncomplete=ok;tx.onabort=()=>no(tx.error)
    for(const {item,token} of part){const q=pending.get(item);q.onsuccess=()=>{if(q.result?.token===token)pending.delete(item)}}
   })
  }
  const keep=chosenPoses()
  for(const id of [...new Set([...Object.keys(poses),...keep])]){
   const wanted=keep.has(id)
   if(!!poses[id]===wanted)continue
   const r=rById.get(id)
   if(wanted&&!r?.hasGyro)continue
   const samples=wanted?await readKey('poses',id):null
   if(wanted&&!samples)continue
   if(!wanted&&r?.cloudGyro&&!r.hasGyro)await fetchPose(r)
   await push12([{item:'p:'+id,payload:wanted?packPose(samples):null},{item:'g:'+id,payload:wanted?true:null}])
   if(wanted)poses[id]=1;else delete poses[id]
   if(r)r.cloudGyro=wanted
   await saveCloudMeta('sent12',poses)
  }
  usage12=await checked(client12.rpc('twistlab_usage'))
  prefs12.lastSync=Date.now();showUsage();setCloudStatus('已同步 · '+new Date().toLocaleTimeString())
  if(first&&!remoteSettings&&records.length===0&&$('#myAccount'))toast('可匯入訪客成績')
 }catch(e){
  setCloudStatus('同步暫停，本機紀錄已保留。'+(e.message||'請檢查網路、容量及後端設定。'))
  if(manual===true)toast(progress12)
 }finally{busySync=false}
}
