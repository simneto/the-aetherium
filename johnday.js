(() => {
'use strict';
const choice=document.getElementById('john-choice'), feedback=document.getElementById('john-feedback');
const messages={
 equal:'The two ash falls constrain a range. Nothing here establishes its midpoint as the exact age.',
 bracket:'Supported. Sediment accumulated after the 30-million-year ash fall and before the 29-million-year fall.',
 older:'The middle bed lies above the older ash, so in this undisturbed sequence it was deposited later, not earlier.'
};
document.getElementById('john-form').addEventListener('submit',e=>{
 e.preventDefault();feedback.textContent=messages[choice.value];feedback.hidden=false;
});
choice.onchange=()=>{feedback.hidden=true;feedback.textContent='';};
})();
