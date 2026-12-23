// Last-layer edge orientation, independent of corner orientation and permutation.
DB.EO=["F R U R' U' F'", "F U R U' R' F'", "F R U R' U' F' U2 F U R U' R' F'"]
const eoShapes=['一字形','L 形','點形']
const caseKey=(i=idx)=>kind+'-'+i
const prefs=(k=caseKey())=>profile[k]||{custom:[],stars:[],selected:0}
const catalog=i=>[DB[kind][i],...prefs(caseKey(i)).custom]
const practiceSet=new Set()
let training=null,quizMode='辨識',weighted=false,trainingFrame
function parseFormula(text){
 if(!text.trim()||text.length>400)throw Error('請輸入 1–400 字元的公式')
 text=text.replace(/[’′]/g,"'").replace(/\s+/g,'')
 const wide={R:'R M⁻',L:'L M',U:'U E⁻',D:'D E',F:'F S',B:'B S⁻',x:'R M⁻ L⁻',y:'U E⁻ D⁻',z:'F S B⁻'}
 let at=0
 function read(depth){
  let out=[]
  if(depth>5)throw Error('括號過深')
  while(at<text.length&&text[at]!==')'){
   if(text[at]==='('){
    at++;let a=read(depth+1)
    if(text[at++]!==')'||!a.length)throw Error('請檢查括號')
    let n=Number(text.slice(at).match(/^\d+/)?.[0]||1)
    if(n<1||n>12)throw Error('重複次數限 1–12')
    while(/\d/.test(text[at]))at++
    if(text[at]==="'"){at++;a=reverse(a)}
    for(let j=0;j<n;j++)out.push(...a)
   }else{
    let match=text.slice(at).match(/^([URFDLB]w|[urfdlbxyzURFDLBMES])(2'?|')?/)
    if(!match)throw Error('無法辨識 '+text.slice(at,at+5))
    at+=match[0].length
    let [,m,end]=match,k=m[0].toUpperCase()
    let a=(wide[m]&&'xyz'.includes(m)?wide[m]:m.length>1||/[urfdlb]/.test(m)?wide[k]:m).replaceAll('⁻',"'").split(' ')
    if(end==="'")a=reverse(a)
    if(end?.startsWith('2'))a=a.flatMap(x=>[x[0]+'2'])
    out.push(...a)
   }
   if(out.length>500)throw Error('展開後超過 500 步')
  }
  return out
 }
 let out=read(0)
 if(at!==text.length||!out.length)throw Error('括號格式不正確')
 return out
}
function rotateAlg(m,d){
 if(faces.includes(m[0]))return yaw(m,d)
 const f=yaw(({M:'L',E:'D',S:'F'})[m[0]],d),target=({R:'M',L:'M',U:'E',D:'E',F:'S',B:'S'})[f]+m.slice(1)
 return 'RUB'.includes(f)?inv(target):target
}
function orientState(s){
 let p=rotations.find(p=>s[p[4]]===0&&s[p[13]]===1&&s[p[22]]===2)
 return p?p.map(j=>s[j]):s
}
function meets(s,k){
 s=orientState(s)
 if(k==='F2L')return levels(s)[3]>=1
 if(k==='EO')return levels(s)[3]>=1&&[1,3,5,7].every(i=>s[i]===0)
 if(k==='OLL')return levels(s)[3]>=2
 return [[],['U'],['U2'],["U'"]].some(a=>apply(s,a).every((f,i)=>k==='COLL'&&S[i].p[1]===1&&edge(i)?f===sol[i]||(i>=9&&f!==0):f===sol[i]))
}
function validateAlg(k,i,text){
 let a=parseFormula(text),s=apply(sol,reverse(parse(DB[k][i])))
 if(!meets(apply(s,a),k))throw Error('這條公式無法完成所選情況，請確認原向及起手 U 層')
 return a
}
function restorePractice(data){
 let next={...profile},known=new Set(drills.map(r=>r.id))
 const valid=k=>/^(F2L|OLL|PLL|COLL|ZBLL|EO)-\d+$/.test(k)&&DB[k.split('-')[0]][+k.split('-')[1]]
 for(let [k,v] of Object.entries(data.profile||{})){
  if(!valid(k)||!Array.isArray(v?.custom))continue
  let [cat,i]=k.split('-'),old=prefs(k),items=[DB[cat][i],...old.custom],stars=new Set(old.stars)
  for(let [j,x] of [DB[cat][i],...v.custom].entries())try{
   validateAlg(cat,i,x)
   if(!items.includes(x))items.push(x)
   if(v.stars?.includes(j))stars.add(items.indexOf(x))
  }catch{}
  let selected=items.indexOf([DB[cat][i],...v.custom][v.selected])
  next[k]={custom:items.slice(1),stars:[...stars],selected:selected<0?old.selected:selected}
 }
 let fresh=[]
 if(Array.isArray(data.drills))for(let r of data.drills){
  if(!r||typeof r.id!=='string'||known.has(r.id)||(!valid(r.key)&&!/^stage-[CFOPXEZ]$/.test(r.key))||!Number.isFinite(r.date)||!Number.isFinite(r.t)||r.t<0||!['辨識','實體計時','虛擬','藍牙'].includes(r.type))continue
  fresh.push({bottom:Number.isInteger(r.bottom)&&r.bottom>=0&&r.bottom<6?r.bottom:3,id:r.id,t:r.t,key:r.key,date:r.date,ok:!!r.ok,type:r.type,...Object.fromEntries(["line","reference","setup"].filter(k=>Array.isArray(r[k])&&r[k].every(m=>typeof m==="string"&&Object.hasOwn(perms,m))).map(k=>[k,r[k]]))});known.add(r.id)
 }
 return {profile:next,drills:fresh}
}
function setPref(p){
 storeProfile({...profile,[caseKey()]:{...prefs(),...p}},()=>{if(page===2&&!training){library();mount()}})
}
function starAlg(){
 let {stars,selected}=prefs()
 setPref({stars:stars.includes(selected)?stars.filter(x=>x!==selected):stars.concat(selected)})
}
function customAlg(text){
 try{
  let a=validateAlg(kind,idx,text),list=catalog(idx)
  if(list.some(x=>parseFormula(x).join(' ')===a.join(' ')))return toast('此公式已存在')
  setPref({custom:list.slice(1).concat(text.trim()),selected:list.length})
 }catch(e){toast(e.message)}
}
function findAlternative(btn){
 let k=caseKey(),a=apply(sol,reverse(parse(DB[kind][idx])))
 btn.disabled=true;btn.textContent='計算中…'
 let w=new Worker('reconstruct.js')
 w.onerror=()=>{btn.disabled=false;btn.textContent='重試';w.terminate()}
 w.onmessage=({data})=>{
  w.terminate();if(!btn.isConnected||caseKey()!==k)return
  btn.disabled=false;btn.textContent='找替代公式'
  if(!data.scr)return toast('無法計算替代公式')
  customAlg(['U',...reverse(data.scr)].join(' '))
 }
 w.postMessage(move(a,'U'))
}
function formulaTools(){
 let p=prefs()
 return `<div class="stack formulaTools"><div class="wrap"><select aria-label="使用公式" onchange="setPref({selected:+this.value})">${catalog(idx).map((x,i)=>`<option value="${i}" ${i===p.selected?'selected':''}>${p.stars.includes(i)?'★ ':''}${i?'公式 '+(i+1):'預設公式'} · ${parseFormula(x).length} 步（展開）</option>`).join('')}</select><button onclick="starAlg()">${p.stars.includes(p.selected)?'★ 已收藏':'☆ 收藏'}</button></div><code>${esc(catalog(idx)[p.selected])}（原向）</code>
 <details><summary>新增／尋找公式</summary><div class="wrap mt"><input class="grow" placeholder="原向公式，支援 Rw、M、x、(…)2" id="customAlgText"><button onclick="customAlg($('#customAlgText').value)">驗證並儲存</button><button onclick="findAlternative(this)">找替代公式</button></div><small>替代解法在本機求解，可能比原公式長。播放時雙層與轉體會展開。</small></details></div>`
}
function practiceOptions(){
 if(bt)quizMode='藍牙';else if(quizMode==='藍牙')quizMode='虛擬'
 let set=DB[kind].map((_,i)=>i).filter(i=>practiceSet.has(caseKey(i)))
 return `<section class="card mt stack"><div class="row wrap"><h2>Trainer · ${kind}</h2><button class="primary" onclick="newDrill()">開始練習</button></div><div class="wrap"><select aria-label="練習方式" onchange="quizMode=this.value;refreshCases()">${(bt?['藍牙']:['辨識','實體計時','虛擬']).map(x=>`<option ${quizMode===x?'selected':''}>${x}</option>`).join('')}</select><label><input type="checkbox" ${weighted?'checked':''} onchange="weighted=this.checked"> 弱項優先</label><button onclick="pickCases('star')">選取收藏</button><button onclick="pickCases('all')">全部</button><button onclick="pickCases('none')">清除</button></div><small>勾選下方情況卡練習。未勾選時使用目前一題。練習紀錄獨立於正式成績。</small><div id="practiceStats">${practiceStats(set.length?set:[idx])}</div></section>`
}
function drillData(i){
 let a=drills.filter(x=>x.key===caseKey(i)&&x.type===quizMode),ok=a.filter(x=>x.ok)
 return {n:a.length,correct:ok.length,mean:ok.length?avg(ok.map(r=>r.t)):0,last:a[0]?.date||0,best:ok.reduce((m,r)=>Math.min(m,r.t),Infinity)}
}
function practiceStats(a){
 return '<div class="scrollStats"><table><tr><th>情況</th><th>次數</th><th>平均</th><th>最佳</th><th>成功率</th></tr>'+a.map(i=>{
  let d=drillData(i);return `<tr><th>${kind} ${i+1}</th><td>${d.n}</td><td>${d.correct?fmt(d.mean):'—'}</td><td>${d.correct?fmt(d.best):'—'}</td><td>${share(d.correct,d.n)}</td></tr>`
 }).join('')+'</table></div>'
}
const chosenCases=()=>DB[kind].map((_,i)=>i).filter(i=>practiceSet.has(caseKey(i)))
function refreshCases(){
 let a=chosenCases();$('#practiceStats').innerHTML=practiceStats(a.length?a:[idx])
 document.querySelectorAll('[data-case]').forEach(c=>c.checked=practiceSet.has(caseKey(+c.dataset.case)))
}
function pickCases(type){
 DB[kind].forEach((_,i)=>practiceSet[type==='all'||type==='star'&&prefs(caseKey(i)).stars.length?'add':'delete'](caseKey(i)))
 refreshCases()
}
function drillPick(i,yes){practiceSet[yes?'add':'delete'](caseKey(i));refreshCases()}
function newDrill(single=false){
 let a=single?[idx]:chosenCases();if(!a.length)a=[idx]
 let n=rand(a)
 if(weighted){
  let weights=a.map(i=>{let d=drillData(i);return !d.n?5:1+3*(1-d.correct/d.n)+Math.min(3,d.mean/3000)+Math.min(2,(Date.now()-d.last)/86400000)})
  let k=Math.random()*weights.reduce((s,v)=>s+v,0)
  n=a[weights.findIndex(v=>(k-=v)<=0)]??n
 }
 let last=training?.setup.join(' ');cleanup();page=2
 const angle12=single?dir:0
 const line12=parse(DB[kind][n]).map(m=>yaw(m,angle12))
 let setup=reverse(line12),u=single?'':rand(['','U','U2',"U'"])
 if(!single&&[...setup,...parse(u)].join(' ')===last)u=u?'':'U'
 setup.push(...parse(u))
 let answers=new Set([n]);while(answers.size<Math.min(4,DB[kind].length))answers.add(Math.floor(Math.random()*DB[kind].length))
 training={n,setup,single,line:[],reference:reverse(parse(u)).concat(parseFormula(catalog(n)[prefs(caseKey(n)).selected]).map(m=>rotateAlg(m,angle12))),origin:null,done:false,pool:a,previous:scr}
 state=logical=apply(sol,setup)
 let recognition=quizMode==='辨識',hands=quizMode==='實體計時',wire=quizMode==='藍牙'
 main.innerHTML=`<div class="grid">${stage('Trainer · '+kind)}<section class="card stack"><div class="row"><h2>${quizMode}練習</h2><button onclick="go(2)">回公式庫</button></div><b>${holdText122()}</b>
 ${recognition?'<p>辨識情況，選擇對應的站內編號。</p>':'<code id="drillScr">'+setup.join(' ')+'</code>'}
 <div id="drillTime" class="digits">0.00</div><div id="drillControls" class="wrap">
 ${recognition?[...answers].sort((a,b)=>a-b).map(i=>`<button onclick="finishDrill(${i}===training.n)">${kind} ${i+1}${kind==='EO'?' · '+eoShapes[i]:''}</button>`).join(''):hands?'<button class="primary wide" onclick="manualDrill(this)">開始／停止 · Space</button>':wire?gyroBar():'<small>滑動貼紙或按鍵轉動，完成目標自動停錶。</small>'}</div><div id="drillHint"></div>${recognition?'':'<button onclick="finishDrill(false)" id="giveUp">放棄並看轉法</button>'}<button onclick="nextDrill()">換題</button></section></div>`
 if(wire){scr=setup;startGuide()}
 mount()
 if(recognition)beginDrill()
}
function beginDrill(){
 training.origin=performance.now();if(bt)startMotion();syncWake()
 function tick(){if(!training||training.done)return;$('#drillTime').textContent=clockText(performance.now()-training.origin);trainingFrame=requestAnimationFrame(tick)}
 tick()
}
function manualDrill(btn){
 if(!training||training.done)return
 if(training.origin==null)return beginDrill()
 training.elapsed=performance.now()-training.origin;syncWake();cancelAnimationFrame(trainingFrame)
 $('#drillTime').textContent=clockText(training.elapsed)
 $('#drillControls').innerHTML='<button onclick="finishDrill(true)">成功</button><button onclick="finishDrill(false)">失敗</button>'
}
function drillMove(m){
 if(!training||training.done||!['虛擬','藍牙'].includes(quizMode))return
 if(training.origin==null)beginDrill()
 training.line.push(m);logical=move(logical,m);turn(m,null,95)
 if(special!=null?stageGoal(logical,special):meets(logical,kind))finishDrill(true)
}
function finishDrill(ok){
 let tr=training
 if(!tr||tr.done)return
 tr.done=true;syncWake();cancelAnimationFrame(trainingFrame)
 let t=tr.time=tr.elapsed??(tr.origin==null?0:performance.now()-tr.origin)
 $('#drillTime').textContent=clockText(t)
 $('#giveUp')?.remove()
 const r={id:unique(),date:Date.now(),t,bottom:hold122()[3],key:tr.key||caseKey(tr.n),type:quizMode,ok,setup:tr.setup,line:tr.line,reference:tr.reference}
 if(bt){const {gyro,...motion}=endMotion();Object.assign(r,motion)}
 $('#drillControls').innerHTML=`<b>${ok?'完成':'再試一次'} · ${special!=null?drills12[special][1]:kind+' '+(tr.n+1)}</b><button class="on" onclick="nextDrill()">下一題</button>`
 drillReport(tr)
 change(s=>s('trainer').put(r,r.id),()=>{drills.unshift(r);if(training===tr&&special==null)$('#drillHint').insertAdjacentHTML('afterend',practiceStats([tr.n]))})
}

