const reel=id=>'https://www.instagram.com/reel/'+id+'/'
const cases=[
['Chitrasya Showreel','Creative direction & editing','reel','showreel','I wanted people to meet us before they met our clients. So I gave the first twenty seconds to footage we made for ourselves. I kept moving the cuts around until the pictures and the music felt like they belonged together.','The hardest footage to place was vertical. At 00:34, look for two or three clips sharing one horizontal frame. Each has its own movement, but they land on the same beat. I built the compositions manually in Filmora over eight to ten hours, using library effects and sourced textures.','Studio footage by the Chitrasya team. I chose the music, developed the visual treatment and edited the entire reel.',[]],
['Mukammal Ishq','Cinematography, editing & sound','ishq','','How do you make two people feel miles apart without leaving the room? In the second act I put Aradhya close to the lens and let Nikhil fall out of focus. In the camera monitor image below, their positions reverse.','I chose a 4:3 frame. We had three people on set, two lights and one day to shoot. I used a Sony FX3 with a Tamron lens, then spent three days sorting and cutting. My mother shaped the script from Nikhil’s draft. My uncle recorded the narration. I built the score around his voice with Google Labs AI and mixed it into a distant drone.','Released as Ishq: Ek Mukammal Dastaan. Published credits — Concept and direction by Nikhil Thakur. Writing by Chhaya Singh. Voiceover by Vineet Raghuvanshi. Cinematography, post-production and sound by Pranjal Singh.',[['Watch the short film','https://www.youtube.com/watch?v=WEQCHyL6MCU'],['Film poster','media/poster.jpg']]],
['Zapple × MegaChips','Campaign planning & editing','stall','','What would make a stranger stop for a snack in Connaught Place? We wore our placards. People could see what we were offering before we said a word.','The tasting became the shoot. We filmed first bites and honest reactions, then I edited 35 videos in under six days. At one point the edit suite was a MacBook Air and a spot at a roadside chai stall.','Delhi, December 2025. Joint street activation with the Chitrasya team.',[['Zapple','https://www.instagram.com/zapplesnacks/'],['MegaChips','https://www.instagram.com/megachipsindia/']]],
['Shazar','Concept, direction, camera & editing','','SHAZAR','In Banda, my hometown, the Ken River carries stones that look like they have tiny landscapes inside. People tell different stories about how those shapes got there. I wanted to hear those stories and find out what geology could explain.','I developed the concept at AAFT, wrote the screenplay, directed the documentary, shot it and cut it myself.','Best Documentary, 15 Minutes category. 13th International Documentary Film Festival, Noida, 2025.',[['Google Drive backup','https://drive.google.com/file/d/1cuILgKySA-Vs7TtXLkR5B2wqIGOe3eD7/view']]] ,
['One Man Crew','On camera, writing, cinematography & editing','','','I have a theory about Nightcrawler. What if Lou Bloom is an alien trying to learn how humans behave?','Sometimes a film leaves me with a question like that and I have to talk it through. So I set up the camera and start talking.','I wrote, shot, performed and edited all four reels myself.',[]],
['Aspirant ADDA','Cinematography & editing','','30,000<br>mentor calls','One founder, one chair, one question. How do you keep someone watching a talking head?','The founder describes 30,000 mentor calls in three months. It sounds impressive until he explains how few people came back. I made that number fill the screen, using the founder as a cutout inside the type, then brought him back to the desk.','I shot and edited this founder story using mixed media and typography.',[['Watch the Reel',reel('DaP_qVjMUM5')],['Drive version','https://drive.google.com/file/d/1F7vdSLe4DwryvFNOcUbKRNZTeCJMzr-7/view']]]
]
const $=s=>document.querySelector(s), modal=$('dialog'),box=$('#detail')
const projectMedia=[
 {desktop:'film.mp4',mobile:'mobile.mp4'},
 {cover:'mukammal',desktop:'ishq-film.mp4',mobile:'ishq-mobile.mp4'},
 {cover:'snack'},
 {cover:'shazar',desktop:'shazar.mp4',mobile:'shazar-mobile.mp4'},
 {},
 {cover:'adda',desktop:'adda.mp4',mobile:'adda-mobile.mp4'}
]

