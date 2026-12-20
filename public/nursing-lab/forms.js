// Each section uses the same ink, expressed as lines or regularly spaced points.
function dotInk(g,x,y,r,c,a){
 g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()
}
function drawBooks(){
 document.querySelectorAll('.etch').forEach((el,n)=>{
 n=directory.topics.indexOf(el.closest('[data-sheet]').dataset.sheet)
 const g=el.getContext('2d'),pi=Math.PI, pale=n===1
 const ink=pale?'#1946d4':'#f3fdff',mint=pale?'#06978e':'#93ffeb'
 for(let j=0;j<65;j++){
  const t=j/64
  g.beginPath()
  for(let k=0;k<=300;k++){
   const s=k/300
   let x=s*620,y=270+112*Math.sin(s*6.6+t*3)+172*t-144*s
   if(n===1){y=445-340*s+103*Math.sin(5.9*s+1.8*t)+164*t-135*t*s}
   if(n===2){y=125+282*t+110*Math.cos(5*s-t*3)-75*Math.sin(2*s)}
   if(k===0)g.moveTo(x,y);else g.lineTo(x,y)
  }
  g.globalAlpha=.42+.35*Math.sin(t*pi);g.strokeStyle=j>43?mint:ink
  g.lineWidth=j%5===0?2:1.3;g.setLineDash(j%4===0?[2,6]:[]);g.stroke()
 }
 })
}
function drawTree(index){
 const el=document.querySelector('.tree'),g=el.getContext('2d'),pi=Math.PI
 g.clearRect(0,0,1020,900)
 let seed=7859+index*781
 const rnd=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 const blue='#103bd1',jade='#00a791'
 // A fan of branching paths joins the spine of a geometric open book.
 for(let j=0;j<117;j++){
  const side=j%2?1:-1
  const u=rnd(),v=rnd(), a=(u-.5)*pi*.85, rad=.55+.43*Math.sqrt(v)
  const endX=508+420*rad*Math.sin(a),endY=379-285*rad*Math.cos(a)+90*(rad-.78)+(rnd()-.5)*126
  const x1=498+side*45*rnd(), y1=444+95*rnd(), x2=502+.34*(endX-502)+70*(rnd()-.5), y2=endY+30+175*rnd()
  const color=(a>.12&&rnd()>.45)||rnd()>.9?jade:blue
  g.globalAlpha=.18+rnd()*.21;g.strokeStyle=color;g.lineWidth=.5+rnd()*1.1;g.beginPath();g.moveTo(510+(rnd()-.5)*43,770)
  g.bezierCurveTo(x1,y1,x2,y2,endX,endY);g.stroke()
  for(let l=0;l<5;l++){
   const px=endX+(rnd()-.5)*133,py=endY+(rnd()-.6)*113
   g.lineWidth=.65;g.globalAlpha=.3;g.beginPath();g.moveTo(endX,endY);g.quadraticCurveTo((px+endX)/2,endY-6,px,py);g.stroke()
   for(let k=0;k<18;k++){
    const angle=rnd()*pi*2,dist=Math.pow(rnd(),1.42)*64
    const xx=px+Math.cos(angle)*dist,yy=py+Math.sin(angle)*dist*.71
    const tint=(xx+54*Math.sin(yy*.03)+rnd()*190>792)?jade:color
    dotInk(g,xx,yy,.9+2.5*rnd(),tint,.29+.66*rnd())
   }
  }
 }
 for(let j=0;j<2;j++)for(let k=0;k<42;k++){
  const sign=j?1:-1,t=k/42
  g.lineWidth=1.25;g.strokeStyle=t<.72?blue:jade;g.globalAlpha=.32
  g.beginPath();g.moveTo(510,780+24*t);g.bezierCurveTo(510+sign*112,552+185*t,510+sign*313,664+114*t,510+sign*(363+110*t),641+147*t);g.stroke()
  for(let b=0;b<80;b++){
   const s=b/80,q=1-s
   const xx=510+sign*(336*s*q*q+939*s*s*q+s*s*s*(363+110*t))
   const yy=(780+24*t)*q*q*q+3*s*q*q*(552+185*t)+3*s*s*q*(664+114*t)+s*s*s*(641+147*t)
   if(k%2===0)dotInk(g,xx,yy,1.45,blue,.53)
  }
 }
}
// Project imagery is sampled from ruled surfaces, so points can travel between designs.
const symbols=[]
function sculpture(which){
 if(symbols[which])return symbols[which]
 let data=[],seed=7537
 const rnd=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 const pi=Math.PI,cos=Math.cos,sin=Math.sin
 function panel(n,m,fn,tone=0,weight=1){
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
   let u=i/n,v=j/m
   let [x,y,z=0]=fn(u,v)
   let edge=i===0||j===0||i===n||j===m
   data.push([x,y,z,(edge?2.3:1.37+rnd()*.65)*weight,edge?.92:.28+.53*(.5+.5*sin(u*4.6+v*2.7)),tone])
  }
 }
 function stroke(x,y,X,Y,w,tone=0){
  const dx=X-x,dy=Y-y,len=Math.hypot(dx,dy)
  panel(Math.ceil(len/4.8),Math.max(1,Math.round(w/5)),(u,v)=>[x+dx*u+w*(v-.5)*dy/len,y+dy*u-w*(v-.5)*dx/len],tone)
 }
 function arc(x,y,r,R,sw,start=0,end=2*pi){
  panel(220,sw,(u,v)=>[x+cos(start+(end-start)*u)*(r+v*(R-r)),y+sin(start+(end-start)*u)*(r+v*(R-r)),sin(u*19)*9])
 }
 if(which===0){
  // Sails, a thin spar and a wake for the harbour case game.
  panel(57,75,(u,v)=>[468-(1-v)*u*(355-145*v)-88*sin(pi*u)*(1-v),557-460*v+u*74*(1-v)-60*sin(pi*u)*sin(pi*v),100*sin(pi*u)],0)
  panel(49,64,(u,v)=>[494+310*u*(1-v)+74*sin(pi*v)*(1-v),559-355*v+60*u*(1-v)-140*sin(pi*u)*(1-v),75*sin(pi*u)],1)
  stroke(477,90,477,640,7)
  panel(27,14,(u,v)=>[480+u*158,89+35*u+76*v*(1-u)-9*sin(u*pi*2)],1)
  panel(114,19,(u,v)=>[127+700*u+v*(129-283*u),619+35*sin(u*pi)+v*(99-34*sin(u*pi))-24*u,40*sin(u*pi)])
  for(let k=0;k<4;k++)panel(133,5,(u,v)=>[73+820*u,727+24*k+(15+v*10)*sin(u*16+.43*k)+v*9],k%2,.75)
 }else if(which===1){
  arc(478,449,270,331,15)
  for(let k=0;k<60;k++){
   let theta=k*pi/30,d=k%5?234:205
   stroke(478+cos(theta)*d,449+sin(theta)*d,478+cos(theta)*254,449+sin(theta)*254,k%5?2:9,k%5?0:1)
  }
  stroke(478,449,478,258,26);stroke(478,449,661,542,25,1)
  arc(478,449,2,31,7)
  panel(150,27,(u,v)=>[475+(340+40*v)*cos(.65*pi+u*pi*.92),448+(340+40*v)*sin(.65*pi+u*pi*.92),22*sin(u*11)],1)
 }else if(which===2){
  for(let k=2;k>=0;k--){
   const y=177+k*144
   panel(100,49,(u,v)=>[72+516*u+290*v,y+208*v-115*u+sin(u*pi)*45*sin(v*pi),80*sin(pi*u)],k===1?1:0)
   panel(92,5,(u,v)=>[362+516*u,y+208-115*u+v*29],k===1?1:0)
   panel(60,5,(u,v)=>[72+290*u,y+208*u+v*29],k===1?1:0)
   if(!k)for(let j=0;j<4;j++)stroke(237+j*48,210+j*34,575+j*48-70*(j%2),135+j*34+16*(j%2),8,1)
  }
 }else{
  panel(86,114,(u,v)=>[232+482*u+18*sin(pi*v),174+586*v-45*u+28*sin(pi*u),50*sin(pi*v)],0,.71)
  stroke(370,156,583,135,69,1);arc(474,99,32,48,4,pi,2*pi)
  for(let k=0;k<5;k++){
   let y=260+k*103
   stroke(317,y+15,339,y+36,12,1);stroke(336,y+38,384,y-29,12,1)
   stroke(420,y,660-k%2*56,y-21,12)
   stroke(420,y+28,592,y+12,5)
  }
 }
 for(let i=0;i<600;i++){
  let t=rnd()*2*pi,r=320+98*rnd()
  data.push([480+r*cos(t),430+r*.93*sin(t),0,.55+1.5*rnd(),.16+.36*rnd(),rnd()>.8?1:0])
 }
 return symbols[which]=data
}
let picture=null, drawing=0
function drawStructure(index){
 const c=document.querySelector('.lattice'),g=c.getContext('2d'),next=sculpture(index)
 const prev=picture,begin=performance.now()
 cancelAnimationFrame(drawing)
 function paint(now){
  const progress=!prev||paused||reduced.matches?1:Math.min(1,(now-begin)/810)
  const r=progress*progress*(3-2*progress),fly=Math.sin(r*Math.PI)
  g.clearRect(0,0,960,900)
  const count=r===1?next.length:Math.max(next.length,prev.length)
  for(let k=0;k<count;k++){
   let [x,y,z,size,alpha,tone]=next[k%next.length]
   if(r!==1){
    const a=prev[k%prev.length]
    x=a[0]*(1-r)+x*r+fly*(72*Math.sin(k*3.1)+z*.5)
    y=a[1]*(1-r)+y*r+fly*(98*Math.cos(k*.44)-50)
    if(k>=prev.length)alpha*=r
    if(k>=next.length)alpha*=1-r
   }
   dotInk(g,x,y,size+.32,tone?'#009b96':'#103bca',alpha*(1-fly*.68))
  }
  if(progress<1)drawing=requestAnimationFrame(paint)
 }
 picture=next
 paint(begin)
}