// Local URFDLB to physical URFDLB, indexed by bottom colour
const holds122=[[3,4,2,0,1,5],[4,0,2,1,3,5],[5,1,0,2,4,3],[0,1,2,3,4,5],[1,3,2,4,0,5],[2,4,0,5,1,3]]
let bottom122=Number(prefs12.formulaBottom??3)
function hold122(){return holds122[bottom122]||holds122[3]}
function faceColor122(v){return colors[[2,6,7].includes(page)?(hold122()[v]??v):v]}
function holdText122(){
 const h=hold122()
 return paintNames[h[0]]+'頂 · '+paintNames[h[2]]+'前 · '+paintNames[h[3]]+'底'
}
function holdSelector122(){
 return '<label class="row wrap">練習底色 <select onchange="bottom122=+this.value;prefs12.formulaBottom=this.value;library();mount()">'+holds122.map((h,i)=>'<option value="'+i+'" '+(hold122()===h?'selected':'')+'>'+paintNames[i]+'底</option>').join('')+'</select><small>'+holdText122()+'</small></label>'
}
function lesson122(t){return t.replace(/[白黃]/g,c=>paintNames[hold122()[c==='白'?0:3]])}
function localMove122(m){return faces[hold122().indexOf(faces.indexOf(m[0]))]+m.slice(1)}
function localState122(s){
 const h=hold122()
 if(h===holds122[3])return s
 const transform=v=>A.map(i=>v[0]*V[h[1]][i]+v[1]*V[h[0]][i]+v[2]*V[h[2]][i])
 return S.map(({p,n})=>{
  const a=transform(p)+'',b=transform(n)+''
  return h.indexOf(s[S.findIndex(t=>t.p+''===a&&t.n+''===b)])
 })
}

function loadBottom123(key){
 const value=Number(prefs12[key]??3)
 bottom122=holds122[value]?value:3
}
function bottomMenu123(result=false){
 const label=page===7?'特訓底色':'解法底色'
 const options=holds122.map((h,i)=>'<option value="'+i+'" '+(i===bottom122?'selected':'')+'>'+paintNames[i]+'底</option>').join('')
 return '<label class="row wrap">'+label+'<select aria-label="'+label+'" onchange="changeBottom123(+this.value,'+result+')">'+options+'</select><b id="holdScan123">'+holdText122()+'</b></label>'
}
function changeBottom123(i,result){
 if(!holds122[i]||training)return
 bottom122=i
 prefs12[page===7?'stageBottom':'solveBottom']=i
 if(page===7)trainingHub()
 else if(result){
  stopPlay()
  routeWorkers.forEach(w=>w.terminate())
  routeWorkers=[]
  scanResult()
 }else $('#holdScan123').textContent=holdText122()
}
