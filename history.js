let picked=new Set(),shown=[],pageSize=80,chartWorker,statsResult,filterColor=-1,limitRows=0,fromDay='',toDay=''
function analysisPage(){
 stopAnalysis();chartWorker?.terminate();picked.clear();pageSize=80
 main.innerHTML=`<section class="card stack"><div class="row wrap"><h2>歷史成績</h2><div class="wrap"><button onclick="$('#backupFile').click()">匯入</button><input id="backupFile" hidden type="file" onchange="previewImport(this.files[0]);this.value=''"><button onclick="download()">備份 JSON</button></div></div>
 <div id="importInfo"></div><div class="wrap">
 <select aria-label="模式" onchange="historyFilter=+this.value;filterColor=-1;analysisPage()">${[-1,3,0,2].map((x,i)=>`<option value="${x}" ${historyFilter===x?'selected':''}>${['所有模式','純計時','虛擬魔方','藍牙'][i]}</option>`).join('')}</select>
 <select aria-label="組別" onchange="historyGroup=+this.value;analysisPage()"><option value="0">所有組別</option>${groupOptions(historyGroup)}</select>
 <select aria-label="底色" onchange="filterColor=+this.value;analysisPage()"><option value="-1">所有底色</option>${V.map((_,i)=>`<option value="${i}" ${filterColor===i?'selected':''}>${paintNames[i]}底</option>`).join('')}</select>
 <select aria-label="筆數" onchange="limitRows=+this.value;analysisPage()">${[0,12,50,100,500,1000].map(n=>`<option value="${n}" ${limitRows===n?'selected':''}>${n?'最近 '+n+' 次':'全部筆數'}</option>`).join('')}</select>
 </div><details><summary>日期範圍與組別管理</summary><div class="wrap mt"><input type="date" aria-label="起日" value="${fromDay}" onchange="fromDay=this.value;refreshList()">至<input type="date" aria-label="迄日" value="${toDay}" onchange="toDay=this.value;refreshList()"><button onclick="fromDay=toDay='';limitRows=historyGroup=0;filterColor=historyFilter=-1;analysisPage()">清除篩選</button></div><div class="wrap mt"><select aria-label="管理組別" onchange="group=+this.value;prefs12.sessionNo=group">${groupOptions(group)}</select><button onclick="nameGroup(true)">新增</button><button onclick="nameGroup(false)">改名</button><button onclick="deleteGroup()">刪除組別</button></div></details>
 <section id="goals"></section><details id="metrics" ontoggle="if(this.open)stats()"><summary>成績統計與圖表</summary><div id="graphs"></div></details>
 <div class="wrap"><strong id="amount"></strong><button onclick="toggleAll()">全選／取消</button><button id="bulk" onclick="manage()">管理</button></div>
 <div id="results"></div></section>`
 refreshList();window.scrollTo(0,0)
}
function refreshList(){
 let a=fromDay?+new Date(fromDay+'T00:00:00'):0,b=toDay?+new Date(toDay+'T23:59:59.999'):Infinity
 shown=records.filter(r=>r.date>=a&&r.date<=b&&(historyFilter<0||r.mode===historyFilter)&&(!historyGroup||r.group===historyGroup)&&(filterColor<0||r.color===filterColor)).slice(0,limitRows||undefined)
 $('#goals').innerHTML=goalReport(shown);picked.clear();renderList();if($('#metrics').open)stats()
}
function renderList(){
 $('#amount').textContent=shown.length+' 筆'
 let indices=new Map(records.map((r,i)=>[r.id,i]))
 $('#results').innerHTML=shown.slice(0,pageSize).map((r,i)=>`<div class="choice"><input aria-label="選取第 ${i+1} 筆" type="checkbox" ${picked.has(r.id)?'checked':''} onchange="pickRow(${i},this.checked)"><button class="histRow" onclick="viewSolve(${indices.get(r.id)})"><b>${resultText(r)}</b><span>${recordLabel(r)} · ${safeGroup(r.group)}${r.color!=null?' · '+paintNames[r.color]+'底':''}</span><small>${r.date?new Date(r.date).toLocaleString('zh-TW'):'日期不明'}</small>›${r.note?'<small class="memo">'+esc(r.note)+'</small>':''}</button></div>`).join('')+(shown.length>pageSize?'<button class="wide" onclick="pageSize+=80;renderList()">顯示更多</button>':'')||'<p>目前沒有符合的成績。</p>'
 updateBulk()
}
function updateBulk(){$('#bulk').textContent='管理 ('+picked.size+')';$('#bulk').disabled=!picked.size}
function pickRow(i,on){picked[on?'add':'delete'](shown[i].id);updateBulk()}
function toggleAll(){picked=picked.size===shown.length?new Set():new Set(shown.map(r=>r.id));renderList()}
function popup(html){
 let d=document.createElement('dialog');d.innerHTML='<button style="float:right" onclick="this.closest(\'dialog\').close()">✕</button>'+html;
 (document.fullscreenElement||document.body).append(d);d.onclose=()=>d.remove();d.showModal();return d
}
function manage(deleting=false){
 let d=popup(`<h2>${deleting?'刪除「'+safeGroup(group)+'」':'管理成績'}</h2><p>共 ${picked.size} 筆，搬移會保留轉序及備註。</p><div class="stack"><select aria-label="目標組別">${Object.keys(groups).filter(k=>!deleting||+k!==group).map(k=>`<option value="${k}">${safeGroup(k)}</option>`).join('')}</select><button class="primary">${deleting?'搬移後刪除組別':'搬移至此組別'}</button>${deleting?'':'<button onclick="download(true)">匯出所選</button>'}<button class="danger">${deleting?'連同組別刪除全部成績':'刪除所選'}</button></div>`)
 if(deleting)d.addEventListener('close',()=>{picked.clear();if($('#results'))renderList()})
 d.querySelector('.primary').onclick=()=>applyBatch(+d.querySelector('select').value,deleting,d)
 d.querySelector('.danger').onclick=()=>{if(confirm('確定永久刪除所選 '+picked.size+' 筆成績與重播？'))applyBatch(null,deleting,d)}
}
function deleteGroup(){
 if(Object.keys(groups).length<2)return toast('請至少保留一個組別')
 picked=new Set(records.filter(r=>r.group===group).map(r=>r.id));manage(true)
}
function applyBatch(dest,deleting,d){
 const next={...groups},selected=new Set(picked),all=records.filter(r=>selected.has(r.id))
 if(deleting)delete next[group]
 change(s=>{
  for(let r of all)if(dest)writeRow(s,{...r,group:dest});else{s('solves').delete(r.id);s('replays').delete(r.id);s('poses').delete(r.id)}
  s('meta').put(next,'groups')
 },()=>{
  if(dest)all.forEach(r=>r.group=dest);else records=records.filter(r=>!selected.has(r.id))
  groups=next;if(deleting){group=dest||+Object.keys(groups)[0];prefs12.sessionNo=group}
  d.close();historyGroup=0;analysisPage()
 })
}
function removeOne(i){
 let r=records[i]
 if(!confirm('刪除這筆成績及重播？'))return
 change(s=>{s('solves').delete(r.id);s('replays').delete(r.id);s('poses').delete(r.id)},()=>{
  records.splice(i,1);analysisPage()
  let btn=document.createElement('button');btn.className='toast';btn.textContent='已刪除 · 復原'
  btn.onclick=()=>{btn.remove();change(s=>writeRow(s,r),()=>{records.push(r);records.sort((a,b)=>b.date-a.date);if(page===3)analysisPage()})}
  document.body.append(btn);setTimeout(()=>btn.remove(),10000)
 })
}
async function togglePoseBackup(){
 const r=selectedSolve
 if(!r.hidePose&&!confirm('移除此筆雲端姿態？保留本機姿態、成績與步驟。'))return
 try{
  if(!r.gyro&&r.cloudGyro)await fetchPose(r)
  await updateOne(r,{hidePose:!r.hidePose},()=>{if(selectedSolve===r)updateReport()})
  syncNow(true)
 }catch{toast('請連網下載本機副本後再試')}
}
function editPanel(r){
 return `<div class="editPane stack"><div class="wrap"><b>${resultText(r)} s</b>${['','+2','DNF'].map(p=>`<button class="${(r.penalty||'')===p?'on':''}" onclick="editSolve({penalty:'${p}'})">${p||'OK'}</button>`).join('')}<button onclick="picked=new Set([selectedSolve.id]);manage()">搬移</button><button onclick="sharePNG(selectedSolve)">分享圖卡</button><button onclick="editSolve({favorite:!selectedSolve.favorite})">${r.favorite?'★ 已收藏':'☆ 收藏'}</button>${accountId&&(r.hasGyro||r.cloudGyro)?'<button onclick="togglePoseBackup()">'+(r.hidePose?'恢復姿態同步':'移除雲端姿態')+'</button>':''}</div>
 <div class="wrap"><input id="memo" class="grow" maxlength="2000" placeholder="加入備註" value="${esc(r.note)}"><button onclick="editSolve({})">儲存備註</button></div>
 ${r.mode!==3&&r.verified?`<label>Cross 底色 <select onchange="recolor(this.value)"><option value="">自動判斷</option>${V.map((_,i)=>`<option value="${i}" ${r.confidence==='manual'&&r.color===i?'selected':''}>${paintNames[i]}</option>`).join('')}</select>　${r.color==null?'底色不明':paintNames[r.color]+'底 · '+({high:'高信心',medium:'推測',manual:'手動指定'})[r.confidence]}</label>`:''}</div>`
}
function editSolve(patch){
 const r=selectedSolve
 updateOne(r,{...patch,note:$('#memo').value},()=>{if(selectedSolve===r)updateReport();toast('已儲存')})
}
function recolor(v){editSolve({times:null,cuts:null,auf:false,...detect(selectedSolve,v===''?null:+v)})}
function unknownDetail(r){
 return `<h2>${r.verified?'底色不明，請指定後查看分段':'無法驗證完整還原'}</h2><p>原始時間 ${fmt(r.t)} 秒 · ${r.steps.length} 步 · ${asRate(r.steps.length,r.t)} TPS</p><button onclick="replay(${records.indexOf(r)})">重播轉序</button>`
}
function stats(){
 chartWorker?.terminate();statsResult=null
 let box=$('#graphs')
 if(!shown.length){box.textContent='尚無成績';return}
 box.textContent='計算中…'
 let w=chartWorker=new Worker('stats-worker.js')
 w.onmessage=e=>{if(w!==chartWorker||!box.isConnected)return;statsResult=e.data;drawStats(box);w.terminate()}
 w.onerror=()=>box.textContent='統計工具載入失敗'
 w.postMessage(shown.map(actual).reverse())
}
function statClock(t){return t===Infinity?'DNF':Number.isFinite(t)?clockText(Math.round(t/(digits===2?10:1))*(digits===2?10:1)):'—'}
const svgChart=(body)=>'<svg class="plot" viewBox="0 0 640 212" width="100%">'+body+'</svg>'
function drawStats(box){
 const {lines,mean,sd}=statsResult,good=shown.map(actual).filter(Number.isFinite).sort((a,b)=>a-b),n=good.length
 let top=good[n-1]||1,lo=good[0]||0,step=Math.max(100,Math.ceil((top-lo+1)/1200)*100),bins=Array(12).fill(0)
 good.forEach(t=>bins[Math.floor((t-lo)/step)]++)
 let hist=svgChart(bins.map((v,i)=>{
  let h=145*v/Math.max(1,...bins),x=16+i*51
  return `<rect x="${x}" y="${174-h}" width="46" height="${h}" rx="4" fill="#07977d"><title>${clockText(lo+i*step)} 起 · ${v} 次</title></rect><text x="${x+22}" y="${167-h}">${v}</text>${i%2?'':`<text x="${x+20}" y="199">${clockText(lo+i*step)}</text>`}`
 }).join(''))
 let colorsData=V.map((_,i)=>{
  let a=shown.filter(r=>r.color===i),v=a.map(actual).filter(Number.isFinite)
  return `<tr><th>${paintNames[i]}底</th><td>${a.length}</td><td>${statClock(avg(v))}</td><td>${v.length?statClock(v.reduce((a,b)=>Math.min(a,b))):'—'}</td></tr>`
 }).join('')
 box.innerHTML=`<div class="kpis">${reportMetric('平均',statClock(mean))}${reportMetric('STDEV',statClock(sd))}${reportMetric('DNF',share(shown.length-n,shown.length))}${reportMetric('+2',share(shown.filter(r=>r.penalty==='+2').length,shown.length))}</div>
 <div class="scrollStats"><table><tr><th>項目</th><th>Current</th><th>Best</th></tr>${lines.map(l=>`<tr><th>${lineName(l)}</th><td>${statClock(l.current)}</td><td>${statClock(l.best)}</td></tr>`).join('')}</table></div><small>以篩選結果計算，AoN 頭尾各去除 5%（進位）。平均與母體標準差排除 DNF。</small>
 <button class="on mt" onclick="sharePNG()">分享統計卡片</button>
 ${n?`<h3>時間分布 · 秒／次</h3>${hist}<small>每格 ${step/1000} 秒 · 中位數 ${statClock((good[(n-1)>>1]+good[n>>1])/2)} 秒</small><div class="wrap mt">${[10,15,20].map(x=>'Sub '+x+'　'+share(good.filter(t=>t<x*1000).length,shown.length)).join('　')}</div>
 <h3>成績趨勢 <select onchange="trendLine(+this.value)">${lines.map((l,i)=>`<option value="${i}">${lineName(l)}</option>`).join('')}</select></h3><div id="trend"></div>`:''}
 ${shown.some(r=>r.times)?`<h3>CFOP 趨勢 <select onchange="phasePlot(this.value)"><option>秒數</option><option>占比</option><option>步數</option><option>TPS</option></select></h3><div class="wrap">${names.map((x,i)=>`<b style="color:${tone[i]}">● ${x}</b>`).join('')}</div><div id="phasePlot"></div>
 <div class="scrollStats"><table><tr><th>底色</th><th>次數</th><th>平均</th><th>PB</th></tr>${colorsData}</table></div>`:''}`
 if(n)trendLine(0)
 if($('#phasePlot'))phasePlot('秒數')
}
const lineName=l=>l.n===1?'Single':l.n===3?'Mo3':'Ao'+l.n
function trendLine(i){
 let v=statsResult.lines[i].points.filter(p=>isFinite(p[1])),max=Math.max(1,...v.map(p=>p[1]))
 $('#trend').innerHTML=v.length?svgChart(`<polyline fill="none" stroke="#088d77" stroke-width="3" points="${v.map(([x,y])=>[50+570*x/Math.max(1,shown.length-1),178-155*y/max].join(',')).join(' ')}"/><text x="38" y="17">${fmt(max)}s</text><text x="50" y="202">較早</text><text x="596" y="202">最近</text>`):'有效樣本不足'
}
function phasePlot(type){
 let a=shown.filter(r=>r.times&&r.penalty!=='DNF').slice(0,100).reverse(),v=a.map(r=>dur(r).map((t,i)=>{
  let n=r.cuts[i]-(r.cuts[i-1]||0)
  return type==='步數'?n:type==='占比'?100*t/(r.t||1):type==='TPS'?(t?1000*n/t:0):t/1000
 })),max=Math.max(1,...v.map(row=>row.reduce((x,y)=>x+y,0))),w=582/a.length
 $('#phasePlot').innerHTML=!a.length?'無有效分段':svgChart(v.map((row,i)=>{
  let y=179
  return row.map((x,j)=>{let h=150*x/max;y-=h;return `<rect x="${48+i*w}" y="${y}" width="${w*.85}" height="${h}" fill="${tone[j]}"><title>${names[j]} · ${x.toFixed(2)}</title></rect>`}).join('')
 }).join('')+`<text x="40" y="20">${max.toFixed(1)}</text><text x="60" y="204">較早</text><text x="590" y="204">最近</text>`)+'<small>最近 '+a.length+' 筆有效分段 · 不含判罰時間</small>'
}
function sharePNG(r){
 let c=document.createElement('canvas');c.width=1080;c.height=1080
 let g=c.getContext('2d')
 const draw=(text,y,size,col='#fff')=>{g.font='bold '+size+'px system-ui';g.fillStyle=col;g.fillText(text,80,y,920)}
 g.fillStyle='#102e36';g.fillRect(0,0,1080,1080)
 draw('Twistlab   /   3 × 3',135,52,'#46ecb5')
 draw(r?recordLabel(r)+'   '+(r.date?new Date(r.date).toLocaleDateString():''):'統計   ·   '+shown.length+' 次',255,46)
 draw(r?resultText(r):statClock(statsResult.lines[0].best),470,175,'#46ecb5')
 let lines=r?r.times?names.map((x,i)=>x+'    '+fmt(dur(r)[i])+' s    '+(r.cuts[i]-(r.cuts[i-1]||0))+' 步').concat([paintNames[r.color]+'底   '+r.steps.length+' 步   '+asRate(r.steps.length,r.t)+' TPS']):['原始時間  '+fmt(r.t)+' s',r.penalty||'OK']:['PB   /   Best averages',...statsResult.lines.slice(2,6).map(l=>lineName(l)+'     '+statClock(l.best))]
 lines.forEach((x,i)=>draw(x,595+i*90,49));c.toBlob(b=>{if(b)downloadBlob(b,'Twistlab.png')})
}
