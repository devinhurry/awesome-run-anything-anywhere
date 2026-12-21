export function nextTabIndex(key,index,count){
 if(count<1)return null;
 if(key==='Home')return 0;
 if(key==='End')return count-1;
 if(key==='ArrowLeft')return (index-1+count)%count;
 if(key==='ArrowRight')return (index+1)%count;
 return null;
}
export function activateTab(list,button,panel){
 for(const tab of list.querySelectorAll('[role="tab"]')){
  const selected=tab===button;
  tab.tabIndex=selected?0:-1;
  tab.setAttribute('aria-selected',String(selected));
  tab.setAttribute('aria-pressed',String(selected));
 }
 panel?.setAttribute('aria-labelledby',button.id);
}
export function wireTablist(list){
 list.addEventListener('keydown',ev=>{
  const nodes=[...list.querySelectorAll('[role="tab"]')],index=nodes.indexOf(ev.target);
  if(index<0)return;
  const next=nextTabIndex(ev.key,index,nodes.length);
  if(next===null)return;
  ev.preventDefault();
  nodes[next].focus();nodes[next].click();
 });
}
export function restoreTrigger(trigger,fallback){
 if(trigger?.isConnected)trigger.focus({preventScroll:true});
 else fallback?.focus({preventScroll:true});
}
