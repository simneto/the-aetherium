(() => {
'use strict';
const $=id=>document.getElementById(id),key='aetherium-unfiled-v27';
let seen=new Set(),filed=false;
try{
 const data=JSON.parse(localStorage.getItem(key)||'{}');
 if(Array.isArray(data.opened))seen=new Set(data.opened.filter(k=>unfiled.items.some(x=>x.id===k)));
 filed=data.filed===true&&unfiled.essential.every(value=>seen.has(value));
}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify({opened:[...seen],filed}));return true;}catch{return false;}}
function n(tag,text,attrs={}){
 const e=document.createElement(tag);if(text!=null)e.textContent=text;
 for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));
 return e;
}
const covers=$('unfiled-covers'),citations=$('unfiled-citations'),theories=$('unfiled-theories'),feedback=$('unfiled-feedback'),room=$('lantern-room');
const citeMap=new Map(),coverMap=new Map();
function progress(){
 $('unfiled-progress').textContent=seen.size+' of '+unfiled.items.length+' documents opened. '+(filed?'Lantern Reading Room revealed.':'The receiving room is still unknown.');
}
function reveal(){
 room.hidden=false;$('lantern-text').textContent=unfiled.roomText;
}
for(const [id,text] of unfiled.theories){
 const label=n('label'),input=n('input',null,{type:'radio',name:'theory',value:id,required:'required'});
 if(filed&&id==='moved')input.checked=true;
 label.append(input,document.createTextNode(text));theories.append(label);
}
for(const item of unfiled.items){
 const label=n('label'),cite=n('input',null,{type:'checkbox',name:'source',value:item.id});
 cite.disabled=!seen.has(item.id);cite.checked=filed&&unfiled.essential.includes(item.id);
 label.append(cite,document.createTextNode(item.title));citations.append(label);citeMap.set(item.id,cite);
 const details=n('details',null,{class:'archive-cover','data-cover':item.id});
 details.open=seen.has(item.id);
 const summary=n('summary',item.title);summary.append(n('span',item.kind,{class:'archive-kind'}));
 details.append(summary,n('p',item.excerpt,{class:'archive-slip'}),n('p',item.hint,{class:'archive-hint'}));
 details.addEventListener('toggle',()=>{
  if(!details.open)return;
  seen.add(item.id);cite.disabled=false;save();progress();
 });
 covers.append(details);coverMap.set(item.id,details);
}
if(filed){$('archive-id').value='AET-041';reveal();}
$('accession-form').addEventListener('submit',e=>{
 e.preventDefault();
 const form=new FormData(e.currentTarget);
 const code=$('archive-id').value.trim().toUpperCase().replace(/\s/g,'');
 const selected=form.getAll('source');
 feedback.hidden=false;feedback.replaceChildren();
 let message='';
 if(!seen.has('jacket'))message='Open the jacket first and read the accession printed on the object.';
 else if(code!=='AET-041')message='That accession doesn’t match the number on the jacket.';
 else if(form.get('theory')!=='moved')message='That finding is not supported by the original intake and receiving records.';
 else if(selected.length!==3||!unfiled.essential.every(id=>selected.includes(id)))message='Choose the object itself, the register connecting it to a title, and the record signed at its destination.';
 if(message){feedback.textContent=message;return;}
 filed=true;const saved=save();reveal();progress();
 feedback.append(document.createTextNode('Finding filed. AET-041 is “'+unfiled.titleRecord+'.” '),n('a','Enter the Lantern Reading Room',{href:'#lantern-room'}));
 if(!saved)feedback.append(' Your browser may not save this after you leave.');
});
$('reset-unfiled').onclick=()=>{
 seen=new Set();filed=false;save();room.hidden=true;
 $('accession-form').reset();feedback.hidden=true;feedback.replaceChildren();
 citeMap.forEach(box=>{box.checked=false;box.disabled=true;});
 theories.querySelectorAll('input').forEach(r=>r.checked=false);
 coverMap.forEach(cover=>cover.open=false);
 $('archive-id').value='';progress();coverMap.get('jacket').firstElementChild.focus();
};
progress();
})();
