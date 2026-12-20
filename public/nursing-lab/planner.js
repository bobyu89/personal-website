// Only fixed lesson selections enter links and downloads. Letter text stays in the form.
const invitedPlans=new Map()
let lastPlan=workshop.create('ai','team',90),planOrigin='#teach'
const segmentPalette=['#163fb3','#357bcd','#00827d','#96acbf','#2f5ea5','#008077','#294580']
function timeLabel(minute){
 return Math.floor(minute/60)+':'+String(minute%60).padStart(2,'0')
}
function dialMarkup(plan){
 const ticks=Array.from({length:60},(_,i)=>'<path d="M60 2v'+(i%5===0?6:2)+'" transform="rotate('+i*6+' 60 60)" stroke="'+(i%5===0?'#365281':'#96b5d7')+'" stroke-width="1.2"/>')
 const arcs=plan.steps.map((s,i)=>{
  const len=100*(s.end-s.start)/plan.minutes-.85
  return '<circle cx="60" cy="60" r="44" pathLength="100" fill="none" stroke="'+segmentPalette[i]+'" stroke-width="8" stroke-dasharray="'+len+' '+(100-len)+'" transform="rotate('+(-90+360*s.start/plan.minutes)+' 60 60)"/>'
 })
 return ticks.join('')+arcs.join('')
}
function renderPlanner(initial){
 if(!workshop.parse(location.hash))planOrigin=location.hash||location.pathname
 const props={id:initial.id,audience:initial.audience,minutes:initial.minutes}
 function options(selector,key,values){
  const group=$(selector)
  for(const [value,name] of values){
   const el=makeElement('button',name)
   el.dataset.value=value
   el.onclick=()=>{
    if(value===props[key])return
    props[key]=value
    paint()
   }
   group.append(el)
  }
 }
 options('#planTopics','id',workshop.topics.map(t=>[t.id,t.short]))
 options('#planGroup','audience',workshop.audiences.map(a=>[a.id,a.name]))
 options('#planTime','minutes',[[30,'30 分鐘'],[90,'90 分鐘'],[180,'3 小時']])
 function paint(){
  const p=workshop.create(props.id,props.audience,props.minutes)
  lastPlan=p
  if(location.hash!==p.link)history.replaceState(null,'',p.link)
  for(const [i,key] of ['id','audience','minutes'].entries()){
   const controls=$$('.pickers fieldset')[i].querySelectorAll('button')
   controls.forEach(b=>b.setAttribute('aria-pressed',b.dataset.value===String(props[key])))
  }
  $('#planMeta').textContent=p.group+'　／　'+p.format
  const split={ai:5,notes:5,tool:8,reasoning:5}[p.id]
  $('#planName').replaceChildren(makeElement('span',p.title.slice(0,split)),makeElement('span',p.title.slice(split)))
  $('#planResult').textContent='課後帶走'+p.outcome+'。'
  $('.planFace b').textContent=p.minutes
  $('.planFace svg').innerHTML=dialMarkup(p)
  $('.prepNote p').textContent=p.prep
  const rows=p.steps.map((step,i)=>{
   const row=document.createElement('li')
   row.style.setProperty('--tone',segmentPalette[i])
   const text=document.createElement('div')
   text.append(makeElement('strong',step.label),makeElement('span',(step.end-step.start)+' 分鐘'),makeElement('p',step.action))
   row.append(makeElement('time',timeLabel(step.start)),text)
   return row
  })
  $('.agendaRows').replaceChildren(...rows)
  $('.planInvite').dataset.source=p.headline
  $('.planInvite').href='/personal-website/nursing-lab/contact/'+p.link.replace('#plan/','#invite/')
  $('#downloadPlan').onclick=()=>downloadOutline(p)
  $('#copyPlan').textContent='複製課綱'
  $('#copyPlan').onclick=e=>copy(outlineText(p),e.currentTarget)
  if(!paused){
   $('.planFace svg').animate([{transform:'rotate(-38deg)',opacity:.4},{transform:'rotate(0)',opacity:1}],{duration:550,easing:'cubic-bezier(.2,.8,.22,1)'})
   enter($('#planResult'))
   enter($('.agendaRows'))
  }
 }
 paint()
}
function outlineText(p){
 return ['Bob 的護理研究室　／　邀課提案',p.headline,'','預期成果',p.outcome+'。','',
  ...p.steps.map(s=>timeLabel(s.start)+' – '+timeLabel(s.end)+'　'+s.label+'\n'+s.action),
  '','課前準備',p.prep,'','課綱供邀課討論，內容與時段由雙方確認。',folioData.mail].join('\n')
}
function downloadOutline(p){
 const content=outlineDocument(p)
 const url=URL.createObjectURL(new Blob([content],{type:'text/html;charset=utf-8'}))
 const a=document.createElement('a')
 a.href=url
 a.download='Bob-課綱-'+p.title+'-'+p.group+'-'+p.minutes+'min.html'
 document.body.append(a)
 a.click()
 a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function outlineDocument(p){
 const lines=p.steps.map((s,i)=>'<li style="--tone:'+segmentPalette[i]+'"><time>'+timeLabel(s.start)+' – '+timeLabel(s.end)+'</time><div><strong>'+s.label+'</strong>　'+s.action+'</div></li>').join('')
 return `<!doctype html><html lang="zh-Hant-TW"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.headline}｜Bob 的護理研究室</title>
<style>
*{box-sizing:border-box}body{margin:auto;max-width:820px;padding:4vw;color:#10294c;font:16px/1.7 Arial,"PingFang TC","Microsoft JhengHei",sans-serif}
header,footer,li{display:flex;align-items:center;justify-content:space-between;gap:1em}
header{padding:0 0 1em;border-bottom:2px solid #1543c5;font-weight:bold;color:#1543c5}
svg{width:110px;float:right;margin:10px 0 8px 18px}
h1{font:700 1.8em/1.4 "Songti TC","Noto Serif CJK TC",serif;margin:.5em 0}
h2{font-size:1.08em;margin:1.3em 0 .25em;color:#095f64}
p{margin:.35em 0}ol{padding:0;margin:0}li{border-top:1px solid #d7e1ef;padding:.72em 0;align-items:baseline;break-inside:avoid}
time{font:600 .92em/1.6 Arial;min-width:8em;border-left:3px solid var(--tone);padding-left:.8em;color:#1543c5}
li div{flex:1}footer{margin-top:1.6em;color:#405979;font-size:.9em;border-top:1px solid #b1c3dd;padding-top:1em;flex-wrap:wrap}a{color:#143db3}
@media(max-width:530px){li{display:block}svg{width:78px}h1{font-size:1.45em}time{display:block;margin-bottom:.3em}}
@page{size:A4;margin:16mm}@media print{body{padding:0;font-size:11pt;line-height:1.53}li{padding:.55em 0}*{print-color-adjust:exact}}
</style>
<header><span>Bob 的護理研究室</span><span>邀課提案</span></header>
<svg aria-hidden="true" viewBox="0 0 120 120">${dialMarkup(p)}<text x="60" y="68" text-anchor="middle" font-size="22" font-weight="bold" fill="#10294c">${p.minutes}</text></svg>
<h1>${p.title}</h1><p>${p.group}　／　${p.minutes} 分鐘${p.format}</p>
<h2>預期成果</h2><p>${p.outcome}。</p>
<h2>建議流程</h2><ol>${lines}</ol><h2>課前準備</h2><p>${p.prep}</p>
<footer><span>課綱供邀課討論，內容與時段由雙方確認。</span><span>Bob 的護理研究室</span></footer></html>`
}
