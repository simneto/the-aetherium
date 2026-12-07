(() => {
'use strict';
const $=id=>document.getElementById(id), controls=['rain','capacity','sealed'].map($);
const fmt=n=>new Intl.NumberFormat('en-US',{maximumFractionDigits:1}).format(n);
function basin(rain,capacity,sealed){
 const total=rain*10;
 const infiltrated=Math.min(rain,capacity)*(100-sealed)/10;
 return {total,infiltrated,runoff:total-infiltrated};
}
function show(letter,data){
 const row=$('numbers-'+letter), bar=$('bar-'+letter);
 row.replaceChildren();
 for(const [label,value] of [['Rain input',data.total],['Into soil',data.infiltrated],['Surface runoff',data.runoff]]){
  const labelEl=document.createElement('dt'), valueEl=document.createElement('dd');
  labelEl.textContent=label;valueEl.textContent=fmt(value)+' m³';
  row.append(labelEl,valueEl);
 }
 const percent=data.total?data.infiltrated*100/data.total:0;
 bar.firstElementChild.style.width=percent+'%';
 bar.lastElementChild.style.width=(data.total?100-percent:0)+'%';
}
function render(){
 const [rain,cap,sealed]=controls.map(el=>+el.value);
 $('rain-val').textContent=rain+' mm';$('capacity-val').textContent=cap+' mm';$('sealed-val').textContent=sealed+'%';
 $('basin-b-cover').textContent=sealed+'% sealed';
 const a=basin(rain,cap,10), b=basin(rain,cap,sealed);
 show('a',a);show('b',b);
 const diff=b.runoff-a.runoff;
 $('storm-difference').textContent=rain?(Math.abs(diff)<0.0000001?'Both basins produce the same modeled runoff.':'Basin B produces '+fmt(Math.abs(diff))+' m³ '+(diff>0?'more':'less')+' modeled runoff than Basin A.'):'No rain: both basins have zero infiltration and runoff.';
}
controls.forEach(el=>el.addEventListener('input',render));
$('compare-match').onclick=()=>{$('sealed').value=10;render();};
$('storm-reset').onclick=()=>{controls.forEach(el=>{el.value=el.defaultValue;});render();};render();
const bankNotes={
 a:'A: The outside of the bend is the first place to look for erosion and a steep cutbank in this example.',
 b:'B: The inside of the bend is the first place to look for sediment building a shallow point bar in this example.'
};
const banks=[...document.querySelectorAll('[data-bank]')];
function pick(bank){
 for(const b of banks)b.setAttribute('aria-pressed',String(b.dataset.bank===bank));
 for(const side of ['a','b'])$('bend-'+side).classList.toggle('picked',side===bank);
 $('bank-readout').textContent=bankNotes[bank];
}
banks.forEach(b=>b.onclick=()=>pick(b.dataset.bank));pick('a');
$('bank-form').addEventListener('submit',event=>{
 event.preventDefault();
 $('bank-feedback').hidden=false;
 $('bank-feedback').textContent=$('bar-choice').value==='b'?'Field check complete. The inside is where a point bar can grow as sediment settles.':'The outside more often loses material in a bend like this. Look for a point bar on the inside.';
});
$('bar-choice').onchange=()=>{$('bank-feedback').hidden=true;$('bank-feedback').textContent='';};
})();
