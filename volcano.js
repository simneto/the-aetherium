(() => {
'use strict';
const stages=[...document.querySelectorAll('[data-stage]')];
const notes={
 before:'Before: the valley already carried water; the later avalanche filled part of the existing drainage.',
 deposit:'After the collapse: debris filled part of the North Fork Toutle valley. This view shows the deposit before streams cut into it.',
 river:'Later: channels eroded into the debris. River transport moved part of that material farther downstream.'
};
for (const button of stages)button.onclick=()=>{
 const key=button.dataset.stage;
 for(const choice of stages){
  const on=choice===button;
  choice.setAttribute('aria-pressed',String(on));
  document.querySelector('[data-drawing="'+choice.dataset.stage+'"]').classList.toggle('volcano-hidden',!on);
 }
 document.getElementById('volcano-note').textContent=notes[key];
};
})();
