let runOrigin, four=prefs12.pad==='4', inspect=prefs12.ins==='1',digits=Number(prefs12.dec)||2,
group=Number(prefs12.sessionNo)||1, held=new Map(), armedAt=null, inspAt=null, tickId, blocked=false, warned=0, lastResult=null, historyFilter=-1
const modeTabs=()=>bt?'<h2>藍牙計時</h2>':tabs(['純計時','虛擬魔方'],[3,0].indexOf(mode),'switchTimer',['timer','cube'])
function switchTimer(i){changeMode([3,0,2][i])}
function resetPure(){
 editingPads=false; cancelAnimationFrame(tickId);held.clear();armedAt=inspAt=null;blocked=false;warned=0;lastResult=null
}
function clockText(t){
 if(t===Infinity)return 'DNF'
 if(t==null)return '—'
 const units=10**digits,n=Math.round(t*units/1000),sec=Math.floor(n/units)
 return (sec>=60?Math.floor(sec/60)+':':'')+String(sec%60).padStart(sec>=60?2:1,'0')+'.'+String(n%units).padStart(digits,'0')
}
const actual=r=>r.penalty==='DNF'?Infinity:r.t+(r.penalty==='+2'?2000:0)
const resultText=r=>clockText(actual(r))+(r.penalty==='+2'?'+':'')
function meanOf(a,n){
 if(a.length<n)return '—'
 let v=a.slice(0,n).map(actual).sort((a,b)=>a-b)
 if(n>=5)v=v.slice(Math.ceil(n*.05),-Math.ceil(n*.05))
 return clockText(Math.round(v.reduce((s,x)=>s+x,0)/v.length/(digits===2?10:1))*(digits===2?10:1))
}
const opts=(a,v)=>a.map((x,i)=>`<option value="${i}" ${v===i?'selected':''}>${x}</option>`).join('')
function purePage(){reloadPads();
 main.innerHTML=bar()+`<section class="card pure">
 ${modeTabs()}
 <div class="settings wrap">
 <button class="${four?'':'on'}" onclick="setPad(false)">單鍵</button><button class="${four?'on':''}" onclick="setPad(true)">4-Pad</button>
 <label><input type="checkbox" ${inspect?'checked':''} onchange="inspect=this.checked;prefs12.ins=+inspect;go(0)"> 15 秒觀察</label>
 <select aria-label="小數位數" onchange="digits=+this.value;prefs12.dec=digits;go(0)">${opts(['百分秒','毫秒'],digits-2).replace('value="0"','value="2"').replace('value="1"','value="3"')}</select>
 <select aria-label="練習組別" onchange="chooseGroup(+this.value)">${groupOptions(group)}</select><button onclick="nameGroup(true)">＋ 新增組別</button><button onclick="nameGroup(false)">改名</button><button onclick="deleteGroup()">刪除組別</button>
 </div>
 <div class="fullTools"><button id="fullToggle" aria-pressed="false" onclick="toggleTimerScreen()">⛶ 全螢幕</button><button id="abortFull" onclick="abortFullRun()">重設</button></div>
 <div id="dial" class="digits">0.00</div><div id="hintPure"></div>
 <div id="pads" class="${four?'four':''}">${(four?['左手指','左拇指','右拇指','右手指']:['按住準備']).map((x,i)=>`<button data-pad="${i}" style="${four?padStyle(i):''}">${x}<kbd>${four?keyName(keys[i]):'Space'}</kbd></button>`).join('')}</div>
 ${four?'<div id="layoutTools"><button onclick="editPads()">調整位置與按鍵</button></div>':''}
 <div class="wrap ops">${inspect?'<button id="inspectBtn" class="on" onclick="startInspection()">開始觀察</button>':''}<button onclick="go(0)">重設 · Esc</button><button onclick="manualInput()">手動輸入</button></div>
 <div id="averages" class="kpis"></div></section>
 <section class="card mt"><div class="row"><h2>最近成績</h2><button onclick="filterColor=-1;limitRows=0;fromDay=toDay='';historyFilter=3;historyGroup=group;go(3)">歷史成績 ›</button></div><div id="recent"></div></section>`
 for(let b of document.querySelectorAll('[data-pad]')){
  b.oncontextmenu=e=>e.preventDefault()
  b.onpointerdown=e=>{if(editingPads)return;if(e.button!==0)return;e.preventDefault();b.setPointerCapture(e.pointerId);press(e.pointerId,+b.dataset.pad)}
  b.onpointerup=e=>releasePad(e.pointerId)
  b.onpointercancel=b.onlostpointercapture=e=>{if(held.has(e.pointerId))releaseCancelled()}
 }
 if(!four){
 let d=$('#dial');d.onpointerdown=e=>{if(e.button===0){e.preventDefault();d.setPointerCapture(e.pointerId);press(e.pointerId,0)}}
 d.onpointerup=e=>releasePad(e.pointerId);d.onpointercancel=()=>releaseCancelled()
 }
 recentPure();renderPure()
}
function setPad(f){four=f;prefs12.pad=f?4:1;go(0)}
const activePure=()=>!page&&mode===3&&!!$('#dial')
function startInspection(){
 if(free124&&!confirmed124)return toast("請先確認打亂完成")
 if(inspAt!=null||start!=null||held.size)return
 inspAt=performance.now();warned=0;lastResult=null;renderPure()
}
const full=()=>new Set(held.values()).size===(four?4:1)
function press(id,n){
 if(free124&&!confirmed124)return toast("請先確認打亂完成")
 if(blocked||held.has(id))return
 if(inspect&&inspAt==null&&start==null){startInspection();blocked=true;held.set(id,n);return}
 held.set(id,n)
 if(full()){
  const now=performance.now()
  if(start!=null){
   let t=now-start;start=null;blocked=true
   recordTime(t,four?'4-Pad':'單鍵')
  }else armedAt=now
 }
 renderPure()
}
function releasePad(id){
 if(!held.has(id))return
 let now=performance.now()
 held.delete(id)
 if(!held.size)blocked=false
 if(armedAt!=null&&!full()){
  if(now-armedAt>=550){runOrigin=start=now;blocked=held.size>0;lastResult=null}
  armedAt=null
 }
 renderPure()
}
function recordTime(t,input){
 let inspection=inspAt==null?null:Math.floor(runOrigin-inspAt)
 inspAt=null;syncWake()
 let r={t:Math.floor(t),scr:free124?[]:[...scr],...(free124?{scrText:'自由打亂'}:{}),date:Date.now(),mode:3,group,input,inspection,penalty:inspection>=17000?'DNF':inspection>=15000?'+2':''}
 lastResult=r
 if(free124){confirmed124=false;refreshBar124()}
 addSolve(r).then(ok=>{if(ok&&activePure()&&lastResult===r&&start==null){
  if(!free124){scramble();refreshBar124()}recentPure()
 }})
 renderPure()
}
function manualInput(){
 if(free124&&!confirmed124)return toast("請先確認打亂完成")
 if(start!=null||inspAt!=null)return
 let s=prompt('輸入秒數或分:秒，例如 12.345 或 1:03.45')?.trim()
 if(!s)return
 if(!/^(?:\d{1,3}:[0-5]\d|\d{1,5})(?:\.\d{1,3})?$/.test(s)||!s.split(':').some(Number))return toast('請輸入有效時間')
 recordTime(Math.round(s.split(':').reduce((x,y)=>60*x+Number(y),0)*1000),'手動')
}
function renderPure(){
 syncWake()
 cancelAnimationFrame(tickId)
 if(!activePure())return
 const now=performance.now(),running=start!=null,observing=inspAt!=null&&!running,readyPad=armedAt!=null&&now-armedAt>=550
 if(timerWide){
  main.classList.toggle('timingNow',running||observing)
  $('#abortFull').disabled=held.size>0
 }
 const d=$('#dial'),el=$('#hintPure'),elapsed=now-inspAt
 d.textContent=running?clockText(now-start):observing?(elapsed>=17000?'DNF':elapsed>=15000?'+2':Math.ceil(15-elapsed/1000)):lastResult?resultText(lastResult):clockText(0)
 if(timerWide)d.style.setProperty('--digitSize',(146/Math.max(7,d.textContent.length))+'vw')
 d.style.color=readyPad?'#008566':armedAt!=null||observing&&elapsed>=15000?'#ca413a':''
 el.textContent=free124&&!confirmed124?'自由打亂後，先按「確認打亂完成」':running?(four?'四區同時按下停錶':'按空白鍵或點時間停錶'):readyPad?'已就緒，放開起跑':inspect&&!observing?'按空白鍵或點「開始觀察」':(four?'四區同時按住，變綠後放開 · '+new Set(held.values()).size+'/4':'按住空白鍵或時間，變綠後放開')
 if(observing&&elapsed>=8000){
  let n=elapsed>=12000?12:8
  if(n>warned){warned=n;try{let u=new SpeechSynthesisUtterance(n+' 秒');u.lang='zh-TW';speechSynthesis.speak(u)}catch{}}
 }
 $('#pads').dataset.light=readyPad?'green':armedAt!=null?'red':'amber'
 document.querySelectorAll('[data-pad]').forEach(b=>b.classList.toggle('held',[...held.values()].includes(+b.dataset.pad)))
 document.querySelectorAll('#layoutTools>button,.settings button,.settings input,.settings select,.ops button:not([onclick="go(0)"])').forEach(b=>b.disabled=running||observing||held.size>0)
 if(running||observing||armedAt!=null)tickId=requestAnimationFrame(renderPure)
}
document.addEventListener('keydown',e=>{
 if(editingPads){if(e.code==="Escape")go(0);return}
 if(!activePure()||guide.open||document.querySelector('dialog[open]')||e.target.matches('input,select,textarea')||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.code==='Escape')return timerWide?leaveTimerScreen():go(0)
 if(four&&inspect&&e.code==='Space'){e.preventDefault();if(!e.repeat)startInspection();return}
 let n=(four?keys:['Space']).indexOf(e.code)
 if(n<0)return
 e.preventDefault();if(!e.repeat)press(e.code,n)
})
document.addEventListener('keyup',e=>{if(activePure())releasePad(e.code)})
window.addEventListener('blur',()=>{if(activePure()&&held.size){held.clear();armedAt=null;blocked=false;renderPure()}})

