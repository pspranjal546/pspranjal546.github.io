(()=>{
const q=s=>document.querySelector(s),scene=q('#studio'),desk=q('#desk'),clip=q('#sample'),win=q('.player'),reduce=matchMedia('(prefers-reduced-motion: reduce), (max-height:560px)')
const artLayer=q('.art'),intro=q('.intro'),strip=q('.negatives'),paper=q('.tear'),scraps=q('.scraps'),note=q('.pencil'),bar=q('.transport i'),label=q('.layer'),cue=q('.cue')
const clamp=n=>Math.min(1,Math.max(0,n)), smooth=n=>{n=clamp(n);return n*n*(3-2*n)}
let stopped=false,queued=false,prev=-1
function frame(){
 queued=false
 const y=scene.getBoundingClientRect().top, distance=scene.offsetHeight-desk.offsetHeight
 const p=reduce.matches?0:clamp((-y+64)/(distance+64))
 const live=!stopped&&p>.6&&y+scene.offsetHeight>100&&!q('dialog').open&&!document.hidden&&!navigator.connection?.saveData
 if(live&&clip.paused){if(!clip.hasAttribute('src'))clip.src='media/intro.mp4';clip.play().catch(()=>{})}
 if(!live&&!clip.paused)clip.pause()
 if(p===prev)return
 prev=p; q('.meter i').style.transform='scaleX('+p+')'
 const a=smooth(p/.65),b=smooth((p-.15)/.51),c=smooth((p-.38)/.48)
 intro.style.transform='translate3d('+(-150*a)+'%,'+(-a*25)+'%,0) rotate('+(-3-a*12)+'deg)'
 artLayer.style.transform='translate3d('+(113*b)+'%,'+(-b*32)+'%,0) rotate('+(2+b*27)+'deg)'
 paper.style.transform='translateX('+(-66*b)+'%)'
 strip.style.setProperty('--film',smooth((p-.04)/.25));strip.style.transform='translate3d('+(-31*p)+'%,'+(-80*Math.sin(p*Math.PI))+'%,0) rotate('+(-10+21*p)+'deg)'
 scraps.style.opacity=b;scraps.style.transform='translateY('+(55*(1-b))+'%) rotate('+((1-b)*18)+'deg)'
 note.style.opacity=smooth((p-.76)/.2)
 win.style.opacity=c;win.style.transform='translate3d(-50%,'+(110-160*c)+'%,0) rotate('+((1-c)*12)+'deg) scale('+(.7+.3*c)+')'
 win.style.pointerEvents=c>.75?'auto':'none';win.inert=c<.75;intro.inert=a>.85
 
 label.textContent=p<.25?'01 / 03   PORTRAIT':p<.64?'02 / 03   CONTACT SHEET':'03 / 03   SHOWREEL'
 cue.textContent=p>.9?'SELECTED WORK ↓':'SCROLL TO UNPACK ↓'
}
function queue(){if(!queued){queued=true;requestAnimationFrame(frame)}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);document.addEventListener('visibilitychange',queue);reduce.addEventListener('change',queue);frame()
const toggle=q('#toggle')
function playback(){
 toggle.textContent=clip.paused?'▶':'Ⅱ'
 toggle.setAttribute('aria-label',clip.paused?'Play preview':'Pause preview')
}
clip.onpause=clip.onplay=playback
clip.ontimeupdate=()=>bar.style.transform='scaleX('+(clip.currentTime/20)+')'
q('#rewind').onclick=()=>{clip.currentTime=0}
q('#skip').onclick=()=>{if(clip.duration)clip.currentTime=(clip.currentTime+5)%clip.duration}
toggle.onclick=()=>{stopped=!clip.paused;if(stopped)clip.pause();else{if(!clip.hasAttribute('src'))clip.src='media/intro.mp4';clip.play().catch(()=>{})}}
playback()
})()
