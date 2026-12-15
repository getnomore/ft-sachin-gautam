const $=s=>document.querySelector(s), grid=$('#grid'), view=$('#viewport'), modal=$('dialog'), detail=$('#detail')
let t=0, last=0,x=0,y=0,active='All',vel=0,prev=0
const premium=w=>w[2]==='Premium Work'
const work=[...window.projects].sort((a,b)=>Number(premium(b))-Number(premium(a)))
const thumbs=work.filter(w=>!w[3]).concat(work.filter(w=>w[3]).map(w=>[w[0],'Video cover','Thumbnails',null,w[4]]))
const items=f=>f==='Thumbnails'?thumbs:work.filter(w=>f==='Premium Work'?premium(w):f==='All'||w[3])
document.querySelectorAll('.wall').forEach(w=>{for(let i=0;i<4;i++)w.insertAdjacentHTML('beforeend','<i class="arch" style="left:'+[1,42,68,87][i]+'%;width:'+ [36,22,15,10][i]+'%;height:'+ [58,43,34,27][i]+'%;top:'+ [21,30,36,41][i]+'%;opacity:'+(1-i*.19)+'"></i>')})
const air=$('#air'),a=air.getContext('2d')
function size(){air.width=innerWidth;air.height=innerHeight}
size();onresize=size
onpointermove=e=>{x=e.clientX/innerWidth-.5;y=e.clientY/innerHeight-.5}
function wings(){
a.clearRect(0,0,air.width,air.height)
for(let i=0;i<49;i++){
let p=i*7.27+t*.36,r=3+7*(1+Math.sin(i*34))/2
a.save();a.translate(innerWidth*(.5+.49*Math.sin(p*.37+i)+x*.06),innerHeight*(.5+.44*Math.cos(p*.61)+.04*Math.sin(p*4)+y*.05))
a.rotate(Math.sin(p)*1.7);a.scale(.18+.82*Math.abs(Math.cos(p*13)),1)
a.fillStyle=i%3?'rgba(82,72,76,.19)':'#ffffffba'
for(let j of [-1,1]){a.beginPath();a.ellipse(j*r*.57,-r*.3,r*.33,r*.81,j*.83,0,7);a.ellipse(j*r*.36,r*.37,r*.3,r*.52,-j*.62,0,7);a.fill()}a.restore()}}
function stopPreview(b){let v=b.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load();v.remove()}}
function stopAll(){grid.querySelectorAll('.card').forEach(stopPreview)}
function openWork(w){
stopAll()
detail.innerHTML=w[3]?'<video controls autoplay playsinline src="media/'+w[3]+'.mp4"></video>':'<img alt="Project thumbnail" src="media/'+w[4]+'.jpg">'
modal.showModal()}
function show(f){
stopAll();active=f;view.scrollTop=prev=vel=0;grid.replaceChildren()
document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f))
items(f).forEach((w,i)=>{
let b=document.createElement('button');b.className='card'
b.innerHTML='<span class="art"><img alt="" src="media/'+w[4]+'.jpg"><small>'+(w[3]?'▶':'＋')+'</small></span><b></b><span class="desc"></span><span class="arrow">↘</span>'
if(premium(w))b.classList.add('premium');b.querySelector('b').textContent=w[0];b.querySelector('.desc').textContent=w[1]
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
b.onpointerleave=()=>stopPreview(b)
b.onclick=()=>openWork(w);grid.append(b)
b.animate([{opacity:0,transform:'translateY(90px) rotateX(-32deg)'},{opacity:1,transform:'none'}],{duration:630,delay:60*i,fill:'backwards',easing:'cubic-bezier(.2,.75,.3,1)'})})
paint()}
for(let f of ['All','Premium Work','Videos','Thumbnails']){
let b=document.createElement('button');b.dataset.f=f;b.innerHTML=f+'<sup>'+items(f).length+'</sup>';b.onclick=()=>show(f);$('#filters').append(b)}
function paint(){
if(!modal.open){wings()
vel=.74*vel+.26*(view.scrollTop-prev);prev=view.scrollTop
for(let [i,b] of [...grid.children].entries()){
let d=b.offsetTop-view.scrollTop,h=b.offsetHeight,m=(i%2?1:-1)
let bend=Math.min(1,Math.max(0,-d/h))
b.style.transform='rotateX('+(-39*bend+Math.max(-12,Math.min(12,vel*.25))+y*4)+'deg) rotateY('+(m*(2.6+x*6)+x*5)+'deg) rotateZ('+(m*(-.6+sinTime(i)))+'deg)'
}}}
function sinTime(i){return Math.sin(t+i)*.38}
function frame(n){if(n-last>32){t+=Math.min(.07,(n-last)/1000);last=n;paint()}requestAnimationFrame(frame)}
document.querySelectorAll('[data-home],#projects').forEach(b=>b.onclick=()=>{document.body.classList.remove('hidden');show('All')})
$('.quote').onclick=()=>window.open('https://wa.me/919696361583','_blank','noopener')
document.querySelectorAll('.contact').forEach(b=>b.onclick=()=>{stopAll();detail.innerHTML='<div class="info"><h2>Ft Sachin Gautam</h2><p><a href="https://wa.me/919696361583" target="_blank" rel="noopener">WhatsApp ↗</a></p><p><a href="tel:+919696361583">+91 9696361583</a></p><a href="mailto:newforyou9696@gmail.com">newforyou9696@gmail.com</a></div>';modal.showModal()})
$('#close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal)modal.close()};modal.onclose=()=>detail.replaceChildren()
show('All');requestAnimationFrame(frame)

