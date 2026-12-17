(()=>{
const chapters=[]
for(let i=0;i<window.phrases.length;i+=10)chapters.push(window.phrases.slice(i,i+10))
const titles=chapters.flat(),heading=document.querySelector('h1'),label=document.createElement('span')
heading.setAttribute('aria-label','Selected Projects')
label.setAttribute('aria-hidden','true')
heading.replaceChildren(label)
const key='sg.title.chapter'
let chapter=crypto.getRandomValues(new Uint32Array(1))[0]%chapters.length
try{
const last=localStorage.getItem(key)
if(last!==null && /^[0-9]{1,5}$/.test(last))chapter=(Number(last)+1)%chapters.length
localStorage.setItem(key,String(chapter))
}catch{}
const start=chapter*10
const still=matchMedia('(prefers-reduced-motion: reduce)').matches
function fit(){
label.style.fontSize=''
const max=innerWidth*(innerHeight<581?.45:.82)
if(label.offsetWidth>max)label.style.fontSize=max/label.offsetWidth+'em'
}
const effects=[
 {transform:'translateY(36%) rotateX(-55deg)',opacity:.1},
 {transform:'scale(1.1) rotate(-1deg)',filter:'blur(5px)'},
 {clipPath:'inset(0 100% 0 0)'},
 {transform:'translateX(-9%) skewX(-14deg)',opacity:0},
 {clipPath:'inset(48% 0)',transform:'scale(.92)'},
 {transform:'translateY(-35%) scale(.93)',opacity:.1}
]
let lastEffect=-1
function animateTitle(){
 const n=(lastEffect+1+crypto.getRandomValues(new Uint32Array(1))[0]%(effects.length-1))%effects.length
 lastEffect=n
 label.dataset.effect=n
 label.animate([effects[n],{transform:'none',opacity:1,clipPath:'inset(-8%)',filter:'blur(0)'}],{duration:410,easing:'cubic-bezier(.16,1,.3,1)'})
}

function render(step){
const index=(start+step)%titles.length
const words=titles[index].split(' '),accent=document.createElement('em')
accent.textContent=words.pop()
label.replaceChildren(words.length?words.join(' ')+' ':'',accent)
fit()
if(!still){
animateTitle()
accent.animate([{backgroundSize:'0% 3px'},{backgroundSize:'100% 3px'}],{duration:440,fill:'forwards',easing:'ease-out'})
}
}
render(0)
window.addEventListener('resize',fit)
{
const epoch=performance.now()
function next(){
const elapsed=performance.now()-epoch
render(Math.floor(elapsed/2000))
setTimeout(next,Math.ceil(2000-elapsed%2000)+1)
}
setTimeout(next,2000)
}
})()
