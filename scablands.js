(() => {
'use strict';
const choice=document.getElementById('scab-choice'),feedback=document.getElementById('scab-feedback');
const messages={
 falls:'A large falls can support powerful flow, but its size alone cannot separate events in time.',
 coarse:'Two coarse beds can record pulses within one flood. Look for evidence that conditions changed between them.',
 fine:'Supported. Time elapsed while the fine lake layers accumulated between the flood deposits.'
};
document.getElementById('scab-form').addEventListener('submit',event=>{
 event.preventDefault();feedback.textContent=messages[choice.value];feedback.hidden=false;
});
choice.onchange=()=>{feedback.hidden=true;feedback.textContent='';};
})();
