(() => {
'use strict';
const choice=document.getElementById('fossil-choice'),feedback=document.getElementById('fossil-feedback');
const messages={
 record:'Supported. The leaf is present in one record; different preservation in the upper bed makes absence hard to interpret.',
 extinct:'Two different deposits do not establish the same opportunity for preservation. Non-detection is not a dated extinction.',
 abundant:'One impression records presence; it does not tell you how plentiful the plant was.'
};
document.getElementById('fossil-form').addEventListener('submit',e=>{e.preventDefault();feedback.textContent=messages[choice.value];feedback.hidden=false;});
choice.onchange=()=>{feedback.textContent='';feedback.hidden=true;};
})();
