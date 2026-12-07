(() => {
'use strict';
const choice=document.getElementById('karst-choice'),feedback=document.getElementById('karst-feedback');
const answers={
 connected:'Supported. Detection at Spring West establishes a connection under the test conditions, not the exact route.',
 mapped:'The endpoints tell you a connection exists. Without additional observations you cannot locate each turn or branch.',
 never:'Non-detection during one sampling period cannot establish that water never reaches Spring East.'
};
document.getElementById('karst-form').addEventListener('submit',e=>{e.preventDefault();feedback.hidden=false;feedback.textContent=answers[choice.value];});
choice.onchange=()=>{feedback.hidden=true;feedback.textContent='';};
})();
