function setupOpening(){
 const clamp=n=>Math.max(0,Math.min(1,n)),ease=x=>x*x*(3-2*x)
 let p=0,intro=false,phase=1,start=0,tick=0,old=0,frame=0,art,width,height
 const ctx=$('#dust').getContext('2d'),cv=$('#dust')
const signature=$("#signature")
let spacing=1,dots=[],px=0,py=0,tx=0,ty=0
function fit(){
 width=innerWidth;height=innerHeight
 const d=Math.min(devicePixelRatio||1,2)
 cv.width=width*d;cv.height=height*d;ctx.setTransform(d,0,0,d,0,0)
 art=$('.art').getBoundingClientRect();art.origin=art.top+scrollY
 const s=document.createElement('canvas');s.width=265;s.height=202
 const g=s.getContext('2d',{willReadFrequently:true})
 if(signature.naturalWidth)g.drawImage(signature,0,0,265,202)
 const pixels=g.getImageData(0,0,265,202).data
 dots=[]
 const scale=Math.min(width*.00186,height*.00153,1.4)
 spacing=scale
 for(let y=0;y<202;y+=3)for(let x=0;x<265;x+=3)if(pixels[(y*265+x)*4+3]>120){
 const angle=Math.random()*6.283,r=.38+Math.random()*.42
 dots.push({x:width/2+(x-132.5)*scale,y:height*.465+(y-101)*scale,
 a:Math.cos(angle)*width*r,b:Math.sin(angle)*height*r,
 u:Math.random(),v:Math.random(),f:Math.random(),m:Math.random()})
 }
 wake()
}
function dot(x,y,r,color,alpha){
 ctx.fillStyle=color;ctx.globalAlpha=clamp(alpha);ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
}
// Each particle traces a curved trajectory from the wordmark into a moving page.
function render(now){
 frame=0
 ctx.clearRect(0,0,width,height)
 if(paused||document.hidden)return
 const delta=old?Math.min(50,now-old):0
 old=now;tick+=delta*.001

 const age=now-start
 if(intro&&age>=1460)reveal()
 phase=Math.max(phase,clamp((age-1370)/1130))
 px+=(tx-px)*.07;py+=(ty-py)*.07
 let n=0
 for(const a of dots){
 const {u,v,f,m}=a
 const seq=n++
 if(phase>=1 && seq%3!==0)continue

 const wave=(u+.026*Math.sin(tick*1.1+f*3))*.98
 const lift=Math.sin(wave*3.14159)
 const left=m<.18,green=m>.78
 const dx=left?-.445:.45
 const bend=(f-.5)*lift
 let x=art.x+art.width*(.454+dx*wave+.04*bend)+px*lift*19
 let y=art.origin-scrollY+art.height*(.91-(left?.1:green?.71:.39+.43*v)*wave-(left?.1:.065)*lift+.069*Math.sin(7*wave+tick*1.2+v*3)*lift+.085*bend)+py*lift*26
 if(phase<1){
 const land=ease(clamp(age/840-.18*m)), release=ease(clamp(phase*1.32-.32*m))
 const spring=Math.sin(release*Math.PI)
 const ax=a.x+a.a*(1-land),ay=a.y+a.b*(1-land)
 x=ax+(x-ax)*release+spring*width*(f-.5)*.27
 y=ay+(y-ay)*release-spring*height*(v-.25)*.42
 const radius=1.63*spacing
 dot(x,y,radius*(1-release)+(.45+v*1.35)*release,release<.12?'#101d3b':green?'#09a68e':'#153eed',clamp(age/280)*(1-.85*release))
 } else if(p<.94) {
 const a1=ease(clamp(p*1.3)),fall=Math.sin(Math.PI*a1)
 x+=(width*(.5+(Math.floor(seq/3)%3-1)*.22)-x)*a1+fall*(v-.5)*width*.23
 y+=a1*height*(.93+f*.26)+fall*(v-.5)*height*.4
 dot(x,y,(.55+v*1.35)*(width<600?.72:1),green?'#18b39d':'#183df2',(.24+.38*f+.28*fall)*(1-ease(clamp((p-.58)/.36)))*(.75+.25*Math.sin(tick*2+u*9)))
 }
 }
 ctx.globalAlpha=1
 wake()
}
function wake(){if(!frame)frame=requestAnimationFrame(render)}
function reveal(){
 intro=false;body.classList.remove('intro');$('main').inert=false;nav.inert=false;$('header').inert=false
}
function skip(){phase=1;start=-5000;reveal();wake()}
function replay(){
 window.scrollTo({top:0,behavior:'instant'});menu(false)
 if(location.hash)history.replaceState(null,"",location.pathname+location.search);if(paused){skip();return}
 intro=true;phase=0;start=performance.now()
 $('main').inert=nav.inert=$('header').inert=true
 $('.bio').style.opacity=''
 body.classList.add('intro');wake()
}
$('#skip').onclick=skip
$('#repeat').onclick=()=>{if(paused)togglePause(false);replay()}
window.addEventListener('pointermove',e=>{tx=e.clientX/width-.5;ty=e.clientY/height-.5},{passive:true})

 window.addEventListener('resize',fit)
 window.addEventListener('wheel',()=>{if(intro)skip()},{passive:true})
 window.addEventListener('scroll',()=>{if(intro&&scrollY>10)skip()},{passive:true})
 document.addEventListener('visibilitychange',wake)
 if(!signature.complete)signature.addEventListener('load',fit,{once:true})
 document.addEventListener('keydown',e=>{if(intro&&e.key==='Escape')skip()})
 fit()
 if(location.hash||paused||document.referrer.startsWith(location.origin+'/'))skip()
 else replay()
 return ()=>{if(paused)skip();wake()}
}
