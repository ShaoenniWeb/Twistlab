const paintNames=['黃','橘','綠','白','紅','藍','空白']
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
