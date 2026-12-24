(()=>{
const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const data=[
 ['CUT_01.mov','What if we opened with our own footage?','58 seconds / Filmora','<div class="filmroll">'+[8,14,18,28,50].map(i=>'<img src="media/strip'+i+'.jpg" alt="">').join('')+'</div>','01:20','Open the edit'],
 ['ISHQ_02.mov','Two people in one room. Miles apart.','One day / Two lights','<div class="monitor"><img src="media/ishq.jpg" alt=""></div><img class="ishqpaper" src="media/poster.jpg" alt="">','ACT II','Watch the scene'],
 ['STREET_03.jpg','We wore our placards. The street became our set.','Connaught Place / Delhi','<figure class="polaroid"><img src="media/stall.jpg" alt="">chai break? edit break.</figure>','35 CUTS','Inside the activation'],
 ['BANDA_04.mp4','How did a landscape get inside a stone?','Ken River / Banda','<div class="rivers">KEN RIVER<br>केन नदी</div><div class="award">❧ &nbsp; BEST DOCUMENTARY &nbsp; ❧<br>NOIDA &nbsp; 2025</div>','15 MIN','▶ Play film'],
 ['CREW_05.tv','Written by me. Shot by me. Edited by me. Starring… unfortunately, also me.','Cinema / Pop culture','<div class="script">CALL SHEET / 01<hr>Camera &nbsp; Pranjal<br>Talent &nbsp; Pranjal<br><u>Who’s editing?</u></div>','04 REELS','▶ Watch reels'],
 ['ADDA_06.mov','One person talking to camera. How do you hold attention?','Founder story / Typography','<div class="typecut">ALMOST NOBODY<br>CAME BACK.</div>','A / B','▶ Play film']
]
const grid=one('#projects')
const picker=document.createElement('div')
picker.className='picker'
picker.innerHTML='<span>JUMP TO FILE</span>'+data.map((_,i)=>'<a href="#file'+i+'" aria-label="Jump to '+cases[i][0]+'">0'+(i+1)+'</a>').join('')
grid.before(picker)
const files=all('.card').map((card,i)=>{
 const [file,quote,meta,extra,stamp,cta]=data[i],stage=document.createElement('div')
 stage.id='file'+i;stage.className='file file'+i
 card.replaceWith(stage)
 const [title,role]=cases[i]
 stage.innerHTML=`<div class="sheet"><div class="filebar"><span>▰ &nbsp; 0${i+1} / 06 &nbsp; ${file}</span><span>▥ &nbsp; ${meta}</span></div><div class="paper"><div class="copy"><h3>${title}</h3><p>${role}</p><div class="question">${quote}</div></div><div class="scene"><div class="backing"></div><div class="insert" aria-hidden="true">${extra}</div><div class="stamp" aria-hidden="true">${stamp}</div></div></div><div class="readout" aria-hidden="true"><i></i></div></div>`
 card.innerHTML=art(i)+'<span class="openfile">'+(i===1?'Open the film':cta)+' ↗</span>'
 card.setAttribute('aria-label','Open '+title)
 stage.querySelector('.scene').append(card)
 return stage
})
one('.file0 .stamp').textContent='00:58'
one('.file3 .stamp').textContent='15:26'
one('.file4 .stamp').textContent='04 REELS'
one('.file5 .stamp').textContent='01:12'
const tracks=all('.timeline article'),folders=all('.folders a')
tracks.forEach((t,i)=>t.insertAdjacentHTML('afterbegin','<span class="terminal" aria-hidden="true">[0'+(i+1)+'] ▸</span>'))
folders.forEach((t,i)=>t.insertAdjacentHTML('afterbegin','<span class="peek"><img src="media/'+['night','strip14','strip28'][i]+'.jpg" alt=""></span>'))
one('#about').insertAdjacentHTML('afterbegin','<span class="tape" aria-hidden="true">Banda → Delhi NCR</span>')
one('footer').insertAdjacentHTML('afterbegin','<div class="mailbar">✉ &nbsp; NEW MESSAGE <span>_ &nbsp; □</span></div>')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const items=[...files,...tracks,...folders,one('#about'),one('footer')]
let pending=false
const active=new Set()
const obs=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)active.add(e.target);else active.delete(e.target)}schedule()},{rootMargin:'160px'})
items.forEach(el=>obs.observe(el))
function update(){
 pending=false
 const vh=innerHeight
 const samples=Array.from(active,el=>[el,el.getBoundingClientRect()])
 for(const [el,r] of samples){
 const file=el.classList.contains('file')
 const raw=(vh-r.top)/(file?Math.min(vh*.98,r.height*.83):Math.min(vh*.64,r.height*.93+100))
 const p=motion.matches?1:Math.max(0,Math.min(1,raw))
 const phase=p*p*(3-2*p)
 el.style.setProperty('--p',phase.toFixed(3))
 el.style.setProperty('--left',(1-phase).toFixed(3))
 }
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
window.addEventListener('scroll',schedule,{passive:true})
window.addEventListener('resize',schedule)
motion.addEventListener('change',schedule)
const d=one('dialog')
const updateModal=()=>{const mx=d.scrollHeight-d.clientHeight;d.style.setProperty('--read',mx>0?d.scrollTop/mx:1)}
d.addEventListener('scroll',updateModal,{passive:true})
new ResizeObserver(updateModal).observe(one('#detail'))
})()


