(() => {
'use strict';
const $=id=>document.getElementById(id), slider=$('ice-cover');
const energy=300, ref=75, fmt=n=>Number(n.toFixed(1)).toString();
function budget(percent){
 const albedo=0.1+(0.6-0.1)*percent/100, reflected=energy*albedo;
 return {albedo,reflected,absorbed:energy-reflected};
}
function show(dest,b){
 dest.replaceChildren();
 for(const [k,v] of [['Albedo',fmt(b.albedo*100)+'%'],['Reflected',fmt(b.reflected)+' W/m²'],['Absorbed',fmt(b.absorbed)+' W/m²']]){
  const name=document.createElement('dt'), value=document.createElement('dd');name.textContent=k;value.textContent=v;dest.append(name,value);
 }
}
function render(){
 const cover=+slider.value, base=budget(ref), test=budget(cover), delta=test.absorbed-base.absorbed;
 $('ice-value').textContent=cover+'%';
 slider.setAttribute('aria-valuetext',cover+' percent sea-ice cover');
 $('ice-test-cover').textContent=cover+'% ice cover';
 $('ice-patch-test').style.width=cover+'%';
 show($('ice-ref'),base);show($('ice-test'),test);
 $('ice-summary').textContent=Math.abs(delta)<0.000001?'The two patches absorb the same amount of sunlight.':'The test patch absorbs '+fmt(Math.abs(delta))+' W/m² '+(delta>0?'more':'less')+' sunlight than the reference patch.';
}
slider.addEventListener('input',render);
for(const b of document.querySelectorAll('[data-cover]'))b.onclick=()=>{slider.value=b.dataset.cover;render();};
render();
const notes={
 floor:'A: A broad floor and steep walls form a U-shaped profile. It is a clue to past glaciation, not a compass reading.',
 grooves:'B: Rock fragments carried in moving ice can score bedrock. Parallel grooves, called striations, can preserve the axis of motion; the grooves alone need not tell you which way along it the ice moved.',
 ridge:'C: A moraine is debris deposited by ice. Its position can help mark a former glacier margin when the deposit is identified in the field.'
};
const markers=[...document.querySelectorAll('[data-marker]')];
function mark(key){
 markers.forEach(b=>{const chosen=b.dataset.marker===key;b.setAttribute('aria-pressed',String(chosen));$('mark-'+b.dataset.marker).classList.toggle('picked',chosen);});
 $('marker-text').textContent=notes[key];
}
markers.forEach(b=>b.onclick=()=>mark(b.dataset.marker));mark('floor');
const feedback=$('trace-feedback'), choice=$('trace-choice');
$('glacier-form').addEventListener('submit',e=>{
 e.preventDefault();feedback.hidden=false;
 feedback.textContent=choice.value==='grooves'?'Field check complete. Striations record the alignment of movement. Other clues may be needed to tell which way along that line the glacier flowed.':'Shape and deposits can show where ice has been. Look for the parallel marks made while the ice was moving.';
});
choice.onchange=()=>{feedback.hidden=true;feedback.textContent='';};
})();