function recentPure(){
 if(!$('#recent'))return
 let a=records.filter(x=>x.mode===3&&x.group===group)
 $('#averages').innerHTML=reportMetric('最佳',a.length?clockText(a.reduce((s,r)=>Math.min(s,actual(r)),Infinity)):'—')+[3,5,12].map(n=>reportMetric(n===3?'Mo3':'Ao'+n,meanOf(a,n))).join('')
 $('#recent').innerHTML=listRows(a.slice(0,5))
}
function listRows(a){
 return a.map(r=>`<button class="histRow" onclick="viewSolve(${records.indexOf(r)})"><b>${resultText(r)}</b><span>${recordLabel(r)}${r.group?' · '+safeGroup(r.group):''}</span><small>${new Date(r.date).toLocaleString('zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false})}</small>›</button>`).join('')||'<p class="empty">還沒有成績，完成計時後會自動加入。</p>'
}
function retryButton(r){
 if(r.scrText||!r.scr.length)return ''
 return `<div class="wrap mt"><button onclick="pushScr(selectedSolve.scr);mode=${r.mode===1?3:r.mode};go(0)">重練這組打亂</button></div>`
}
function pureDetail(r){
 let index=records.indexOf(r),a=records.slice(index).filter(x=>x.mode===3&&x.group===r.group)
 return `<h2>純計時 · ${safeGroup(r.group)}</h2><small>${new Date(r.date).toLocaleString('zh-TW')} · ${esc(r.input)}</small>
 <div class="kpis">${reportMetric('成績',resultText(r))}${reportMetric('原始秒數',(r.t/1000).toFixed(3))}${reportMetric('觀察',r.inspection==null?'—':(r.inspection/1000).toFixed(3))}${reportMetric('Ao5 / Ao12',meanOf(a,5)+' / '+meanOf(a,12))}</div>
 <h3>打亂</h3><code>${esc(r.scrText||r.scr.join(' ')||'未提供')}</code>${retryButton(r)}`
}
// Carry the masking through every turn, including playback and seeking.
function maskCase(a,mini=false){
 const m=apply(ids,a),p=perm(V[0],dir,null),targets=[29,23].map(k=>S[p[k]].p+'')
 return m.map((k,j)=>{
  let f=sol[k],pt=S[k].p
  if(kind==='F2L'){
   if(targets.includes(pt+''))return f
   return mini||pt[1]===1&&k!==4?6:f
  }
  if(kind==='EO'&&pt[1]===1&&k!==4)return edge(k)?(f===0?0:9):6
  if(pt[1]!==1||f===0)return f
  if(kind==='COLL'&&edge(k))return 9
  if(kind!=='OLL')return f
  if(edge(k)||j>=9)return 9
  let yellow=ids.find(i=>S[i].p+''===S[j].p+''&&sol[m[i]]===0)
  let n=S[yellow].n,[x,,z]=S[j].p
  return n[0]*z-n[2]*x>0?7:8
 })
}
function topDiagram(s){
 let c=document.createElement('canvas');c.width=c.height=320
 let g=c.getContext('2d')
 function box(x,y,w,h,r,col){g.fillStyle=col;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 box(33,33,254,254,25,'#383e41')
 for(let i=0;i<9;i++)box(36+84*(i%3),36+84*Math.floor(i/3),80,80,19,faceColor122(s[i]))
 ;[[47,46,45],[11,10,9],[18,19,20],[36,37,38]].forEach((side,d)=>side.forEach((k,i)=>{
  let t=37+84*i
  box([t,293,t,5][d],[5,t,293,t][d],d%2?22:78,d%2?78:22,10,faceColor122(s[k]))
 }))
 c.setAttribute('aria-label',kind+' 頂面與四側辨識圖')
 return c
}
function caseNote(){
 if(kind==='F2L')return '<small>淺灰表示不影響配對的貼紙。</small>'
 if(!['OLL','COLL','EO'].includes(kind))return ''
 return '<div class="caseNote">'+'<img alt="頂面辨識圖" src="'+topDiagram(base).toDataURL()+'">'+'<small>'+(kind==='EO'?(idx===2?'四條白邊都在側面。第一段完成後轉 U2，再做 L 形公式。':'兩條白邊'+(idx?'相鄰':'相對')+'，分別在'+[1,3,5,7].map((j,i)=>base[j]===0?'後左右前'[i]:'').filter(Boolean).join('、')+'。')+' 淺灰角塊不影響辨識。':kind==='OLL'?'白色標示頂色。淡藍、淡紫區分角塊的兩種扭轉方向，深灰代表任意非白色。':'角塊保留配色，深灰表示邊塊側色不限。')+'</small></div>'
}


let groups={1:"組別 1"},historyGroup=0
const safeGroup=id=>String(groups[id]||'組別 '+id).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function groupOptions(id){
 return Object.keys(groups).map(k=>`<option value="${k}" ${+k===id?'selected':''}>${safeGroup(k)}</option>`).join('')
}
function chooseGroup(id){
 group=id;prefs12.sessionNo=id;historyGroup=0;page===3?analysisPage():go(0)
}
function nameGroup(add){
 const box=document.createElement('dialog')
 box.innerHTML=`<form class="stack"><h2>${add?'新增組別':'組別改名'}</h2><label>組別名稱 <input required maxlength="24" autocomplete="off" placeholder="例如 放學後練習"></label><small>最多 24 個字，名稱不可重複。</small><div class="wrap"><button type="button" onclick="this.closest('dialog').close()">取消</button><button class="primary">儲存</button></div></form>`
 document.body.append(box)
 let field=box.querySelector('input')
 field.value=add?'':groups[group]
 field.oninput=()=>field.setCustomValidity('')
 box.onclose=()=>box.remove()
 box.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  let id=add?Math.max(...Object.keys(groups).map(Number))+1:group,name=field.value.trim()
  if(!name||Object.keys(groups).some(k=>+k!==id&&groups[k]===name)){
   field.setCustomValidity(name?'這個名稱已使用':'請輸入組別名稱');field.reportValidity();return
  }
  saveGroups({...groups,[id]:name},()=>{box.close();chooseGroup(id)})
 }
 box.showModal();field.select()
}
const originalPads=()=>({padPositions:[[1,8],[26,54],[51,54],[76,8]],keys:['KeyA','KeyF','KeyJ','KeyL']})
let padKey=()=>innerWidth>innerHeight?'twistPadsWide':'twistPadsTall'
const readPads=()=>JSON.parse(prefs12[padKey()]||prefs12.twistPads||'null')||originalPads()
let {padPositions,keys,sizes=[100,100,100,100]}=readPads(),editingPads=false
function reloadPads(){
 if(editingPads||held.size)return
 ;({padPositions,keys,sizes=[100,100,100,100]}=readPads())
 if(four&&activePure())document.querySelectorAll('[data-pad]').forEach((b,i)=>{b.style.cssText=padStyle(i);b.querySelector('kbd').textContent=keyName(keys[i])})
}
window.addEventListener('resize',reloadPads)
const keyName=k=>k.replace(/^(Key|Digit)/,'')
const padStyle=(i,pts=padPositions,z=sizes)=>'left:'+pts[i][0]+'%;top:'+pts[i][1]+'%;width:'+(.23*z[i])+'%;height:'+(.4*z[i])+'%'
const padClash=(pts,z=sizes)=>pts.some(([x,y],i)=>pts.some(([a,b],j)=>i!==j&&x<a+.23*z[j]&&a<x+.23*z[i]&&y<b+.4*z[j]&&b<y+.4*z[i]))
function editPads(){
 if(start!==null||inspAt!==null||held.size)return
 editingPads=true
 const panel=$('#pads'),buttons=[...panel.querySelectorAll('button')],tools=$('#layoutTools')
 let pts=padPositions.map(p=>p.slice()),codes=keys.slice(),z=sizes.slice(),layout=padKey()
 panel.classList.add('adjusting')
 document.querySelectorAll('.settings button,.settings select,.settings input,.ops button,.pure .tabs button').forEach(b=>b.disabled=true)
 tools.innerHTML=`<p>拖曳上方四個區塊到習慣的位置。調整各區大小與按鍵，直向與橫向分別儲存。</p><div class="keyGrid">${['左手指','左拇指','右拇指','右手指'].map((x,i)=>`<label>${x}<select aria-label="${x}按鍵">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'].map(k=>`<option value="${/\d/.test(k)?'Digit':'Key'}${k}">${k}</option>`).join('')}</select><input type="range" min="65" max="120" step="1" aria-label="${x}大小"></label>`).join('')}</div><p id="padNote" role="status"></p><div class="wrap ops"><button id="defaults">恢復預設</button><button onclick="go(0)">取消</button><button id="applyPads" class="primary">儲存配置</button></div>`
 const selectors=[...tools.querySelectorAll('select')],ranges=[...tools.querySelectorAll('input')]
 ranges.forEach((r,i)=>r.oninput=()=>{z[i]=+r.value;show()})
 function show(){
  buttons.forEach((b,i)=>{
   ranges[i].value=z[i];pts[i]=[Math.min(100-.23*z[i],pts[i][0]),Math.min(100-.4*z[i],pts[i][1])];b.style.cssText=padStyle(i,pts,z);b.querySelector('kbd').textContent=keyName(codes[i]);selectors[i].value=codes[i]
  })
  let msg=padClash(pts,z)?'感應區重疊，請拉開距離。':new Set(codes).size<4?'四個按鍵必須不同。':''
  $('#padNote').textContent=msg;$('#applyPads').disabled=!!msg
 }
 buttons.forEach((b,i)=>{
  selectors[i].onchange=e=>{codes[i]=e.target.value;show()}
  b.onpointerdown=e=>{
   let rect=panel.getBoundingClientRect(),[x,y]=pts[i]
   b.setPointerCapture(e.pointerId);e.preventDefault();b.style.zIndex=2
   b.onpointermove=v=>{
    if(v.pointerId!==e.pointerId)return
    pts[i]=[Math.min(100-.23*z[i],Math.max(0,x+100*(v.clientX-e.clientX)/rect.width)),Math.min(100-.4*z[i],Math.max(0,y+100*(v.clientY-e.clientY)/rect.height))]
    show();b.style.zIndex=2
   }
  }
  b.onpointerup=b.onlostpointercapture=b.onpointercancel=()=>{b.onpointermove=null;b.style.zIndex=''}
 })
 $('#defaults').onclick=()=>{let d=originalPads();pts=d.padPositions;codes=d.keys;z=[100,100,100,100];show()}
 $('#applyPads').onclick=()=>{
  if(padClash(pts,z)||new Set(codes).size!==4)return
  padPositions=pts;keys=codes;sizes=z;prefs12[layout]=JSON.stringify({padPositions,keys,sizes});go(0);toast('已儲存四區配置')
 }
 show()
}

