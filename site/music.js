(()=>{
const btn=document.querySelector('#amp'), label=btn.querySelector('span'), studio=document.querySelector('#studio')
let ctx,gain,source,enabled=true,loading=false,active=false,failed=false
try{enabled=localStorage.getItem('psMusic')!=='muted'}catch{}
function eligible(){
 const r=studio.getBoundingClientRect()
 return r.top<innerHeight/2 && r.bottom>=innerHeight-2 && !document.hidden && !document.querySelector('dialog[open]') && !Array.from(document.querySelectorAll('video')).some(v=>!v.paused&&!v.ended)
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
for(const event of ['play','pause','ended','visibilitychange','close'])document.addEventListener(event,sync,true)
for(const event of ['resize','scroll','pageshow'])window.addEventListener(event,sync,{passive:true})
new MutationObserver(sync).observe(document.querySelector('dialog'),{attributes:true,attributeFilter:['open']})
requestAnimationFrame(sync)
})()
