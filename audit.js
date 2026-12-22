importScripts('solver.js','tracking.js','data.js')
const findCross=onmessage
importScripts('cfop.js')
onmessage=({data:r})=>{
 const turns=r.steps.slice(0,r.cuts?.[0]??r.steps.filter(x=>x[1]<=r.times[0]).length).map(x=>x[0])
 let cross='十字階段包含中層轉動，略過外層最短解比較。',last=''
 if(!turns.some(m=>'MES'.includes(m[0]))){
  const input=forSlot(r.scr,0).slice(0,4),state=apply(ids,r.scr.concat(turns))
  if(whiteTargets.every(i=>state[i]===i)){
   let answer
   findCross({data:{p:input,x:false}},a=>answer=a)
   if(answer){
    const delta=turns.length-answer.length
    cross='十字用了 '+turns.length+' 步，最短 '+answer.length+' 步。'+(delta?'相差 '+delta+' 步。若同時處理了 F2L，額外步數也可能有用。':'已達最短。')+(answer.length?' 參考走法　'+answer.map(m=>r.mapping?r.mapping[faces.indexOf(m[0])]+m.slice(1):m).join(' '):'')
   }
  }else cross='紀錄中的十字分段與狀態不符，略過最短解比較。'
 }
 try{
  const tags=[]
  for(let i=1;i<3;i++){
   let s=apply(sol,r.scr.concat(r.steps.filter(x=>x[1]<=r.times[i]).map(x=>x[0])))
   let p=rotations.find(p=>s[p[4]]===0&&s[p[13]]===1&&s[p[22]]===2)
   if(!p)continue
   s=p.map(j=>s[j])
   if(!ids.every(j=>S[j].p[1]==1||s[j]==sol[j]))continue
   if(i==2&&s.slice(0,9).some(Boolean))continue
   let kind=i==1?'OLL':'PLL',row=llCase(s,kind)
   if(row)tags.push(row.label+(row.a.length?'（參考 '+row.a.length+' 步）':''))
  }
  if(tags.length)last='頂層辨識 · 站內編號　'+tags.join('　')
 }catch{}
 postMessage({cross,last})
}
