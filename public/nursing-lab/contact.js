let from=''
function contactPage(){
 const topics=$$('.topics button'),field=$('#message')
 let topic=0
 const links=['#contact/teach','#contact/research','#contact/develop']
 function showOffer(i,{researchTopic,lesson,proposal,pilot,course}){
  let [heading,line,take]=edition.offers[i]
  if(researchTopic){
   const ideas={
    reasoning:['帶一段學員改變想法的對話','用自編的問診情境，請兩位帶教者分別標出關鍵線索。哪些判斷看法一致，哪些需要多追問一句？'],
    transition:['從新人猶豫的那一刻談起','請描述團隊如何安排新人帶教，以及哪些責任最常需要確認。先從培訓情境釐清問題，再討論量表與訪談的分工。'],
    zbnt:['誰省了時間，誰多了工作？','選一個導入前後都能重演的任務，讓本班和接班者各記一次操作，看看增加的核對工作落在哪裡。']
   }
   ;[heading,line]=ideas[researchTopic.key]
  }
  if(proposal){
   heading='課前怎麼準備'
   line=proposal.prep
   take='預計完成'+proposal.outcome+'。可依現場設備與經驗調整練習。'
  }else if(lesson){
   heading='這堂課怎麼進行'
   line=edition.classes[course].intro
   take=lesson.takeaway
  }
  if(pilot){
   heading='第一輪先看「'+projectCases.list[pilot.index].pilots[pilot.goal][0]+'」'
   line=pilot.hint+'先用一組虛構情境，重演現在的做法。'
  }
  $('.bring h3').textContent=heading
  $('.bring p').textContent=line
  $('.bring p+p').textContent=take
 }
const drafts=new Map(), mail=folioData.mail
const sources=['','','']
function draft(){
 const invitation=topic===0&&invitedPlans.get(from)
 const result=folioData.contactText(topic,from,field.value,invitation)
 $('#compose').href=result.href
 $('#status').textContent=''
 return '主旨：'+result.subject+'\n\n'+result.body
}
function setTopic(i,source=''){
 drafts.set(topic+'|'+from,field.value);topic=i;from=source;sources[i]=from
 const offer=folioData.services[i]
 field.value=drafts.get(topic+'|'+from)||'';field.placeholder=offer.hint
 topics.forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
 const course=i===0?directory.lessons.indexOf(from):-1
 const lesson=folioData.lessons[course]
 const proposal=i===0&&invitedPlans.get(from)
 const pilot=i===2?projectCases.find(from):null
 const researchTopic=i===1?researchStory.scenes.find(x=>directory.studies[directory.topics.indexOf(x.key)]===from):null
 showOffer(i,{researchTopic,lesson,proposal,pilot,course})
 if(proposal)field.placeholder='預計日期、地點、人數或其他期待？'
 $('.planText').hidden=i!==0
 $('.planText').textContent=proposal?'調整課綱':'規劃一堂課'
 $('.brief p').textContent=proposal?'這堂課預計完成'+proposal.outcome+'。建議流程會一併帶入邀請信。':lesson?lesson.plan+'學員能帶走'+lesson.takeaway:offer.text
 if(researchTopic){$('.brief p').textContent=researchTopic.offer;field.placeholder='你觀察到哪個問題？希望一起在什麼場域研究？'}
 if(pilot){$('.brief p').textContent=pilot.offer;field.placeholder=pilot.hint}
 $('.offer p').textContent=offer.title
 $$('.exampleLink').forEach(link=>{
  link.hidden=false
  link.textContent=lesson?'回到課程介紹':offer.sample
  link.href=lesson?'/personal-website/nursing-lab/teaching/'+folioData.paths.teach[course]+'/':directory.target(offer.link)
  if(proposal){link.textContent='查看課堂練習';link.href='/personal-website/nursing-lab/teaching/'+directory.classes[workshop.topics.findIndex(t=>t.id===proposal.id)]+'/'}
  if(pilot){link.textContent='回到專案試用';link.href='/personal-website/nursing-lab/projects/#case/'+pilot.key}
  if(researchTopic){link.textContent='回到研究專題';link.href='/personal-website/nursing-lab/research/'+researchTopic.key+'/'}
 })
 $('#clearFrom').hidden=!from
 $('.brief strong').textContent=proposal?proposal.title:from?'想討論的主題　'+from:''
 if(proposal)$('.brief strong').append(makeElement('span',proposal.group+'　／　'+proposal.minutes+' 分鐘'+proposal.format))
 draft()
}
$('#clearFrom').onclick=()=>{
 const typed=field.value
 links[topic]='#contact/'+folioData.paths.contact[topic]
 history.replaceState(null,'',links[topic])
 setTopic(topic)
 if(typed){field.value=typed;draft()}
 field.focus({preventScroll:true});scrollScene()
}
topics.forEach((b,i)=>b.onclick=()=>{
 if(i===topic)return
 setTopic(i,sources[i])
 history.replaceState(null,'',links[i])
 enter($('.offer'));enter($('.brief'));scrollScene()
})
field.addEventListener('input',draft)
$('#copy').onclick=()=>copy(draft())
$('#address').onclick=()=>copy(mail)

 function routeContact(){
  const hash=location.hash, [kind,key,goal]=hash.slice(1).split('/')
  const plan=workshop.parse(hash.replace('#invite/','#plan/'))
  if(plan&&kind==='invite'){
   invitedPlans.set(plan.headline,plan)
   setTopic(0,plan.headline)
   return
  }
  const k=directory.classes.indexOf(key)
  if(kind==='lesson'&&k>=0){setTopic(0,directory.lessons[k]);return}
  const r=directory.topics.indexOf(key)
  if(kind==='study'&&r>=0){setTopic(1,directory.studies[r]);return}
  const n=directory.projects.indexOf(key)
  if(kind==='project'&&n>=0){
   setTopic(2,goal==='1'||goal==='0'?projectCases.proposal(n,Number(goal)).subject:projectCases.list[n].title)
   return
  }
  setTopic(Math.max(0,folioData.paths.contact.indexOf(key)))
 }
 function restoreTopic(){
  routeContact()
  if(location.hash)links[topic]=location.hash
 }
 restoreTopic()
 window.addEventListener('hashchange',restoreTopic)
 document.addEventListener('click',event=>{
  const invite=event.target.closest('.planInvite')
  if(!invite)return
  event.preventDefault()
  const notes=field.value
  invitedPlans.set(lastPlan.headline,lastPlan)
  links[0]=invite.hash
  history.replaceState(null,'',invite.href)
  dialog.close()
  setTopic(0,lastPlan.headline)
  if(notes){field.value=notes;draft()}
 })
}
