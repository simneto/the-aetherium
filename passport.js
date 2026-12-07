(() => {
'use strict';
const $=id=>document.getElementById(id),items=$('passport-cards');
function node(tag,text,attrs={}){
 const e=document.createElement(tag);if(text!=null)e.textContent=text;
 for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));
 return e;
}
function local(key){
 try{const data=JSON.parse(localStorage.getItem(key)||'{}');return data&&typeof data==='object'&&!Array.isArray(data)?data:{};}catch{return {};}
}
function check(x,max){
 return Array.isArray(x)?Math.min(new Set(x.filter(t=>typeof t==='string')).size,max):0;
}
function draw(){
 const chamber=local('aetherium-evidence-chamber-21');
 const night=local('aetherium-night-shift-v22');
 const exhibits=FieldProgress.events();
 const archive=local('aetherium-unfiled-v27');
 const opened=new Set(Array.isArray(archive.opened)?unfiled.items.filter(item=>archive.opened.includes(item.id)).map(item=>item.id):[]);
 const lantern=archive.filed===true&&unfiled.essential.every(id=>opened.has(id));
 function file(id,title,text){
  const r=chamber[id]||{},open=check(r.opened,5);
  return {title,text,href:'chamber.html#'+id,done:r.solved===true,
   active:open>0,detail:r.solved===true?'Finding filed.':open+' of 5 evidence folders opened.',label:'Fictional investigation'};
 }
 const rooms=check(night.read,4),optics=Number(exhibits.has('observation-note-1'))+Number(exhibits.has('observation-note-2'));
 const sonics=exhibits.has('transmission-check');
 const records=[
  file('halcyon','The Halcyon Clock','Check a 43-second mismatch against an independent reference.'),
  file('echo','The Receiver Echo','Use independent measurements to decide where a repeated tone enters.'),
  {title:'Night Shift at Halcyon',text:'Follow a duplicate receipt through a quiet station.',href:'night-shift.html',done:night.filed===true&&rooms===4,
   active:rooms>0,detail:rooms+' of 4 station records gathered.',label:'Fictional mission'},
  {title:'Observation Theater',text:'Compare the same cloud across different bands. Finish both observing notes.',href:'observation.html#observation-briefs',done:optics===2,
   active:optics>0||exhibits.has('observation-visit'),detail:optics+' of 2 observing notes checked.',label:'Imaging exhibit'},
  {title:'Transmission Room',text:'Use the difference between two frequencies to explain the pulse.',href:'transmissions.html#dispatch-exercise',done:sonics,
   active:exhibits.has('transmission-visit'),detail:sonics?'Listening challenge checked.':'Listening challenge not finished. Sound is optional.',label:'Acoustics exhibit'},
  {title:'The Unfiled Room',text:'Match an accession number to the object’s original title and destination.',href:'unfiled.html',
   done:lantern,active:opened.size>0,detail:lantern?'Archive finding filed.':opened.size+' of '+unfiled.items.length+' archive records opened.',label:'Fictional investigation'},
 ];
 const done=records.filter(x=>x.done).length, next=records.find(x=>!x.done&&x.active)||records.find(x=>!x.done);
 $('passport-total').textContent=done+' of '+records.length+' stamps earned.';
 $('passport-meter').max=records.length;$('passport-meter').value=done;
 const resume=$('passport-resume');
 resume.href=next?next.href:'institute.html';
 resume.textContent=next?(next.active?'Resume ':'Start ')+next.title:'All stamps earned. Browse the Institute';
 items.replaceChildren();
 for(const r of records){
  const slug=r.title.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  const cls=r.done?'reviewed':r.active?'active':'new';
  const card=node('article',null,{class:'card passport-card '+cls,'aria-labelledby':slug+'-title'});
  const badge=node('span',r.label+' · '+(r.done?'Stamp earned':r.active?'In progress':'Not started'),{class:'passport-stamp '+cls});
  card.append(badge,node('h3',r.title,{id:slug+'-title'}),node('p',r.text,{class:'passport-caption'}),node('p',r.detail),node('a',(r.done?'Revisit ':'Open ')+r.title,{href:r.href}));
  items.append(card);
 }
}
window.addEventListener('storage',draw);window.addEventListener('pageshow',draw);draw();
})();
