(() => {
'use strict';
const settings=[...document.querySelectorAll('[data-map-layer]')], names={relief:'elevation contours',units:'surface units',trace:'contact trace'};
function update(){
 const showing=[];
 for(const control of settings){
  const name=control.dataset.mapLayer;
  document.querySelector('[data-drawing="'+name+'"]').classList.toggle('layer-off',!control.checked);
  if(control.checked)showing.push(names[name]);
 }
 document.getElementById('overlay-status').textContent=showing.length?'Visible layers: '+showing.join(', ')+'.':'No layers selected; the map shows only the background and north marker.';
}
settings.forEach(control=>control.addEventListener('change',update));
document.getElementById('overlay-reset').onclick=()=>{settings.forEach(control=>{control.checked=control.defaultChecked;});update();};
update();
})();
