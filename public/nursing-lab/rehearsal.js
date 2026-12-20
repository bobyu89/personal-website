;(()=>{
 const lab=$('#rehearsal'),task=classroom.lessons[item],options=$$('.decide button')
 const clue=$('#extraClue'),advice=$('#advice'),advance=$('#advance'),result=$('#result')
 const prompt=$('#prompt'),retry=$('#retry'),manual=$('#manualRecord'),status=$('#recordStatus')
 let stage=0,picks=[null,null],version=0
 function clearCopy(){version++;manual.hidden=true;manual.value='';status.textContent=''}
 function scrollToFit(el){
  const box=el.getBoundingClientRect()
  if(box.top<90||box.bottom>innerHeight-16)el.scrollIntoView({block:'nearest',behavior:paused?'instant':'smooth'})
 }
 function show(n){
  stage=n
  clearCopy()
  clue.hidden=!n
  if(n)enter(clue)
  $('#round').textContent=n?'第二輪':'第一輪'
  prompt.textContent=n?task.next:task.prompt
  options.forEach((button,i)=>{
   button.textContent=(n?task.revisions:task.choices)[i][0]
   button.setAttribute('aria-pressed',false)
  })
  advice.replaceChildren()
  advance.hidden=retry.hidden=result.hidden=true
  advance.textContent=n?'複製練習紀錄':'看下一條線索'
  lab.dataset.stage=n
  prompt.focus({preventScroll:true})
  const target=n?clue:lab
  if(innerWidth<=850||lab.getBoundingClientRect().top<75)target.scrollIntoView({block:'start',behavior:paused?'instant':'smooth'})
  enter($('.decide'))
 }
 function choose(i){
  clearCopy()
  picks[stage]=i
  options.forEach((button,j)=>button.setAttribute('aria-pressed',i===j))
  const note=(stage?task.revisions:task.choices)[i][1]
  advice.replaceChildren(makeElement('b',stage?(i===task.best?'這次的依據':'再核對一次'):'Bob 的回饋'),makeElement('p',note))
  result.hidden=!stage
  if(stage){
   $('#result p').textContent=task.final
   lab.dataset.stage=2
  }
  retry.hidden=advance.hidden=false
  enter(advice)
  scrollToFit($('.labActions').getBoundingClientRect().bottom-advice.getBoundingClientRect().top>innerHeight*.68?advice:$('.labActions'))
 }
 options.forEach((button,i)=>button.onclick=()=>choose(i))
 retry.onclick=()=>{picks=[null,null];show(0)}
 advance.onclick=async()=>{
  if(!stage){show(1);return}
  const record=classroom.report(item,...picks),when=version
  if(!record)return
  try{
   await navigator.clipboard.writeText(record)
   if(version===when){manual.hidden=true;status.textContent='已複製兩輪選擇、回饋和參考成品。';scrollToFit(status)}
  }catch{
   if(version!==when)return
   manual.hidden=false;manual.value=record;manual.focus();manual.select()
   status.textContent='請手動複製下方的練習紀錄。'
  }
 }
})()
