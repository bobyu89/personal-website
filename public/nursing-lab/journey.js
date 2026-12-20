// The story is part of Research. Normal document scrolling controls its three scenes.
const journey=(()=>{
 const region=document.querySelector('#journey')
 const stage=region.querySelector('.storyFrame')
 const grid=region.querySelector('.storyGrid')
 const buttons=Array.from(region.querySelectorAll('.storyNav button'))
 const canvas=region.querySelector('canvas'),g=canvas.getContext('2d')
 const topics=researchStory.scenes
 let hashTimer=0
 let index=-1,compact=false,shapes=null,artFrame=0,origin=null,shown=null,inView=false
 function drawInk(from,to,t){
  g.setTransform(2,0,0,2,540,470)
  g.clearRect(-270,-235,540,470)
  const k=t*t*(3-2*t),spread=4*k*(1-k)
  for(let i=0;i<to.length;i++){
   const a=from[i],b=to[i],m=(i*173%293)/293
   const x=a[0]+(b[0]-a[0])*k+spread*32*Math.sin(i*38.61)
   const y=a[1]+(b[1]-a[1])*k+spread*46*Math.cos(i*7.9)
   const depth=a[2]+(b[2]-a[2])*k,weight=a[4]+(b[4]-a[4])*k
   const green=(m<k?b:a)[3]
   const radius=(.75+m*1.1+depth*.31)*weight
   const shade=green?depth>.1?'#00867c':'#19b9a2':depth>.1?'#1234ad':'#3268eb'
   dotInk(g,x,y,radius,shade,Math.min(.99,(.62+depth*.29)*(.95-.38*spread)))
  }
  g.globalAlpha=1
 }
 function redraw(){
  if(!inView)return
  if(!shapes)shapes=[0,1,2].map(i=>researchStory.shape(i,5000))
  cancelAnimationFrame(artFrame)
  const goal=shapes[index]
  origin=shown||goal
  shown=goal
  if(paused||goal===origin){drawInk(goal,goal,1);return}
  const start=performance.now()
  const paint=now=>{
   const t=paused||!inView?1:Math.min(1,Math.max(0,(now-start)/820))
   drawInk(origin,goal,t)
   if(t<1)artFrame=requestAnimationFrame(paint)
  }
  artFrame=requestAnimationFrame(paint)
 }
 function select(i){
  if(index===i)return
  index=i
  const data=topics[i]
  buttons.forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
  $$('#storyCopy h3 span').forEach((el,j)=>el.textContent=data.title[j])
  $('#sceneNote').textContent=data.note
  $('.storyStudy strong').textContent=data.stage
  $('.storyStudy p').textContent=data.body
  $('#storyRead').textContent=data.action
  $('#storyRead').href='/personal-website/nursing-lab/research/'+data.key+'/#exercise'
  region.style.setProperty('--selected',i)
  if(!paused&&inView)enter($('#storyCopy'))
  redraw()
 }
 function syncHash(){
  if(researchStory.route(location.hash)===-1||!inView)return
  const rect=region.getBoundingClientRect()
  if(rect.top>innerHeight*.32||rect.bottom<innerHeight*.55)return
  const key='#journey/'+topics[index].key
  if(location.hash!==key)history.replaceState(null,'',key)
 }
 function scroll(){
  const rect=region.getBoundingClientRect()
  const extent=rect.height-stage.offsetHeight
  if(rect.bottom<-50||rect.top>innerHeight+50){inView=false;return}
  clearTimeout(hashTimer)
  if(researchStory.route(location.hash)!==-1)hashTimer=setTimeout(syncHash,180)
  const first=!inView
  inView=true
  const target=compact||extent<5?Math.max(0,index):researchStory.chapter(-rect.top,extent)
  if(target!==index)select(target)
  else if(first)redraw()
 }
 function layout(){
  const target=region.getBoundingClientRect(),before=compact
  const style=getComputedStyle(stage)
  const padding=parseFloat(style.paddingTop)+parseFloat(style.paddingBottom)
  compact=paused||innerHeight<585||grid.offsetHeight+padding+(compact?50:0)>innerHeight+1
  region.classList.toggle('compact',compact)
  if(before!==compact&&target.top<=0&&target.bottom>innerHeight*.6)jump(Math.max(index,0),true)
  scroll()
 }
 function jump(i,instant=false){
  const start=region.getBoundingClientRect().top+scrollY
  const distance=region.offsetHeight-stage.offsetHeight
  const y=start+(compact?0:distance*i/2)
  if(compact||instant)select(i)
  window.scrollTo({top:y,behavior:paused||instant?'instant':'smooth'})
  if(compact||instant)scroll()
 }
 function visit(i,instant){
  stage.focus({preventScroll:true})
  jump(i,instant)
 }
 function init(){
  select(0)
  buttons.forEach((button,i)=>{
   button.onclick=()=>{
    history.replaceState(null,'','#journey/'+topics[i].key)
    jump(i)
   }
  })
  stage.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
   e.preventDefault();e.stopPropagation()
   const next=e.key==='Home'?0:e.key==='End'?2:((buttons.indexOf(e.target)<0?index:buttons.indexOf(e.target))+(e.key==='ArrowLeft'?2:1))%3
   buttons[next].focus({preventScroll:true})
   buttons[next].click()
  })
  new ResizeObserver(layout).observe(grid)
  layout()
 }
 return {init,visit,scroll,layout}
})()
