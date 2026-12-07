(() => {
'use strict';
const notes={
 a:'A lies beneath B. In this model the sedimentary layers have not been overturned, so A was deposited before B.',
 b:'B sits on A. The dike passes through B, so B had already formed when the intrusion occurred.',
 c:'C cuts through A and B, then stops at the wavy boundary. C is younger than both beds, but older than the erosion surface.',
 d:'The wavy boundary truncates both older layers and the dike. It represents missing rock or missing deposition, not a bed of its own.',
 e:'E was deposited on top of the erosion surface. It is not cut by the dike and is the youngest event shown.'
};
const buttons=[...document.querySelectorAll('[data-feature]')];
function inspect(key){
 for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.feature===key));
 for(const shape of document.querySelectorAll('[data-unit]'))shape.classList.toggle('selected',shape.dataset.unit===key);
 document.getElementById('feature-note').textContent=notes[key];
}
for(const b of buttons)b.addEventListener('click',()=>inspect(b.dataset.feature));
inspect('a');
const form=document.getElementById('strata-form'), feedback=document.getElementById('strata-feedback');
form.addEventListener('submit',event=>{
 event.preventDefault();
 const data=new FormData(form);
 const first=data.get('order')==='correct', second=data.get('gap')==='correct';
 const timeline=first?'The sequence fits.':data.get('order')==='dike-first'?'C cuts through B, so the shale was already there before the dike.':'C ends at the erosion surface and never cuts the gravel. Put the dike before erosion and gravel.';
 const gap=second?'The drawing establishes the gap, not how long it lasted.':'Line width is a drawing convention, not a time measurement. You’d need independent age constraints to estimate the gap.';
 feedback.hidden=false;
 feedback.textContent=(first&&second?'Field check complete. ':'')+timeline+' '+gap;
});
form.addEventListener('change',()=>{feedback.hidden=true;feedback.textContent='';});
})();
