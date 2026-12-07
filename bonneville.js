(() => {
'use strict';
const modes=[...document.querySelectorAll('[data-profile]')];
const text={
 full:'While full: A and B mark the same water level on opposite sides of the basin.',
 after:'After uneven rebound: marker A is higher than B. The markers were formed at the same level, but the land beneath them did not rise by the same amount.'
};
for(const button of modes)button.onclick=()=>{
 for(const b of modes){
  const active=b===button;
  b.setAttribute('aria-pressed',String(active));
  document.querySelector('[data-layer="'+b.dataset.profile+'"]').classList.toggle('bonne-hidden',!active);
 }
 document.getElementById('bonne-profile-note').textContent=text[button.dataset.profile];
};
})();
