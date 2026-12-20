const researchStory=(()=>{
 const scenes=[
  {key:'reasoning',name:'臨床推理',stage:'臨床教育　／　TICDSS',
   title:['「吃不下。」','下一句，你會問什麼？'],
   note:'模擬交班時，學員聽見個案說「吃不下」。如果 AI 先列出了幾個可能的原因，學員還能說出自己為什麼想追問這一句嗎？',
   body:'我把問診和回顧放進臨床推理訓練系統，讓學員練習指出哪一條線索改變了自己的判斷。',
   action:'試看推理練習',join:'一起設計教學情境',offer:'我們可以挑一個常見的教學難題，設計兩輪模擬練習，再一起討論怎麼看出學員修正判斷的過程。'},
  {key:'transition',name:'角色轉銜',stage:'專科護理師角色轉銜',
   title:['心裡有了判斷，','開口時還缺什麼？'],
   note:'同一段交班，剛上任的專科護理師已經整理好線索，卻還在想「現在該由我提出看法嗎？誰能和我確認？」',
   body:'我想了解專科護理師如何適應新角色。從新人、帶教者和團隊的角度，看看誰可以在這一刻提供支持。',
   action:'換個角度聽交班',join:'討論角色轉銜研究',offer:'可以從你熟悉的培訓場域出發，討論新進專科護理師在哪些時刻需要支持，以及如何評估量表在不同場域的適用性。'},
  {key:'zbnt',name:'科技減負',stage:'延伸研究　／　ZBNT',
   title:['AI 寫完交班摘要，','誰還要多做一步？'],
   note:'交班結束前，AI 把「吃不下」寫成「沒有食慾」。接班的人得再翻回原文，確認這句話多推論了什麼。',
   body:'這讓我想把整個團隊的工作一起算進來。起草快了幾分鐘，核對、改寫和再確認又花了多久？',
   action:'試算團隊工時',join:'討論流程評估',offer:'可以一起畫出導入工具前後的交班流程，記下起草、核對和修正分別由誰負責，再選一段流程做小規模試用。'}
 ]
 const route=hash=>scenes.findIndex(s=>hash==='#journey/'+s.key)
 const chapter=(offset,extent)=>extent>0?Math.round(Math.max(0,Math.min(1,offset/extent))*2):0
 // Fixed seeds allow the same ink to travel between the three drawings.
 function shape(which,count){
  const points=[],tau=2*Math.PI
  let seed=187+which*714
  const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)
  for(let n=0;n<count;n++){
   const f=n/count,a=rand()*tau,b=rand()*tau,s=rand(),u=rand(),v=rand()
   let x=0,y=0,z=0,green=0,weight=1
   if(which===0){
    // Lens, a thread of observations, and a turned handle.
    if(f<.6){
     const radius=122+13*Math.cos(b)
     x=radius*Math.cos(a)-35;y=radius*Math.sin(a)-38
     z=Math.sin(b);green=+(Math.cos(a+.6)>.34&&z<.1)
    }else if(f<.79){
     const d=83+117*s,r=(s<.19?11:s<.25?24:19)*Math.cos(a)
     x=d+r*.71-35;y=d-r*.71-38;z=Math.sin(a);green=+(s<.25)
    }else{
     const stage=Math.floor(u*6)
     x=s*186-128;y=-38+(stage-2.5)*18-12*Math.sin(s*6+.38*stage)+(v-.5)*5
     green=+(stage===3||stage===4);z=rand()-.35;weight=stage===3?1.23:.77
     if(Math.hypot(x+35,y+38)>101){x=-35+95*Math.cos(a);y=-38+95*Math.sin(a);weight=.5}
    }
   }else if(which===1){
    // Two tilted elliptical loops overlap, with opposite foreground arcs.
    const side=n%2?1:-1,theta=tau*(n>>1)/Math.ceil(count/2)
    const r=113+19*Math.cos(b)+4*Math.sin(4*theta)
    const xx=side*84+r*Math.cos(theta),yy=r*1.17*Math.sin(theta)
    x=.923*xx+.382*yy;y=-.382*xx+.923*yy
    z=.65*Math.sin(b)+.45*side*Math.sin(theta);green=+(side>0)
    if(v<.12){x+=Math.cos(a)*u*19;y+=Math.sin(a)*u*19;weight=.55}
   }else{
    // A balance with a pivot, turned base and two suspended pans.
    const side=n%2?1:-1,cx=side*145,cy=-102+side*9
    if(f<.19){
     x=(8+2*Math.cos(s*tau)+5*s)*Math.cos(a);y=-140+s*287;z=Math.sin(a)
    }else if(f<.36){
     x=side*151*s;y=-102+side*9*s+7*Math.sin(a)-8*Math.sin(Math.PI*s);z=Math.cos(a)
    }else if(f<.48){
     x=(65+19*Math.cos(b))*Math.cos(a);y=153+15*Math.sin(a)+8*Math.sin(b);z=Math.sin(a)
    }else if(f<.57){
     x=22*Math.cos(a)*Math.cos(b);y=-108+22*Math.sin(a)*Math.cos(b);z=Math.sin(b);green=1
    }else if(f<.74){
     const offset=u>.5?1:-1
     x=cx+s*offset*76+(v-.5)*3;y=cy+s*147;z=.25;weight=.78
    }else{
     const r=75*Math.cos(u*1.32)
     x=cx+r*Math.cos(a);y=cy+147+Math.sin(a)*r*.18+41*Math.sin(u*1.32);z=Math.sin(a)
     green=+(side===1||u<.12)
    }
   }
   points.push([x,y,z,green,weight])
  }
  return points
 }
 return {scenes,route,chapter,shape}
})()
if(typeof module!=='undefined')module.exports=researchStory
