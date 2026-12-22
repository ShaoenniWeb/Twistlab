const faces="URFDLB",V=[[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]],A=[0,1,2],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),mul=(a,s)=>a.map(x=>x*s),add=(a,b)=>a.map((x,i)=>x+b[i]),cr=(a,b)=>A.map(i=>a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3]),rot=(p,n,t)=>add(add(mul(p,Math.cos(t)),mul(cr(n,p),Math.sin(t))),mul(n,dot(p,n)*(1-Math.cos(t)))),q=Math.PI/2
const S=V.flatMap((n,f)=>{let u=f==0?V[5]:f==3?V[2]:V[0],r=cr(u,n);return A.flatMap(i=>A.map(j=>({p:add(n,add(mul(r,j-1),mul(u,1-i))),n,r,u,f})))})
const ids=S.map((_,i)=>i),sol=S.map(s=>s.f),edge=i=>S[i].p.filter(Boolean).length==2,edges=ids.filter(edge),mate=i=>edges.find(j=>i!=j&&String(S[i].p)==S[j].p+''),turns=[1,2,3],moves=[...faces].flatMap(f=>['','2',"'"].map(a=>f+a)),perms={},inv=m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'",reverse=a=>a.slice().reverse().map(inv),parse=s=>s.match(/[URFDLB][2']?/g)||[]
function perm(n,k,layer=1){let r=v=>rot(v,n,-q*k).map(Math.round);return S.map(({p,n:b},i)=>layer!=null&&dot(p,n)!=layer?i:S.findIndex(x=>x.p+''==r(p)+''&&x.n+''==r(b)+''))}
for(let m of moves)perms[m]=perm(V[faces.indexOf(m[0])],m[1]=='2'?2:m[1]?-1:1)
function move(s,m){let a=[];perms[m].forEach((j,i)=>a[j]=s[i]);return a}
const apply=(s,a)=>a.reduce(move,s),yaw=(m,k)=>'URFDLB'.charAt(V.findIndex(n=>n+''==rot(V[faces.indexOf(m[0])],V[0],-q*k).map(Math.round)+''))+m.slice(1)
for(let [i,m] of [...'MES'].entries()){
 let n=V[[4,3,2][i]]
 perms[m]=perm(n,1,0);perms[m+"'"]=perm(n,-1,0)
}
for(let [i,m] of [...'MES'].entries())perms[m+'2']=perm(V[[4,3,2][i]],2,0)
