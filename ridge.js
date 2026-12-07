(() => {
'use strict';
const $=id=>document.getElementById(id),age=$('ridge-age'),model=[$('equal'),$('unequal')];
const edges=[0,.7,1.5,2.7,3.1,4], layers=['N','R','N','R','N'];
let faster=false;
const fmt=x=>Number(x.toFixed(1)).toString();
function render(){
 const ageNow=Number(age.value);
 let index=0; while(index<layers.length-1&&ageNow>=edges[index+1])index++;
 const east=faster?3:2, west=2;
 const distance=rate=>fmt(rate*ageNow*10);
 $('ridge-readout').textContent=fmt(ageNow)+' million years old · '+(layers[index]==='N'?'Normal':'Reversed')+' polarity. West: '+distance(west)+' km at '+west+' cm/year. East: '+distance(east)+' km at '+east+' cm/year. Full rate: '+(west+east)+' cm/year.';
 for (const [id,rate,reverse] of [['west-bands',west,true],['east-bands',east,false]]){
  const box=$(id);box.replaceChildren();
  box.style.setProperty('--span',100*rate/3+'%');
  const order=layers.map((_,i)=>i);
  if(reverse)order.reverse();
  for(const i of order){
   const band=document.createElement('span');
   band.className='ridge-band '+(layers[i]==='N'?'normal':'reversed')+(i===index?' selected':'');
   band.style.flexBasis=100*(edges[i+1]-edges[i])/4+'%';
   band.textContent=layers[i];
   box.append(band);
  }
 }
}
model.forEach((b,i)=>b.addEventListener('click',()=>{faster=Boolean(i);model.forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)));render();}));
age.addEventListener('input',render);render();
const form=$('ridge-form'),feedback=$('ridge-feedback');
form.addEventListener('submit',e=>{
 e.preventDefault();
 const answer=new FormData(form).get('reason');
 feedback.textContent={
  faster:'Field check complete. Both bands mark the same time. The eastern side’s greater distance reflects its higher spreading rate in this model.',
  older:'Distance is only an age indicator when you know the rate on that side. Here the bands were picked at the same age.',
  unique:'Several separate bands have normal polarity. Match a sequence of reversals against independently dated evidence.'
 }[answer];
 feedback.hidden=false;
});
form.addEventListener('change',()=>{feedback.hidden=true;feedback.textContent='';});
})();
