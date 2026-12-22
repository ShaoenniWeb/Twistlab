if(typeof DB==='undefined')importScripts('core.js','tracking.js','data.js')
const Uoptions=[[],['U'],['U2'],["U'"]]
const triggers=tracks.map((_,k)=>["R U R'","R U2 R'","R U' R'","F' U F","F' U2 F","F' U' F"].map(s=>parse(s).map(m=>yaw(m,k))))
const slotMoves=new Map()
function pairedSolution(mask,k,corner,edgePos){
 let id=mask*4+k
 if(!slotMoves.has(id)){
  let ops=Uoptions.slice(1).concat(triggers.flatMap((a,j)=>mask&(1<<j)?[]:a)).map(a=>({a,p:apply(ids,a)}))
  let t=tracks[k],seen=new Map(),queue=[{c:t.c,e:t.e,a:[]}]
  for(let z=0;z<queue.length;z++){
   let {c,e,a}=queue[z]
   if(seen.has(c*54+e))continue
   seen.set(c*54+e,a)
   for(let op of ops)if(!seen.has(op.p[c]*54+op.p[e]))queue.push({c:op.p[c],e:op.p[e],a:op.a.concat(a)})
  }
  slotMoves.set(id,seen)
 }
 return slotMoves.get(id).get(corner*54+edgePos)
}
function planF2L(mapped){
 let best=null,checked=0
 function visit(s,stages,n){
  let solved=tracks.map(t=>s[t.e]==t.e&&s[t.c]==t.c),mask=solved.reduce((m,x,k)=>m+(x<<k),0)
  if(stages.length>4)return; if(mask==15){checked++;if(!best||n<best.n)best={s,stages,n};return}
  tracks.forEach((t,k)=>{
   if(solved[k])return
   let a=pairedSolution(mask,k,s.indexOf(t.c),s.indexOf(t.e))
   if(!a||!a.length)return
   visit(apply(s,a),stages.concat({label:'F2L · '+slotNames[k]+' '+pairNames[k],a}),n+a.length)
  })
 }
 visit(mapped,[],0)
 return {...best,checked}
}
const side=[0,1,2,3],corners=ids.filter(i=>S[i].p[1]==1&&!edge(i)),topEdges=[1,3,5,7]
function llCase(s,kind){
 let ok=kind=='OLL'?t=>t.slice(0,9).every(f=>!f):kind=='COLL'?t=>corners.every(j=>t[j]==sol[j]):t=>t.every((f,j)=>f==sol[j])
 let table=[null,...DB[kind]]
 for(let i=0;i<table.length;i++){
  let a=i?parse(table[i]):[]
  for(let d of i?side:[0]){
   let alg=a.map(m=>yaw(m,d))
   for(let head of Uoptions){
    let u=apply(s,head.concat(alg))
    for(let tail of kind=='OLL'?[[]]:Uoptions){
     let t=apply(u,tail)
     if(ok(t))return {label:i?kind+' · #'+i:head.length||tail.length?'頂層對齊':'略過 '+kind,a:head.concat(alg,tail),s:t}
    }
   }
  }
 }
}
onmessage=({data:{scr,cross}})=>{
 try{
 let init=apply(ids,scr.concat(cross)),p=planF2L(init)
 if(!p.s)throw Error()
 let s=p.s.map(i=>sol[i]),eo=topEdges.every(i=>!s[i]),oll=llCase(s,'OLL'),pll=llCase(oll.s,'PLL')
 let stages=[{label:'黃底十字',a:cross},...p.stages,oll,pll],extra=[]
 if(eo&&oll.a.length){
  let coll=llCase(s,'COLL'),zb=llCase(s,'ZBLL')
  if(coll)extra.push(coll)
  if(zb)extra.push(zb)
 }
 if(!apply(sol,scr.concat(stages.flatMap(x=>x.a))).every((f,i)=>f==sol[i]))throw Error()
 postMessage({stages,extra,checked:p.checked,n:p.n,eo})
 }catch(e){console.error(e);postMessage({error:true})}
}
