(() => {
'use strict';
const $=id=>document.getElementById(id);
const specimens={
 a:{answer:'quartz',scratch:'The sample scratches reference glass (about 5.5 on this model’s Mohs scale).',break:'Irregular fragments show smooth, curved breaks rather than repeated flat planes.'},
 b:{answer:'calcite',scratch:'Reference glass scratches the sample. The sample does not scratch the glass.',break:'Repeated flat faces meet at slanted angles in three directions.'}
};
const sampleButtons=[...document.querySelectorAll('[data-sample]')], tested={a:new Set(),b:new Set()};
let selected='a';
function showSample(){
 const result=tested[selected], sample=specimens[selected];
 $('sample-readout').textContent='Specimen '+selected.toUpperCase()+'. '+(result.size?[...result].map(key=>sample[key]).join(' '):'No simulated tests run on this specimen yet.');
}
function clearFeedback(){$('sample-feedback').hidden=true;$('sample-feedback').textContent='';}
for(const button of sampleButtons)button.addEventListener('click',()=>{
 selected=button.dataset.sample;
 sampleButtons.forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
 $('mineral-choice').value='';clearFeedback();showSample();
});
for(const test of ['scratch','break'])$(test).addEventListener('click',()=>{tested[selected].add(test);clearFeedback();showSample();});
$('mineral-form').addEventListener('submit',event=>{
 event.preventDefault();
 const feedback=$('sample-feedback'); feedback.hidden=false;
 if(tested[selected].size<2){feedback.textContent='Run both tests on this specimen before filing your identification.';return;}
 const right=$('mineral-choice').value===specimens[selected].answer;
 feedback.textContent=right?'Identification supported. '+(selected==='a'?'Scratch resistance and the curved breaks fit quartz.':'Lower scratch resistance and the cleavage planes fit calcite.'):'The test results do not support that identification. Compare both results with the two-candidate key.';
});
$('mineral-choice').addEventListener('change',clearFeedback);showSample();
const states={
 granite:['Granite','An igneous rock that cooled slowly below the surface.',[['Weather the exposed rock','sand'],['Melt the rock','melt']]],
 sand:['Loose quartz-rich sand','Weathering produced grains; transport can deposit them in a new place.',[['Bury and cement the deposited grains','sandstone']]],
 sandstone:['Sandstone','Burial, compaction, and cement can turn the settled grains into a sedimentary rock.',[['Recrystallize under heat and pressure','quartzite'],['Weather the exposed rock','sand']]],
 quartzite:['Quartzite','A metamorphic rock that can form as quartz-rich sandstone recrystallizes without melting.',[['Weather the exposed rock','sand'],['Melt the rock','melt']]],
 melt:['Melt','In this example, melting produced a silica-rich liquid. Solid-state metamorphism is different.',[['Cool slowly below the surface','granite'],['Erupt and cool at the surface','rhyolite']]],
 rhyolite:['Rhyolite','An example of a fine-grained igneous rock formed from a rapidly cooled silica-rich melt.',[['Weather and sort the grains','sand'],['Melt the rock again','melt']]]
};
let trail=['granite'];
function drawCycle(focus=false){
 const [name,detail,paths]=states[trail[trail.length-1]];
 $('cycle-path').textContent=trail.map(key=>states[key][0]).join(' → ');
 $('cycle-state').textContent=name+': '+detail;
 $('cycle-actions').replaceChildren(...paths.map(([label,to])=>{
  const b=document.createElement('button');b.type='button';b.textContent=label;
  b.onclick=()=>{trail=[...trail.slice(-6),to];drawCycle(true);};
  return b;
 }));
 if(focus)$('cycle-actions').firstElementChild?.focus();
}
$('cycle-reset').onclick=()=>{trail=['granite'];drawCycle(true);};drawCycle();
})();
