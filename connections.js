(() => {
'use strict';
const $=id=>document.getElementById(id), key='aetherium-connections-progress-v1';
const classes={science:'Established science',canon:'Fictional canon',open:'Open research',model:'Model',guide:'Guide'};
function element(tag,text,attrs={}){
 const n=document.createElement(tag);if(text!=null)n.textContent=text;
 for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
 return n;
}
function read(){
 try{const x=JSON.parse(localStorage.getItem(key));return Array.isArray(x)?x.filter(v=>typeof v==='string'):[];}catch{return [];}
}
const reviews=new Set(read());
const persist=()=>{try{localStorage.setItem(key,JSON.stringify([...reviews]));}catch{}};
const picker=$('route-picker'),screen=$('route-detail'),buttons=new Map();
const currentRoute=()=>connections.find(c=>c.id===location.hash.slice(1))||connections[0];
let route=currentRoute();
for(const item of connections){
 const b=element('button',item.title,{type:'button','aria-pressed':'false'});
 b.onclick=()=>{route=item;try{history.replaceState(null,'','#'+route.id);}catch{}render();};
 picker.append(b);buttons.set(item.id,b);
}
function progressState(){
 const count=route.steps.filter(([id])=>reviews.has(route.id+':'+id)).length;
 return [count,route.steps.length];
}
function writeProgress(progress,text){
 const [count,length]=progressState();
 progress.max=length;progress.value=count;
 text.textContent=count+' of '+length+' reviewed';
 $('route-status').textContent=route.title+' '+text.textContent+'.';
}
function render(){
 for(const [id,b] of buttons)b.setAttribute('aria-pressed',String(id===route.id));
 const [count,len]=progressState();
 const notes=element('div',null,{class:'route-notes'}), line=element('span');
 const progress=element('progress',null,{max:len,value:count,'aria-label':'Stops reviewed on this route'});
 const row=element('div',null,{class:'card-actions'});
 row.append(line,progress);
 notes.append(element('h3',route.title,{id:'route-title'}),element('p',route.intro),row);
 const list=element('ol',null,{class:'route-steps'});
 for(const [id,text,type,href,why] of route.steps){
  const stop=route.id+':'+id, active=reviews.has(stop);
  const card=element('li',null,{class:'card'+(active?' reviewed':''),id:'stop-'+stop.replace(':','-')});
  const actions=element('div',null,{class:'route-step-actions'});
  const review=element('button',active?'Reviewed':'Mark reviewed',{type:'button','aria-pressed':active,'aria-label':'Review '+text});
  review.onclick=()=>{
   if(reviews.has(stop))reviews.delete(stop);else reviews.add(stop);
   persist();const next=reviews.has(stop);
   review.textContent=next?'Reviewed':'Mark reviewed';
   review.setAttribute('aria-pressed',String(next));card.classList.toggle('reviewed',next);
   writeProgress(progress,line);
  };
  actions.append(element('a','Open '+text,{href}),review);
  card.append(element('span',classes[type],{class:'badge '+type}),element('h3',text),element('p',why),actions);
  list.append(card);
 }
 screen.replaceChildren(notes,list);writeProgress(progress,line);
}
window.addEventListener('hashchange',()=>{route=currentRoute();render();});
render();
})();
