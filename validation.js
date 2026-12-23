const paintNames=['白','紅','綠','黃','橘','藍','空白']
function parityOf(p){return p.reduce((n,x,i)=>n+p.slice(i+1).filter(y=>y<x).length,0)%2}
function validateColors(s){
 let left=s.filter(v=>v==6).length
 if(left)return '還有 '+left+' 格未填色。'
 let wrong=V.map((_,i)=>s.filter(x=>x==i).length).map((x,i)=>x==9?'':paintNames[i]+'色 '+x+' 格').filter(Boolean)
 if(wrong.length)return wrong.join('、')+'。每色應有 9 格。'
 if(V.some((_,i)=>s[9*i+4]!=i))return '中心色與持方方向不符。'
 let key=s.map(f=>faces[f]).join(''),cube=Cube.fromString(key)
 if(new Set(cube.ep).size!=12||new Set(cube.cp).size!=8||cube.asString()!=key)return '有重複或不存在的角塊、邊塊。請核對各面上方中心色與貼紙，必要時旋轉單面。'
 if(cube.eo.reduce((a,b)=>a+b,0)%2)return '邊塊翻轉方向不合法，請檢查邊塊兩色。'
 if(cube.co.reduce((a,b)=>a+b,0)%3)return '角塊扭轉方向不合法，請核對角塊三色。'
 if(parityOf(cube.ep)!=parityOf(cube.cp))return '角塊與邊塊排列奇偶性不一致，請檢查是否交換了兩塊。'
 return ''
}
function makeScramble(s){
 if(s.every((x,i)=>x==sol[i]))return []
 let cube=Cube.fromString(s.map(f=>faces[f]).join(''))
 let a=reverse(parse(cube.solve()))
 if(apply(sol,a).some((x,i)=>x!=s[i]))throw Error('重建驗證未通過，請重新核對六面。')
 return a
}

// Try only rigid face rotations. Never change the colours or guess between solutions.
function fixFaces122(s){
 const choices=V.map((_,f)=>{
  let a=s.slice(f*9,f*9+9),all=[]
  for(let k=0;k<4;k++){
   if(!all.some(o=>o.a.join('')===a.join('')))all.push({a,k})
   a=[6,3,0,7,4,1,8,5,2].map(i=>a[i])
  }
  return all
 })
 const partners=edges.map(j=>[j,mate(j)]).filter(([j,k])=>j<k)
 let found=[],t=[],angles=[]
 function visit(i){
  if(found.length>1)return
  if(i===6){
   const seen=new Set()
   for(const [j,k] of partners){
    if(k<j)continue
    const a=t[j],b=t[k],pair=Math.min(a,b)*6+Math.max(a,b)
    if(a%3===b%3||seen.has(pair))return
    seen.add(pair)
   }
   try{if(!validateColors(t))found.push({tiles:t.slice(),angles:angles.slice()})}catch{}
   return
  }
  for(const o of choices[i]){angles[i]=o.k;t.splice(i*9,9,...o.a);visit(i+1)}
 }
 visit(0)
 return found
}
