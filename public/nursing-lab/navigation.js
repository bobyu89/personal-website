// Preserve previously shared links. Only recognized routes can change the destination.
const directory=(()=>{
 const topics=['reasoning','transition','zbnt']
 const classes=['first-ai','obsidian','first-tool','reasoning']
 const projects=['harbour','shiftguard','zotmax','isbar']
 const lessons=['第一次用 AI，先學會檢查','用 Obsidian 整理研究筆記','做出第一個護理小工具','讓學員說出臨床判斷的理由']
 const studies=['臨床推理訓練','專科護理師角色轉銜','零負擔護理科技']
 function target(hash){
  const [kind,key]=hash.slice(1).split('/')
  if(kind==='fieldnote')return '/personal-website/nursing-lab/research/zbnt/'
  if(kind==='feature')return '/personal-website/nursing-lab/research/transition/'
  if(kind==='study'&&topics.includes(key))return '/personal-website/nursing-lab/research/'+key+'/'
  if(['study','research','journey'].includes(kind))return '/personal-website/nursing-lab/research/'+(topics.includes(key)?hash:'')
  if(kind==='sample'&&classes.includes(key))return '/personal-website/nursing-lab/teaching/'+key+'/'
  if(kind==='casebook'&&projects.includes(key))return '/personal-website/nursing-lab/projects/'+key+'/'
  if(['work','case','casebook'].includes(kind))return '/personal-website/nursing-lab/projects/'+(projects.includes(key)?hash:'')
  if(['teach','sample','plan'].includes(kind))return '/personal-website/nursing-lab/teaching/'+(classes.includes(key)||kind==='plan'?hash:'')
  if(kind==='contact')return '/personal-website/nursing-lab/contact/'+(key?hash:'')
  return ''
 }
 return {target,topics,classes,projects,lessons,studies}
})()
if(typeof module!=='undefined')module.exports=directory
else if(document.body.dataset.section==='home'){
 const destination=directory.target(location.hash)
 if(destination)location.replace(destination)
}
