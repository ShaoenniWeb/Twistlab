function goalTime(){
 const n=Number(prefs12.tlSub)
 return n>=1&&n<=3600?n:15
}
function setTarget(n){
 if(!Number.isFinite(+n)||n<1||n>3600)return toast('請輸入 1 到 3600 秒')
 prefs12.tlSub=String(+n)
 if($('#goals'))$('#goals').innerHTML=goalReport(shown)
 else updateReport()
 scheduleSync()
}
function goalReport(rows,single=false){
 const goal=goalTime()*1000,list=rows.slice(0,100),good=list.filter(r=>Number.isFinite(actual(r))),times=good.map(actual),pass=times.filter(t=>t<goal).length
 const m=avg(times),stdev=Math.sqrt(avg(times.map(t=>(t-m)**2)))
 let html=`<div class="goalBox"><div class="row wrap"><h3>Sub ${goal/1000} · ${single?'單次建議':'目標分析'}</h3><form class="mid" onsubmit="event.preventDefault();setTarget(this.elements.sec.value)"><input name="sec" aria-label="目標秒數" type="number" required min="1" max="3600" step=".01" value="${goal/1000}"><button>設定秒數</button></form></div>`
 if(!single)html+='<div class="wrap">'+[30,20,15,12,10,8].map(s=>'<button onclick="setTarget('+s+')" class="'+(goal===s*1000?'on':'')+'">Sub '+s+'</button>').join('')+'</div>'
 if(!times.length)return html+'<p>尚無有效秒數。完成一次還原後即可對照目標。</p></div>'
 html+=`<p>${single?'本次':'最近 '+list.length+' 筆 · 有效平均 '}${fmt(m)} 秒 · ${m>=goal?'距目標還需減少 '+fmt(m-goal+10)+' 秒':'快於目標 '+fmt(goal-m)+' 秒'}${single?'':' · 達標 '+pass+'/'+list.length}</p>`
 let notes=[]
 if(list.length>good.length)notes.push('有 '+(list.length-good.length)+' 次 DNF。先做 5 次不失誤的完整還原，再加快速度。')
 if(times.length>=5)notes.push('標準差 '+fmt(stdev)+' 秒。'+(stdev>m*.12?'波動較大，做 10 次等速還原，目標先讓每次都低於 '+fmt(m*1.1)+' 秒。':pass/list.length>=.8?'已穩定達標，試著把目標縮短 0.5 秒。':'做兩輪 Ao5，先以每輪至少三次達標為目標。'))
 if(times.length>=20){
  const trend=avg(times.slice(0,10))-avg(times.slice(10,20))
  notes.push('近 10 次比前 10 次平均'+(trend<0?'快':'慢')+' '+fmt(Math.abs(trend))+' 秒。')
 }
 const detailed=good.filter(x=>x.verified&&x.cuts&&x.times),limits=[.12,.5,.16,.22].map(x=>goal*x)
 if(detailed.length){
  const spans=names.map((_,i)=>avg(detailed.map(r=>dur(r)[i])))
  const gaps=spans.map((t,i)=>t-limits[i]),j=gaps.indexOf(Math.max(...gaps))
  html+='<div class="targetBars">'+names.map((name,i)=>`<div><small>${name}</small><b>${fmt(spans[i])} s</b><progress max="${Math.max(limits[i],spans[i])}" value="${Math.min(limits[i],spans[i])}" class="${gaps[i]>0?'over':''}"></progress><small>預算 ${fmt(limits[i])} s</small></div>`).join('')+'</div><small>僅計入 '+detailed.length+' 筆可驗證分段。12%、50%、16%、22% 為練習參考，不含罰秒。</small>'
  notes.push((gaps[j]>0?names[j]+' 平均超出預算 '+fmt(gaps[j])+' 秒。':'分段都在參考預算內。')+tips[j])
  const count=avg(detailed.map(r=>r.cuts[3])),played=avg(detailed.map(r=>r.t)),cross=avg(detailed.map(r=>r.cuts[0]))
  notes.push('平均 '+count.toFixed(1)+' 步，整體 '+asRate(count,played)+' TPS。以目前步數達標約需 '+asRate(count,goal)+' TPS。'+(cross>8?'十字平均 '+cross.toFixed(1)+' 步，建議先練 10 次十字預判。':'可先練連續轉動，減少找塊停頓。'))
  for(const i of [2,3]){
   let vals=detailed.map(r=>r.stageWait?.[i]).filter(Number.isFinite)
   if(vals.length&&avg(vals)>limits[i]*.3)notes.push(names[i]+' 首步前後間隔平均 '+fmt(avg(vals))+' 秒，包含辨識及出手時間。挑 5 題只練辨識與起手。')
  }
  const spins=detailed.filter(r=>r.spinCount!=null)
  if(spins.length)notes.push('有姿態的 '+spins.length+' 筆平均轉體 '+avg(spins.map(r=>r.spinCount)).toFixed(1)+' 次。'+(avg(spins.map(r=>r.spinCount))>3?'用左右手交替背插，試著每次少轉體一次。':'回看轉體前後是否出現停頓。'))
  html+='<button class="on mt" onclick="startStage('+j+')">練習 '+names[j]+' →</button>'
 }else notes.push('目前沒有可驗證的分段。先做 12 次完整計時，記錄每次未達標的原因。')
 return html+'<ul>'+notes.map(t=>'<li>'+t+'</li>').join('')+'</ul></div>'
}
function summary12(r){
 if(!r.cuts||!r.steps)return
 r.stageWait=r.cuts.map((end,i)=>{
  const k=r.cuts[i-1]||0
  return end>k?r.steps[k][1]-(r.steps[k-1]?.[1]||0):null
 })
}
