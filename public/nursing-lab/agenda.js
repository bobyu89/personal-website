const workshop=(()=>{
 const audiences=[
  {id:'students',name:'護理學生',review:'兩人交換作品，請同伴指出還需要哪一項依據。'},
  {id:'team',name:'臨床團隊',review:'請下一班的同事試用，標出仍得重做或再問一次的地方。'},
  {id:'teachers',name:'臨床教師',review:'兩位帶教者各自給回饋，比對看法不同的地方，訂出一項共同標準。'}
 ]
 const topics=[
  {id:'ai',title:'讀懂 AI 摘要的盲點',short:'AI 查核',
   examples:['模擬課後有八人交作業，AI 卻寫成八人已經學會。這兩句話差在哪裡？','交班摘要把「預計完成」寫成「已完成」。誰能最快從原始紀錄找出差異？','AI 把「在提示下完成」縮成「獨立完成」。這會怎麼影響你的評語？'],
   show:'把原文與摘要並排，圈出對象、條件和動詞，示範怎麼找出缺乏根據的一句話。',
   do:'逐句註記原文依據，區分遺漏、誤寫與無法判定，再改寫一版。',
   test:'換一段模擬紀錄，再查一次。比較兩輪中最容易漏看的詞，調整檢查順序。',
   outputs:['一句附有原文依據的修訂稿','一份可以逐句回查的摘要對照表','一份經兩輪試用的摘要查核清單與修訂範例'],
   prep:'使用課堂提供的虛構紀錄與 AI 摘要，不需登入 AI 工具。'},
  {id:'notes',title:'從文獻劃記到研究筆記',short:'研究筆記',
   examples:['讀完一篇文章，如何讓下週的自己找回支持報告論點的那一段？','同事說交班更順暢。回頭看論文，作者真的有測量交班時間嗎？','學生用一句話概括三篇研究。你怎麼帶他找出每個說法的出處？'],
   show:'示範在 Zotero 保留頁碼和原句，把劃記整理成一則 Obsidian 筆記。',
   do:'把作者的發現、自己的解讀和還沒查清楚的部分分開，從筆記連回原文。',
   test:'放入第二篇結論不同的文獻，對照研究對象與方法，寫出兩篇能共同支持的論點。',
   outputs:['一則分清原文與解讀的短筆記','一則能回查原文頁碼與劃記的研究筆記','一份兩篇文獻的比較表與可追溯的寫作段落'],
   prep:'實作時請備妥電腦、Zotero 與 Obsidian，使用可合法分享的範例文獻。'},
  {id:'tool',title:'做一個少抄一次的護理工具',short:'護理工具',
   examples:['實習前要核對的物品散在不同表格。哪些資料只需要確認一次？','交班被打斷後，怎麼記得說到哪裡，又不用重抄紀錄？','示教後的觀察筆記和評分表得填兩次。能不能讓它們共用一次輸入？'],
   show:'沿著一段實際操作畫出資料流向，標出重複抄寫、核對與等待。',
   do:'選一個能刪減的步驟，畫出紙上介面，請同伴照著完成一次任務。',
   test:'用範本把草圖做成可點選的清單，模擬中斷，記下額外點擊與核對時間。',
   outputs:['一張圈出重複步驟的流程圖','一張經同伴走查的紙上原型與修改紀錄','一個可點選的清單原型與一份試用紀錄'],
   prep:'使用虛構資料和流程範本。三小時實作請攜帶可使用瀏覽器的電腦。'},
  {id:'reasoning',title:'讓學員說出臨床判斷的理由',short:'臨床推理',
   examples:['模擬個案說「吃不下」，你想先追問什麼？哪種回答會讓你改變想法？','兩位同事面對同一段模擬交班內容，卻想追問不同的事。各自留意到了什麼？','學員照著 AI 的答案說了一遍。下一句怎麼問，才能聽見他自己的判斷？'],
   show:'用一段模擬對話，示範先寫下自己的假設，再找出支持與反對它的線索。',
   do:'分別扮演提問者和觀察者。每次揭露新線索，都記下哪些假設需要重排，以及理由。',
   test:'改換情境後再做一次。比較收到 AI 提示前後，自己多採納了哪些有依據的線索。',
   outputs:['一條能追問判斷依據的教學問題','一張記錄假設、線索和修正理由的推理圖','兩輪模擬推理紀錄與一份帶教回饋單'],
   prep:'使用虛構教學案例與預先備好的提示。討論聚焦推理過程，不涉及實際個案決策。'}
 ]
 const formats=['短講','互動課','實作工作坊']
 function create(id,audience,minutes){
  const t=topics.find(x=>x.id===id),a=audiences.find(x=>x.id===audience),i=[30,90,180].indexOf(minutes)
  if(!t||!a||i<0)return null
  const example=t.examples[audiences.indexOf(a)],outcome=t.outputs[i]
  const prep=i===0?'使用講者準備的範例，紙筆即可參與。':t.prep
  const rows=[[ [5,'情境提問',example],[15,'示範',t.show],[10,'隨堂練習','試著完成'+outcome+'，分享自己最不確定的一處。'] ],
   [[10,'情境提問',example],[20,'示範',t.show],[35,'分組實作',t.do],[15,'同儕回饋',a.review],[10,'修訂','根據回饋修訂作品，留下一條下次可以沿用的檢查原則。']],
   [[15,'情境提問',example],[25,'示範',t.show],[40,'第一輪實作',t.do],[10,'休息','保留第一版，準備交換作品。'],[25,'同儕回饋',a.review],[45,'第二輪實作',t.test],[20,'成果分享','展示兩輪之間的修改，說明改了什麼、為什麼改，以及回到現場要如何試用。']]][i]
  let minute=0
  const steps=rows.map(([duration,label,action])=>({start:minute,end:minute+=duration,label,action}))
  const format=formats[i],headline=t.title+'｜'+a.name+'・'+minutes+' 分鐘'+format
  const outline=steps.map(s=>s.label+' '+(s.end-s.start)+' 分').join('、')
  const summary=headline+'\n課堂情境：'+example+'\n建議流程：'+outline+'\n預期成果：'+outcome+'。'
  return {id,audience,minutes,group:a.name,title:t.title,format,headline,example,outcome,prep,steps,summary,link:'#plan/'+id+'/'+audience+'/'+minutes}
 }
 function parse(hash){
  const m=/^#plan\/([a-z]+)\/([a-z]+)\/(30|90|180)$/.exec(hash)
  return m?create(m[1],m[2],Number(m[3])):null
 }
 return {topics,audiences,create,parse}
})()
if(typeof module!=='undefined')module.exports=workshop
