const services=window.rates
function safe(value){
 const el=document.createElement('span')
 el.textContent=value
 return el.innerHTML
}
const money=n=>'₹'+n.toLocaleString('en-IN'),main=document.querySelector('main'),buttons=document.querySelectorAll('.switch button')
let company=Number(new URLSearchParams(location.search).has('companies')),page=location.hash==='#long'?2:0
function draw(all=false){
document.querySelector('#back').hidden=page===0
document.querySelector('#next').hidden=page===services.length-1
const audience=company?'Companies':'Individuals'
buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===company))
document.querySelector('#pdf').href=audience+'.pdf?v=2'
main.innerHTML=services.map(([title,cover,sub,rows],i)=>!all&&i!==page?'':`<article class="${company?'brand':''}"><aside>
<div class="mast">Ft Sachin Gautam <span>0${i+1} / 03</span></div>
<div><small>For ${audience}</small><h1>${safe(title)}</h1></div>
<img src="media/${/^[a-zA-Z0-9_-]+$/.test(cover)?cover:'social'}.jpg" alt="">
<p>${company?'Includes your brand colours, logo placement and two revision rounds.':'Includes one revision round and a format ready to publish.'}</p>
</aside><section><div class="mast">Editing rates · INR <span class="offer">10% OFF</span></div><h2>${safe(sub)}</h2><p>Per finished piece · Discount already applied</p>
${rows.map(row=>{let n=Number(row[2+company]);return `<div class="line"><div><h3>${safe(row[0])}</h3><p>${safe(row[1])}</p></div><div class="money"><s>${money(n)}</s><b>${money(n*9/10)}</b><span>Save ${money(n/10)}</span></div></div>`}).join('')}
<p>Supply your footage, copy and assets. Filming, paid media licences and extra revisions are quoted separately.</p>
<a class="cta" href="https://wa.me/919696361583?text=${encodeURIComponent('Hi Sachin! I am interested in '+title+' for '+audience.toLowerCase()+'. Can we discuss the brief and delivery date?')}" target="_blank" rel="noopener">Discuss your project ↗</a><p>+91 9696361583 · newforyou9696@gmail.com</p></section></article>`).join('')
}
buttons.forEach((b,i)=>b.onclick=()=>{company=i;draw()})
function turn(n){const target=page+n;if(target<0||target>=services.length)return;page=target;draw();scrollTo(0,0)}
document.querySelector('#next').onclick=()=>turn(1)
document.querySelector('#back').onclick=()=>turn(-1)
onkeydown=e=>{if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1)}
let startX
main.ontouchstart=e=>startX=e.touches[0].clientX
main.ontouchend=e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>80)turn(dx<0?1:-1)}
draw()
