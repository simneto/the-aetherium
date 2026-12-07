(() => {
'use strict';
const $=id=>document.getElementById(id),controls=$('limb-controls'),diagram=document.querySelector('.limb-plates');
function choose(id){
 const [name,summary,...notes]=limbData[id];
 for(const b of controls.children)b.setAttribute('aria-pressed',String(b.dataset.boneChoice===id));
 for(const g of diagram.querySelectorAll('[data-bone]'))g.classList.toggle('highlight',g.dataset.bone===id);
 diagram.classList.add('is-filtered');
 $('limb-name').textContent=name;$('limb-summary').textContent=summary;
 const terms=['Human arm','Bat wing','Whale flipper'];
 $('limb-notes').replaceChildren(...terms.flatMap((term,i)=>{
  const dt=document.createElement('dt'),dd=document.createElement('dd');
  dt.textContent=term;dd.textContent=notes[i];return [dt,dd];
 }));
}
for(const [id,data] of Object.entries(limbData)){
 const b=document.createElement('button');b.type='button';b.dataset.boneChoice=id;b.textContent=data[0];b.onclick=()=>choose(id);controls.append(b);
}
choose('humerus');controls.hidden=false;$('limb-inspector').hidden=false;
})();
