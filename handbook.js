(() => {
'use strict';
const $=id=>document.getElementById(id),query=$('hbook-query'),group=$('hbook-group'),entries=[...document.querySelectorAll('.hbook-entry')];
const normalize=s=>s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const texts=new Map(entries.map(e=>[e,normalize(e.textContent+' '+e.dataset.tags)]));
function render(){
 const words=normalize(query.value).split(' ').filter(Boolean);
 let count=0;
 for(const el of entries){
  const show=(!group.value||group.value===el.dataset.group)&&words.every(w=>texts.get(el).includes(w));
  el.hidden=!show;if(show)count++;
 }
 $('hbook-status').textContent=count?count+' of '+entries.length+' terms shown.':'No terms match. Try a shorter search or clear the topic.';
}
function revealAnchor(){
 let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
 const el=document.getElementById(id);
 if(!texts.has(el)||!el.hidden)return;
 query.value='';group.value='';render();el.scrollIntoView({block:'start'});
}
query.addEventListener('input',render);
group.addEventListener('change',render);
$('hbook-clear').onclick=()=>{query.value='';group.value='';render();query.focus();};
window.addEventListener('hashchange',revealAnchor);
for(const a of document.querySelectorAll('#quick-distinctions a[href^="#"]')){
 a.addEventListener('click',()=>{
  const el=document.getElementById(a.hash.slice(1));
  if(texts.has(el)&&el.hidden){query.value='';group.value='';render();}
 });
}
render();$('hbook-controls').hidden=false;
})();
