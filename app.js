const $=s=>document.querySelector(s),main=$('main'),icons={
timer:'M9 2h6M12 2v3M18 7l2-2M12 13l3-4M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5Q16 3 12 6V21',
chart:'M4 20v-6m7 6V4m7 16V9',help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 3q-1 0-1 2m0 3h.01',
cube:'M12 2 22 7v10l-10 5-10-5V7ZM2 7l10 5 10-5M12 12v10',
bt:'M5 6l14 12-7 5V1l7 5L5 18',mix:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3M14 9q2-3 4-3h3l-3-3m3 3-3 3',
copy:'M9 9h12v12H9ZM15 6V3H3v12h3',reset:'M3 10a9 9 0 1 1 1 7M3 4v6h6',focus:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
play:'M6 4v16l14-8Z',history:'M3 10a9 9 0 1 1 1 7M3 4v6h6M12 8v5l4 2',hand:'M7 12V6a1.5 1.5 0 0 1 3 0v5-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1q-3 0-5-3l-4-6q0-3 4-1Z'}
const ico=(id,z=19)=>`<svg width="${z}" height="${z}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" fill="${id=='play'?'currentColor':'none'}" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[id]}"/></svg>`
$('#help').innerHTML=ico('help',23)
let page=0,mode=3,scr=[],start=null,times=[],steps=[],records=[],chosen=[],worker,bt,ready=false,finished=false,last=0,kind='F2L',idx=0,dir=0,seq=[],base,pos=0,playing=false,delay,speed=1,logical,marks=[],review=null
const names=['Cross','F2L','OLL','PLL'],tips=['觀察時先找出四條底色邊塊，再閉眼完成十字。練習時盡量減少停頓。','每秒只轉兩步，插入一組時眼睛先找下一組。連續練 5 次，盡量不停頓。','先看頂面形狀，再看側面白貼紙。每天挑 3 個不熟的形狀，四個方向各認 5 次。','從兩個側面找同色條和頭燈，先預判最後的 U 層調整，再連做 5 次。'],tone=['#15bf97','#4c98f7','#f4b537','#a17bed']
function toast(t){$('.toast')?.remove();let x=document.createElement('div');x.className='toast';x.textContent=t;document.body.append(x);setTimeout(()=>x.remove(),3300)}
function rand(a){return a[Math.floor(Math.random()*a.length)]}
function randomLine(){let scr=[];while(scr.length<20){let m=rand(moves);if(!scr.length||faces.indexOf(m[0])%3!=faces.indexOf(scr.at(-1)[0])%3)scr.push(m)}return scr}
function bar(){if(free124)return freeBar124();return `<div class="card scr"><b>${ico('mix')} 打亂 ${cursor11+1}</b><button onclick="toggleFree124(true)">自由打亂</button><code>${scr.join(' ')||'已復原'}</code><div class="scrNav"><button title="上一組打亂" onclick="jumpScr(-1)" ${cursor11<=0?'disabled':''}>‹</button><button onclick="editLine()">輸入</button><button title="下一組打亂" onclick="jumpScr(1)">›</button><button title="複製打亂" onclick="navigator.clipboard.writeText(scr.join(' ')).then(()=>toast('已複製'))">${ico('copy',17)}</button><button title="插入隨機打亂" onclick="jumpScr(0)">${ico('mix',17)}</button></div></div>`}
function stage(label='3 × 3'){return `<div class="stage card"><div class="row"><span class="tag">${label}</span><div class="mid"><button class="icon" title="縮小" onclick="zoom(.87)">−</button><button class="icon" title="放大" onclick="zoom(1.15)">＋</button><button class="icon" title="重置視角" onclick="home()">${ico('focus')}</button><button class="bigger" onclick="enlarge()" aria-pressed="false">展開</button></div></div><canvas></canvas><div class="viewBar">${stageFooter()}<div class="extraControls"></div></div><div class="row bottom">${ico('hand',17)} ${page==0&&!bt?'滑動轉層　·　':''}拖曳背景旋轉　·　雙指縮放</div></div>`}
function tabs(a,n,fn,ic=[]){return '<div class="tabs">'+a.map((x,i)=>`<button class="${n==i?'on':''}" onclick="${fn}(${i})">${ic[i]?ico(ic[i]):''}${x}</button>`).join('')+'</div>'}
function fresh(){if(start!=null&&!confirm('放棄本次計時？'))return;scramble();go(page)}
function cleanup(){cancelLink();if(training){scr=training.previous;training=null;cancelAnimationFrame(trainingFrame)}resetGuide();chartWorker?.terminate();if(timerWide)leaveTimerScreen();stopGlide();stopAnalysis();document.body.classList.remove("stageOpen");leaveScan();stopMetro();resetPure();flush();clearTimeout(delay);playing=false;worker?.terminate();worker=null;start=null;syncWake();times=[];steps=[];finished=false;ready=false;review=null;marks=[]
 gyroRun=null;replayMotion=null;special=null
}
function go(i){cleanup();if(i===2)bottom122=Number(prefs12.formulaBottom??3);page=i;if(bt)mode=2;else if(mode===2)mode=3;updateBadge();$('nav').innerHTML=['計時器','公式庫','特訓','歷史成績','填色'].map((t,h)=>{let j=[0,2,7,3,6][h];return `<button class="${i==j?'on':''}" onclick="if((start==null&&(!training||training.done||training.origin==null))||confirm('放棄本次計時？'))go(${j})">${ico(['timer','book','focus','history','cube'][h])}${t}</button>`}).join('')
 state=logical=apply(sol,scr);if(!i){if(mode===2)state=logical=sol;timer()};if(i==2)library();if(i==3)analysisPage();if(i==6)scanPage();if(i==7)trainingHub();mount()}
