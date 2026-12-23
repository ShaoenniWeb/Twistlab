const faceLabels=['頂','右','前','底','左','後'],topColors=[5,0,0,2,0,0],scanOrder=[2,1,5,4,0,3]
let tiles=JSON.parse(prefs12.twistDraft||'null')||emptyTiles(),selectedFace=2,ink=0,scanUndo=[]
function emptyTiles(){return sol.map((f,i)=>i%9==4?f:6)}
if(!Array.isArray(tiles)||tiles.length!==54||tiles.some(v=>!Number.isInteger(v)||v<0||v>6))tiles=emptyTiles()
let fixedScr123=[],scanScr=[],routeWorkers=[]
function leaveScan(){scanUndo=[];routeWorkers.forEach(w=>w.terminate());routeWorkers=[]}
function scanPage(){
 loadBottom123('solveBottom')
 main.innerHTML=`<div class="row titleScan"><h2>${ico('cube',23)} 自由打亂</h2><div class="wrap"><button onclick="loadPattern()">帶入目前打亂</button><button onclick="replaceTiles(emptyTiles())">清空六面</button></div></div>
<div class="grid">
 <div class="card stack boxScan"><div id="faceTabs" class="six"></div><div class="row"><b id="faceTitle"></b><button onclick="rotateTiles()">順時針 90°</button></div>
 <div class="tileEditor"><div id="nine"></div><div id="paints"></div></div>
 <div class="wrap"><button onclick="replaceFace(Array(9).fill(selectedFace))">填滿中心色</button><button onclick="replaceFace(Array(9).fill(6))">清空單面</button><button id="undoPaint" onclick="undoPaint()">上一步</button><button class="on grow" onclick="faceTo(scanOrder[(scanOrder.indexOf(selectedFace)+1)%6])">下一面</button></div>
 ${bottomMenu123()}<small id="paintStatus"></small><button id="buildScan" class="primary" onclick="runScan122()">驗證並分析</button></div>
 <div class="card"><h2>六面展開圖</h2><p>填色固定白頂、綠前、紅右。解法底色可另外選擇。填頂面時讓藍色中心在上方，填底面時讓綠色中心在上方。其餘四面都讓白色中心在上方。轉動整顆魔方換面，期間不要轉層。</p><div id="net"></div></div></div>`
 paintUI()
}
function loadPattern(){replaceTiles(apply(sol,scr))}
function replaceTiles(next){
 scanUndo.push(tiles.slice());if(scanUndo.length>60)scanUndo.shift()
 tiles=next;paintUI()
}
function replaceFace(a){let s=tiles.slice();a.forEach((f,j)=>{if(j!=4)s[selectedFace*9+j]=f});replaceTiles(s)}
function faceTo(i){selectedFace=i;paintUI()}
function undoPaint(){if(scanUndo.length){tiles=scanUndo.pop();paintUI()}}
function rotateTiles(){replaceFace([6,3,0,7,4,1,8,5,2].map(j=>tiles[selectedFace*9+j]))}
function paintTile(j){let a=tiles.slice();a[selectedFace*9+j]=ink;replaceTiles(a)}
function paintUI(){
 worker?.terminate();worker=null
 try{prefs12.twistDraft=JSON.stringify(tiles)}catch{}
 let f=selectedFace,area=i=>tiles.slice(i*9,i*9+9)
 $('#undoPaint').disabled=!scanUndo.length
 $('#faceTabs').innerHTML=scanOrder.map(i=>`<button class="${i==f?'on':''}" onclick="faceTo(${i})"><i class="sw" style="background:${colors[i]}"></i>${faceLabels[i]}${area(i).includes(6)?'':' ✓'}</button>`).join('')
 $('#faceTitle').textContent=paintNames[f]+'色中心朝自己 · '+paintNames[topColors[f]]+'色中心在上'
 $('#nine').innerHTML=area(f).map((v,j)=>`<button style="background:${colors[v]}" aria-label="第 ${j+1} 格 ${paintNames[v]}" ${j==4?'disabled':''} onclick="paintTile(${j})">${j==4?faces[f]:v==6?'·':''}</button>`).join('')
 $('#paints').innerHTML=paintNames.map((n,i)=>`<button class="${i==ink?'on':''}" onclick="ink=${i};paintUI()"><i class="sw" style="background:${colors[i]}"></i>${i==6?'擦除':n+' '+tiles.filter(v=>v==i).length+'/9'}</button>`).join('')
 $('#net').innerHTML=[0,4,2,1,5,3].map(i=>`<button aria-label="編輯${faceLabels[i]}面" style="grid-area:${faces[i]}" onclick="faceTo(${i});$('#faceTabs').scrollIntoView({block:'center'})">${area(i).map((v,j)=>`<i style="background:${colors[v]}">${j==4?faces[i]:''}</i>`).join('')}</button>`).join('')
 $('#paintStatus').textContent=scanOrder.filter(i=>!area(i).includes(6)).length+'/6 面已填完 · 選顏色後點格子修改。'
 $('#buildScan').disabled=false
}
function runScan122(){
 let note=$('#paintStatus'),problem
 if(tiles.includes(6)){note.textContent='還有 '+tiles.filter(v=>v===6).length+' 格未填色。';return}
 const counts=V.map((_,i)=>tiles.filter(v=>v===i).length)
 if(counts.some(n=>n!==9)){note.textContent=counts.map((n,i)=>n===9?'':paintNames[i]+'色 '+n+' 格').filter(Boolean).join('、')+'。每色應有 9 格。';return}
 if(V.some((_,i)=>tiles[i*9+4]!==i)){note.textContent='中心色異常，請清空六面重新填寫。';return}
 $('#buildScan').disabled=true;note.textContent='正在驗證六面方向與貼紙…'
 let w
 function fail(t){note.textContent=t;$('#buildScan').disabled=false;w?.terminate();worker=null}
 try{w=worker=new Worker('reconstruct.js')}catch{return fail('瀏覽器無法啟動求解器，請從 HTTPS 網站開啟。')}
 w.onerror=()=>fail('無法載入求解器，請確認已上傳 reconstruct.js 並更新網站。')
 w.onmessage=({data})=>{
 if(worker!==w)return
 if(data.fix){
  const label=data.fix.angles.map((k,i)=>k?faceLabels[i]+'面順時針 '+90*k+'°':'').filter(Boolean).join('、')
  fail('找到一組可行方向，請對照實體中心色確認。'+label)
  const btn=document.createElement('button');btn.textContent='套用旋轉並分析'
  btn.onclick=()=>{replaceTiles(data.fix.tiles);runScan122()}
  note.append(btn);return
 }
 if(data.problem)return fail(data.problem)
 scanScr=data.scr
 if(scr.length<scanScr.length&&apply(sol,scr).every((v,i)=>v===tiles[i]))scanScr=scr.slice()
 w.terminate();worker=null
 try{prefs12.twistFree=JSON.stringify(scanScr)}catch{}
 fixedScr123=scanScr.slice()
 scanResult()
 }
 w.postMessage(tiles)
}
function scanResult(){
 scanScr=fixedScr123.map(localMove122)
 base=state=apply(sol,scanScr);seq=reverse(scanScr);pos=0
 main.innerHTML=`<div class="grid">${stage('3 × 3')}<div class="card stack"><div class="row"><h2>填色分析</h2><button onclick="go(6)">修改填色</button></div>${bottomMenu123(true)}<small>按上方頂色與前色持方，再看打亂和解法。轉到計時器時會換回白頂綠前，保留相同局面。</small><code>${scanScr.join(' ')||'已復原'}</code><div class="wrap">${bt?'<button class="on" onclick="pushScr(fixedScr123);go(0)">藍牙計時</button>':'<button class="on" onclick="pushScr(fixedScr123);mode=3;go(0)">純計時</button><button onclick="pushScr(fixedScr123);mode=0;go(0)">虛擬計時</button>'}</div><h3>完整還原示範</h3><div id="player"></div></div></div><div class="card mt"><h2>${paintNames[bottom122]}底示範 · XCross → F2L → ZBLL</h2><div id="demoLine">正在比較四個起手槽與配對順序…</div></div><div class="card mt"><h2>快速解</h2><div id="fastLine"></div></div>`
 player();mount();window.scrollTo(0,0)
 let best=seq,demo,quick
 function row(target,label,a,prior=[]){
  let box=document.createElement('div')
  box.className='routeRow'
  box.innerHTML='<button class="on"></button><code></code><button class="icon" title="複製轉法">'+ico('copy')+'</button>'
  box.firstChild.textContent=(a.length?'▶ ':'')+label+' · '+a.length+' 步'
  box.firstChild.onclick=()=>useRoute(a,label,prior)
  box.querySelector('code').textContent=a.join(' ')||'已完成，略過此段'
  box.lastChild.onclick=()=>navigator.clipboard.writeText(a.join(' ')).then(()=>toast('已複製'))
  target.append(box)
 }
 function fast(){
  let el=$('#fastLine')
  el.innerHTML='<p>'+(quick?.exact?'已驗證最短解（7 步內雙向搜尋）。':(quick?'取已驗證候選中步數最少的一組。':'正在比較不同持方與正逆向解法，先提供已驗證路線。')+'步數不代表實際秒數，也不保證全域最短。')+'半轉算一步。</p>'
  row(el,'快速解',best)
 }
 fast()
 for(let file of ['routes.js','quick.js']){
  const w=new Worker(file);routeWorkers.push(w)
  w.onerror=()=>w.onmessage({data:{error:true}})
  w.onmessage=({data})=>{
   w.terminate()
   if(!routeWorkers.includes(w))return
   let ok=data.a&&apply(sol,scanScr.concat(data.a)).every((x,i)=>x===sol[i])
   if(ok&&data.a.length<best.length)best=data.a
   if(file==='quick.js')quick=ok?data:{}
   else{
    const el=$('#demoLine')
    if(!ok){el.textContent='找不到完整的分段路線，請使用快速解。';return}
    demo=data
    el.innerHTML='<p>比較 '+demo.count+' 條配對路線。點選各段可從該段起點練習。'+(demo.segments.length>3?'這組 F2L 結束時頂色邊塊尚未全部朝上，先做 EO 再接頂層公式。':'')+'</p>'
    let prior=[]
    for(let r of demo.segments){row(el,r.label,r.a,prior);prior=prior.concat(r.a)}
    let b=document.createElement('button');b.className='primary mt';b.textContent='連續播放 · '+demo.a.length+' 步';b.onclick=()=>useRoute(demo.a,paintNames[bottom122]+'底完整示範');el.append(b)
   }
   fast()
  }
  w.postMessage(scanScr)
 }
}
function useRoute(a,label,prior=[]){
 stopPlay();base=state=apply(sol,scanScr.concat(prior));seq=a
 $('#player').previousElementSibling.textContent=label
 player();draw();window.scrollTo(0,0);if(seq.length)toggle()
}
