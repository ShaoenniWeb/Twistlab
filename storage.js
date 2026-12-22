let vault,profile={},drills=[],revision=0,writing=Promise.resolve(),pendingImport
const unique=()=>crypto.randomUUID(),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const requestValue=req=>new Promise((resolve,reject)=>{req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})
const tables=['solves','replays','meta','trainer']
function transaction(edit){
 return new Promise((ok,no)=>{
  const tx=vault.transaction(tables,'readwrite')
  let error
  tx.oncomplete=()=>ok()
  tx.onabort=()=>no(error||tx.error||Error('寫入失敗'))
  const store=k=>tx.objectStore(k),q=store('meta').get('rev')
  q.onsuccess=()=>{
   try{
    if((q.result||0)!==revision)throw Error('另一分頁已更新，請重新整理後再試')
    edit(store)
    store('meta').put(revision+1,'rev')
   }catch(e){error=e;tx.abort()}
  }
 })
}
function readKey(table,k){return requestValue(vault.transaction(table).objectStore(table).get(k))}
function writeRow(store,r){
 let {steps:turns,...row}=r
 if(turns?.length){row.hasReplay=true;store('replays').put(turns,r.id)}
 store('solves').put(row,r.id)
}
function change(edit,done){
 let task=writing.then(async()=>{
  await transaction(edit);revision++;done?.()
  return true
 })
 writing=task.catch(e=>{toast('未儲存 · '+e.message);return false})
 return writing
}
function addSolve(r){
 r.id=unique();r.group=group;r.note=''
 if(r.steps)r.hasReplay=true
 return change(s=>writeRow(s,r),()=>{
  records.unshift(r)
  if(!page){if(mode===3)recentPure();else historyPanel()}
  else if(page===3&&!$('#detailReport'))analysisPage()
 })
}
async function hydrate(r){
 if(r.hasReplay&&!r.steps)r.steps=await readKey('replays',r.id)
 return r
}
function saveGroups(next,after){
 return change(s=>s('meta').put(next,'groups'),()=>{groups=next;after?.()})
}
function updateOne(r,patch,cb){
 return change(s=>writeRow(s,{...r,...patch}),()=>{Object.assign(r,patch);cb?.()})
}
function storeProfile(next,after){
 return change(s=>s('meta').put(next,'profile'),()=>{profile=next;after?.()})
}
function cleanRow(v,g){
 if(!v||![0,2,3].includes(v.mode)||v.estimate||v.scan||v.imported||!Number.isFinite(v.t)||v.t<0||!Number.isFinite(v.date)||Math.abs(v.date)>8.64e15)throw Error('格式不符')
 const scr=v.scr??[]
 if(!Array.isArray(scr)||scr.length>5000||!scr.every(m=>moves.includes(m)))throw Error('打亂格式')
 let r={id:unique(),date:v.date,group:g,t:v.t,scr,mode:v.mode,penalty:['+2','DNF'].includes(v.penalty)?v.penalty:'',note:String(v.note??'').slice(0,2000),input:String(v.input||'匯入').slice(0,60),inspection:Number.isFinite(v.inspection)?v.inspection:null}
 if(v.scrText)r.scrText=String(v.scrText).slice(0,3000)
 if(v.mode!==3){
  let prev=0
  if(!Array.isArray(v.steps)||!v.steps.length||v.steps.length>20000||!v.steps.every(x=>Array.isArray(x)&&Object.hasOwn(perms,x[0])&&typeof x[0]==='string'&&Number.isFinite(x[1])&&x[1]>=prev&&(prev=x[1])<=v.t))throw Error('轉序格式')
  r.steps=v.steps.map(([m,t])=>[m,t]);r.hasReplay=true
  Object.assign(r,detect(r,v.confidence==='manual'&&V[v.color]&&Number.isInteger(v.color)?v.color:null))
 }
 return r
}
async function openVault(){
 let req=indexedDB.open('TwistlabDB',1)
 req.onupgradeneeded=()=>tables.forEach(k=>req.result.createObjectStore(k))
 vault=await requestValue(req)
 vault.onversionchange=()=>vault.close()
 revision=await readKey('meta','rev')||0
 if(!revision){
  let old=JSON.parse(localStorage.twistRecords||'[]'),saved=JSON.parse(localStorage.twistGroups||'{"1":"組別 1"}')
  let migrated=[]
  for(const v of old){
   if(![0,2,3].includes(v.mode)||v.estimate||v.scan||v.imported)continue
   let g=Number(v.group)||1;saved[g]??='組別 '+g
   migrated.push(cleanRow(v,g))
  }
  await transaction(s=>{
   s('meta').put(saved,'groups')
   for(const r of migrated)writeRow(s,r)
   s('meta').put(migrated.length,'migrated')
  })
  revision++
  if(await requestValue(vault.transaction('solves').objectStore('solves').count())!==migrated.length)throw Error('遷移數量不符')
 }
 let tx=vault.transaction(tables)
 ;[groups,records,profile,drills,revision]=await Promise.all([tx.objectStore('meta').get('groups'),tx.objectStore('solves').getAll(),tx.objectStore('meta').get('profile'),tx.objectStore('trainer').getAll(),tx.objectStore('meta').get('rev')].map(requestValue))
 profile??={};records.sort((a,b)=>b.date-a.date);drills.sort((a,b)=>b.date-a.date)
 if(!groups[group])group=+Object.keys(groups)[0]
}
function downloadBlob(blob,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
async function download(selected=false){
 await writing
 let rows=selected?records.filter(r=>picked.has(r.id)):records
 let tx=vault.transaction('replays'),replays=tx.objectStore('replays')
 let data=await Promise.all(rows.map(async r=>r.hasReplay?{...r,steps:await requestValue(replays.get(r.id))}:r))
 downloadBlob(new Blob([JSON.stringify({twistlab:10,groups,solves:data,...selected?{}:{profile,drills}})],{type:'application/json'}),'Twistlab-V10.json')
}
function unpack(data){
 let entries=[],labels={},bad=0,skip=0
 function read(v,g,name){
  try{
   const row=cleanRow(v,1);entries.push({row,g});labels[g]=String(name||'匯入組別 '+g).slice(0,40)
  }catch{bad++}
 }
 if(Array.isArray(data)||data?.twistlab===10){
  for(let v of data.solves||data){
   let g=String(Number(v?.group)||1)
   read(v,g,data.groups?.[g]||v?.groupName)
  }
 }else{
  const json=x=>typeof x==='string'?JSON.parse(x):x
  let info=json(json(data?.properties||{})?.sessionData||{})
  let ks=Object.keys(data||{}).filter(k=>/^session\d+$/.test(k))
  if(!ks.length)throw Error('請選擇 Twistlab 或 csTimer 的 JSON 備份')
  for(let k of ks){
   let g=k.slice(7)
   for(let a of json(data[k])){
    if(!Array.isArray(a)||!Array.isArray(a[0])||![-1,0,2000].includes(a[0][0])){bad++;continue}
    let [[p,t],text,note,d]=a,raw=String(text||'').trim(),valid=/^([URFDLB][2']?\s*)+$/.test(raw)
    read({t,mode:3,input:'csTimer',date:d?Number(d)*1000:0,scr:valid?parse(raw):[],scrText:valid?'':raw,note,penalty:p<0?'DNF':p?'+2':''},g,info?.[g]?.name||'csTimer '+g)
   }
  }
 }
 const key=r=>JSON.stringify([r.mode,r.date,r.t,r.scrText||r.scr])
 let seen=new Set(records.map(key))
 entries=entries.filter(({row})=>{let k=key(row);if(seen.has(k)){skip++;return false}seen.add(k);return true})
 if(data?.twistlab===10)for(const [k,n] of Object.entries(data.groups||{}))if(/^\d+$/.test(k)&&!entries.some(x=>x.g===k)&&!Object.values(groups).includes(n))labels[k]=String(n).slice(0,40)
 return {entries,labels,bad,skip}
}
async function previewImport(file){
 if(!file)return
 try{
  let data=JSON.parse((await file.text()).replace(/^\uFEFF/,''))
  let parsed=unpack(data)
  pendingImport={...parsed,data}
  $('#importInfo').innerHTML=`<h3>匯入預覽</h3><p>${Object.values(parsed.labels).map(esc).join('、')} · 可匯入 ${parsed.entries.length} 筆 · 重複 ${parsed.skip} · 無效 ${parsed.bad}</p><div class="wrap"><select id="destination"><option value="0">各自建立新組別</option>${groupOptions(0)}</select><button class="primary" onclick="importRows(this)">確認匯入</button><button onclick="analysisPage()">取消</button></div><small>只新增資料。csTimer 成績按純計時處理。V10 的自訂公式與練習紀錄會合併。</small>`
 }catch(e){toast('無法讀取備份 · '+e.message)}
}
async function importRows(b){
 b.disabled=true
 let {entries,labels,data}=pendingImport,into=+$('#destination').value,next={...groups},mapping={},id=Math.max(...Object.keys(groups).map(Number)),rows=[]
 for(let {row,g} of entries){
  if(!into&&!mapping[g]){
   let name=labels[g],k=1
   while(Object.values(next).includes(name))name=labels[g]+' ('+(++k)+')'
   mapping[g]=++id;next[id]=name
  }
  row.group=into||mapping[g];rows.push(row)
 }
 if(!into&&data.twistlab===10)for(const [k,name] of Object.entries(labels))if(!mapping[k]&&!Object.values(next).includes(name))next[++id]=name
 let extra=data.twistlab===10?restorePractice(data):{profile,drills:[]}
 let ok=await change(s=>{
  rows.forEach(r=>writeRow(s,r));s('meta').put(next,'groups');s('meta').put(extra.profile,'profile')
  extra.drills.forEach(r=>s('trainer').put(r,r.id))
 },()=>{
  groups=next;profile=extra.profile;drills=drills.concat(extra.drills).sort((a,b)=>b.date-a.date)
  records=records.concat(rows).sort((a,b)=>b.date-a.date);pendingImport=null
  historyGroup=0;historyFilter=-1;analysisPage();toast('已匯入 '+rows.length+' 筆')
 })
 if(!ok)b.disabled=false
}
