// 0..3 = last completed CFOP milestone, -1 = no cross.
const layers=V.map(n=>[ids.filter(i=>dot(S[i].p,n)===1&&edge(i)),ids.filter(i=>dot(S[i].p,n)>=0),ids.filter(i=>dot(S[i].n,n)===-1)])
function levels(s){
 let matched=ids.map(i=>s[i]===s[sol[i]*9+4]),out=[]
 for(let f=0;f<6;f++){
  let [cross,both,top]=layers[f]
  out[s[9*f+4]]= !cross.every(i=>matched[i])?-1:!both.every(i=>matched[i])?0:!top.every(i=>matched[i])?1:matched.every(Boolean)?3:2
 }
 return out
}
function detect(r,override=null){
 let s=apply(sol,r.scr),history=[levels(s)],n=r.steps.length
 for(let [m] of r.steps){s=move(s,m);history.push(levels(s))}
 if(!n||history[n][0]!==3)return {verified:false,color:null}
 const candidates=V.map((_,color)=>{
  let h=history.map(x=>x[color]),c=h.indexOf(0)
  let f=h.findIndex(x=>x>=1),o=h.findIndex((x,i)=>i>=f&&x>=2)
  if(c<0||c>f)c=f
  // Drop an accidental early cross that vanishes for an extended interval.
  for(let j=c+1,miss=0;j<=f;j++){
   if(h[j]<0)miss++
   else{if(miss>=6)c=j;miss=0}
  }
  let stable=h.slice(c,f).filter(x=>x>=0).length
  let score=(f<n?20:0)+(o<n?8:0)+(c<f?6:0)+stable*2-(f-c-stable)*1.2+(n-f)*.55+(n-o)*.25
  return {color,cuts:[c,f,o,n],score}
 }).sort((a,b)=>b.score-a.score)
 let gap=candidates[0].score-candidates[1].score
 let best=override==null?candidates[0]:candidates.find(x=>x.color===override)
 if(override==null&&(gap<2||best.cuts[0]===n))return {verified:true,color:null,confidence:'unknown'}
 let {cuts,color}=best,times=cuts.map(k=>k?r.steps[k-1][1]:0)
 times[3]=r.t
 let pre=apply(sol,r.scr.concat(r.steps.slice(0,cuts[2]).map(x=>x[0])))
 let top=faces[(V.findIndex((_,i)=>pre[9*i+4]===color)+3)%6]
 let auf=cuts[2]<n&&r.steps.slice(cuts[2]).every(([m])=>m[0]===top)
 return {verified:true,color,times,cuts,auf,confidence:override!=null?'manual':gap>=8?'high':'medium',analysisVersion:2}
}
function normalizeForAudit(r){
 const p=rotations.find(p=>sol[p[31]]===r.color)
 const map=m=>faces[V.findIndex((_,i)=>sol[p[i*9+4]]===faces.indexOf(m[0]))]+m.slice(1)
 if([...r.scr,...r.steps.map(x=>x[0])].some(m=>!faces.includes(m[0])))return null
 return {...r,scr:r.scr.map(map),steps:r.steps.map(([m,t])=>[map(m),t]),mapping:faces.split('').map((_,i)=>faces[sol[p[i*9+4]]])}
}
let guideIndex=0,wrong=[],half='',syncLost=false
function resetGuide(){guideIndex=0;wrong=[];half='';syncLost=false}
function guideTurn(m){
 if(syncLost)return
 if(wrong.length){
  const last=wrong.at(-1)
  if(m[0]!==last[0])wrong.push(m)
  else{
   wrong.pop()
   const amount=x=>x.endsWith('2')?2:x.endsWith("'")?3:1
   let total=(amount(m)+amount(last))%4
   if(total)wrong.push(m[0]+['','','2',"'"][total])
  }
 }else{
  let want=scr[guideIndex]
  if(half){
   if(m===half){guideIndex++;half=''}
   else if(m===inv(half))half=''
   else wrong.push(m)
  }else if(want===m)guideIndex++
  else if(want?.endsWith('2')&&m[0]===want[0])half=m
  else wrong.push(m)
 }
}
function guideText(){
 if(syncLost)return '請先還原六面，還原後自動開始打亂引導'
 if(wrong.length)return '轉錯了，請依序復原 '+reverse(wrong).join(' ')
 if(guideIndex===scr.length)return '打亂完成，轉第一步開始計時'
 return '打亂 '+guideIndex+' / '+scr.length+'　下一步 '+(half||scr[guideIndex])
}
function smartTurn(m){
 if(finished||syncLost)return
 if(!moves.includes(m)){syncLost=true;start=null;syncWake();ready=false;$('#status').textContent=guideText();return}
 if(ready)return inputMove(m,true)
 guideTurn(m);logical=move(logical,m);turn(m,null,60)
 if(guideIndex===scr.length&&!wrong.length){
  ready=logical.join('')===apply(sol,scr).join('')
  syncLost=!ready
 }
 $('#status').textContent=guideText()
 $('#status').style.color=wrong.length||syncLost?'#bd382f':'var(--green)'
 $('.scr code').innerHTML=scr.map((x,i)=>i<guideIndex?'<span style="color:var(--green)">'+x+'</span>':i===guideIndex?'<mark>'+x+'</mark>':x).join(' ')
 updateAction()
}
function solveTurn(m,blue=false){
 if(page||finished||mode===3||mode===2&&(!blue||!ready))return
 if(start==null)begin()
 let t=performance.now()-start
 steps.push([m,t]);logical=move(logical,m);turn(m,null,queue.length?35:105)
 let h=levels(logical),stageNow=Math.max(...h)
 if(stageNow!==3){
  $('#status').textContent='進行中 · '+steps.length+' 步 · '+names[stageNow+1]+'（暫估）'
  return
 }
 finished=true;start=null;syncWake();stamp(t);updateAction()
 let r={t,steps:[...steps],scr:free124?freeLine124.slice():scr.slice(),date:Date.now(),group,mode,penalty:''}
 if(blue)Object.assign(r,endMotion());Object.assign(r,detect(r))
 $('#status').textContent='完成 · '+steps.length+' 步'
 $('#hint').textContent=r.color==null?'底色不明，可至歷史成績指定':paintNames[r.color]+'底 · '+advice(r)
 if(r.times)dur(r).forEach((ms,i)=>$('#s'+i).textContent=fmt(ms))
 addSolve(r)
 advance124()
}
