(() => {
'use strict';
const $=id=>document.getElementById(id),left=$('compare-left'),right=$('compare-right'),results=$('compare-results');
const originals=new Map([...$('original-cards').querySelectorAll('[data-landscape]')].map(el=>[el.dataset.landscape,el]));
for(const select of [left,right]){
 for(const [key,card] of originals){
  const option=document.createElement('option');option.value=key;option.textContent=card.querySelector('h3').textContent;select.append(option);
 }
}
function readUrl(){
 const config=new URLSearchParams(location.search);
 left.value=originals.has(config.get('left'))?config.get('left'):'canyon';
 right.value=originals.has(config.get('right'))?config.get('right'):'smokies';
}
function render(updateUrl){
 results.replaceChildren(...[left.value,right.value].map(key=>{
  const card=originals.get(key).cloneNode(true);card.removeAttribute('id');card.removeAttribute('data-landscape');return card;
 }));
 const first=left.selectedOptions[0].textContent, second=right.selectedOptions[0].textContent;
 $('compare-status').textContent=left.value===right.value?'Both columns show '+first+'. Choose another case to see a contrast.':'Comparing '+first+' and '+second+'.';
 if(updateUrl){
  const params=new URLSearchParams(location.search);params.set('left',left.value);params.set('right',right.value);
  try{history.replaceState(null,'','?'+params.toString()+location.hash);}catch{}
 }
}
for(const el of [left,right])el.addEventListener('change',()=>render(true));
$('compare-swap').onclick=()=>{const old=left.value;left.value=right.value;right.value=old;render(true);};
window.addEventListener('popstate',()=>{readUrl();render(false);});
readUrl();render(false);$('compare-cases').hidden=false;
})();
