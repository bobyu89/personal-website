const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const home=$('#home'), research=$('#research'), body=document.body, nav=$('#siteMenu'), dialog=$('#sheet'), books=$$('.book')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const area=body.dataset.section,item=body.dataset.key
let active=1,hand=null,swiped=0,exhibit=0,onPause=()=>{}
let paused=reduced.matches
try{paused=paused||sessionStorage.getItem('quiet')==='yes'}catch{}
function menu(open){
 nav.classList.toggle('open',open); $('#menu').setAttribute('aria-expanded',open)
 $('#menu').setAttribute('aria-label',open?'關閉導覽':'開啟導覽')
 $('#menu img').src=open?'/personal-website/nursing-lab/X.svg':'/personal-website/nursing-lab/Menu.svg'
}
$('#menu').onclick=()=>menu(!nav.classList.contains('open'))
nav.addEventListener('focusout',e=>{if(nav.classList.contains('open')&&e.relatedTarget&&!nav.contains(e.relatedTarget)&&!e.relatedTarget.closest('#menu'))menu(false)})
document.addEventListener('click',e=>{if(!e.target.closest('#menu')&&nav.classList.contains('open')) menu(false)})
function swipe(target,select){
 let start=null
 target.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 target.addEventListener('touchend',e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
  start=null
  if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.5){swiped=performance.now();select(dx<0?1:-1)}
 },{passive:true})
}
function makeElement(tag,text){
 const el=document.createElement(tag)
 el.textContent=text
 return el
}
function nextLink(text,path){
 const a=makeElement('a',text)
 a.href=path.startsWith('#')?directory.target(path)||path:path
 if(/^https?:/.test(path)){a.target='_blank';a.rel='noopener'}
 return a
}
function enter(node,tilt=false){
 if(!paused)node.animate([{opacity:0,transform:'translateY(13px)'+(tilt?' scale(.94)':'')},{opacity:1,transform:'none'}],{duration:490,easing:'cubic-bezier(.16,.78,.25,1)'})
}

function scrollScene(){
 body.classList.toggle('scrolling',scrollY>12)
 $('#progress').style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'
}
function togglePause(v){
 paused=v
 body.classList.toggle('paused',v)
 $('#pause img').src=v?'/personal-website/nursing-lab/Play.svg':'/personal-website/nursing-lab/Pause.svg'
 $('#pause').title=v?'播放動態':'暫停動態'
 $('#pause').setAttribute('aria-label',$('#pause').title)
 onPause()
}
$('#pause').onclick=()=>{togglePause(!paused);try{sessionStorage.setItem('quiet',paused?'yes':'no')}catch{}}
reduced.addEventListener('change',e=>togglePause(e.matches))
window.addEventListener('scroll',scrollScene,{passive:true})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);$('#menu').focus()}
 if(e.key==='Tab'&&e.target===$('#menu')&&nav.classList.contains('open')&&!e.shiftKey){e.preventDefault();nav.querySelector('a').focus()}
})
scrollScene();togglePause(paused)
const courses=$$('.lessons>div>button'),projects=$$('.selector button')
const notes=$('.projectText'),subjects=$$('.projectText h3')
function openSheet(name,plan){
 dialog.classList.toggle('planning',name==='planner')
 $('article').replaceChildren($('#'+name).content.cloneNode(true))
 $('article h2').id='title'
 if(name==='planner')renderPlanner(plan)
 dialog.classList.toggle('caseSheet',name==='examine')
 if(name==='examine')mountCase(exhibit)
 dialog.classList.remove('reading');if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0;$('.close').focus({preventScroll:true})
}
async function copy(text,control){
 let ok=false
 try{await navigator.clipboard.writeText(text);ok=true}
 catch{
 const temp=document.createElement('textarea')
 temp.value=text;temp.style='position:fixed;top:0;left:0;opacity:0'
 ;(dialog.open?dialog:document.body).append(temp);temp.focus({preventScroll:true});temp.select()
 try{ok=document.execCommand('copy')}catch{}
 temp.remove()
 }
 if(control){
  control.textContent=ok?'已複製':'手動複製'
  control.focus({preventScroll:true})
  if(!ok)window.prompt('請複製課綱',text)
  setTimeout(()=>{control.textContent='複製課綱'},2400)
  return
 }
 $('#status').textContent=ok?(text===folioData.mail?'已複製信箱':'已複製主旨與內文'):'請手動選取文字複製'
 if(!ok&&text!==mail)window.prompt('請複製草稿',text)
}

