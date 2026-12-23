let queue11=[],cursor11=-1
function saveQueue(){
 scr=queue11[cursor11].slice()
 try{sessionStorage['queue12'+accountId]=JSON.stringify([cursor11,queue11])}catch{}
}
function initQueue(){
 try{
  const [i,q]=JSON.parse(sessionStorage['queue12'+accountId])
  if(Number.isInteger(i)&&Array.isArray(q)&&q[i]&&q.every(a=>Array.isArray(a)&&a.every(m=>moves.includes(m)))){
   queue11=q;cursor11=i;saveQueue();return
  }
 }catch{}
 scramble()
}
function pushScr(a){
 free124=false
 queue11.splice(++cursor11,0,a.slice())
 if(queue11.length>200){if(cursor11>1){queue11.shift();cursor11--}else queue11.pop()}
 saveQueue()
}
function scramble(){
 if(cursor11+1<queue11.length){cursor11++;saveQueue();return}
 pushScr(randomLine())
}
function canSwap(){return start==null&&inspAt==null&&!held.size&&!editingPads}
function updateScr(change){
 if(!canSwap())return
 change()
 if(timerWide){$('.scr').outerHTML=bar();lastResult=null;renderPure()}
 else go(0)
}
function jumpScr(n){
 updateScr(()=>{
  if(n>0)scramble()
  else if(n===0)pushScr(randomLine())
  else if(cursor11>0){cursor11--;saveQueue()}
 })
}
function editLine(){
 if(!canSwap())return
 const d=popup('<h2>輸入打亂</h2><form class="stack"><label for="lineInput">使用 U R F D L B，可加 2 或撇號</label><textarea id="lineInput" rows="4" placeholder="R U R’ U’" maxlength="500"></textarea><small role="alert"></small><button class="primary">插入為目前打亂</button></form>')
 const t=d.querySelector('textarea')
 t.value=scr.join(' ');t.focus();t.select()
 d.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  let s=t.value.trim().replace(/[‘’′＇]/g,"'").toUpperCase()
  if(!/^(?:[URFDLB][2']?\s*)+$/.test(s)||parse(s).length>100){d.querySelector('small').textContent='請輸入 1 至 100 步，僅接受六面轉動。';return}
  d.close();updateScr(()=>pushScr(parse(s)))
 }
}
let screenLock,requesting=false,wantedLock=false
function lockNote(s){
 document.querySelector('#lockNote').textContent=s
 document.documentElement.dataset.wake=s
}
async function syncWake(force=false){
 let want=document.visibilityState!=='hidden'&&(start!=null||inspAt!=null||!!(training&&training.origin!=null&&!training.done&&training.elapsed==null))
 if(!force&&want===wantedLock)return
 wantedLock=want
 if(!navigator.wakeLock)return lockNote('此瀏覽器無法防止自動熄屏。')
 if(!want){
  const old=screenLock;screenLock=null;old?.release().catch(()=>{})
  return lockNote('觀察及計時時會自動嘗試保持螢幕亮起。')
 }
 if(requesting||screenLock)return
 requesting=true
 try{
  let lock=await navigator.wakeLock.request('screen')
  if(!wantedLock){lock.release().catch(()=>{});return}
  screenLock=lock;lockNote('螢幕保持亮起中。')
  lock.addEventListener('release',()=>{
   if(screenLock===lock){screenLock=null;lockNote('系統已解除螢幕常亮。')}
  })
 }catch{lockNote('系統未允許保持亮屏，請檢查省電設定。')}
 finally{requesting=false}
}
document.addEventListener('visibilitychange',()=>syncWake(true))
window.addEventListener('pageshow',()=>syncWake(true))
function theme11(black){
 document.documentElement.classList.toggle('black',black)
 const b=document.querySelector('#theme')
 b.textContent=black?'☀ 白色':'☾ 黑色'
 b.title='切換為'+(black?'白色':'黑色')+'主題'
 document.querySelector('meta[name=theme-color]').content=black?'#090b0c':'#ffffff'
 try{prefs12.twistTheme=black?'black':'white'}catch{}
}
theme11(prefs12.twistTheme==='black')
document.querySelector('#theme').onclick=()=>theme11(!document.documentElement.classList.contains('black'))