function changeMode(i){if(start!=null&&!confirm('放棄本次計時？'))return;mode=i;go(0)}
function timer(){confirmed124=false;if(mode===3)return purePage();
main.innerHTML=bar()+`<div class="grid">${stage()}<div class="card">${modeTabs()}<select class="mt" aria-label="儲存組別" onchange="group=+this.value;prefs12.sessionNo=group;historyPanel()">${groupOptions(group)}</select>
<div class="timer" id="clock">0<span>.00</span></div><div class="center"><small id="status">${['轉動第一步或按空白鍵開始','','請先復原魔方，白頂綠前，連線後再打亂'][mode]}</small></div>
<div class="splits">${names.map((x,i)=>`<div><small><i style="background:${tone[i]}"></i>${x}</small><b id="s${i}">–.––</b></div>`).join('')}</div>
${mode===2?gyroBar():''}<div class="mid"><button class="primary grow" id="action"  onclick="action()"></button><button class="icon" style="padding:16px" title="重試本題" onclick="go(0)">${ico('reset')}</button></div>
<div class="center" style="margin-top:12px"><small id="hint">${['六色 CFOP · 完成後核對分段','',blueHelp()][mode]}</small></div></div></div>
<div id="review"></div><div class="card mt" id="history"></div>
<details class="card mt"><summary>轉動按鍵</summary><div class="wrap mt"><button onclick="free124?go(0):updateScr(()=>pushScr([]))">復原</button>${moves.map(m=>`<button onclick="inputMove(&quot;${m}&quot;)">${m}</button>`).join('')}</div></details>`
 if(free124)setupFree124();if(bt){if(!free124)startGuide();$('details.card')?.remove()}updateAction();historyPanel()}
function updateAction(){
 if(free124&&start==null){
  const b=$('#action')
  b.textContent=confirmed124?'繼續打亂':'確認打亂完成'
  b.disabled=!confirmed124&&isSolved12(logical)
  return
 }
 $('#action').disabled=false
 $('#action').innerHTML=finished?'下一組打亂':mode&&!ready?(bt?'重設打亂進度':ico('bt')+'已復原，連接藍牙魔方'):start==null?ico('play')+'開始計時 <kbd>Space</kbd>':mode==1?'完成 '+names[times.length]:'放棄本次'}
