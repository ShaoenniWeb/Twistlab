function series(a,n){
 let trim=n<5?0:Math.ceil(n*.05),sorted=[],sum=0,bad=0,best=null,current=null,points=[]
 function idx(x){
  let lo=0,hi=sorted.length
  while(lo<hi){let mid=(lo+hi)>>1;if(sorted[mid]<x)lo=mid+1;else hi=mid}
  return lo
 }
 for(let i=0;i<a.length;i++){
  let x=a[i]
  if(i>=n){
   let y=a[i-n];sorted.splice(idx(y),1)
   if(isFinite(y))sum-=y;else bad--
  }
  sorted.splice(idx(x),0,x)
  if(isFinite(x))sum+=x;else bad++
  if(i<n-1)continue
  let s=sum
  for(let j=0;j<trim;j++){s-=sorted[j];if(j>=bad)s-=sorted[n-1-j]}
  current=bad>trim?Infinity:s/(n-2*trim)
  best=best==null?current:Math.min(best,current)
  if(i%Math.max(1,Math.ceil(a.length/250))===0||i===a.length-1)points.push([i,current])
 }
 return {n,best,current,points}
}
onmessage=e=>{
 const a=e.data,ok=a.filter(Number.isFinite),mean=ok.reduce((x,y)=>x+y,0)/ok.length
 postMessage({lines:[1,3,5,12,50,100,1000].map(n=>series(a,n)),mean,sd:Math.sqrt(ok.reduce((s,v)=>s+(v-mean)**2,0)/ok.length)})
}
