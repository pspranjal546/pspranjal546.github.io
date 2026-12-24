(()=>{
const btn=document.querySelector('#amp'), label=btn.querySelector('span')
let ctx,gain,source,enabled=true,loading=false,active=false,failed=false
try{enabled=localStorage.getItem('psMusic')!=='muted'}catch{}
function eligible(){
 return !document.hidden && !document.querySelector('dialog[open]') && !Array.from(document.querySelectorAll('video')).some(v=>!v.paused&&!v.ended&&!(v.id==='sample'&&v.muted))
}
function sync(){
 const home=eligible()
 if(enabled&&home&&!ctx&&!failed)start()
 const ready=enabled&&ctx?.state==='running'
 const allowed=!!(ready&&source&&home)
 btn.setAttribute('aria-pressed',String(!!ready))
 btn.setAttribute('aria-label',ready?'Mute homepage music':'Play homepage music')
 label.textContent=failed?'↻ RETRY':ready?'Ⅱ MUTE':'▶ MUSIC'
 btn.classList.toggle('playing',allowed)
 if(!source||allowed===active)return
 active=allowed
 gain.gain.cancelScheduledValues(ctx.currentTime)
 gain.gain.setValueAtTime(0,ctx.currentTime)
 if(active){
   source.connect(gain)
   gain.gain.linearRampToValueAtTime(.52,ctx.currentTime+.35)
 }else source.disconnect()
}
async function start(){
 try{
 if(!ctx){
 ctx=new (window.AudioContext||window.webkitAudioContext)()
 ctx.onstatechange=sync
 }
 if(ctx.state!=='running')ctx.resume().catch(sync)
 if(!source&&!loading){
 loading=true
 const response=await fetch('media/atmosphere.mp4')
 if(!response.ok)throw Error('Music unavailable')
 const buffer=await ctx.decodeAudioData(await response.arrayBuffer())
 gain=ctx.createGain();gain.gain.value=0;gain.connect(ctx.destination)
 source=ctx.createBufferSource();source.buffer=buffer;source.loop=true;source.start()
 loading=false
 }
 }catch(e){enabled=loading=false;failed=true;console.error(e)}
 sync()
}
btn.onclick=()=>{
 enabled=!(enabled&&ctx?.state==='running')
 failed=false
 try{localStorage.setItem('psMusic',enabled?'on':'muted')}catch{}
 if(enabled)start()
 sync()
}
function unlock(e){
 if(enabled&&ctx?.state!=='running'&&!btn.contains(e.target)&&eligible())start()
}
for(const event of ['click','touchend','keydown'])document.addEventListener(event,unlock,{passive:true})
for(const event of ['play','pause','ended','volumechange','visibilitychange','close'])document.addEventListener(event,sync,true)
for(const event of ['pageshow'])window.addEventListener(event,sync,{passive:true})
new MutationObserver(sync).observe(document.querySelector('dialog'),{childList:true,subtree:true,attributes:true,attributeFilter:['open']})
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
requestAnimationFrame(sync)
})()