function stamp(t){let [a,b]=(t/1000).toFixed(2).split('.');$('#clock').innerHTML=a+'<span>.'+b+'</span>'}
function tickTime(){if(start==null)return;stamp(performance.now()-start);requestAnimationFrame(tickTime)}
function begin(){
 for(let i=0;i<4;i++)$('#s'+i).textContent='–.––'
 $('#hint').textContent='還原完成後會自動接續下一組'
 start=performance.now();if(bt)startMotion();syncWake();tickTime();updateAction();$('#status').textContent='進行中 · Cross'}
function action(){
 if(free124&&start==null)return confirmFree124()
 if(finished)return fresh()
 if(syncLost||mode&&!ready)return bt?go(0):connect()
 if(start==null){begin();return}
 return go(0)

}
function check(s){let same=i=>s[i]==s[sol[i]*9+4],bottom=V[sol.find(f=>s[f*9+4]==3)],a=ids.filter(i=>dot(S[i].p,bottom)==1&&edge(i)).every(same),b=a&&ids.filter(i=>dot(S[i].p,bottom)>=0).every(same),c=b&&ids.filter(i=>dot(S[i].n,bottom)==-1).every(same);return [a,b,c,c&&ids.every(same)]}
function inputMove(m,blue=false){if(bt&&!blue)return;if(training)return drillMove(m);if(!page&&free124&&!confirmed124&&mode!==3)return collect124(m);solveTurn(m,blue)}
function blueHelp(){return navigator.bluetooth?'打亂完成後才會開始記錄。若漏步請重新校正。':(/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1?'這個 iOS／iPadOS 瀏覽器':'目前環境')+'不支援 Web Bluetooth。請用支援藍牙的桌機 Chrome 或 Edge，或改用純計時。'}
document.onkeydown=e=>{if(document.querySelector('dialog[open]')||guide.open||document.querySelector("#leaveClip[open]")||e.target.matches('input,select,textarea')||e.ctrlKey||e.metaKey||e.repeat)return
 if(training&&e.key!=='Escape'){
  if(e.code==='Space'&&quizMode==='實體計時'){e.preventDefault();if(training.elapsed==null)manualDrill()}
  else if(quizMode==='虛擬'&&/^[urfdlb]$/i.test(e.key))drillMove(e.key.toUpperCase()+(e.shiftKey?"'":""))
  return
 }
 if(e.key=='Escape'&&$('.bigStage')){enlarge();return}
 if(!page&&mode===3)return;if(e.key=='Escape'){go(page==5?3:page);return}
 if(page)return

 if(e.code=='Space'){e.preventDefault();if(start==null||mode==1)action()}
 let m=e.key.toUpperCase();if(m.length==1&&faces.includes(m))inputMove(m+(e.shiftKey?"'":""))}
