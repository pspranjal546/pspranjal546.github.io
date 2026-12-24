(()=>{
const btn=document.querySelector('#amp'), label=btn.querySelector('span')
const track=document.createElement('audio')
track.id='soundtrack'
track.loop=true
track.preload='none'
track.src='media/atmosphere.mp3'
document.body.append(track)
let enabled=true, playing=false, pending=false, blocked=false, leaving=false, generation=0
try{enabled=localStorage.getItem('psMusic')!=='muted'}catch{}
function eligible(){
 return enabled&&!leaving&&!document.hidden&&!document.querySelector('dialog[open]')&&
 !Array.from(document.querySelectorAll('video')).some(v=>!v.paused&&!v.ended&&!(v.id==='sample'&&v.muted))
}
function render(){
 const on=playing&&!track.paused&&eligible()
 btn.classList.toggle('playing',on)
 btn.setAttribute('aria-pressed',String(on))
 btn.setAttribute('aria-label',on||pending?'Mute homepage music':'Play homepage music')
 label.textContent=on?'Ⅱ MUTE':pending?'LOAD…':track.error?'↻ RETRY':'▶ MUSIC'
}
function sync(gesture=false){
 if(!eligible()){
   generation++
   pending=playing=false
   track.pause()
   render()
   return
 }
 if(playing&&!track.paused||!gesture&&(blocked||pending||track.error))return
 if(track.error)track.load()
 const ticket=++generation
 pending=true
 blocked=false
 const attempt=track.play()
 render()
 attempt.catch(()=>{
   if(ticket!==generation)return
   pending=playing=false
   blocked=true
   render()
 })
}
track.onplaying=()=>{
 if(!eligible()){sync();return}
 if(track.paused)return
 blocked=pending=false
 playing=true
 render()
}
track.onpause=()=>{
 if(!track.paused)return
 const restart=playing&&eligible()&&(track.currentTime<.1||track.ended)
 playing=pending=false
 render()
 if(restart)sync()
}
track.onended=()=>{if(track.paused&&eligible())sync()}
track.onerror=()=>{pending=playing=false;render()}
btn.onclick=()=>{
 enabled=!(enabled&&(playing||pending)&&!track.paused)
 try{localStorage.setItem('psMusic',enabled?'on':'muted')}catch{}
 sync(true)
}
function unlock(e){
 if(!btn.contains(e.target)&&!e.target.closest('[data-case],[data-movie],dialog')&&eligible()&&(!playing||track.paused))sync(true)
}
for(const event of ['click','touchend','keydown','pointerup'])document.addEventListener(event,unlock,{passive:true})
for(const event of ['play','pause','ended','volumechange'])document.addEventListener(event,e=>{if(e.target.tagName==='VIDEO')sync()},true)
document.addEventListener('visibilitychange',()=>sync())
window.addEventListener('pagehide',()=>{leaving=true;sync()})
window.addEventListener('pageshow',()=>{leaving=false;sync()})
new MutationObserver(()=>sync()).observe(document.querySelector('dialog'),{childList:true,subtree:true,attributes:true,attributeFilter:['open']})
const hud=btn.parentElement
const slot=document.createElement('span')
slot.className='amp-slot'
btn.before(slot)
const dock=document.createElement('div')
dock.className='amp-dock'
document.body.append(dock)
function placePlayer(){
 const bounds=hud.getBoundingClientRect()
 const floating=bounds.bottom<innerHeight-6||bounds.bottom>innerHeight+6
 if(floating===dock.contains(btn))return
 const focused=document.activeElement===btn
 if(floating){
   slot.style.width=btn.offsetWidth+'px'
   dock.append(btn)
 }else{
   slot.after(btn)
   slot.style.width=''
 }
 if(focused)btn.focus({preventScroll:true})
}
for(const event of ['scroll','resize','pageshow'])window.addEventListener(event,placePlayer,{passive:true})
new ResizeObserver(placePlayer).observe(hud)
placePlayer()
sync()
})()





