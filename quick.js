importScripts('core.js','tracking.js','vendor/cube.js','vendor/solve.js','validation.js')
// Intersect depth-3 and depth-4 trees. Same-face neighbours can always merge.
function shortRoute(state){
 const seen=new Map()
 function visit(s,a,n,fn){
  if(fn(s.join(''),a)||!n)return
  for(const m of moves)if(m[0]!==a.at(-1)?.[0])visit(apply(s,[m]),a.concat(m),n-1,fn)
 }
 visit(sol,[],3,(key,a)=>{
  if(seen.get(key)?.length<=a.length)return true
  seen.set(key,a)
 })
 let result
 visit(state,[],4,(key,a)=>{
  let tail=seen.get(key)
  if(tail&&(!result||result.length>tail.length+a.length))result=a.concat(reverse(tail))
  return result&&a.length>=result.length
 })
 return result
}
onmessage=({data:scr})=>{
 let a=reverse(scr),count=1
 const state=apply(sol,scr)
 try{
  let short=shortRoute(state)
  if(short){a=short;return}
  Cube.initSolver()
  for(let f=0;f<6;f++){
   const p=rotations.find(r=>sol[r[31]]===f)
   const map=V.map((_,i)=>faces[sol[p[i*9+4]]])
   const normalized=scr.map(m=>faces[map.indexOf(m[0])]+m.slice(1))
   for(let back of [false,true]){
    let line=reverse(makeScramble(apply(sol,back?reverse(normalized):normalized)))
    if(back)line=reverse(line)
    line=line.map(m=>map[faces.indexOf(m[0])]+m.slice(1))
    if(apply(state,line).every((x,i)=>x===sol[i])){
     count++
     if(line.length<a.length)a=line
    }
   }
  }
 }finally{postMessage({a,count,exact:a.length<=7})}
}
