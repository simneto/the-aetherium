(() => {
  'use strict';
  if (!window.CSS || !CSS.supports('clip-path','inset(0 50% 0 0)')) return;
  for(const study of document.querySelectorAll('[data-echo]')){
    const ui=study.querySelector('.echo-interactive');
    const slider=ui.querySelector('input');
    const frame=ui.querySelector('.echo-frame');
    const strip=study.querySelector('.echo-separate');
    const toggle=study.querySelector('[data-echo-toggle]');
    const labels=[...ui.querySelectorAll('.echo-labels span')].map(x=>x.textContent);
    function update(){
      const left=Number(slider.value);
      frame.style.setProperty('--split',left+'%');
      slider.setAttribute('aria-valuetext',left+'% '+labels[0]+', '+(100-left)+'% '+labels[1]);
    }
    slider.addEventListener('input',update);
    toggle.addEventListener('click',()=>{
      strip.hidden=!strip.hidden;
      toggle.setAttribute('aria-expanded',String(!strip.hidden));
      toggle.textContent=strip.hidden?'Show both images separately':'Hide separate images';
    });
    update();
    strip.hidden=true;
    ui.hidden=false;
  }
})();
