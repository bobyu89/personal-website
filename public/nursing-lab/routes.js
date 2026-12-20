const folioData=(()=>{
 const paths={
  research:['reasoning','transition','zbnt'],
  teach:['first-ai','obsidian','first-tool','reasoning'],
  work:['harbour','shiftguard','zotmax','isbar'],
  contact:['teach','research','develop']
 }
 function resolveVisit(hash){
  const demo=/^#case\/([a-z-]+)$/.exec(hash)
  if(demo&&paths.work.includes(demo[1]))return {section:'work',index:paths.work.indexOf(demo[1])}
  const hit=/^#(research|teach|work|contact)\/([a-z-]+)$/.exec(hash)
  if(!hit)return null
  const section=hit[1],index=paths[section].indexOf(hit[2])
  return index<0?null:{section,index}
 }
 const services=[
  {name:'邀請授課',title:'為團隊安排一堂實作課',sample:'看 AI 查核課程',link:'#teach/first-ai',
   text:'可以從一份去識別化的教材開始。我會示範怎麼核對 AI 摘要，再讓學員互評，帶回一份標出原文依據的修訂稿與查核清單。',
   hint:'想教給誰？有多少時間？希望學員能獨立完成什麼？',fields:['授課對象與人數','預計日期與時數','希望學員學會']},
  {name:'研究合作',title:'一起設計能回答問題的研究',sample:'看角色轉銜研究',link:'#research/transition',
   text:'我們可以從學員遇到的困難出發，把研究問題、評量工具和施測時點排在同一張表上，找出還缺哪些資料。',
   hint:'想研究什麼問題？目前有哪些資料或合作場域？',fields:['研究問題','合作場域與進度','希望的分工']},
  {name:'系統開發',title:'找出流程裡能省下的一步',sample:'看減負研究與試算',link:'#research/zbnt',
   text:'一起畫出現有流程，挑一個重複操作做成可試用的原型，再用前後對照表檢查核對、修正和交班各花多少時間。',
   hint:'誰在用？哪一步最花時間？最想先改善什麼？',fields:['使用對象','目前的流程','最耗時的一步','希望改善的地方']}
 ]
 const mail='bobyu89@gmail.com'
 function contactText(topic,from,message,proposal=null){
  const service=services[topic],subject=service.name+(from?'｜'+from:'')
  const intro=['想邀請你為我們授課','想和你討論研究合作','想和你討論系統開發'][topic]
  const body='Bob 你好，\n\n'+intro+(from?'，主題是「'+from+'」':'')+'。\n\n'+(proposal&&topic===0?proposal.summary.split('\n').slice(1).join('\n')+'\n\n':'')+(message.trim()||(proposal&&topic===0?['預計日期與地點','參與人數','其他期待']:service.fields).map(s=>s+'：').join('\n'))+'\n\n謝謝！'
  return {subject,body,href:'mailto:'+mail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body.replaceAll('\n','\r\n'))}
 }
 const notes=[
  ['把「為什麼」留給學員','帶教時，可以在下一段對話出現前先停下來。請學員說出想追問的線索，再讓同伴提出不同的解釋。','如果用在課堂，我會比較學員在回饋前後，能否指出讓自己改變判斷的證據。','看臨床推理研究','#research/reasoning'],
  ['誰還得重查一次？','排班表上有空檔，和當天真的能出勤，是兩件事。這個團隊展示把篩選理由攤開，方便主管逐一核對。','我想記錄從接到請假到確認替班的時間，也問問被聯絡的同事多花了多少時間。','看減負研究與試算','#research/zbnt'],
  ['從筆記走回文獻','整理文獻時，我想保留一條回到原句的路。把作者的發現、個人解讀與 AI 建議分開，讓同學也能從筆記查回原文。','可以請同學交換筆記，記錄找回原文需要多久，以及有幾處說法找不到依據。','看研究筆記課','#teach/obsidian'],
  ['讓中斷有個接續點','我希望交班者能從中斷處繼續，不用把已經寫好的資料再抄一次。清單只標示進度，關閉試用就會清除。','我會在模擬交班中安排一次中斷，比較有無清單時的重複說明、遺漏項目和額外操作。','看小工具實作課','#teach/first-tool']
 ]
 const lessons=[
  {title:'找出摘要多說的那一句',plan:'我會帶學員逐句核對 AI 摘要，找出被省略的條件和沒有根據的推論。',context:'活動紀錄寫著「12 人報名，8 人交作業，未進行滿意度調查。」',question:'哪一句可以直接放進成果報告？',
   answers:['三分之二的報名者滿意課程。','12 位報名者中，有 8 位繳交作業。'],
   feedback:['數字算對了，但把繳交作業換成了滿意度。回頭找找看，原文測量的是什麼？','有依據。數字、對象和行為都能對回原文。下次查核摘要，先圈出這三件事。'],correct:1,
   takeaway:'一份附原文對照的修訂稿，並標出需要補證據的句子。',related:'延伸閱讀《AI 不只是聊天》',url:'https://bobyu89.github.io/AI-hepatbase-learning-system/'},
  {title:'一個月後，還找得到原文嗎？',plan:'我們可以用一篇指定文獻，從 Zotero 劃記一路做到 Obsidian 研究筆記。',context:'練習資料中，第 6 頁寫著「受訪者認為交班較順暢」。你想在下個月的讀書會引用。',question:'哪一則筆記方便同學回頭查證？',
   answers:['連回文獻第 6 頁，保留原句，另記「有計時嗎？」','記下「研究顯示交班變快」，加上交班標籤。'],
   feedback:['可以回查，也分清了作者的描述與你想追問的問題。下次寫作時，就知道哪些說法需要補證據。','順暢是受訪者的感受，沒有交班時間的資料。試著把原文、出處和自己的推論分行寫。'],correct:0,
   takeaway:'一則連回原始劃記的文獻筆記，另列個人評讀與待查問題。',related:'試看 ZotMax 筆記',url:'#case/zotmax'},
  {title:'交班被打斷，怎麼接回來？',plan:'我會帶學員拆解一段護理流程，選一個最困擾的步驟，動手做出第一版。',context:'同事說，在交班被打斷之後，常常想不起來已經講到哪裡。原本的紀錄系統已存好交班內容。',question:'第一版小工具要先測試哪個做法？',
   answers:['把每段交班內容再輸入一次，產生第二份摘要。','只勾選已說明的項目，保留中斷的位置。'],
   feedback:['多一份摘要就要多核對一次。先回到同事的困難，想想需要記住的是內容，還是位置？','這樣就能試驗「看得見進度」是否有用。也別忘了觀察，勾選本身會不會打斷交班。'],correct:1,
   takeaway:'一個可以交給同事操作的小工具，以及一份記錄中斷和重複步驟的試用表。',related:'試用交班小抄',url:'#case/isbar'},
  {title:'聽見學員的判斷',plan:'用一段模擬問診讓學員先說明判斷，再加入新線索，請同伴追問修正的理由。',context:'模擬交班時，學員把「吃不下」寫成「沒有胃口」。',question:'帶教時，怎麼聽見學員推理的過程？',
   answers:['請他說出哪一句原話支持這個推論。','直接交給他一份標準摘要。'],
   feedback:['追問原話，能讓學員回頭看線索。','先聽學員怎麼解釋，才知道他怎麼走到這一步。'],correct:0,
   takeaway:'一張對照原話、初步想法和修正理由的推理紀錄。',related:'看臨床推理研究',url:'#research/reasoning'}
 ]
 return {mail,paths,services,resolveVisit,contactText,lessons,notes}
})()
if(typeof module!=='undefined')module.exports=folioData
