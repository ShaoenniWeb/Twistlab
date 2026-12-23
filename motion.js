let physical=sol,returnPath=[],resumeLink,linkStatus='',gyroRun,replayMotion
let qRaw,qZero,qPose,poseTime=0,gyroOn=true,gyroGain=1,gyroSmooth=.4
const unitQ=[1,0,0,0]
function qMul([a,b,c,d],[e,f,g,h]){return [a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g+c*e+d*f-b*h,a*h+d*e+b*g-c*f]}
const qInv=([a,b,c,d])=>[a,-b,-c,-d]
function qMix(a,b,t){
 const sign=a.reduce((v,x,i)=>v+x*b[i],0)<0?-1:1
 const v=a.map((x,i)=>x*(1-t)+b[i]*sign*t)
 return v.map(x=>x/Math.hypot(...v))
}
function qDisplay(q){
 if(!q||gyroGain===1)return q
 const a=Math.acos(Math.min(1,Math.abs(q[0]))),s=(q[0]<0?-1:1)*Math.sin(a*gyroGain)/(Math.sin(a)||1)
 return [Math.cos(a*gyroGain),...q.slice(1).map(x=>x*s)]
}
const wireActive=()=>bt&&(page===0&&mode===2||training&&quizMode==='藍牙')
function liveBasis(original){
 const q=qDisplay(page===5?replayMotion:wireActive()&&gyroOn?qPose:null)
 if(!q)return original
 const inv=qInv(q)
 return V.slice(0,3).map((v,j)=>{
  if(training&&(page===2||page===7))v=V[hold122()[j]]
  const [,x,y,z]=qMul(qMul(q,[0,...v]),inv)
  return A.map(i=>original[0][i]*y+original[1][i]*x+original[2][i]*z)
 })
}
function calibrate(){
 if(gyroRun)return toast('請在計時前校正')
 if(!qRaw)return toast('尚未收到姿態資料')
 qZero=qRaw;qPose=unitQ;home();toast('已校正為白頂綠前'+(training&&(page===2||page===7)?'，請轉回'+holdText122():''))
}
function poseIn(q){
 const first=!qRaw;qRaw=q;qZero??=q
 qPose=qMix(qPose||unitQ,qMul(qInv(qZero),q),1-gyroSmooth)
 poseTime=performance.now()
 if(first&&$('#poseText'))$('#poseText').textContent='已收到姿態'
 if(gyroRun)sampleMotion()
 if(wireActive()&&gyroOn)requestDraw()
}
function startMotion(){
 gyroRun=bt?.hasGyro?{origin:start??training?.origin,samples:[]}:null
 sampleMotion()
}
function sampleMotion(force=false){
 if(!gyroRun||!qPose||performance.now()-poseTime>1000)return
 const a=gyroRun.samples,t=Math.max(0,Math.round(performance.now()-gyroRun.origin))
 if(!force&&a.length&&t-a.at(-1)[0]<40)return
 if(a.length<60000)a.push([t,...qPose.map(x=>Math.round(x*32767))])
}
function rotationsIn(samples){
 let ref=unitQ,out=[],since=null
 for(const [t,...v] of samples){
  const q=v.map(x=>x/32767),[w,...axis]=qMul(qInv(ref),q),angle=2*Math.acos(Math.min(1,Math.abs(w)))
  if(angle<.38){since=null;continue}
  since??=t
  const i=axis.map(Math.abs).indexOf(Math.max(...axis.map(Math.abs)))
  if(angle>1.18&&Math.abs(axis[i])>.86*Math.sin(angle/2)){
   const double=angle>2.52,sign=axis[i]*(w<0?-1:1)>0?1:-1
   const a=sign*(double?Math.PI:qQuarter)/2
   ref=qMul(ref,[Math.cos(a),...A.map(k=>k===i?Math.sin(a):0)])
   out.push({t,ms:t-since,move:'xyz'[i]+(double?'2':sign>0?"'":'')});since=null
  }
 }
 return out
}
const qQuarter=Math.PI/2
function endMotion(){
 sampleMotion(true)
 const gyro=gyroRun?.samples;gyroRun=null
 if(!gyro||gyro.length<2)return {}
 const turns=rotationsIn(gyro)
 return {gyro,turns,spinCount:turns.length,spinMs:turns.reduce((v,t)=>v+t.ms,0)}
}
function gyroBar(){
 return bt?.hasGyro?`<div class="wrap gyro"><small id="poseText">${qRaw?'已收到姿態':'等候陀螺儀'}</small><button onclick="calibrate()">校正持方</button><button onclick="connectionPane()">姿態設定</button></div>`:''
}
function updateBadge(){
 let el=$('#bleBadge');if(!el)return
 el.classList.toggle('linked',!!bt)
 el.textContent=bt?'● 已連接'+(bt.battery!=null?' · '+bt.battery+'%':''):resumeLink?'重新連線中':'連接魔方'
 el.title=bt?.label||linkStatus||'連接藍牙魔方'
}
function connectionPane(){
 if(bt){
  const d=popup(`<div class="stack"><h2>已連接</h2><b>${esc(bt.label||'智慧魔方')}${bt.battery!=null?' · '+bt.battery+'%':''}</b>
  ${bt.hasGyro?`<label><input type="checkbox" ${gyroOn?'checked':''} onchange="gyroOn=this.checked;draw()"> 跟隨魔方姿態</label><label>靈敏度 <input type="range" min=".5" max="1.5" step=".05" value="${gyroGain}" oninput="gyroGain=+this.value;prefs12.tlGain=gyroGain;draw()"></label><label>平滑度 <input type="range" min="0" max=".92" step=".02" value="${gyroSmooth}" oninput="gyroSmooth=+this.value;prefs12.tlSmooth=gyroSmooth"></label><small>白色朝上、綠色朝前，保持靜止後校正。靈敏度只影響顯示，轉體依實際姿態估計。</small><button onclick="calibrate()">校正持方</button>`:''}
  <button id="dropCube" class="danger">手動斷線</button></div>`)
  d.querySelector('#dropCube').onclick=()=>{d.close();dropCube()}
  return
 }
 if(resumeLink){resumeLink.abort();resumeLink=null;updateBadge()}
 if(start!=null||training&&!training.done||inspAt!=null)return toast('請先結束本次練習')
 const d=popup('<h2>連接藍牙魔方</h2>'+bluetoothOptions()+'<button id="wireAction" class="primary wide mt" onclick="pairCube(this)">已還原，連接魔方</button>')
 d.addEventListener('close',()=>{if(!bt)cancelLink()})
}
function dropCube(){
 const old=bt;bt=null;resumeLink?.abort();resumeLink=null;old?.disconnect()
 mode=3;quizMode='虛擬';go(0)
}
function registerCube(device){
 bt=device;physical=sol;returnPath=[];qRaw=qZero=qPose=null;linkStatus='';quizMode='藍牙'
 device.addEventListener?.('power',updateBadge)
 device.addEventListener?.('pose',e=>{if(bt===device)poseIn(e.detail)})
 device.addEventListener?.('disconnect',async e=>{
  if(bt!==device)return
  bt=null;mode=3;quizMode='虛擬';linkStatus=e.detail||'魔方已斷線'
  const ctrl=resumeLink=device.resume?new AbortController():null
  go(0);toast(linkStatus)
  if(!ctrl)return
  for(let delay of [1300,3000,5500]){
   await new Promise(ok=>setTimeout(ok,delay))
   if(ctrl.signal.aborted||bt)return
   if(start!=null||training||inspAt!=null)break
   try{
    const d=await device.resume(ctrl.signal)
    if(ctrl.signal.aborted||bt||start!=null||training||inspAt!=null){d.disconnect();break}
    resumeLink=null;registerCube(d);go(0);toast('已重新連接');return
   }catch{}
  }
  if(resumeLink===ctrl){resumeLink=null;updateBadge();toast('請喚醒、還原魔方再連接')}
 })
 device.addAlgLeafListener(e=>{
  if(bt!==device)return
  let m=e.latestAlgLeaf.toString()
  if(!moves.includes(m)){dropCube();return toast('無法辨識轉動，請還原後再連線')}
  physical=move(physical,m)
  if(isSolved12(physical))returnPath=[]
  else if(returnPath.at(-1)===inv(m))returnPath.pop()
  else returnPath.push(m)
  if(!wireActive()||training?.done)return
  if(!training&&free124)return inputMove(m,true)
  if(training&&(page===2||page===7))m=localMove122(m)
  if(syncLost){
   state=logical=training&&(page===2||page===7)?localState122(physical):physical;draw()
   if(isSolved12(physical))startGuide()
   else guideLabel()
   return
  }
  if(!training)return smartTurn(m)
  if(ready)return drillMove(m)
  guideTurn(m);logical=move(logical,m);turn(m,null,55)
  ready=guideIndex===scr.length&&!wrong.length&&logical.join('')===apply(sol,scr).join('')
  guideLabel()
 })
 updateBadge()
}
const isSolved12=s=>s.every((v,i)=>v===sol[i])
function guideLabel(){
 const el=training?$('#drillHint'):$('#status')
 if(training&&$('#drillScr'))$('#drillScr').innerHTML=scr.map((m,i)=>i<guideIndex?'<span style="color:var(--green)">'+m+'</span>':i===guideIndex?'<mark>'+m+'</mark>':m).join(' ')
 if(el)el.textContent=syncLost?'先還原六面再開始。'+(returnPath.length<=30?'可轉 '+reverse(returnPath).map(m=>training&&(page===2||page===7)?localMove122(m):m).join(' '):''):guideText()
}
function startGuide(){
 resetGuide();flush();state=logical=training&&(page===2||page===7)?localState122(physical):physical
 ready=logical.join('')===apply(sol,scr).join('')
 syncLost=!ready&&!isSolved12(physical)
 if(ready)guideIndex=scr.length
 guideLabel();draw()
}
function spinSummary(r){
 return r.spinCount==null?'':`<p>估計轉體 ${r.spinCount} 次 · 約 ${fmt(r.spinMs)} 秒（可能與轉層重疊）</p><div class="wrap">${(r.turns||[]).map(t=>'<button onclick="jumpReplay('+records.indexOf(r)+','+r.steps.filter(s=>s[1]<=t.t).length+')">'+esc(t.move)+' · '+fmt(t.t)+'</button>').join('')}</div>`
}
let followReplay=true
function showMotion(t){
 const a=rep?.gyro
 if(!followReplay||!a?.length){replayMotion=null;return}
 let lo=0,hi=a.length-1
 while(lo<hi){let mid=(lo+hi)>>1;if(a[mid][0]<t)lo=mid+1;else hi=mid}
 const b=a[lo],c=a[Math.max(0,lo-1)]
 replayMotion=qMix(c.slice(1),b.slice(1),Math.max(0,Math.min(1,(t-c[0])/(b[0]-c[0]||1))))
}
function poseTween(token,t,dt){
 if(!rep.gyro)return
 const at=performance.now(),speed=repSpeed
 function tick(now){
  if(token!==repToken||!repRunning)return
  showMotion(t-Math.max(0,dt-(now-at))*speed);draw()
  if(now-at<dt)requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
