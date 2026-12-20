// Fictional, local-only exercises. No patient data, scheduling or external calls.
const projectCases=(()=>{
 const list=[
  {key:'harbour',title:'霧港公會',tag:'臨床教育　／　遊戲原型',button:'試玩一回合',
   name:'從一句主訴找線索',intro:'模擬問診',
   pilots:[
    ['推理過程','讓學員各做一次有提示與無提示的練習，比對他們能不能指出改變判斷的線索。'],
    ['帶教時間','請教師分別用逐字稿和回合紀錄給回饋，記下各花多久，以及哪一處推理容易漏看。']
   ],target:'做一段可重播的問診練習，讓教師能停在關鍵回合提問。',hint:'想讓哪一群學員練習什麼？帶教時最想看見哪個步驟？'},
  {key:'shiftguard',title:'班守 ShiftGuard',tag:'護理管理　／　團隊展示',button:'模擬臨時缺班',
   name:'臨時少一人，先聯絡誰？',intro:'排班示例',
   pilots:[
    ['核對時間','用同一份模擬班表，分別以現行方式和原型篩選人選，計時到主管確認名單為止。'],
    ['聯絡負擔','記錄主管來回詢問的次數，也詢問同事被打斷幾次，檢查工作有沒有轉到別人身上。']
   ],target:'先把單位的替班條件整理成一份看得到原因的候選清單。',hint:'哪幾個條件最常要回頭確認？目前由誰聯絡與核准？'},
  {key:'zotmax',title:'ZotMax',tag:'研究工具　／　Zotero 外掛',button:'試做文獻查核',
   name:'這句結論，原文支持嗎？',intro:'虛構文獻練習',
   pilots:[
    ['回查原文','請兩位同學交換筆記，記下找到原句與頁碼的時間，標記找不到來源的說法。'],
    ['評讀品質','把同一段研究摘要交給兩人獨立評讀，對照哪些結論能由原文支持，哪些仍需補證據。']
   ],target:'把文獻劃記、評讀和引用位置整理成一份團隊可以共用的筆記範本。',hint:'團隊如何記錄文獻？寫作時最常找不到哪一類資料？'},
  {key:'isbar',title:'ISBAR 交班小抄',tag:'臨床工作　／　互動清單',button:'模擬交班中斷',
   name:'被打斷後，從哪裡接續？',intro:'交班演練',
   pilots:[
    ['中斷後接續','在有清單和無清單的模擬交班中，安排同樣的中斷，記下回到正確位置的時間及重複說明的項目。'],
    ['新增操作','讓交班者試走一遍，記下額外的勾選與切換畫面次數，並詢問哪些步驟可以拿掉。']
   ],target:'先做一張只留進度、不重抄個案資料的交班清單。',hint:'哪個環節最容易被打斷？目前怎麼找回交班進度？'}
 ]
 const route=hash=>list.findIndex(c=>hash==='#case/'+c.key)
 function proposal(i,j){
  const item=list[i],choice=item.pilots[j]
  return {key:item.key,subject:item.title+'｜'+choice[0],offer:item.target+choice[1],hint:item.hint,index:i,goal:j}
 }
 function find(source){
  for(const [i,item] of list.entries()){
   if(source===item.title)return {...proposal(i,0),subject:source,offer:item.target+'可以一起討論怎麼試用，以及該觀察哪些變化。'}
   for(const j of [0,1]){const p=proposal(i,j);if(source===p.subject)return p}
  }
  return null
 }
 function roster(unavailable){
  return [
   {name:'同事 A',possible:false,reason:'具備資格，但與前一班間隔不足。'},
   {name:'同事 B',possible:!unavailable,reason:unavailable?'符合條件，但已回覆無法出勤。':'資格與班距符合，仍須確認意願。'},
   {name:'同事 C',possible:false,reason:'時段可配合，未具備這一班所需資格。'}
  ]
 }
 const labels=['身分確認','目前狀況','背景資料','評估結果','後續建議']
 function handoff(checks){return {count:checks.filter(Boolean).length,next:checks.indexOf(false)}}
 return {list,route,proposal,find,roster,labels,handoff}
})()
if(typeof module!=='undefined')module.exports=projectCases
