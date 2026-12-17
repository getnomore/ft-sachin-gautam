const $=s=>document.querySelector(s), grid=$('#grid'), view=$('#viewport'), modal=$('dialog'), detail=$('#detail')
let t=0, last=0,x=0,y=0,active='All',vel=0,prev=0
const premium=w=>w[2]==='Premium Work'
const rank=w=>w[3]==='social'?2:Number(premium(w))
const work=[...window.projects].sort((a,b)=>rank(b)-rank(a))
const thumbs=work.filter(w=>!w[3]).concat(work.filter(w=>w[3]).map(w=>[w[0],'Video cover','Thumbnails',null,w[4]]))
const categories={social:['Education','Social promos'],course:['Education','Course promos'],premium1:['Ride booking','App demos'],premium2:['Ride booking','Campaign ads'],ride:['Ride booking','Brand films'],rates:['Ride booking','Motion graphics']}
const tags=w=>categories[w[3]]||w[6]||[]
const category=$('#category')
for(const tag of new Set(work.flatMap(tags)))category.add(new Option(tag,tag))
const filtered=()=>work.filter(w=>!category.value||tags(w).includes(category.value))
const items=f=>{
const pool=filtered()
if(f==='Thumbnails')return thumbs.filter(w=>pool.some(v=>v[4]===w[4]))
return pool.filter(w=>f==='All'||(f==='Premium Work'?premium(w):w[3]&&(f==='Videos'||(w[5]||'Shorts')===f)))
}
category.onchange=()=>show(active,true)
document.querySelectorAll('.wall').forEach(w=>{for(let i=0;i<4;i++)w.insertAdjacentHTML('beforeend','<i class="arch" style="left:'+[1,42,68,87][i]+'%;width:'+ [36,22,15,10][i]+'%;height:'+ [58,43,34,27][i]+'%;top:'+ [21,30,36,41][i]+'%;opacity:'+(1-i*.19)+'"></i>')})
const air=$('#air'),a=air.getContext('2d')
function size(){air.width=innerWidth;air.height=innerHeight}
size();onresize=size
onpointermove=e=>{x=e.clientX/innerWidth-.5;y=e.clientY/innerHeight-.5}
const glyphs=[
'M2 3L10 22L12 13L21 10Z',
'M4 3L21 20M4 21L21 4M8 5A3 3 0 1 1 2 5A3 3 0 1 1 8 5M8 19A3 3 0 1 1 2 19A3 3 0 1 1 8 19',
'M2 12L12 2L22 12L12 22Z M7 12H17M12 7V17',
'M3 2V21H22M1 5H16V23',
'M2 3H22V9M2 9V3M12 3V21M6 21H18',
'M3 19C14 19 9 5 21 5M1 17H5V21H1ZM19 3H23V7H19Z',
'M2 5H22V19H2ZM8 5V19M13 9L18 12L13 15Z',
'M9 15L20 2Q24 0 22 5L12 17Q12 23 2 22Q5 20 5 17Q6 14 9 15Z'
].map(d=>new Path2D(d))
function drift(){
a.clearRect(0,0,air.width,air.height)
a.strokeStyle='rgba(46,30,67,.22)';a.lineWidth=1.6;a.lineJoin='round';a.lineCap='round'
for(let i=0;i<24;i++){
const phase=t*.48+i*7.3,z=.55+(i%5)*.13
a.save();a.translate(air.width*((i*.618+.042)%1)+18*Math.sin(phase)+x*20,air.height*((i*.373+.08)%1)+24*Math.cos(phase)+y*18)
a.rotate(.42*Math.sin(phase));a.scale(z,z);a.translate(-12,-12);a.stroke(glyphs[i%8]);a.restore()
}}
new IntersectionObserver(([e])=>e.target.classList.toggle('seen',e.isIntersecting),{root:view,threshold:.08}).observe($('#outro'))
function stopPreview(b){let v=b.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load();v.remove()}}
function stopAll(){grid.querySelectorAll('.card').forEach(stopPreview)}
function openWork(w){
stopAll()
detail.innerHTML=w[3]?'<video controls autoplay playsinline src="media/'+w[3]+'.mp4"></video>':'<img alt="Project thumbnail" src="media/'+w[4]+'.jpg">'
modal.showModal()}
function show(f,keep=false){
if(!keep)category.value=''
if(f==='Videos')f='All'
$('#empty')?.remove()

stopAll();active=f;view.scrollTop=prev=vel=0;grid.replaceChildren()
document.querySelectorAll('#filters button').forEach(b=>{
 b.setAttribute('aria-pressed',b.dataset.f===f)
 b.querySelector('sup').textContent=items(b.dataset.f).length
})
if(!items(f).length)grid.insertAdjacentHTML('afterend','<section id="empty"><h2>'+(f==='Long-form'?'Long-form editing':'No matching projects')+'</h2><p>No samples in this selection yet.</p><button type="button">Show all work</button> <a href="pricing.html?v=3#long">See editing rates ↗</a></section>')
if($('#empty'))$('#empty button').onclick=()=>show('All')
items(f).forEach((w,i)=>{
let b=document.createElement('button');b.className='card'
b.innerHTML='<span class="art"><img alt="" src="media/'+w[4]+'.jpg"><small>'+(w[3]?'▶':'＋')+'</small></span><b></b><span class="desc"></span><span class="arrow">↘</span>'
if(w[3]==='social')b.classList.add('featured');if(premium(w))b.classList.add('premium');b.querySelector('b').textContent=w[0];b.querySelector('.desc').textContent=w[1]
if(w[3])b.firstChild.insertAdjacentHTML('beforeend','<span class="monitor" aria-hidden="true"><time>00:00:00</time><i>▶ PLAY</i><span class="meters"><s></s><s></s></span><span class="rail"></span></span>')
b.onpointerenter=e=>{
if(!w[3]||e.pointerType==='touch'||modal.open)return
stopAll()
let v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.src='media/'+w[3]+'.mp4'
v.ontimeupdate=()=>{
 if(!v.duration)return
 const now=v.currentTime
 b.querySelector('time').textContent=[Math.floor(now/60),Math.floor(now%60),Math.floor((now%1)*100)].map(n=>String(n).padStart(2,'0')).join(':')
 b.style.setProperty('--p',100*now/v.duration+'%')
}
v.onplaying=()=>v.classList.add('ready')
b.firstChild.append(v);v.play().catch(()=>v.remove())}
b.onpointermove=e=>{
const v=b.querySelector('video'),r=b.firstChild.getBoundingClientRect()
if(v&&v.readyState>=2&&e.clientY>r.bottom-r.height*.16&&e.clientY<r.bottom){
v.currentTime=Math.max(0,Math.min(.999,(e.clientX-r.left)/r.width))*v.duration
}
}
b.onpointerleave=()=>stopPreview(b)
b.onclick=()=>openWork(w);grid.append(b)
b.animate([{opacity:0,transform:'translateY(90px) rotateX(-32deg)'},{opacity:1,transform:'none'}],{duration:630,delay:60*i,fill:'backwards',easing:'cubic-bezier(.2,.75,.3,1)'})})
paint()}
for(let f of ['All','Shorts','Long-form','Premium Work','Thumbnails']){
let b=document.createElement('button');b.dataset.f=f;b.innerHTML=f+'<sup>'+items(f).length+'</sup>';b.onclick=()=>show(f,true);$('#filters').append(b)}
function paint(){
if(!modal.open){drift()
vel=.74*vel+.26*(view.scrollTop-prev);prev=view.scrollTop
for(let [i,b] of [...grid.children].entries()){
let d=grid.offsetTop+b.offsetTop-view.scrollTop,h=b.offsetHeight,m=(i%2?1:-1)
let bend=Math.min(1,Math.max(0,-d/h))
b.style.transform='rotateX('+(-39*bend+Math.max(-12,Math.min(12,vel*.25))+y*4)+'deg) rotateY('+(m*(2.6+x*6)+x*5)+'deg) rotateZ('+(m*(-.6+sinTime(i)))+'deg)'
}}}
function sinTime(i){return Math.sin(t+i)*.38}
function frame(n){if(n-last>32){t+=Math.min(.07,(n-last)/1000);last=n;paint()}requestAnimationFrame(frame)}
document.querySelectorAll('[data-home],#projects').forEach(b=>b.onclick=()=>{document.body.classList.remove('hidden');show('All')})
const inquiry = "Hi Sachin! I saw your portfolio and would love to discuss a video editing project. Are you available for a quick chat about the style, timeline and pricing?"
$('.quote').href='https://wa.me/919696361583?text='+encodeURIComponent(inquiry)
document.querySelectorAll('.contact').forEach(b=>b.onclick=()=>{stopAll();detail.innerHTML='<div class="info"><h2>Ft Sachin Gautam</h2><p><span id="chatLink"></span></p><p><a href="tel:+919696361583">+91 9696361583</a></p><a href="mailto:newforyou9696@gmail.com">newforyou9696@gmail.com</a></div>';$('#chatLink').replaceWith($('.quote').cloneNode(true));modal.showModal()})
$('#close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal)modal.close()};modal.onclose=()=>detail.replaceChildren()
show('All');requestAnimationFrame(frame)




const topbar=document.getElementById('topbar')
let lastScroll=Math.max(0,view.scrollTop)
view.addEventListener('scroll',()=>{
 const current=Math.max(0,Math.min(view.scrollTop,view.scrollHeight-view.clientHeight))
 topbar.classList.toggle('floating',current>0)
 if(current!==lastScroll||!current)topbar.classList.toggle('away',current>lastScroll&&current>10)
 lastScroll=current
},{passive:true})
topbar.addEventListener('focusin',()=>topbar.classList.remove('away'))

