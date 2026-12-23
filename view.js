const colors=['#fcfdff','#ff424b','#11d397','#ffda32','#ff852b','#318bff','#c7d3d9','#a8bde0','#cfa8de','#505557']
let angle=-.61,pitch=.51,scale=1,hit=[],state=sol,anim=null,canvas,observer,queue=[],frame
let basis,viewFrame=0,orbitOnly=false
function resetBasis(){basis=V.slice(0,3).map(v=>rot(rot(v,V[0],angle),V[1],pitch))}
function home(){stopGlide();angle=-.61;pitch=.51;scale=1;resetBasis();draw()}
function zoom(k){scale=Math.max(.43,Math.min(3.4,scale*k));requestDraw()}
function project(p){
 const [y,x,z]=basis
 return [p[0]*x[0]+p[1]*y[0]+p[2]*z[0],p[0]*x[1]+p[1]*y[1]+p[2]*z[1],p[0]*x[2]+p[1]*y[2]+p[2]*z[2]]
}
function orbit(dx,dy){
 const len=Math.hypot(dx,dy)
 if(!len)return
 const axis=[dy/len,dx/len,0],radians=len*3.7/Math.max(285,Math.min(canvas.clientHeight,canvas.clientWidth))
 basis=basis.map(v=>rot(v,axis,radians))
 requestDraw()
}
function requestDraw(){if(!viewFrame)viewFrame=requestAnimationFrame(()=>{viewFrame=0;draw()})}
let glideId=0
function stopGlide(){
 if(glideId)cancelAnimationFrame(glideId)
 glideId=0
}
function glide(vx,vy){
 stopGlide()
 let speed=Math.hypot(vx,vy)
 if(speed<.32||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return
 // Integrate a short exponential tail independent of display refresh rate.
 let start=performance.now(),last=0,gain=Math.min(.56,.72/speed)
 function drift(now){
  let t=now-start
  if(!canvas?.isConnected||t>165){glideId=0;return}
  let dt=48*(Math.exp(-last/48)-Math.exp(-t/48))*gain
  orbit(vx*dt,vy*dt);last=t;glideId=requestAnimationFrame(drift)
 }
 glideId=requestAnimationFrame(drift)
}
function changeOrbit(){
 stopGlide()
 orbitOnly=!orbitOnly;syncOrbit()
}
function syncOrbit(){
 const el=$('#orbitToggle')
 if(!el)return
 el.textContent=orbitOnly?'只轉視角':'滑動轉層'
 el.setAttribute('aria-pressed',String(orbitOnly))
 $('.stage .bottom').innerHTML=ico('hand',17)+(orbitOnly?'拖曳任意處旋轉 · 雙指縮放':'拖背景或雙指旋轉 · 捏合縮放')
}
function enlarge(){
 const el=$('.stage');if(!el)return
 let active=el.classList.toggle('bigStage')
 document.body.classList.toggle('stageOpen',active)
 el.querySelector('.bigger').textContent=active?'縮回':'展開'
 el.querySelector('.bigger').setAttribute('aria-pressed',String(active))
 requestDraw()
}
function stageFooter(){
 if(page==0&&mode===0)return '<button id="orbitToggle" onclick="changeOrbit()" title="切換轉層或只轉視角">滑動轉層</button>'
 if(page==5)return '<button class="expandedOnly" onclick="repSeek(repIndex-1)">上一步</button><button class="expandedOnly" onclick="repToggle()">播放／暫停</button><button class="expandedOnly" onclick="repSeek(repIndex+1)">下一步</button>'
 return ''
}
function extraControls(){
 let bar=$('.extraControls')
 if(!bar)return
 bar.innerHTML=$('#player .seq')?'<b>'+pos+' / '+seq.length+'　'+(seq[pos]||'完成')+'</b><button onclick="seek(pos-1)">上一步</button><button onclick="toggle()">'+(playing?'暫停':'播放')+'</button><button onclick="step()">下一步</button>':''
}
resetBasis()
function paint(c,s,mini=false){
 let w=c.clientWidth,h=c.clientHeight;if(!w||!h)return
 let ratio=Math.min(2,devicePixelRatio||1,Math.sqrt(3400000/(w*h))),pw=Math.round(w*ratio),ph=Math.round(h*ratio)
 if(c.width!==pw||c.height!==ph){c.width=pw;c.height=ph}
 let g=c.getContext('2d');g.setTransform(ratio,0,0,ratio,0,0);g.clearRect(0,0,w+1,h+1);g.translate(w/2,h/2)
 let size=mini?w/4.1:Math.min(w*.19,(h-72)*.187)*scale
 if(!mini){hit=[];g.save();g.translate(0,size*2.04);g.scale(1,.18);let sh=g.createRadialGradient(0,0,0,0,0,size*1.8);sh.addColorStop(0,'#143c4659');sh.addColorStop(1,'#174c5900');g.fillStyle=sh;g.fillRect(-2*size,-2*size,4*size,4*size);g.restore()}
 function xy(v){return [size*v[0],-size*v[1]]}
 function poly(pts,rad,fill,stroke){
 g.beginPath();g.moveTo(...mul(add(pts[0],pts.at(-1)),.5));pts.forEach((p,i)=>g.arcTo(...p,...pts[(i+1)%4],rad));g.closePath();g.fillStyle=fill;g.fill();if(stroke){g.lineWidth=stroke;g.strokeStyle=fill;g.stroke()}return pts}
 let planes=[]
 S.forEach(({n,p,r,u,f},i)=>{
 if(mini&&p[1]!=1)return
 let spin=v=>!mini&&anim&&dot(p,anim.n)==anim.l?rot(v,anim.n,anim.a):v
 let view=v=>mini?[v[0],-v[2],v[1]]:project(spin(v)),N=view(n)
 if(!mini&&N[2]<.001)return
 let P=view(add(p,mul(n,.5))),R=view(r),U=view(u)
 if(mini&&f!=0){P=add(P,mul(N,.25));U=mul(N,-.32)}
 let corners=k=>[[-1,1],[1,1],[1,-1],[-1,-1]].map(([a,b])=>xy(add(P,add(mul(R,k*a),mul(U,k*b)))))
 planes.push({i,z:P[2],N,corners,center:xy(P)})
 })
 planes.sort((a,b)=>a.z-b.z).forEach(({i,N,corners,center})=>{
 let border=corners(.501),rad=size*.092*Math.min(1,Math.max(.08,N[2]*1.7))
 poly(border,rad,'#13212b',mini?.5:1.5)
 let color=faceColor122(s[i])

 let sticker=corners(mini?.455:.448);poly(sticker,rad,color)
 if(!mini){g.save();g.clip();let shine=g.createLinearGradient(0,center[1]-size*.65,0,center[1]+size*.55);shine.addColorStop(0,'#ffffff39');shine.addColorStop(.55,'#ffffff00');shine.addColorStop(1,'#10294118');g.fillStyle=shine;g.fill();g.strokeStyle='#ffffff45';g.lineWidth=size*.044;g.stroke();g.restore()
 hit.push({i,border})}
 })
}
function draw(){
 if(!canvas?.isConnected)return
 let original=basis
 try{if(typeof liveBasis==='function')basis=liveBasis(original);paint(canvas,state)}finally{basis=original}
}
function flush(){cancelAnimationFrame(frame);anim=null;queue=[]}
function turn(m,after,ms=150){queue.push([m,after,ms]);if(!anim)next()}
function next(){if(!queue.length)return
 let [m,after,ms]=queue.shift(),f=faces.indexOf(m[0]),n=V[f<0?[4,3,2]['MES'.indexOf(m[0])]:f],start=performance.now()
 anim={n,l:f<0?0:1,a:0}
 function tick(t){let x=Math.min(1,Math.max(0,(t-start)/ms));anim.a=-q*(m[1]=='2'?2:m[1]?-1:1)*x*x*(3-2*x);draw();if(x<1)frame=requestAnimationFrame(tick);else{state=move(state,m);anim=null;draw();after?.();if(!anim)next()}}
 frame=requestAnimationFrame(tick)
}
function mount(){
 stopGlide();
 observer?.disconnect();canvas=document.querySelector('.stage canvas');if(!canvas)return
 observer=new ResizeObserver(draw);observer.observe(canvas);home()
 syncOrbit()
 const c=canvas,pts=new Map()
 let gesture=null,prevTwo=null,pinchFrame=0
 function syncPinch(){
  if(pinchFrame)cancelAnimationFrame(pinchFrame)
  pinchFrame=0
  if(pts.size!==2||!prevTwo||c!==canvas)return
  const [x,y,d]=two(),[u,v,old]=prevTwo
  if(old>8&&d>8)zoom(d/old)
  orbit(x-u,y-v)
  prevTwo=[x,y,d]
 }
 function dragView(dx,dy,ts){
  let dt=Math.max(4,ts-gesture.stamp)
  let speed=Math.hypot(dx,dy)/dt
  let gain=(.75+.25*Math.min(1,speed/.7))/Math.sqrt(Math.max(1,scale))
  let weight=1-Math.exp(-dt/28)
  gesture.vx+=(dx*gain/dt-gesture.vx)*weight
  gesture.vy+=(dy*gain/dt-gesture.vy)*weight
  gesture.stamp=ts
  orbit(dx*gain,dy*gain)
 }
 function point(e){let b=c.getBoundingClientRect();return [e.clientX-b.left-b.width/2,e.clientY-b.top-b.height/2]}
 function two(){let [a,b]=pts.values();return [(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]}
 c.onwheel=e=>{stopGlide();e.preventDefault();zoom(Math.exp(-Math.max(-120,Math.min(120,e.deltaY))*.0017))}
 c.oncontextmenu=e=>e.preventDefault()
 c.onpointerdown=e=>{
  if(pts.size>=2)return
  stopGlide();e.preventDefault();c.setPointerCapture(e.pointerId)
  const [x,y]=point(e);pts.set(e.pointerId,[x,y])
  if(pts.size>1){gesture=null;prevTwo=two();return}
  let tile=hit.slice().reverse().find(({border:b})=>b.every(([a,c],j)=>{let [d,f]=b[(j+1)%4];return (d-a)*(y-c)-(f-c)*(x-a)>=-.1}))
  let rotate=e.button===2||e.altKey||!tile||(typeof training!=='undefined'&&training?quizMode!=='虛擬':orbitOnly||mode!==0||page!==0||finished)
  gesture={x,y,vx:0,vy:0,stamp:e.timeStamp,i:tile?.i,rotate,limit:e.pointerType=='touch'?16:9}
 }
 c.onpointermove=e=>{
  if(!pts.has(e.pointerId))return
  let [x,y]=point(e),[a,b]=pts.get(e.pointerId)
  pts.set(e.pointerId,[x,y])
  if(pts.size===2){if(!pinchFrame)pinchFrame=requestAnimationFrame(syncPinch);return}
  if(!gesture||pts.size!==1)return
  let dx=x-gesture.x,dy=y-gesture.y,dist=Math.hypot(dx,dy)
  if(gesture.rotate){

   dragView(x-a,y-b,e.timeStamp)
   return
  }
  if(dist<gesture.limit)return
  let {p,r,u,n}=S[gesture.i];gesture=null
  let [axis,sign]=[r,u].map(v=>{let w=project(v);return [cr(n,v),dot(w,[dx,-dy,0])/Math.max(.01,Math.hypot(w[0],w[1]))]}).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))[0]
  let l=dot(axis,p),face=l?V.findIndex(v=>dot(v,axis)==l):[4,3,2].find(f=>dot(V[f],axis))
  inputMove((l?faces[face]:'MES'[[4,3,2].indexOf(face)])+(sign*dot(V[face],axis)>0?"'":""))
 }
 function release(e){
  if(!pts.has(e.pointerId))return
  if(pts.size===2){syncPinch();prevTwo=null}

  else if(e.type==='pointerup'&&gesture?.rotate&&!gesture.fromPinch&&e.timeStamp-gesture.stamp<45)
   glide(gesture.vx,gesture.vy)
  pts.delete(e.pointerId);gesture=null
  if(pts.size===1){let [x,y]=pts.values().next().value;gesture={x,y,rotate:true,fromPinch:true,vx:0,vy:0,stamp:e.timeStamp}}
 }
 c.onpointerup=c.onpointercancel=c.onlostpointercapture=release
}
