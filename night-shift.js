(() => {
'use strict';
const $=id=>document.getElementById(id),key='aetherium-night-shift-v22';
const roomIds=nightShift.rooms.map(r=>r.id);
let read=new Set(), filed=false, local=true;
try{
 const data=JSON.parse(localStorage.getItem(key)||'null');
 if(Array.isArray(data?.read))read=new Set(data.read.filter(id=>roomIds.includes(id)));
 filed=data?.filed===true&&read.size===roomIds.length;
}catch{local=false;}
function save(){
 try{localStorage.setItem(key,JSON.stringify({read:[...read],filed}));local=true;}catch{local=false;}
}
function n(tag,text,attrs={}){
 const el=document.createElement(tag);if(text!=null)el.textContent=text;
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));
 return el;
}
function link([title,href]){return n('a',title,{href});}
const readHash=()=>nightShift.rooms.find(r=>r.id===location.hash.slice(1))||nightShift.rooms[0];
let room=readHash();
const map=$('night-map'),active=$('night-room'),notebook=$('night-evidence');
const buttons=new Map(),result=$('night-outcome'),download=$('night-download');
for(const station of nightShift.rooms){
 const b=n('button',null,{type:'button','aria-controls':'night-room','aria-pressed':'false'});
 b.append(n('small','Room '+station.number),n('span',station.title),n('small','',{class:'room-check'}));map.append(b);buttons.set(station.id,b);
 b.onclick=()=>{
  room=station;try{history.replaceState(null,'','#'+station.id);}catch{}draw();
 };
}
function refreshMap(){
 for(const [id,button] of buttons){
  button.setAttribute('aria-pressed',String(id===room.id));button.lastElementChild.textContent=read.has(id)?'Record collected':'Not yet checked';
 }
 $('night-status').textContent=room.title+'. '+read.size+' of '+roomIds.length+' records collected. '+(filed?'Handover filed.':'Handover open.')+(local?'':' Progress may not save in this browser.');
}
function drawNotebook(){
 notebook.replaceChildren();
 for(const station of nightShift.rooms){
  if(!read.has(station.id))continue;
  const c=n('article',null,{class:'card'});
  c.append(n('span','Collected / Room '+station.number,{class:'night-card-tag'}),n('h3',station.title),n('p',station.record),link(station.link));
  notebook.append(c);
 }
 if(!read.size)notebook.append(n('p','No records collected yet. Start by running the check in any room.',{class:'night-empty'}));
}
function draw(){
 const current=room;
 active.replaceChildren();
 const label=n('p','Station record / '+current.number,{class:'kicker'}),h=n('h2',current.title,{id:'night-room-title'});
 const measurement=n('p',read.has(current.id)?current.check:'',{class:'room-measurement',role:'status',id:'room-measurement'});
 const controls=n('div',null,{class:'card-actions'});
 const check=n('button',current.button,{type:'button','aria-controls':'room-measurement'});
 check.onclick=()=>{
  if(room!==current)return;
  read.add(current.id);save();measurement.textContent=current.check;
  refreshMap();drawNotebook();
 };
 controls.append(check,link(current.link));active.append(label,h,n('p',current.scene),controls,measurement);
 refreshMap();drawNotebook();
}
window.addEventListener('hashchange',()=>{room=readHash();draw();});
const selector=$('night-conclusions');
for(const [id,text] of nightShift.conclusions){
 const label=n('label'),radio=n('input',null,{type:'radio',name:'conclusion',value:id,required:'required'});
 if(filed&&id==='playback')radio.checked=true;
 label.append(radio,document.createTextNode(text));selector.append(label);
}
function success(){
 result.hidden=false;
 result.replaceChildren(n('strong','Handover filed.'),n('p',nightShift.result),n('p',nightShift.limit));
 download.hidden=false;
}
$('night-debrief-form').addEventListener('submit',evt=>{
 evt.preventDefault();result.hidden=false;
 const chosen=new FormData(evt.currentTarget).get('conclusion');
 if(read.size!==roomIds.length){result.textContent='Complete all four room checks before filing. Your current notes are still here.';return;}
 if(chosen!=='playback'){result.textContent='That explanation does not fit every record. Compare the antenna log, playback log and both timing marks.';return;}
 filed=true;save();success();refreshMap();
});
download.onclick=()=>{
 if(!filed)return;
 const text=['HALCYON / NIGHT SHIFT TRAINING REPORT','Fictional record. No real station data.','','Finding: '+nightShift.result,'Limit: '+nightShift.limit,'',...nightShift.rooms.map(room=>room.title+': '+room.record)].join('\n')+'\n';
 const href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
 const button=n('a','',{href,download:'aetherium-halcyon-night-shift.txt'});document.body.append(button);button.click();button.remove();setTimeout(()=>URL.revokeObjectURL(href),1000);
};
$('night-reset').onclick=()=>{
 read=new Set();filed=false;save();$('night-debrief-form').reset();selector.querySelectorAll('input').forEach(input=>input.checked=false);
 result.hidden=true;result.replaceChildren();download.hidden=true;
 room=nightShift.rooms[0];try{history.replaceState(null,'','#dispatch');}catch{}draw();buttons.get(room.id).focus();
};
draw();if(filed)success();
})();
