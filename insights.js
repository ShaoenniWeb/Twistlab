let selectedSolve=null,analysisWorker=null,gapLimit=500
const asRate=(n,ms)=>ms>0&&n!=null?(1000*n/ms).toFixed(2):'—'
const share=(n,total)=>total>0?(100*n/total).toFixed(1)+'%':'—'
const recordLabel=r=>({0:'虛擬',2:'藍牙',3:'純計時'})[r.mode]
function rowStats(r){
 const data=r.steps.map(([m,t],i)=>{
  let stage=r.cuts?r.cuts.findIndex(x=>x>i):r.times.findIndex(x=>x>=t)
  if(stage<0)stage=3
  return {i,m,t,stage,dt:Math.max(0,t-(r.steps[i-1]?.[1]||0))}
 })
 const segments=dur(r).map((ms,j)=>{
  const list=data.filter(e=>e.stage==j),n=data.length?list.length:null
  return {ms,list,n,tps:asRate(n,ms),gaps:list.filter(e=>e.i>0&&e.dt>=gapLimit)}
 })
 return {data,segments}
}
function breakdown(r){
 const {data,segments}=rowStats(r)
 let s=apply(sol,r.scr),snaps=[s],returns=[],same=[],runs=[],prevFace='',startIndex=0
 if(!data.length)return {data,segments,returns,same,runs}
 for(let {m,i,t} of data){
  s=move(s,m);snaps.push(s)
  if(i>0&&prevFace==m[0]){
   same.push(i)
   if(inv(m)==data[i-1].m)returns.push(i)
  }else{
   if(i-startIndex>1)runs.push([startIndex,i-1])
   startIndex=i
  }
  prevFace=m[0]
 }
 if(data.length-startIndex>1)runs.push([startIndex,data.length-1])
 let ended=segments.map((_,i)=>snaps[segments.slice(0,i+1).reduce((n,x)=>n+x.list.length,0)])
 return {segments,data,returns,same,runs,ended,verified:check(s)[3]}
}
function reportMetric(name,value,detail=''){return `<div><small>${name}</small><b>${value}</b><small>${detail}</small></div>`}
function renderCompare(r,past){
 if(!past.length)return '<p>再完成一次同模式練習，就能比較兩次表現。</p>'
 let d=r.t-avg(past.map(x=>x.t)),delta=dur(r).map((t,i)=>t-avg(past.map(x=>dur(x)[i]))),j=delta.indexOf(Math.max(...delta)),b=delta.indexOf(Math.min(...delta))
 return `<p>與前 ${past.length} 次同類紀錄的平均相比，總時間${Math.abs(d)<5?'持平':(d<0?'快 ':'慢 ')+fmt(Math.abs(d))+' 秒'}。${delta[b]<-5?names[b]+' 快了 '+fmt(-delta[b])+' 秒。':''}${delta[j]>5?names[j]+' 慢了 '+fmt(delta[j])+' 秒。':''}</p>`
}
function phaseTable(r,info,past){
 let lines=info.segments.map((a,i)=>{
  let diff=past.length?a.ms-avg(past.map(x=>dur(x)[i])):null
  return `<tr><th><i style="background:${tone[i]}"></i>${names[i]}${i===3&&r.auf?' · AUF':a.n===0?' · Skip':''}</th><td>${fmt(a.ms)}</td><td>${share(a.ms,r.t)}</td><td>${a.n??'—'}</td><td>${a.tps}</td><td>${a.n==null?'—':a.gaps.length}</td><td class="${diff<0?'faster':diff>0?'slower':''}">${diff==null?'—':(diff>0?'+':'')+fmt(diff)}</td></tr>`
 }).join('')
 return `<div class="scrollStats"><table><thead><tr><th>階段</th><th>秒數</th><th>占比</th><th>步數</th><th>TPS</th><th>長間隔</th><th>比過往（秒）</th></tr></thead><tbody>${lines}</tbody></table></div>`
}
function solveDetails(r){
 const index=records.indexOf(r),past=records.slice(index+1).filter(x=>x.mode==r.mode&&x.group===r.group&&x.times&&x.penalty!=='DNF').slice(0,12),info=breakdown(r)
 const {data,segments,runs,returns}=info,n=data.length
 const long=data.filter(x=>x.i>0&&x.dt>=gapLimit).sort((a,b)=>b.dt-a.dt),sum=long.reduce((a,b)=>a+b.dt,0)
 const top=segments.reduce((a,b,i)=>b.ms>segments[a].ms?i:a,0),count2=data.filter(x=>x.m.endsWith('2')).length
 let body=`<div class="row"><h2>整體解法分析</h2><small>${recordLabel(r)} · ${new Date(r.date).toLocaleString('zh-TW')}</small></div>
 <div class="kpis">${reportMetric('還原時間',fmt(r.t)+' s',names[top]+' 占時最多')}${reportMetric('總步數',n||'—',n?'含 '+count2+' 次半轉':'未記錄轉動')}${reportMetric('平均 TPS',asRate(n||null,r.t),'每秒轉動步數')}${reportMetric('長間隔',n?long.length+' 次':'—',n?'合計 '+fmt(sum)+' 秒':'僅有分段時間')}</div>
 ${renderCompare(r,past)}
 <div class="row"><h3>CFOP 分段</h3>${n?`<label>長間隔門檻 <select aria-label="長間隔門檻" onchange="gapLimit=+this.value;updateReport()">${[300,500,750,1000,1500].map(x=>`<option value="${x}" ${x==gapLimit?'selected':''}>${fmt(x)} 秒</option>`).join('')}</select></label>`:''}</div>
 <div class="timeStrip">${segments.map((x,i)=>`<i style="width:${share(x.ms,r.t)};background:${tone[i]}"></i>`).join('')}</div>
 ${phaseTable(r,info,past)}`
 if(!n)return body+'<p>這筆只有分段時間，無法回推每一步。虛擬或藍牙模式能記錄轉動。</p><div class="tipBox">'+advice(r)+'</div>'
 let half=n+count2
 body+=`<small>每筆轉動算一步，包括中層。R2 算一步，連按兩次 R 算兩步。若半轉拆成兩次 90°，共 ${half} 次。長間隔依前後兩步的時間差計算，包含轉動時間，不等於純停頓。</small>

 ${!info.verified?'<p class="warn">這筆轉序無法完整還原，請留意漏步或時間標記偏差。</p>':''}
 <div class="reportBlock"><h3>解法觀察</h3><p id="crossDiff">正在核對十字步數…</p><div id="llInfo"></div></div>
 <div class="reportBlock"><div class="row"><h3>轉動節奏</h3><small>第一步前 ${fmt(data[0].dt)} 秒，另計</small></div>
 <p>${long.length?'最長間隔在第 '+(long[0].i+1)+' 步 '+long[0].m+' 前，位於 '+names[long[0].stage]+'，共 '+fmt(long[0].dt)+' 秒。':'沒有達到門檻的步間間隔。'}</p>
 <div class="wrap">${long.slice(0,4).map(x=>`<button class="pauseBtn" onclick="jumpReplay(${index},${x.i})">第 ${x.i+1} 步前 · ${fmt(x.dt)} s</button>`).join('')}</div>
 <p>連續同層轉動 ${runs.length} 組，包含 ${returns.length} 處相鄰抵消。${returns.length?'先看第 '+returns[0]+'、'+(returns[0]+1)+' 步的 '+data[returns[0]-1].m+' '+data[returns[0]].m+'，檢查是否因看錯方向而回轉。':runs.length?'連續同方向可能是刻意做半轉。':'沒有相鄰的反向轉動。'}</p></div>
 <div class="reportBlock"><div class="row"><h3>逐步拆解</h3><button class="on" onclick="jumpReplay(${index},0)">完整重播</button></div><p>每格顯示步號、轉法和前一步到這一步的秒數。橘色表示長間隔。點一下可跳到這一步之前。</p>
 ${segments.map((x,i)=>`<div class="phaseLine"><b>${names[i]}　${x.list.length} 步</b><small>${fmt(x.ms)} s</small></div><div class="moveList">${x.list.map(a=>`<button class="${a.i&&a.dt>=gapLimit?'pauseBtn':''}" title="累計 ${fmt(a.t)} 秒" onclick="jumpReplay(${index},${a.i})"><small>#${a.i+1}</small><b>${a.m}</b><small>${fmt(a.dt)}s</small></button>`).join('')||'<small>本段沒有記錄到轉動</small>'}</div>`).join('')}</div>`
 return body
}
function jumpReplay(i,n){
 if(!records[i])return
 selectedSolve=records[i];replay(i);repSeek(n)
}
async function viewSolve(i){
 if(start!=null||!records[i])return
 selectedSolve=records[i]
 const target=selectedSolve,previous=page;await hydrate(target);if(target!==selectedSolve||page!==previous||start!=null)return
 if(page!==3){historyGroup=0;historyFilter=-1;go(3)}
 main.innerHTML='<div class="card stack"><div class="row"><button onclick="analysisPage()">‹ 歷史成績</button><button onclick="removeOne('+i+')">刪除</button></div><div id="detailReport"></div></div>'
 updateReport();window.scrollTo(0,0)
}
function stopAnalysis(){analysisWorker?.terminate();analysisWorker=null}
function updateReport(){
 stopAnalysis()
 const root=$('#detailReport')
 if(!root)return
 let a=records.filter(x=>x.mode==selectedSolve.mode&&x.group===selectedSolve.group)
 if(!a.length){root.hidden=true;return}
 root.hidden=false
 if(!a.includes(selectedSolve))selectedSolve=a[0]
 let idx=a.indexOf(selectedSolve),r=selectedSolve
 root.innerHTML=`<div class="row reportPicker"><button onclick="viewSolve(${records.indexOf(a[idx+1])})" ${idx>=a.length-1?'disabled':''}>較舊一筆</button><button onclick="viewSolve(${records.indexOf(a[0])})">${idx?'回最新':'最新紀錄'}</button><button onclick="viewSolve(${records.indexOf(a[idx-1])})" ${!idx?'disabled':''}>較新一筆</button></div>`+editPanel(r)+(r.mode===3?pureDetail(r):(!r.times?unknownDetail(r):solveDetails(r))+retryButton(r))
 root.insertAdjacentHTML('beforeend',spinSummary(r)+goalReport([r],true))
 if(r.mode===3||!r.times||!r.steps.length)return
 let normalized=normalizeForAudit(r);if(!normalized){$('#crossDiff').textContent='含中層轉動，略過最短解比較';return}
 let w=analysisWorker=new Worker('audit.js')
 w.onmessage=e=>{
  if(w!==analysisWorker)return
  $('#crossDiff').textContent=e.data.cross
  $('#llInfo').textContent=e.data.last
  stopAnalysis()
 }
 w.onerror=()=>{if(w===analysisWorker){$('#crossDiff').textContent='無法核對十字。';stopAnalysis()}}
 w.postMessage(normalized)
}
function averagePanel(a){
 let subset=a.filter(x=>x.steps.length),m=subset.map(x=>rowStats(x).segments),n=subset.length
 if(!n)return ''
 return `<div class="reportBlock"><h3>平均步數與速度</h3><small>最近 ${a.length} 次中有 ${n} 次記錄了轉動。各階段 TPS 以合計步數除以合計秒數。</small><div class="slotBreak">${names.map((name,i)=>{
 let count=m.reduce((s,x)=>s+x[i].n,0),ms=m.reduce((s,x)=>s+x[i].ms,0)
 return `<div><b>${name}</b><span>${(count/n).toFixed(1)} 步</span><small>${asRate(count,ms)} TPS</small></div>`
 }).join('')}</div></div>`
}
