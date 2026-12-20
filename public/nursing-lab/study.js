const discussion=(()=>{
 const examples={
  reasoning:[
   ['「我其實還是會餓。」','先前把「吃不下」解讀成「沒有胃口」，現在還能這樣寫嗎？下一句可以問「那你通常在什麼時候不想繼續吃了？」'],
   ['「有時才吃幾口就覺得很飽。」','這句話多了「幾口」和「飽」兩個線索。試著用個案自己的話改寫摘要，再指出你仍想釐清的一件事。']
  ],
  transition:[
   ['「我可以先說我的想法，再請你聽聽哪裡需要補充嗎？」','把需要的協助說清楚。這次想請對方幫你核對線索、聽推論，還是釐清接下來由誰負責？'],
   ['「我想先聽你怎麼想。剛才哪一條線索讓你改變看法？」','先讓新人說完。聽完理由後，再問他需要的是更多資訊，還是有人一起確認下一步的分工。'],
   ['「我們來對一下，這件事接下來由誰確認，確認後回覆誰？」','試著從交班雙方各說一次。如果兩人指向不同的負責人，先把這個落差記下來，留給團隊討論。']
  ]
 }
 function estimate(saved,review,handoff,count){
  const gain=saved-review,net=gain-handoff
  const diff=n=>n===0?'工時不變':(n>0?'省下 ':'多花 ')+Math.abs(n)+' 分鐘'
  const outcome=net<0?'核對和接班多花的時間，已超過起草省下的時間。':
   handoff>0?'接班者仍多了一道工作，哪一項核對可以在原畫面完成？':'接下來，看看這個改動有沒有增加切換畫面或中斷工作的次數。'
  return {net,total:net*count,gain,headline:'一班 '+count+' 份，團隊'+diff(net*count),
   body:'每份紀錄，本班'+diff(gain)+'，接班者'+diff(-handoff)+'。'+outcome}
 }
 return {examples,estimate}
})()
if(typeof module!=='undefined')module.exports=discussion
else {
 drawBooks()
 const panel=$('#exercise'),reply=$('.reply'),choices=$$('.noteButtons [aria-pressed]'),manual=$('#manual')
 let printable='',revision=0
 function show(title,note,selection){
  revision++
  $('#copied').textContent='';manual.hidden=true;manual.value=''
  $('.reply b').textContent=title;$('.reply p').textContent=note
  printable=['Bob 的護理研究室　／　'+directory.studies[directory.topics.indexOf(item)],$('h1').innerText.replaceAll('\n',''),
   panel.querySelector('blockquote')?.textContent,selection,title,note,$('.exports span').textContent,location.origin+location.pathname].filter(Boolean).join('\n\n')
 }
 if(item==='zbnt'){
  const sliders=$$('.balance input'),units=[' 分鐘',' 分鐘',' 分鐘',' 份']
  function update(){
   const values=sliders.map((el,i)=>{
    el.previousElementSibling.textContent=el.value+units[i]
    el.setAttribute('aria-valuetext',el.value+units[i])
    return Number(el.value)
   })
   const [save,review,handoff,count]=values
   const model=discussion.estimate(...values)
   const base=Math.max(save,review+handoff,1)
   $$('.ledger u').forEach((e,i)=>e.style.width=([save,review,handoff][i]/base*100)+'%')
   $$('.ledger b').forEach((e,i)=>e.textContent=(i?review+handoff:save)+' 分')
   reply.classList.toggle('cost',model.net<0)
   show(model.headline,model.body,'假設每班 '+count+' 份，每份起草省下 '+save+' 分鐘，額外核對與修正 '+review+' 分鐘，接班者多花 '+handoff+' 分鐘。\n'+workflowBalance(save,review,handoff)+'（每份）。')
  }
  sliders.forEach(el=>el.oninput=update)
  $('.caseSwitch').onclick=()=>{sliders[2].value=4;update()}
  $('.resetTime').onclick=()=>{sliders.forEach(el=>el.value=el.defaultValue);update()}
  update()
 }else{
  function select(i){
   choices.forEach((button,j)=>button.setAttribute('aria-pressed',i===j))
   show(...discussion.examples[item][i],choices[i].textContent)
  }
  choices.forEach((button,i)=>button.onclick=()=>{select(i);enter(reply)})
  select(0)
 }
 $('#clip').onclick=async()=>{
  const current=revision
  try{
   await navigator.clipboard.writeText(printable)
   if(current===revision){manual.hidden=true;$('#copied').textContent='已複製這次的情境、回應與專題連結。'}
  }catch{
   if(current!==revision)return
   manual.hidden=false;manual.value=printable;manual.focus();manual.select()
   $('#copied').textContent='請手動複製下方的討論稿。'
  }
 }
 $('#print').onclick=()=>window.print()
 if(location.hash==='#exercise')document.fonts.ready.then(()=>panel.scrollIntoView({behavior:'instant'}))
}
