const pilotFocus=[0,0,0,0]
function showProjectCase(i){
 const hash='#case/'+projectCases.list[i].key
 if(location.hash!==hash)history.replaceState(null,'',hash)
 if(i!==exhibit)choose(i,false)
 if(!dialog.open||!dialog.classList.contains('caseSheet')){
  document.getElementById('work').scrollIntoView({behavior:'instant'})
 }
 openSheet('examine')
}
function toggleChoice(buttons,selected){
 buttons.forEach((el,j)=>el.setAttribute('aria-pressed',selected===j))
}
function mountCase(i){
 const data=projectCases.list[i], [title,detail,,label,path]=folioData.notes[i]
 $('.caseHead small').textContent=data.tag
 $('#title').textContent=data.title
 $('.demoKicker').textContent=data.intro
 $('.caseDemo h3').textContent=data.name
 $('.interaction').append($('#demo-'+data.key).content.cloneNode(true))
 $('.caseDisclaimer').textContent=[
  '自編教學情境。遊戲原型畫面可在上方展開查看。',
  '人員與條件均為虛構，實際調度由單位主管確認。',
  '原句與頁碼均為虛構，僅用來示範文獻查核。',
  '只在本次練習保留勾選狀態，不需輸入個案資料。'
 ][i]
 $('.caseBrief h3').textContent=title
 $('.caseText').textContent=detail
 const choices=data.pilots.map(([name],j)=>{
  const b=makeElement('button',name)
  b.onclick=()=>{pilotFocus[i]=j;reflect(j);enter($('.pilotNote'))}
  $('.pilotChoices').append(b)
  return b
 })
 function reflect(j){
  const p=projectCases.proposal(i,j)
  toggleChoice(choices,j)
  $('.pilotNote').textContent=data.pilots[j][1]
  $('.caseInvite').href='/personal-website/nursing-lab/contact/#project/'+p.key+'/'+j
  $('.caseInvite').textContent='討論'+data.pilots[j][0]
 }
 reflect(pilotFocus[i])
 $('.caseLinks').append(notes.children[i].querySelector('a').cloneNode(true),nextLink(label,i===0?'#journey/reasoning':i===1?'#journey/zbnt':path))
 const switches=$$('.switchCases button')
 toggleChoice(switches,i)
 switches.forEach((el,j)=>el.onclick=()=>{if(i!==j)showProjectCase(j)})
 ;[traceReasoning,coverShift,traceQuote,tryHandoff][i]()
 enter($('.caseDemo'))
}
function traceReasoning(){
 let shot=0
 function advance(step){
  shot=(shot+step+4)%4
  $('.folioSlide img').style.transform='translateX('+(-25*shot)+'%)'
  $('.slideCtrl span').textContent='場景 '+(shot+1)+' / 4'
  $('.folioSlide img').alt='霧港公會原型，第 '+(shot+1)+' 幕'
 }
 $$('.slideCtrl button').forEach((b,i)=>b.onclick=()=>advance(i?1:-1))
 swipe($('.folioSlide'),advance)
 advance(0)
 const asks=$$('.questChoices button'),reply=$('.questReply')
 asks.forEach((b,i)=>{
  b.setAttribute('aria-pressed','false')
  b.onclick=()=>{
   toggleChoice(asks,i)
   const quote=i?'「我很想吃，但吃幾口就覺得飽了。」':'「也不是，我還是會餓。」'
   const options=i?['個案表示吃幾口就飽了。','個案沒有食慾。']:['個案沒有食慾。','個案說仍會餓，吃不下的原因待釐清。']
   const response=makeElement('div','')
   response.className='demoResult'
   const decision=options.map((line,j)=>{
    const el=makeElement('button',line)
    el.setAttribute('aria-pressed','false')
    el.onclick=()=>{
     toggleChoice(decision,j)
     const supported=i!==j
     response.textContent=supported?'這句能對回個案的原話。換另一種問法，看看你還能聽到什麼。':'「吃不下」和「沒有食慾」意思不同。回到剛才的回答，試著只記錄個案說過的事。'
     response.classList.toggle('recheck',!supported)
     enter(response)
    }
    return el
   })
   reply.replaceChildren(makeElement('p',quote),makeElement('strong','你會怎麼記下這條線索？'),...decision,response)
   enter(reply)
  }
 })
}
function coverShift(){
 const controls=$$('.rosterChoices button')
 function update(i){
  toggleChoice(controls,i)
  const pool=projectCases.roster(i===1)
  $('.rosterTable').replaceChildren(...pool.map(person=>{
   const row=makeElement('div','')
   row.classList.toggle('possible',person.possible)
   row.append(makeElement('b',person.name),makeElement('span',person.possible?'待確認':'排除'),makeElement('p',person.reason))
   return row
  }))
  const output=$('.demoResult')
  output.classList.toggle('recheck',!pool.some(p=>p.possible))
  output.textContent=i?'目前沒有合適人選。保留缺口交由主管處理，系統不會放寬條件自動排班。':'目前可聯絡同事 B。收到回覆並由主管確認前，這一班仍然缺人。'
 }
 controls.forEach((b,i)=>b.onclick=()=>{update(i);enter($('.rosterTable'))})
 update(0)
}
function traceQuote(){
 $('#enlarge').onclick=()=>{
  const zoom=$('.zoomNote').classList.toggle('zoom')
  $('#enlarge').textContent=zoom?'回到全圖':'放大筆記'
  $('.zoomNote').scrollTop=0;$('.zoomNote').scrollLeft=zoom?74:0
 }
 const choices=$$('.claimChoices button')
 choices.forEach((b,i)=>{
  b.setAttribute('aria-pressed','false')
  b.onclick=()=>{
   toggleChoice(choices,i)
   const quote=$('.citation p')
   quote.replaceChildren('「受訪的護理師表示，使用清單後',makeElement('mark','交班更順暢'),'。」')
   const note=$('.claimResult')
   note.classList.toggle('recheck',!i)
   note.replaceChildren(makeElement('b',i?'這句有原文依據':'還缺一項證據'),makeElement('p',i?'保留「受訪者覺得」，讀者就知道這是使用感受。把原句和頁碼留在旁邊，寫作時可以再查一次。':'原文談的是感受。要寫「縮短了時間」，還需要找到交班的計時資料。'))
   enter(note)
  }
 })
}
function tryHandoff(){
 const panel=$('.handoffList'),call=$('.interrupted'),pause=$('.interrupt'),reset=$('.resetList')
 const checks=projectCases.labels.map((name,i)=>{
  const row=makeElement('label','')
  const input=document.createElement('input')
  input.type='checkbox'
  input.onchange=()=>update(false)
  row.append(input,makeElement('b','ISBAR'[i]),makeElement('span',name))
  $('.checkRows').append(row)
  return input
 })
 function update(resume){
  const {count,next}=projectCases.handoff(checks.map(c=>c.checked))
  $('.resumeStatus').textContent=count===5?'五項都已確認。可以重新練習。':(resume?'回到交班。':'')+'已勾選 '+count+' / 5　接著確認「'+projectCases.labels[next]+'」'
  checks.forEach((c,i)=>c.parentElement.classList.toggle('nextRow',i===next))
  reset.disabled=count===0
  pause.disabled=count===5
  if(resume&&next>=0)checks[next].focus()
 }
 pause.onclick=()=>{
  panel.hidden=true;call.hidden=false
  $('.resume').focus();enter(call)
 }
 $('.resume').onclick=()=>{
  panel.hidden=false;call.hidden=true
  update(true);enter(panel)
 }
 reset.onclick=()=>{checks.forEach(c=>c.checked=false);update(false);checks[0].focus()}
 update(false)
}
