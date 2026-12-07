(() => {
'use strict';
const $=id=>document.getElementById(id),KEY='aetherium-evidence-chamber-21';
const picker=$('case-picker'),body=$('active-dossier');
const choose=()=>chamberCases.find(x=>x.id===location.hash.slice(1))||chamberCases[0];
let current=choose(),state={};
try {
 const raw=JSON.parse(localStorage.getItem(KEY)||'{}');
 if(raw&&typeof raw==='object'&&!Array.isArray(raw))state=Object.fromEntries(chamberCases.map(c=>[c.id,{
   opened:Array.isArray(raw[c.id]?.opened)?raw[c.id].opened.filter(id=>c.cards.some(x=>x[0]===id)):[],
   solved:raw[c.id]?.solved===true
 }]));
}catch{}
function here(){return state[current.id]||(state[current.id]={opened:[],solved:false});}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch{return false;}}
function n(tag,text,attrs={}){
 const node=document.createElement(tag);if(text!=null)node.textContent=text;
 for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));return node;
}
function a([text,href]){return n('a',text,{href});}
const selectors=new Map();
for(const c of chamberCases){
 const button=n('button',c.short,{type:'button','aria-pressed':'false'});
 button.onclick=()=>{current=c;try{history.replaceState(null,'','#'+c.id);}catch{}render();};
 picker.append(button);selectors.set(c.id,button);
}
function status(){
 const closed=chamberCases.filter(c=>state[c.id]?.solved).length;
 $('chamber-progress').textContent=here().opened.length+' of '+current.cards.length+' files opened in this case. '+closed+' of '+chamberCases.length+' findings filed.';
}
function panel(title,id){
 const section=n('section',null,{class:'panel',id});
 section.append(n('h2',title));return section;
}
function clockPanel(){
 const p=panel('Align the timestamps','clock-compare');
 p.append(n('p','The relay and camera label the same sequence. Apply a correction to the camera time and compare the residual differences.'));
 const wrap=n('label','Correction applied to camera time',{for:'camera-shift'});
 const amount=n('output','0 s',{id:'shift-amount',for:'camera-shift'});
 const slider=n('input',null,{type:'range',min:'-60',max:'60',step:'1',value:'0',id:'camera-shift','aria-label':'Correction applied to camera time'});
 wrap.append(amount,slider);p.append(wrap);
 const table=n('table',null,{class:'chamber-table'}),thead=n('thead'),row=n('tr'),tb=n('tbody');
 table.append(n('caption','Fictional event timestamps'),thead,tb);thead.append(row);
 for(const t of ['Event','Relay','Camera, corrected','Residual'])row.append(n('th',t,{scope:'col'}));
 p.append(table);
 const output=n('p','',{class:'readout',role:'status',id:'clock-result'});p.append(output);
 const time=t=>'12:'+String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
 const data=[['Hatch',245,288],['Pulse',258,301],['Lamp',279,322]];
 function renderClock(){
  const shift=+slider.value;amount.textContent=(shift>0?'+':'')+shift+' s';tb.replaceChildren();
  for(const [event,relay,cam] of data){
   const line=n('tr');
   line.append(n('th',event,{scope:'row'}),n('td',time(relay)),n('td',time(cam+shift)),n('td',(cam+shift-relay)+' s'));
   tb.append(line);
  }
  const residual=Math.abs(43+shift);
  output.textContent='Largest residual: '+residual+' s. '+(residual===0?'All three event times agree after this correction. Compare with the independent beacon before filing.':'Try moving the correction until all three events match.');
 }
 slider.addEventListener('input',renderClock);renderClock();return p;
}
function signalPanel(){
 const p=panel('Compare the receiver conditions','receiver-compare');
 p.append(n('p','The three recordings were taken at the same four comparison instants. Select a setup to see what its receiver recorded.'));
 const options=n('div',null,{class:'card-actions',role:'group','aria-label':'Receiver conditions'}),choices=[
  ['Antenna input','First receiver, sky antenna','Present in all four samples. The line repeats every 12 seconds.'],
  ['Shielded input','First receiver, shielded test load','Present in all four samples after the antenna is removed.'],
  ['Separate receiver','Second receiver, independent antenna','The line is not detected at those four times, within the reported sensitivity.'],
 ];
 const buttons=[],out=n('p','',{class:'readout',role:'status',id:'receiver-result'});
 function show(i){
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
  out.textContent=choices[i][1]+': '+choices[i][2];
 }
 for(const [i,[label]] of choices.entries()){
  const btn=n('button',label,{type:'button','aria-pressed':'false'});
  btn.onclick=()=>show(i);options.append(btn);buttons.push(btn);
 }
 p.append(options,out);show(0);return p;
}
function render(){
 body.replaceChildren();
 for(const [id,btn] of selectors)btn.setAttribute('aria-pressed',String(id===current.id));
 const packet=panel(current.title,'current-file');
 packet.prepend(n('p',current.code+' / Fictional dossier',{class:'kicker'}));packet.append(n('p',current.summary));
 body.append(packet);
 const records=panel('Open the evidence','evidence-records');
 records.append(n('p','Open a folder to read the record and make it available as a citation in your finding.'));
 const ledger=n('div',null,{class:'chamber-ledger'});
 const citationInputs=new Map();
 const caseId=current.id;
 for(const [id,title,label,text] of current.cards){
  const folder=n('details',null,{class:'chamber-card','data-evidence':id});
  const caption=n('summary',title);caption.append(n('span',label,{class:'record-label'}));
  folder.append(caption,n('p',text));
  folder.open=here().opened.includes(id);
  folder.addEventListener('toggle',()=>{
   if(!folder.open||!folder.isConnected||current.id!==caseId)return;
   if(!here().opened.includes(id)){here().opened.push(id);save();}
   const box=citationInputs.get(id);if(box)box.disabled=false;
   status();
  });
  ledger.append(folder);
 }
 records.append(ledger);body.append(records);
 body.append(current.kind==='clock'?clockPanel():signalPanel());
 const report=panel('File a finding','file-finding');
 report.classList.add('chamber-findings');
 report.append(n('p','Choose the explanation best supported by the record, then cite the specific evidence that separates it from the alternatives.'));
 const form=n('form'), theory=n('fieldset'),support=n('fieldset');
 theory.append(n('legend','Most supported explanation'));
 for(const [id,text] of current.theories){
  const label=n('label');const radio=n('input',null,{type:'radio',name:'conclusion',value:id,required:'required'});
  if(here().solved&&id===current.answer)radio.checked=true;
  label.append(radio,document.createTextNode(text));theory.append(label);
 }
 support.append(n('legend','Evidence to cite'));
 for(const [id,title] of current.cards){
  const label=n('label');const check=n('input',null,{type:'checkbox',value:id,name:'support'});
  check.disabled=!here().opened.includes(id);
  check.checked=here().solved&&current.needed.includes(id);
  citationInputs.set(id,check);label.append(check,document.createTextNode(title));support.append(label);
 }
 const result=n('div',null,{class:'chamber-support chamber-continue',role:'status',id:'finding-result'});
 result.hidden=!here().solved;
 function success(warning=''){
  result.hidden=false;result.replaceChildren(n('strong','Finding filed.'),n('p',current.verdict),n('p',current.unknown,{class:'chamber-unknown'}),a(current.link));
  if(warning)result.append(n('p',warning));
 }
 if(here().solved)success();
 const actions=n('div',null,{class:'card-actions'}),button=n('button','Submit finding',{type:'submit'}),reset=n('button','Reset this dossier',{type:'button'});
 reset.onclick=()=>{state[current.id]={opened:[],solved:false};save();render();document.querySelector('#case-picker button[aria-pressed="true"]').focus();};
 actions.append(button,reset);form.append(theory,support,actions,result);
 form.addEventListener('submit',event=>{
  event.preventDefault();
  const inputs=new FormData(form),guess=inputs.get('conclusion'),cites=inputs.getAll('support');
  result.hidden=false;
  if(guess!==current.answer){result.textContent='That explanation goes beyond the record. Compare the control or independent reference with the original measurement.';return;}
  if(current.needed.some(id=>!cites.includes(id))){result.textContent='That explanation could fit. Cite the direct comparisons and independent check that make it stronger than the alternatives.';return;}
  if(cites.some(id=>!current.needed.includes(id))){result.textContent='You found the decisive evidence. Remove any additional material that does not independently support the finding in this dossier.';return;}
  here().solved=true;const saved=save();success(saved?'':'Browser storage is unavailable. This finding may not survive leaving the page.');status();
 });
 report.append(form);body.append(report);status();
}
window.addEventListener('hashchange',()=>{current=choose();render();});
render();
})();
