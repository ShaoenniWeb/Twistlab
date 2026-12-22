importScripts('solver.js')
const xSearch=onmessage
importScripts('tracking.js','data.js','cfop.js')
const llIndex=new Map()
function indexCases(){
 if(llIndex.size)return
 for(let kind of ['PLL','ZBLL'])for(let [i,line] of DB[kind].entries()){
  for(let d=0;d<4;d++){
   let a=parse(line).map(m=>yaw(m,d))
   for(let end of Uoptions){
    let full=a.concat(end),key=apply(sol,reverse(full)).join('')
    if(!llIndex.has(key)||llIndex.get(key).a.length>full.length)llIndex.set(key,{label:kind+' · #'+(i+1),a:full})
   }
  }
 }
}
function lastLayer(s){
 let best
 for(let head of Uoptions){
  let key=apply(s,head).join('')
  if(key===sol.join(''))return {label:head.length?'頂層對齊 · AUF':'頂層已完成',a:head}
  let row=llIndex.get(key)
  if(row&&(!best||best.a.length>head.length+row.a.length))best={label:row.label,a:head.concat(row.a)}
 }
 return best
}
const aligned=s=>topEdges.every(i=>s[i]===0)
function edgeSetup(s){
 if(aligned(s))return []
 const trigger=parse("F R U R' U' F'")
 let queue=[{s,a:[]}],seen=new Set()
 for(let j=0;j<queue.length;j++){
  let cur=queue[j],key=topEdges.map(i=>+(cur.s[i]===0)).join('')
  if(seen.has(key))continue
  seen.add(key)
  for(let d=0;d<4;d++)for(let t of [trigger,reverse(trigger)]){
   let line=t.map(m=>yaw(m,d)),v=apply(cur.s,line),a=cur.a.concat(line)
   if(aligned(v))return a
   queue.push({s:v,a})
  }
 }
 throw Error('EO')
}
function demoRoute(scr){
 indexCases()
 let best=null,count=0
 function finish(s,line,k,x){
  count++
  let stickers=s.map(i=>sol[i]),eo=edgeSetup(stickers),last=lastLayer(apply(stickers,eo))
  if(!last)return
  const segments=[{label:'XCross · '+slotNames[k]+'槽',a:x},{label:'F2L',a:line}]
  if(eo.length)segments.push({label:'EO · 調整頂層邊塊',a:eo})
  segments.push(last)
  const a=segments.flatMap(v=>v.a)
  const rank=[+(eo.length>0),a.length]
  if(best&&(rank[0]>best.rank[0]||rank[0]===best.rank[0]&&rank[1]>=best.rank[1]))return
  if(apply(sol,scr.concat(a)).join('')!==sol.join(''))throw Error('驗證失敗')
  best={segments,a,rank}
 }
 function visit(s,line,k,x){
  let mask=tracks.reduce((m,t,j)=>s[t.c]===t.c&&s[t.e]===t.e?m|(1<<j):m,0)
  if(mask===15)return finish(s,line,k,x)
  tracks.forEach((t,j)=>{
   if(mask&(1<<j))return
   let a=pairedSolution(mask,j,s.indexOf(t.c),s.indexOf(t.e))
   if(a?.length)visit(apply(s,a),line.concat(a),k,x)
  })
 }
 for(let k=0;k<4;k++){
  let x
  xSearch({data:{p:forSlot(scr,k),x:true}},a=>x=a)
  if(!x)continue
  x=x.map(m=>yaw(m,k))
  let s=apply(ids,scr.concat(x))
  if(!whiteTargets.concat(tracks[k].c,tracks[k].e).every(i=>s[i]===i))throw Error('XCross')
  visit(s,[],k,x)
 }
 if(!best)throw Error('無可用解法')
 return {...best,count}
}
onmessage=({data})=>{try{postMessage(demoRoute(data))}catch(e){postMessage({error:e.message})}}