let motion=[],bluetoothLib,linkTask
function bluetoothOptions(){
 return `<div id="btPanel" class="stack mt">
 <label>藍牙魔方　<select id="btType" onchange="btTypeChanged()"><option value="v10">魔域 威龍 V10 AI</option><option value="other">其他魔方 · cubing.js</option></select></label>
 <details id="btOptions"><summary>連線選項</summary>
 <label><input type="checkbox" id="btAll"> 顯示所有附近的藍牙裝置</label>
 <p>找不到魔方時可勾選上方選項再連接。只選自己的魔方。</p>
 <label>魔方 MAC 位址（通常可留空）<input id="btMac" style="width:100%" placeholder="AA:BB:CC:DD:EE:FF" maxlength="20" autocomplete="off" spellcheck="false"></label>
 <small>若無法自動辨識，請用藍牙掃描工具查看魔方的位址。請勿填手機位址。驗證成功後只儲存在此瀏覽器。</small></details>
 <small id="btNote" role="status" aria-live="polite">先轉動喚醒，再還原成白頂綠前。配對時選擇 WCU_MY32 開頭的魔方。</small></div>`
}
function btTypeChanged(){
 const other=$('#btType').value==='other'
 $('#btOptions').hidden=other
 const note=$('#btNote')
 if(!other){note.textContent='配對時請選擇威龍 V10 AI。';return}
 if(bluetoothLib){note.textContent='請按連接並選擇裝置。';return}
 const btn=$('#wireAction')||$('#action')
 btn.disabled=true;note.textContent='正在載入其他魔方模組…'
 import('./vendor/ble.js').then(lib=>{
  bluetoothLib=lib;note.textContent='請按連接並選擇裝置。'
 }).catch(()=>note.textContent='無法載入 vendor/ble.js，請檢查網站檔案。').finally(()=>btn.disabled=false)
}
function cancelLink(){
 linkTask?.abort();linkTask=null
}
async function pairCube(btn,tr=null){
 const noteEl=$('#btNote'),type=$('#btType')
 if(!noteEl||linkTask||bt)return
 function note(s){noteEl.textContent=s}
 if(window.isSecureContext===false)return note('請用 Chrome 開啟 HTTPS 網址。直接開啟 ZIP 或 HTML 無法配對。')
 if(!navigator.bluetooth?.requestDevice)return note(blueHelp()+' 請用 Android Chrome 或電腦 Chrome／Edge 直接開啟網站。')
 if(document.featurePolicy?.allowsFeature&&document.featurePolicy.features?.().includes('bluetooth')&&!document.featurePolicy.allowsFeature('bluetooth'))return note('這個頁面沒有藍牙權限。請改用 Chrome 直接開啟網站，不要使用內嵌預覽。')
 const link=linkTask=new AbortController(),v10=type.value==='v10'
 const manual=$('#btMac').value.trim(),showAll=$('#btAll').checked
 let selected,device,timer
 btn.disabled=type.disabled=true
 try{
  note('請在瀏覽器的藍牙視窗選擇魔方。')
  if(v10){
   // Invoke the chooser in the click itself, before any module or device awaits.
   const service='0783b03e-7735-b5a0-1760-a305d2795cb0'
   const options=showAll?{acceptAllDevices:true}:{filters:[{namePrefix:'WCU_'},{namePrefix:'AiCube'},{namePrefix:'AICube'},{services:[service]}]}
   options.optionalServices=[service]
   const first=Number(navigator.userAgent.match(/Chrom(?:e|ium)\/(\d+)/)?.[1]||130)<130?1:0
   options.optionalManufacturerData=Array.from({length:256-first},(_,i)=>(i+first)*256)
   selected=await navigator.bluetooth.requestDevice(options)
   if(link.signal.aborted)return
   note('正在讀取魔方資訊，請保持還原…')
   const timeout=new Promise((_,reject)=>{timer=setTimeout(()=>{link.abort();reject(Error('連線逾時'))},20000)})
   const driver=await Promise.race([import('./moyu.js'),timeout])
   device=await Promise.race([driver.attach(selected,manual,note,link.signal),timeout])
  }else{
   if(!bluetoothLib)throw Error('請等候其他魔方模組載入。')
   device=await bluetoothLib.connectSmartPuzzle()
  }
  if(link.signal.aborted||linkTask!==link||!noteEl.isConnected){device.disconnect();return}
  registerCube(device)
  noteEl.closest('dialog')?.close()
  mode=2;go(0)
 }catch(e){
  if(linkTask!==link)return
  if(selected?.gatt?.connected)selected.gatt.disconnect()
  if(device&&bt===device){bt=null;device.disconnect()}
  const errors={
   NotFoundError:selected?'這個裝置未提供威龍 V10 AI 服務，請確認選擇的是 WCU_MY32。':'未選取裝置。請先喚醒魔方，關閉其他連線中的 App，再試「連線選項」的顯示所有裝置。',
   SecurityError:'藍牙權限被阻擋。請用 Chrome 直接開啟 HTTPS 網站，允許附近裝置權限。',
   NotAllowedError:'請在系統及瀏覽器允許藍牙與附近裝置權限。',
   NetworkError:'連線中斷。請確認魔方有電、已喚醒，並關閉其他連線中的 App。'
  }
  note(link.signal.aborted?'連線逾時，請喚醒魔方再試。':errors[e.name]||(/module|fetch/i.test(e.message)?'無法載入藍牙模組，請確認網站已更新且包含 moyu.js。':e.message||'連線失敗，請重試。'))
  if(v10&&/MAC/.test(noteEl.textContent))$('#btOptions').open=true
 }finally{
  clearTimeout(timer)
  if(linkTask===link){linkTask=null;btn.disabled=!!(bt&&tr);type.disabled=!!bt}
 }
}
function connect(){return pairCube($('#action'))}