let timerWide=false,nativeWide=false
function abortFullRun(){
 if(!timerWide)return go(0)
 start=null;resetPure();confirmed124=false;refreshBar124();renderPure()
}
function wideLayout(on){
 timerWide=on
 main.classList.toggle('timerWide',on)
 document.body.classList.toggle('timerLocked',on)
 let btn=$('#fullToggle')
 btn.textContent=on?'↙ 退出全螢幕':'⛶ 全螢幕'
 btn.setAttribute('aria-pressed',String(on))
 if(!on){
  main.classList.remove('timingNow')
  $('#dial').style.removeProperty('--digitSize')
 }
 renderPure()
}
function toggleTimerScreen(){
 if(timerWide)return leaveTimerScreen()
 if(editingPads||held.size)return
 wideLayout(true)
 // Keep the edge-to-edge layout when the host blocks the Fullscreen API.
 try{main.requestFullscreen?.({navigationUI:'hide'}).catch(()=>{})}catch{}
}
function leaveTimerScreen(){
 if(!timerWide)return
 nativeWide=false
 wideLayout(false)
 if(document.fullscreenElement===main)document.exitFullscreen().catch(()=>{})
}
document.addEventListener('fullscreenchange',()=>{
 if(document.fullscreenElement===main){
  if(timerWide)nativeWide=true
  else document.exitFullscreen().catch(()=>{})
 }else if(nativeWide)leaveTimerScreen()
})
function releaseCancelled(){
 held.clear();armedAt=null;blocked=false;renderPure()
}

