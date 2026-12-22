let rep,repIndex,repSpeed=1,repRunning,repDelay,repToken=0
function stopMetro(){clearTimeout(repDelay);repToken++;repRunning=false}
function replay(i){
 cleanup();page=5;rep=records[i];repIndex=0;state=apply(sol,rep.scr);chosen=[]
 main.innerHTML=`<div class="grid">${stage('還原重播')}<div class="card stack"><div class="row"><h2>還原重播</h2><button onclick="go(3)">歷史成績</button></div><b id="rr"></b><input aria-label="重播進度" type="range" min="0" max="${rep.steps.length}" value="0" oninput="repSeek(+this.value)" id="seek"><div class="wrap"><button onclick="repSeek(repIndex-1)">上一步</button><button id="rp" class="on" onclick="repToggle()">播放</button><button onclick="repSeek(repIndex+1)">下一步</button><select onchange="repSpeed=+this.value" aria-label="重播速度">${[.25,.5,1,2,4].map(v=>`<option ${repSpeed==v?'selected':''} value="${v}">${v}×</option>`).join('')}</select></div><small>跳至各階段完成時刻</small><div class="wrap">${(rep.times?names:[]).map((n,i)=>`<button onclick="repSeek(${rep.cuts?.[i]??rep.steps.filter(x=>x[1]<=rep.times[i]).length})">${n} ${fmt(rep.times[i])}</button>`).join('')}</div><div id="gaps"></div></div></div><div class="card mt"><h2>轉動順序</h2><div id="path" class="wrap mt">${rep.steps.map(([m,t],i)=>`<button onclick="repSeek(${i+1})" title="${fmt(t)} 秒">${m}</button>`).join('')}</div></div>`
 $('#gaps').innerHTML='<p>最長間隔 · 點選從前一步重看</p><div class="wrap">'+rep.steps.map(([m,t],i)=>[i,t-(rep.steps[i-1]?.[1]||0)]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([i,d])=>`<button onclick="repSeek(${i})">第 ${i+1} 步前 · ${fmt(d)} s</button>`).join('')+'</div>'
 const active=rep
 function poseControls(){
  if(page!==5||rep!==active||!rep.gyro)return
  followReplay=true
  $('#gaps').insertAdjacentHTML('afterend','<label><input checked type="checkbox" onchange="followReplay=this.checked;repSeek(repIndex)"> 跟隨實際持方（取消可固定視角）</label>'+spinSummary(rep))
  showMotion(0);draw()
 }
 mount();repUI();window.scrollTo(0,0)
 if(rep.gyro)poseControls()
 else if(rep.cloudGyro)fetchPose(rep).then(poseControls).catch(()=>toast('姿態尚未下載，仍可播放轉序'))
}
function repUI(){
 $('#rr').textContent=fmt(rep.steps[repIndex-1]?.[1]||0)+' / '+fmt(rep.t)+' 秒　'+repIndex+' / '+rep.steps.length+' 步'
 $('#seek').value=repIndex;$('#rp').textContent=repRunning?'暫停':'播放';Array.from($('#path').children).forEach((b,i)=>b.className=i==repIndex-1?'on':'')
}
function repSeek(n){stopMetro();flush();repIndex=Math.min(rep.steps.length,Math.max(0,n));state=apply(sol,rep.scr.concat(rep.steps.slice(0,repIndex).map(x=>x[0])));showMotion(rep.steps[repIndex-1]?.[1]||0);draw();repUI()}
function repToggle(){if(repRunning)return repSeek(repIndex);if(repIndex==rep.steps.length)repSeek(0);repRunning=true;repUI();repNext(repToken)}
function repNext(token){
 if(token!=repToken)return
 if(repIndex==rep.steps.length){repRunning=false;repUI();return}
 let [m,t]=rep.steps[repIndex],dt=(t-(rep.steps[repIndex-1]?.[1]||0))/repSpeed,ms=Math.min(150,Math.max(25,dt))
 poseTween(token,t,dt);repDelay=setTimeout(()=>turn(m,()=>{repIndex++;repUI();repNext(token)},ms),Math.max(0,dt-ms))
}
