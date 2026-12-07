(() => {
'use strict';
const $=id=>document.getElementById(id), selects=[$('aral-left'),$('aral-right')];
const frames=new Map([...$('aral-gallery').querySelectorAll('[data-year]')].map(el=>[el.dataset.year,el]));
for(const select of selects)for(const [year,el] of frames){
 const opt=document.createElement('option');opt.value=year;opt.textContent=el.querySelector('h3').textContent;select.append(opt);
}
selects[0].value='1977';selects[1].value='2024';
function render(){
 const [left,right]=selects.map(el=>el.value);
 $('aral-pair').replaceChildren(...[left,right].map(year=>{
  const frame=frames.get(year).cloneNode(true); frame.removeAttribute('id');frame.removeAttribute('data-year');
  frame.querySelector('img').loading='eager';
  return frame;
 }));
 $('aral-status').textContent=left===right?'Both frames show '+left+'. Choose a different date to see the shoreline change.':'Comparing the '+left+' and '+right+' mosaics.';
}
selects.forEach(el=>el.addEventListener('change',render));
render();$('aral-compare').hidden=false;
})();
