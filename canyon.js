(() => {
'use strict';
const $=id=>document.getElementById(id), form=$('canyon-form'), feedback=$('canyon-feedback'), key='aetherium-grand-canyon-v40';
const questions={
 rock:['Rock age','Which evidence most directly dates the deposition of the top South Rim rock layers?','The dated strata constrain rock deposition, not the time the canyon was cut.','#canyon-rock-age'],
 gap:['Missing time','Which evidence most directly shows an interruption in deposition and erosion of older beds?','The contact cuts across tilted bed ends; the younger layers accumulated after erosion.','#great-unconformity'],
 river:['River history','Which evidence most directly constrains when upstream sediment was reaching the river’s mouth?','Upstream material in dated deposits near the mouth constrains the integrated river system.','#river-incision']
};
const clues={rock:'Dated rim strata are evidence for rock deposition.',gap:'The mapped contact shows missing rock and establishes an order of events.',river:'Downstream sediment is evidence that the river carried material from its upstream source.'};
let current='rock', completed=new Set();
try{const raw=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(raw))completed=new Set(raw.filter(k=>Object.prototype.hasOwnProperty.call(questions,k)));}catch{}
const buttons=new Map();
function hide(){feedback.hidden=true;feedback.replaceChildren();}
function showProgress(){$('canyon-progress').textContent=completed.size+' of 3 evidence matches supported.';}
function pick(id){current=id;for(const [k,b] of buttons)b.setAttribute('aria-pressed',String(k===id));$('canyon-prompt').textContent=questions[id][1];form.reset();hide();}
for(const [id,[label]] of Object.entries(questions)){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>pick(id);buttons.set(id,b);$('canyon-question-controls').append(b);
}
form.addEventListener('submit',event=>{
 event.preventDefault();
 const answer=new FormData(form).get('record');if(!clues[answer])return;
 const right=answer===current;feedback.replaceChildren();
 feedback.append(document.createTextNode(right?'Supported. '+questions[current][2]+' ': 'That card answers a different question. '+clues[answer]+' '));
 const a=document.createElement('a');a.href=questions[current][3];a.textContent='Read the relevant chapter.';feedback.append(a);feedback.hidden=false;
 if(right){completed.add(current);try{localStorage.setItem(key,JSON.stringify([...completed]));}catch{}showProgress();}
});
form.addEventListener('change',hide);
$('canyon-reset').onclick=()=>{completed.clear();try{localStorage.removeItem(key);}catch{};pick('rock');showProgress();buttons.get('rock').focus();};
pick(current);showProgress();
})();
