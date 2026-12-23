let special=null,handPractice=false
const drills12=[
 ['C','Cross','完成黃底十字，四條邊與側面中心對齊。'],
 ['F','F2L','從已完成的黃底十字起步，還原前兩層。'],
 ['O','OLL','保留前兩層，讓頂面全部朝白。'],
 ['P','PLL','排列最後一層，包含最後的 U 層對齊。'],
 ['X','XCross','一次完成黃底十字與任一組角邊配對。'],
 ['E','EO','讓四條白邊朝上，保持前兩層。'],
 ['Z','ZBLL','從白邊朝上的局面一次還原頂層。']]
function trainingHub(){
 loadBottom123('stageBottom')
 const type=bt?'藍牙':handPractice?'實體計時':'虛擬'
 main.innerHTML=`<section class="card"><div class="row wrap"><h2>專項特訓</h2>${bt?'<span class="tag">智慧魔方 · 自動偵測</span>':tabs(['虛擬','實體計時'],+handPractice,'handMode')}</div>${bottomMenu123()}<p>每題從已還原的魔方開始。${bt?'按打亂引導轉動，完成指定目標即自動停錶。':handPractice?'自己打亂，按空白鍵開始及停止，再評定結果。':'依題目在畫面上滑動或按鍵轉層，第一步起計。'}下方統計只計入所選底色與模式。</p></section><div class="drillGrid">${drills12.map(([id,k,desc],i)=>{
 const all=drills.filter(d=>d.key==='stage-'+id&&d.type===type&&(d.bottom??3)===bottom122),a=all.filter(d=>d.ok).map(d=>d.t)
 return `<section class="card stack"><div class="row"><h2><span class="stageLetter">${id}</span> ${k}</h2><button class="on" onclick="startStage(${i})">開始 →</button></div><p>${lesson122(desc)}</p><small>${all.length} 次 · 成功 ${share(a.length,all.length)} · 平均 ${a.length?fmt(avg(a)):'—'} · 最佳 ${a.length?fmt(a.reduce((x,y)=>Math.min(x,y))):'—'}</small></section>`
 }).join('')}</div>`
}
function handMode(i){handPractice=!!i;trainingHub()}
function stageGoal(s,i){
 const l=levels(s)[3]
 if(i===4)return l>=0&&tracks.some(t=>[t.c,t.e].every(k=>ids.filter(j=>S[j].p+''===S[k].p+'').every(j=>s[j]===sol[j])))
 if(i===5)return meets(s,'EO')
 return l>=(i===6?3:i)
}
function stageCase(i){
 let k=drills12[i][1],setup
 for(let trial=0;trial<100;trial++){
  if(i===0||i===4)setup=randomLine()
  else if(i===1){
   setup=[]
   for(let d of [0,1,2,3].sort(()=>Math.random()-.5))setup.push(...reverse(parse(rand(DB.F2L))).map(m=>yaw(m,d)))
   if(levels(apply(sol,setup))[3]!==0)continue
  }else setup=reverse(parse(rand(DB[k]))).concat(parse(rand(['','U','U2',"U'"])))
  if(!stageGoal(apply(sol,setup),i))return setup
 }
 throw Error('無法產生題目')
}
function startStage(i){
 const setup=stageCase(i)
 cleanup();page=7;loadBottom123('stageBottom');special=i;quizMode=bt?'藍牙':handPractice?'實體計時':'虛擬'
 const [id,k,desc]=drills12[i]
 training={n:0,origin:null,done:false,previous:scr,setup,key:'stage-'+id,reference:reverse(setup),line:[]}
 state=logical=apply(sol,setup)
 main.innerHTML=`<div class="grid">${stage(k)}<section class="card stack"><div class="row"><h2>${k} 特訓</h2><button onclick="go(7)">返回</button></div><b>${holdText122()}</b><small>${lesson122(desc)}</small><b>打亂 · ${setup.length} 步</b><code id="drillScr">${setup.join(' ')}</code>${bt?gyroBar():''}<div id="drillTime" class="digits">0.00</div><div id="drillControls" class="wrap">${quizMode==='實體計時'?'<button class="primary" onclick="manualDrill()">開始／停止</button>':''}<button onclick="finishDrill(false)">放棄並看轉法</button></div><div id="drillHint"></div><button onclick="startStage(${i})">換題</button></section></div>`
 if(bt){scr=setup;startGuide()}
 mount()
 if(i===0||i===4){
  const tr=training,w=worker=new Worker('solver.js')
  w.onmessage=({data})=>{if(training===tr&&data){tr.reference=data;if(tr.done)drillReport(tr)}w.terminate()}
  w.postMessage({x:i===4,p:forSlot(setup,0).slice(0,i===4?6:4)})
 }
}
function practiceThis(){
 quizMode=bt?'藍牙':'虛擬'
 newDrill(true)
}
function compactLine(a){
 let out=[]
 const amount=m=>m.endsWith('2')?2:m.endsWith("'")?3:1
 for(let m of a){
  if(out.at(-1)?.[0]!==m[0])out.push(m)
  else{let n=(amount(out.pop())+amount(m))%4;if(n)out.push(m[0]+['','','2',"'"][n])}
 }
 return out
}
function drillReport(tr){
 const a=compactLine(tr.line),b=compactLine(tr.reference)
 const diff=a.findIndex((m,i)=>m!==b[i])
 $('#drillHint').innerHTML=`<small>參考轉法 · ${b.length} 步</small><p><code>${esc(b.join(' '))}</code></p>${a.length?`<small>實際轉法 · ${a.length} 步 · ${asRate(a.length,tr.time)} TPS</small><p><code>${a.map((m,i)=>i===diff?'<mark>'+esc(m)+'</mark>':esc(m)).join(' ')}</code></p><small>${diff>=0?'第 '+(diff+1)+' 步開始不同，採用其他解法也能達標。':a.length===b.length?'與參考轉法一致。':'實際轉法較短。'}</small>`:''}`
}
function nextDrill(){if(special!=null)startStage(special);else newDrill(training.single)}

