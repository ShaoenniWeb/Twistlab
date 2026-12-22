// A joined pair must be a rigid rotation of the solved corner and edge.
const whiteTargets=[28,32,34,30],whiteNames=['黃綠','黃紅','黃藍','黃橘']
const slotNames=['右前','左前','左後','右後'],pairNames=['綠紅','橘綠','藍橘','紅藍']
const rotations=[ids],axes=[perm(V[0],1,null),perm(V[1],1,null)]
for(const p of rotations)for(const a of axes){
 const z=p.map(i=>a[i]);if(!rotations.some(x=>x[4]==z[4]&&x[13]==z[13]))rotations.push(z)
}
const tracks=slotNames.map((name,k)=>{
 const a=perm(V[0],k,null),c=a[29],e=a[23]
 return {name,c,e,joined:new Set(rotations.map(r=>r[c]*54+r[e]))}
})
function pointsAt(scramble,slot,movesTaken=[]){
 const s=apply(ids,scramble.concat(movesTaken)),t=tracks[slot]
 const c=s.indexOf(t.c),e=s.indexOf(t.e),whites=whiteTargets.map(i=>s.indexOf(i)),inPlace=whites.map((j,i)=>j==whiteTargets[i])
 return {s,c,e,whites,inPlace,count:inPlace.filter(Boolean).length,paired:t.joined.has(c*54+e),solved:c==t.c&&e==t.e}
}
function forSlot(scramble,k){
 let normalized=apply(ids,scramble.map(m=>yaw(m,-k)))
 return whiteTargets.concat(29,23).map(i=>normalized.indexOf(i))
}