function showPlanner(kind){
 if(kind==='reasoning'){location.href='/personal-website/nursing-lab/teaching/#plan/reasoning/team/90';return}
 if(kind==='contact'&&invitedPlans.has(from)){openSheet('planner',invitedPlans.get(from));return}
 const i=item?directory.classes.indexOf(item):kind==='contact'?directory.lessons.indexOf(from):directory.classes.indexOf(courses.find(b=>b.getAttribute('aria-expanded')==='true')?.dataset.course)
 openSheet('planner',workshop.create(workshop.topics[Math.max(0,i)].id,lastPlan.audience,lastPlan.minutes))
}
if(dialog){
 document.addEventListener('click',e=>{
  const planner=e.target.closest('[data-plan]')
  if(planner){showPlanner(planner.dataset.plan);return}
  const button=e.target.closest('[data-sheet]')
  if(!button||(swiped&&performance.now()-swiped<=320))return
  openSheet(button.dataset.sheet)
 })
$('.close').onclick=()=>dialog.close()
 dialog.addEventListener('scroll',()=>dialog.classList.toggle('reading',dialog.scrollTop>16),{passive:true})
dialog.onclick=e=>{if(e.clientX<dialog.getBoundingClientRect().left&&e.target===dialog)dialog.close()}

 dialog.addEventListener('close',()=>{
  if(dialog.open)return
  if(area==='projects'&&projectCases.route(location.hash)!==-1){
   history.replaceState(null,'','#work/'+projectCases.list[exhibit].key)
   $('.inspect')?.focus({preventScroll:true})
  }
  if(typeof workshop!=='undefined'&&workshop.parse(location.hash))history.replaceState(null,'',planOrigin||location.pathname)
 })
}
const questions=['有了 AI 回饋，如何練習自己的臨床判斷？','從護理師到專科護理師，如何適應新的角色？','導入 AI 後，護理師的工作真的變少了嗎？']
function rotate(i){
 active=(i+3)%3
 books.forEach((book,n)=>book.className='book '+['center','right','left'][(n-active+3)%3])
 $('#read').href=books[active].href
 $('#question').textContent=questions[active]
 $('#phase').textContent=['臨床教育','護理教育','發展中的設計理念'][active]
 books.forEach(b=>b.style.removeProperty('--rise'))
 if(!paused) $('.caption').animate([{opacity:.15,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:360})
}

function researchPage(){
 drawBooks()
$('.prev').onclick=()=>rotate(active-1)
$('.next').onclick=()=>rotate(active+1)
$('.books').addEventListener('click',e=>{
 if(e.detail&&swiped&&performance.now()-swiped<320)e.preventDefault()
})
$('.books').addEventListener('touchstart',e=>{hand=e.touches[0]}, {passive:true})
$('.books').addEventListener('touchend',e=>{
 if(!hand)return
 let dx=e.changedTouches[0].clientX-hand.clientX,dy=e.changedTouches[0].clientY-hand.clientY
 if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.35){rotate(active-Math.sign(dx));swiped=performance.now()}
 hand=null
},{passive:true})

 document.addEventListener('keydown',e=>{
  if(!e.target.closest('#journey')&&$('.collection').getBoundingClientRect().bottom>innerHeight*.4&&['ArrowLeft','ArrowRight'].includes(e.key))rotate(active+(e.key==='ArrowLeft'?-1:1))
 })
 journey.init()
 onPause=journey.layout
 window.addEventListener('resize',journey.layout)
 window.addEventListener('scroll',journey.scroll,{passive:true})
 const visit=()=>{
  const [kind,key]=location.hash.slice(1).split('/')
  const i=directory.topics.indexOf(key)
  if(i<0)return
  if(kind==='journey')journey.visit(i,true)
  else if(kind==='study')location.replace('/personal-website/nursing-lab/research/'+key+'/')
  else if(kind==='research'){rotate(i);window.scrollTo(0,0)}
 }
 window.addEventListener('hashchange',visit)
 const original=location.hash
 visit()
 document.fonts.ready.then(()=>{if(location.hash===original&&original.startsWith('#journey/'))visit()})
}
function teachingPage(){
 if(!item)drawTree(3)
courses.forEach((b,i)=>b.onclick=()=>{
 if(b.getAttribute('aria-expanded')==='true')return
 const shift=b.getBoundingClientRect().top
 courses.forEach((el,j)=>{
 el.setAttribute('aria-expanded',j===i)
 el.nextElementSibling.hidden=j!==i

 })
 if(innerWidth<=740&&b.getBoundingClientRect().top<70)scrollBy({top:b.getBoundingClientRect().top-Math.min(shift,100),behavior:'instant'})
 const key=b.dataset.course
 if(!dialog.open&&!workshop.parse(location.hash))history.replaceState(null,'','#teach/'+key)
 drawTree(directory.classes.indexOf(key));enter($('.tree'),true);enter(b.nextElementSibling);scrollScene()
})

 function visit(){
  const p=workshop.parse(location.hash)
  if(p){openSheet('planner',p);return}
  if(dialog.open)dialog.close()
  const key=location.hash.split('/')[1]
  courses.find(b=>b.dataset.course===key)?.click()
 }
 window.addEventListener('hashchange',visit)
 visit()
}
function choose(i,updateURL=true){
 if(updateURL&&!dialog.open)history.replaceState(null,'','#work/'+projectCases.list[i].key)
 exhibit=i
 $('.discuss').href='/personal-website/nursing-lab/contact/#project/'+directory.projects[i]
 $('#toCasebook').href='/personal-website/nursing-lab/projects/'+directory.projects[i]+'/'
 $('#toCasebook').textContent='讀'+projects[i].textContent+'的設計手記'
 projects.forEach((b,j)=>{
 b.setAttribute('aria-pressed',j===i)
 notes.children[j].hidden=j!==i

 })
 $('.inspect').textContent=projectCases.list[i].button
 $('.artworkButton').setAttribute('aria-label','開啟'+subjects[i].textContent+'預覽')
 drawStructure(i)
 enter(notes);scrollScene()
}