const fmt=t=>t==null?'—':(t/1000).toFixed(2),dur=r=>r.times.map((t,i)=>t-(r.times[i-1]||0)),avg=a=>a.reduce((s,v)=>s+v,0)/a.length
function ao(n,a){return a.length<n?null:avg(a.slice(0,n).map(r=>r.t).sort((a,b)=>a-b).slice(Math.ceil(n*.05),-Math.ceil(n*.05)))}
function advice(r){let weights=dur(r).map((v,i)=>v/[.12,.5,.18,.2][i]),j=weights.indexOf(Math.max(...weights));return names[j]+' · '+tips[j]}
function historyPanel(){
 let a=records.filter(r=>r.mode===mode&&r.group===group)
 $('#history').innerHTML='<h2>最近紀錄 · '+safeGroup(group)+'</h2>'+listRows(a.slice(0,5))
}
function stopPlay(){flush();clearTimeout(delay);playing=false;pos=0;state=base;if(page!=6){worker?.terminate();worker=null}}
function player(){let el=$('#player');el.innerHTML=`<div class="stack"><small>示範公式　${pos} / ${seq.length} 步</small><div class="seq">${seq.map((m,i)=>i==pos?'<mark>'+m+'</mark>':m).join(' ')||'已完成'}</div><div class="wrap"><button onclick="seek(0)">重置</button><button onclick="seek(pos-1)">上一步</button><button class="on" onclick="toggle()">${playing?'暫停':'播放'}</button><button onclick="step()">下一步</button><select aria-label="播放速度" onchange="speed=+this.value">${[.25,.5,1,1.5,2,4].map(k=>`<option value="${k}" ${k==speed?'selected':''}>${k}×</option>`).join('')}</select></div></div>`;extraControls()}
function seek(n){stopPlay();pos=Math.max(0,Math.min(n,seq.length));state=apply(base,seq.slice(0,pos));draw();player()}
function toggle(){if(playing){playing=false;clearTimeout(delay);player();return}if(anim)return;if(pos==seq.length)seek(0);playing=true;player();step()}
function step(){if(anim)return;clearTimeout(delay);if(pos>=seq.length){playing=false;player();return}turn(seq[pos],()=>{pos++;if(pos==seq.length)playing=false;player();if(playing)delay=setTimeout(step,220/speed)},330/speed)}
const kinds=['F2L','OLL','PLL','COLL','ZBLL','EO'],lessons=[
'找黃色角貼紙，再看配對邊。先把兩塊帶到頂層，觀察能否用三步一起插槽。縮圖標出頂層的目標塊，圖下另列黃色角貼紙與配對邊基準貼紙的位置（頂層或槽內、所在面）。',
'先數頂面白邊，再看白角與側面的白貼紙。目標是讓整面朝白，側色留到 PLL。',
'頂面已全白。先找兩個同色角組成的頭燈，再看三連色條，判斷角與邊的交換。',
'白邊都朝上後，對照角塊側色。一次完成角塊方向與位置，最後只需處理頂層邊塊。',
'白邊朝上時，先辨識 COLL 角型，再比較邊塊側色，一次還原頂層。另 21 種全白情況見 PLL。',
'完成 F2L 後，只看頂層四個邊塊。把白邊轉到圖示方向，再播放公式。四條白邊都朝上時可跳過 EO，接著判斷 ZBLL 或 PLL。']
function choose(k){kind=kinds[k];idx=dir=0;library();mount()}
function orientation(i){dir=i;library();mount()}
function selectCase(i){idx=i;library();mount();window.scrollTo(0,0)}
function alg(i){return parse(DB[kind][i]).map(m=>yaw(m,dir))}
function library(){
 stopPlay();seq=parseFormula(catalog(idx)[prefs().selected]).map(m=>rotateAlg(m,dir));base=state=maskCase(reverse(alg(idx)));chosen=[]
 main.innerHTML=`<div class="card" style="padding:8px;margin-bottom:16px">${tabs(kinds,kinds.indexOf(kind),'choose')}</div><div class="grid">${stage(kind+' · '+(idx+1))}<div class="card stack"><div class="row"><h2>${kind}${kind==='EO'?' · '+eoShapes[idx]:''}　${idx+1} / ${DB[kind].length}</h2><button onclick="selectCase(Math.floor(Math.random()*DB[kind].length))">${ico('mix')}隨機</button></div>${holdSelector122()}<small>${lesson122(lessons[kinds.indexOf(kind)])}</small>${tabs(kind=='F2L'?['右前','左前','左後','右後']:['原向','y','y2',"y′"],dir,'orientation')}${lesson122(caseNote())}<button class="primary" onclick="practiceThis()">${bt?'用藍牙魔方':'用虛擬魔方'}練這一題</button>${formulaTools()}<div id="player"></div></div></div>
 ${practiceOptions()}<div class="card mt"><div class="row"><h2>${kind} 情境庫</h2><div class="mid"><input type="number" style="width:92px" placeholder="編號" min="1" max="${DB[kind].length}" id="num"><button onclick="jump()">前往</button></div></div><p>站內編號依生成順序排列。公式由基礎轉法組合而成，部分較長。切換方向會同步改變題型與公式。</p><div class="library"></div><button id="more" class="wide mt" onclick="more()">顯示更多</button></div>`
 player();more(Math.max(48,idx+1))}
