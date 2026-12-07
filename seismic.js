(() => {
'use strict';
const $=id=>document.getElementById(id), toggles=[...document.querySelectorAll('[data-station]')];
const readings={a:[20,40],b:[20,40],c:[16,32]};
for(const [key,[p,s]] of Object.entries(readings)){
 const article=document.createElement('article'),title=document.createElement('h4'),line=document.createElement('p');
 article.className='card';title.textContent='Station '+key.toUpperCase();
 line.textContent='P: '+p+' s · S: '+s+' s · Gap: '+(s-p)+' s · Distance: '+6*(s-p)+' km';
 article.append(title,line);$('station-readings').append(article);
}
function update(){
 const shown=[];
 for(const t of toggles){
  const k=t.dataset.station;
  if(t.checked)shown.push(k.toUpperCase());
  document.querySelector('[data-ring="'+k+'"]').classList.toggle('ring-hidden',!t.checked);
 }
 $('map-readout').textContent=shown.length?'Showing distance rings for '+shown.join(', ')+'. Compare their edges.':'No distance rings selected.';
}
toggles.forEach(t=>t.addEventListener('change',update));
$('station-reset').onclick=()=>{toggles.forEach(t=>{t.checked=t.defaultChecked;});update();};
update();
const choice=$('epicenter-choice'),feedback=$('epicenter-feedback');
$('epicenter-form').addEventListener('submit',e=>{
 e.preventDefault(); feedback.hidden=false;
 feedback.textContent={
 north:'Field check complete. North fits both 120 km rings and lies 96 km from Station C.',
 south:'South fits Stations A and B, but it is 288 km from C. The third station measured a distance of 96 km.',
 center:'Center is only 72 km from A and B, but both stations measured 120 km.'
 }[choice.value];
});
choice.onchange=()=>{feedback.hidden=true;feedback.textContent='';};
})();
