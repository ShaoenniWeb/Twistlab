if(!('serviceWorker' in navigator))document.querySelector('#offlineState').textContent='此瀏覽器未提供離線功能。'
else window.addEventListener('load',async()=>{
 try{
  const reg=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'})
  const offer=w=>{
   if(!w||!navigator.serviceWorker.controller||$('#updateApp'))return
   let btn=document.createElement('button');btn.id='updateApp';btn.textContent='套用更新'
   btn.onclick=()=>{
    if(start!=null||inspAt!=null||training||held.size||bt)return toast('請先結束練習及連線')
    if(!confirm('套用新版本並重新整理？'))return
    navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true})
    w.postMessage('activate')
   }
   $('header>div').append(btn)
  }
  navigator.serviceWorker.ready.then(()=>$('#offlineState').textContent='V12.3 離線資源已就緒，可從瀏覽器選單安裝或加入主畫面。')
  offer(reg.waiting)
  const watch=w=>{if(!w)return;const check=()=>{if(w.state==='installed')offer(w)};w.addEventListener('statechange',check);check()}
  reg.onupdatefound=()=>watch(reg.installing)
  watch(reg.installing)
 }catch{$('#offlineState').textContent='此環境無法啟用離線模式。'}
})

// Keep installation controls inside Help. An install prompt is single-use.
;(()=>{
 const guide=document.getElementById('guide')
 const panel=document.createElement('section')
 panel.className='stack'
 panel.innerHTML='<button type="button" class="primary" id="installTwist">安裝 Twistlab</button><small id="installInfo" role="status" hidden></small>'
 guide.querySelector('h2').after(panel)
 const button=panel.querySelector('button'),info=panel.querySelector('small')
 const standalone=window.matchMedia?.('(display-mode: standalone)')
 let promptEvent=null,installed=false
 function explain(message){info.hidden=false;info.textContent=message}
 function help(){
  const ua=navigator.userAgent
  if(/iPhone|iPad|iPod/.test(ua)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
   return '在 Safari 開啟此頁，點「分享」→「加入主畫面」。若有「作為網頁 App 打開」，請開啟後點「加入」。'
  if(/Android/i.test(ua))return '在 Chrome 開啟此頁，點右上角 ⋮ →「加到主畫面」或「安裝應用程式」，再依提示確認。若已安裝，可從應用程式清單開啟。'
  if(/Macintosh/.test(ua)&&/Safari/.test(ua)&&!/(Chrome|Edg|Firefox)/.test(ua))return '在 Safari 的「檔案」選單選「加入 Dock」。若沒有此選項，請改用 Chrome 或 Edge 開啟此頁安裝。'
  return '在 Chrome 或 Edge 開啟此頁，點網址列的安裝圖示，或從瀏覽器選單選擇安裝此網站。若已安裝，可從應用程式清單開啟。'
 }
 function refresh(){
  const done=installed||standalone?.matches||navigator.standalone===true
  button.disabled=!!done
  button.textContent=done?'已安裝 Twistlab':'安裝 Twistlab'
  if(done)explain('可直接從主畫面或應用程式清單開啟。')
 }
 window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();promptEvent=e
  if(!info.hidden)explain('已可直接安裝，請再點一次「安裝 Twistlab」。')
 })
 window.addEventListener('appinstalled',()=>{installed=true;promptEvent=null;refresh()})
 standalone?.addEventListener?.('change',refresh)
 button.onclick=async()=>{
  if(!promptEvent)return explain(help())
  const request=promptEvent;promptEvent=null;button.disabled=true
  try{
   await request.prompt()
   const result=await request.userChoice
   if(!installed)explain(result.outcome==='accepted'?'已送出安裝要求，請等候系統完成。':'已取消安裝。'+help())
  }catch{explain(help())}
  finally{refresh()}
 }
 refresh()
})()
