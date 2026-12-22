importScripts('core.js','vendor/cube.js','vendor/solve.js','validation.js')
onmessage=({data})=>{
 try{
 let problem=validateColors(data)
 if(problem)return postMessage({problem})
 Cube.initSolver()
 postMessage({scr:makeScramble(data)})
 }catch(e){postMessage({problem:'無法重建這個狀態，請檢查六面方向或重新取樣。'})}
}