function projectsPage(){
$('.inspect').onclick=()=>showProjectCase(exhibit)
$('.artworkButton').onclick=()=>{if(performance.now()-swiped>340)showProjectCase(exhibit)}
swipe($('.showcase'),step=>choose((exhibit+4+step)%4))
$('.selector').addEventListener('keydown',e=>{
 if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return
 e.preventDefault()
 choose(e.key==='Home'?0:e.key==='End'?3:(exhibit+(e.key==='ArrowLeft'?3:1))%4)
 projects[exhibit].focus({preventScroll:true})
})
$('.inspect').textContent=projectCases.list[0].button
projects.forEach((b,i)=>b.onclick=()=>{if(i!==exhibit)choose(i)})
const focusArt=$('.artworkButton')
focusArt.addEventListener('pointermove',e=>{
 if(paused||e.pointerType==='touch')return
 const b=focusArt.getBoundingClientRect()
 focusArt.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*20+'deg')
 focusArt.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*15+'deg')
})

 function visit(){
  const i=projectCases.route(location.hash)
  if(i!==-1){showProjectCase(i);return}
  if(dialog.open)dialog.close()
  choose(Math.max(0,directory.projects.indexOf(location.hash.split('/')[1])),false)
 }
 drawStructure(0)
 window.addEventListener('hashchange',visit)
 visit()
}
if(home){
 onPause=setupOpening()
 window.addEventListener('hashchange',()=>{const dest=directory.target(location.hash);if(dest)location.replace(dest)})
}else if(research)researchPage()
else if(area==='teaching')teachingPage()
else if(area==='projects'&&!item)projectsPage()
else if(area==='contact')contactPage()
