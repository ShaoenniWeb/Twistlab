importScripts('core.js')
const target=[28,32,34,30,29,23],T=moves.map(m=>perms[m]),cache={}
function pattern(which){
 let e=which.map(i=>i==4?ids.filter(j=>S[j].p.filter(Boolean).length==3):edges)
 let step=e.map(a=>T.map(t=>a.map(i=>a.indexOf(t[i])))),D=new Uint8Array(24**4).fill(255),Q=new Int32Array(D.length)
 let pos=p=>which.reduce((v,i,j)=>v*24+e[j].indexOf(p[i]),0)
 let n=1;Q[0]=pos(target);D[Q[0]]=0
 for(let h=0;h<n;h++){
 let z=Q[h],a=z/13824|0,b=(z/576|0)%24,c=(z/24|0)%24,d=z%24
 for(let i=0;i<18;i++){
 let w=((step[0][i][a]*24+step[1][i][b])*24+step[2][i][c])*24+step[3][i][d]
 if(D[w]==255){Q[n++]=w;D[w]=D[z]+1}
 }}
 return p=>D[pos(p)]
}
onmessage=({data:{p,x}},send=result=>postMessage(result))=>{
 let tests=(x?[[0,1,2,3],[0,1,4,5],[2,3,4,5]]:[[0,1,2,3]]).map(v=>cache[v]??=pattern(v)),res=[]
 function dfs(a,d,last){
 for(let f of tests)if(f(a)>d)return false
 if(!d)return true
 for(let i=0;i<18;i++){
 let j=i/3|0;if(j==last||last-j==3)continue
 res.push(moves[i]);if(dfs(a.map(k=>T[i][k]),d-1,j))return true;res.pop()
 }return false}
 for(let d=0;d<=12;d++)if(dfs(p,d,-1)){send(res);return}send(null)
}
