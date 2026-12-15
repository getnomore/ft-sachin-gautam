const eyeButton=document.querySelector('#eye')
eyeButton.onclick=()=>{
 if(document.querySelector('#signature'))return
 stopAll()
 const layer=document.createElement('div')
 layer.id='signature'
 layer.style.cssText='position:fixed;inset:0;z-index:100;background:radial-gradient(ellipse at center,#312216,#0b090a 65%);color:#ffe2a0;display:grid;place-items:center;overflow:hidden;clip-path:circle(0% at 50% 95%)'
 layer.innerHTML=`<canvas style="position:absolute;width:100%;height:100%"></canvas><img src="media/sachin.png" alt="Sachin Gautam"><div style="position:relative;text-align:center;width:min(94vw,790px);opacity:0">
 <svg viewBox="0 0 500 245" style="width:min(62vw,48vh);overflow:visible;filter:drop-shadow(0 0 12px #fcae5555)" fill="none" stroke="#ffdfa0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
 <path pathLength="1" d="M235 82 C335 -8 114 49 126 102 C136 143 269 117 207 170 C135 231 25 186 143 150 Q192 136 251 128 C366 103 426 5 319 53 C239 88 207 212 316 156 L381 107 Q346 170 318 206 C266 268 234 206 351 165 Q413 143 462 144"/>
 <path pathLength="1" stroke-width="2" d="M72 215 Q174 171 429 185"/></svg>
 <div style="font:italic clamp(30px,min(8vw,9vh),78px) Georgia;letter-spacing:-.065em;color:#fff7e5">Ft Sachin Gautam</div>
 <div style="font:11px Arial;letter-spacing:.42em;margin:24px auto">Multi Talented<br><span style="display:block;margin-top:12px;letter-spacing:.27em;color:white">Vibe Editor</span></div></div>`
 document.body.append(layer)
 const canvas=layer.firstChild,ctx=canvas.getContext('2d'),box=layer.lastChild
 const W=canvas.width=innerWidth,H=canvas.height=innerHeight,R=Math.min(W,H),start=performance.now()
 const clamp=z=>Math.min(1,Math.max(0,z)),ease=z=>1-(1-clamp(z))**3
 const paths=layer.querySelectorAll('path')
 let switched=false
 function step(now){
 const s=(now-start)/1000,exit=ease((s-3.45)/.85)
 layer.style.clipPath=s<.7?'circle('+120*ease(s/.7)+'% at 50% 95%)':'inset('+exit*50+'% 0)'
 ctx.clearRect(0,0,W,H)
 ctx.save();ctx.translate(W/2,H/2)
 const spread=ease((s-.58)/1.2)
 for(let i=0;i<270;i++){
 const phi=i*2.4+s*.16+spread*(1+i%5)*.32,r=R*(.016+(i%83)/660+spread*(.33+i%53/55))
 ctx.strokeStyle='rgba(255,207,131,'+(.18+.5*Math.abs(Math.sin(i+s*2)))+')'
 ctx.beginPath();ctx.moveTo(Math.cos(phi)*r,Math.sin(phi)*r)
 const l=R*(.003+.066*Math.sin(spread*Math.PI))
 ctx.lineTo(Math.cos(phi)*(r+l),Math.sin(phi)*(r+l));ctx.stroke()
 }
 ctx.scale(1+spread*4,1+spread*4);ctx.globalAlpha=1-spread
 ctx.strokeStyle='#ffdea1';ctx.lineWidth=2;ctx.beginPath()
 const h=R*.25*ease(s/.55)
 ctx.moveTo(-R*.25,0);ctx.quadraticCurveTo(0,-h,R*.25,0);ctx.quadraticCurveTo(0,h,-R*.25,0);ctx.stroke()
 ctx.beginPath();ctx.arc(0,0,R*.096*ease(s/.6),0,Math.PI*2);ctx.stroke();ctx.restore()
 layer.children[1].style.clipPath='inset(0 0 '+(100*(1-ease((s-.83)/1.1)))+'% 0)';box.style.opacity=clamp((s-.85)*4);box.style.transform='scale('+(.89+.13*ease((s-.8)/3))+')'
 paths.forEach((p,i)=>{p.style.strokeDasharray='1';p.style.strokeDashoffset=1-clamp((s-.9-i*1.12)/(i?.44:1.3))})
 ;[...box.querySelectorAll('div')].forEach((el,i)=>{const k=ease((s-1.77-i*.25)/.96);el.style.opacity=k;el.style.transform='translateY('+(1-k)*34+'px)'})
 if(s>3.45&&!switched){switched=true;show('Videos')}
 if(s<4.3)requestAnimationFrame(step)
 else{layer.remove();document.querySelector('[data-f="Videos"]').focus({preventScroll:true})}
 }
 requestAnimationFrame(step)
}


