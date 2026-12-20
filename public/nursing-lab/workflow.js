function workflowBalance(saved,review,handoff){
 const net=saved-review-handoff
 if(!net)return '整個團隊的工時不變'
 return '整個團隊'+(net>0?'省下':'多花')+' '+Math.abs(net)+' 分鐘'
}
if(typeof module!=='undefined')module.exports=workflowBalance