function jump(){let n=+$('#num').value;if(Number.isInteger(n)&&n>0&&n<=DB[kind].length)selectCase(n-1);else toast('請輸入範圍內的編號')}
function more(count=48){let box=$('.library'),n=box.children.length
 for(let i=n;i<Math.min(n+count,DB[kind].length);i++){
 let b=document.createElement('button');b.innerHTML='<canvas></canvas>'+kind+' '+(i+1)+(kind==='EO'?' · '+eoShapes[i]:'');b.onclick=()=>selectCase(i);if(i==idx)b.className='on';let shell=document.createElement('div');shell.className='caseShell';shell.append(b);shell.insertAdjacentHTML('beforeend',`<label><input type="checkbox" data-case="${i}" onchange="drillPick(${i},this.checked)" ${practiceSet.has(caseKey(i))?'checked':''}> 練習 ${prefs(caseKey(i)).stars.length?'★':''}</label>`);box.append(shell)
 let a=reverse(alg(i)),s=apply(sol,a)
 if(['OLL','COLL','EO'].includes(kind)){b.firstChild.replaceWith(topDiagram(maskCase(a)));continue}
 paint(b.firstChild,maskCase(a,true),true)


 if(kind=='F2L'){
 let labels=[29,23].map(j=>{let t=apply(ids,a).indexOf(perm(V[0],dir,null)[j]);return (S[t].p[1]==1?'頂':'槽')+faces[S[t].f]})
 b.insertAdjacentHTML('beforeend','<small>角'+labels[0]+' 邊'+labels[1]+'</small>')}
 }$('#more').style.display=box.children.length==DB[kind].length?'none':'flex'}
async function boot(){
 main.textContent='正在開啟本機紀錄…'
 try{await prepareAccount();await openVault()}catch(e){main.innerHTML='<section class="card">無法開啟本機資料，舊資料已保留。請檢查瀏覽器儲存權限或可用空間。<p>'+esc(e.message)+'</p><button onclick="location.reload()">重試</button></section>';return}
 initQueue();syncWake(true);go(0);cloudStart()
if(typeof location!='undefined'&&location.hash=='#scan')go(6)
}
if(typeof initQueue==='function')boot()
else{
 // A stale entry document can be served once during a rollout.
 document.title='Twistlab · 魔方訓練室 V12.4'
 $('#help').insertAdjacentHTML('beforebegin','<button id="theme"></button>')
 $('#guide').insertAdjacentHTML('beforeend','<p id="lockNote"></p>')
 const extension=document.createElement('script')
 extension.onload=boot
 extension.src='./ux.js'
 document.head.append(extension)
}