// Free setup never replaces the guided queue. Store its actual moves for replay only.
let free124=false,confirmed124=false,freeLine124=[]
function refreshBar124(){ $('.scr').outerHTML=bar() }
function freeBar124(){
 const pure=mode===3
 return '<div class="card scr free124"><b>自由打亂</b><button onclick="toggleFree124(false)">指定打亂</button>'+
 (pure?'<button class="on confirm124" onclick="confirmFree124()">'+(confirmed124?'繼續打亂':'確認打亂完成')+'</button>':'<small>自行轉動魔方，確認後轉第一步開始計時。</small>')+'</div>'
}
function toggleFree124(on){
 if(!canSwap())return toast('請先結束本次計時或觀察')
 free124=on;confirmed124=false
 if(timerWide){refreshBar124();renderPure()}else go(0)
}
function setupFree124(){
 resetGuide();ready=false;confirmed124=false
 state=logical=bt?physical:sol
 freeLine124=bt?returnPath.slice():[]
 freeStatus124()
}
function freeStatus124(){
 $('#status').textContent=confirmed124?'已確認 · 轉第一步開始計時':isSolved12(logical)?'請開始自由打亂':'打亂中 · 完成後按確認'
 $('#status').style.color='var(--green)'
}
function confirmFree124(){
 if(!free124||!canSwap())return
 if(mode!==3&&!confirmed124){
  if(isSolved12(logical))return toast('請先打亂魔方')
  if(!apply(sol,freeLine124).every((v,i)=>v===logical[i]))return toast('局面不同步，請先還原再打亂')
  if(freeLine124.length>5000)return toast('打亂過長，請還原後再試')
 }
 confirmed124=!confirmed124
 if(mode===3){refreshBar124();renderPure();return}
 ready=confirmed124
 freeStatus124();updateAction()
}
function collect124(m){
 logical=move(logical,m)
 if(isSolved12(logical))freeLine124=[]
 else freeLine124.push(m)
 turn(m,null,queue.length?25:55)
 freeStatus124();updateAction()
}
function advance124(){
 finished=false;steps=[];times=[];marks=[];resetGuide();ready=false
 if(free124){
  confirmed124=false;freeLine124=[]
  freeStatus124()
 }else{
  scramble();refreshBar124()
  if(bt){
   ready=!scr.length
   guideLabel()
  }else{
   flush();state=logical=apply(sol,scr);draw()
   $('#status').textContent='下一組已就緒 · 轉第一步開始計時'
  }
 }
 updateAction()
}