const crewTitles=['Nightcrawler · Alien Theory','Dhurandhar','Ramayan · Glimpse Review','Marty Supreme']
function viewer(i){
 if(i===4)return '<div class="crewTV"><video controls playsinline></video><div class="channels">'+crewTitles.map((name,n)=>'<button data-channel="'+n+'">0'+(n+1)+' / '+name+'</button>').join('')+'</div></div>'

 const m=projectMedia[i],title=cases[i][0],poster=m.cover||cases[i][2]
 if(m.desktop)return '<video controls playsinline preload="none" '+(poster?'poster="media/'+poster+'.jpg" ':'')+'aria-label="'+title+'"></video>'
 if(m.drive)return '<iframe class="screening" title="'+title+'" src="https://drive.google.com/file/d/'+m.drive+'/preview" allow="fullscreen; autoplay" allowfullscreen></iframe>'
 return art(i)
}
function art(i){
if(i===4)return '<div class="pic p4" aria-hidden="true"><div class="crewArt">'+[1,0,3].map(n=>'<img loading="lazy" alt="" src="media/take'+n+'.jpg">').join('')+'</div><b class="recTag">● REC</b><b class="crewTag">ONE MAN CREW</b></div>';
const [,,original,label]=cases[i];const img=projectMedia[i].cover||original;return `<div class="pic p${i}" aria-hidden="true">${img?'<img loading="lazy" src="media/'+img+'.jpg" alt="">':''}${label&&!img||i===0?'<strong>'+label+'</strong>':''}<small>0${i+1} / 06</small></div>`}
$('#projects').innerHTML=cases.map(([name,role],i)=>`<button class="card" data-case="${i}">${art(i)}<h3><span>↗</span>${name}</h3><p>${role}</p></button>`).join('')
function show(i,play=false){
const [title,role,img,,a,b,c,links]=cases[i],next=(i+1)%cases.length
box.innerHTML=viewer(i)+`<div class="notes"><small>Project 0${i+1} / 06</small><h2 id="title">${title}</h2><h3>${role}</h3><p>${a}</p><p>${b}</p>${[1,2].includes(i)?'<figure class="process"><img alt="" src="media/'+img+'.jpg"><figcaption>'+(i===1?'Act II / The reverse angle. Nikhil in focus, Aradhya out of focus.':'Connaught Place / One of my editing setups during delivery week.')+'</figcaption></figure>':''}<p>${c}</p>${links.map(([l,url])=>'<a href="'+url+'" target="_blank" rel="noopener">'+l+' ↗</a>').join('')}</div><button class="next" data-case="${next}">Next / ${cases[next][0]} →</button>`
modal.setAttribute('aria-labelledby','title')
document.querySelector("#sample").pause();if(!modal.open)modal.showModal()
modal.scrollTop=0;$('#close').focus({preventScroll:true})

if(i===4){
 const v=box.querySelector('video'),keys=box.querySelectorAll('[data-channel]')
 function tune(n){
 keys.forEach((key,j)=>key.setAttribute('aria-pressed',j===n))
 v.src='media/crew'+n+'.mp4'
 v.poster='media/take'+n+'.jpg'
 v.setAttribute('aria-label',crewTitles[n])
 v.play().catch(()=>{})
 }
 keys.forEach((key,n)=>key.onclick=()=>tune(n))
 tune(0)
}
const media=projectMedia[i]
if(media.desktop) $('#detail video').src='media/'+((matchMedia('(max-width: 760px)').matches||navigator.connection?.saveData)&&media.mobile?media.mobile:media.desktop)
if(play||i===1||i===3||i===5)$('#detail video').play().catch(()=>{})
}
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'Close':'Menu'}
document.addEventListener('click',e=>{
let t=e.target.closest('a,button')
if(t===$('#menu'))return menu(!$('#nav').classList.contains('open'))
menu(false)
if(t?.hasAttribute('data-case'))show(+t.dataset.case)
if(t?.hasAttribute('data-movie'))show(0,true)
if(t===$('#close')||e.target===modal)modal.close()
})
modal.onclose=()=>{box.replaceChildren();window.dispatchEvent(new Event('scroll'))}
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})
function tick(){$('time').textContent=clock.format(new Date())+' IST'}tick();setInterval(tick,15000)



