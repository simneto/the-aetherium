(() => {
'use strict';
const $=id=>document.getElementById(id);
function e(tag,text,attrs={}){
 const n=document.createElement(tag);if(text!=null)n.textContent=text;
 for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;
}
const link=([label,href])=>e('a',label,{href});
const stages=[
 ['Measured','Strong-field gravity','The GW150914 waveform supplied real data to compare with general relativity. Agreement within the reported sensitivity constrains certain deviations. It does not demonstrate that gravity is quantum.','strong-gravity-test',frontierRefs.gw],
 ['Calculated in a regime','Low-energy quantum gravity','A theory can give useful predictions within a specific range without being the final description of nature. Effective field theory makes that distinction explicit.','effective-gravity',frontierRefs.eft],
 ['Candidate framework','Quantum geometry','One line of research asks whether certain measurements of geometry take discrete values. A result inside a formalism is a claim about that formalism until it connects to an observation.','quantum-geometry',frontierRefs.loop],
 ['Candidate correspondence','Holographic duality','Certain gravitational and nongravitational descriptions may encode the same system. This is a theoretical tool in particular settings, not direct evidence about the shape or origin of our whole universe.','holographic-duality',frontierRefs.holography],
 ['Proposed test','Gravity and entanglement','A proposed test asks whether a gravitational interaction can contribute to observable entanglement under stated assumptions. To interpret any future result, look carefully at how ordinary interactions and competing explanations are handled.','tabletop-gravity',frontierRefs.witness],
];
for (const [stage,title,copy,slug,source] of stages) {
 const card=e('article',null,{class:'card dossier-card'});
 const actions=e('div',null,{class:'card-actions'});
 actions.append(link(['Compendium note','compendium.html#'+slug]),link(source));
 card.append(e('span',stage,{class:'dossier-stage'}),e('h3',title),e('p',copy),actions);$('dossier').append(card);
}
const claimCards=[
 ['A merger signal is consistent with the predicted waveform within the measurement sensitivity.','Observation and comparison','This statement is tied to a measured event and the precision of the comparison. It does not verify every possible prediction.'],
 ['Within a specified framework, a derivation gives discrete values of an area operator.','Theoretical calculation','The result follows within the formulation. It is not itself a recorded measurement of area.'],
 ['Set up two masses and ask whether their gravity can mediate detectable entanglement.','Experimental proposal','This describes a test to perform. A proposal does not establish that the expected effect has been observed.'],
];
const types=['Observation and comparison','Theoretical calculation','Experimental proposal'];
for(const [i,[text,answer,why]] of claimCards.entries()){
 const root=e('article',null,{class:'card'});
 const form=e('form',null,{class:'claim-form'});
 const name='claim-'+i, choose=e('select',null,{id:name,required:'required','aria-label':'Classify claim '+(i+1)});
 choose.append(e('option','Choose a category',{value:''}));
 for(const t of types)choose.append(e('option',t,{value:t}));
 const response=e('p',null,{role:'status',class:'verdict'});response.hidden=true;
 form.append(e('label','Classify claim '+(i+1),{for:name}),choose,e('button','Check claim',{type:'submit'}),response);
 form.addEventListener('submit',evt=>{
  evt.preventDefault();response.hidden=false;
  response.textContent=choose.value===answer?why:'Not quite. Was something measured, derived from assumptions, or proposed as a test?';
 });
 choose.addEventListener('change',()=>{response.hidden=true;response.textContent='';});
 root.append(e('h3','Claim '+(i+1)),e('p',text),form);$('claim-cards').append(root);
}
const x=$('model-x'),err=$('model-error'),board=$('model-plot');
const ns='http://www.w3.org/2000/svg';
function svg(name,attr,txt){
 const n=document.createElementNS(ns,name);for(const [k,v] of Object.entries(attr))n.setAttribute(k,v);
 if(txt!=null)n.textContent=txt;return n;
}
const px=v=>48+v*541,py=v=>211-v*91;
function plot(){
 const point=Number(x.value),uncertainty=Number(err.value),pA=point,pB=point+point*point;
 const gap=pB-pA, overlap=gap<=2*uncertainty+1e-10, f=n=>n.toFixed(2);
 $('x-readout').textContent=f(point);$('error-readout').textContent=f(uncertainty);
 $('prediction-readout').textContent='At x = '+f(point)+': A predicts '+f(pA)+', B predicts '+f(pB)+'. Separation: '+f(gap)+'.';
 $('overlap-readout').textContent=(overlap?'The intervals overlap or touch.':'The intervals are separate.')+' A: '+f(pA-uncertainty)+' to '+f(pA+uncertainty)+'. B: '+f(pB-uncertainty)+' to '+f(pB+uncertainty)+'.';
 board.replaceChildren();
 for (const y of [0,.5,1,1.5,2]){
  board.append(svg('line',{x1:px(0),x2:px(1),y1:py(y),y2:py(y),stroke:'#344b57'}),svg('text',{x:38,y:py(y)+4,'text-anchor':'end',fill:'#c0cfd2','font-size':12},y));
 }
 for (const t of [0,.25,.5,.75,1])board.append(svg('text',{x:px(t),y:233,'text-anchor':'middle',fill:'#c0cfd2','font-size':12},t));
 board.append(svg('line',{x1:px(point),x2:px(point),y1:20,y2:220,stroke:'#d5dee1','stroke-dasharray':'4 5',opacity:.6}));
 const plots=[['A',u=>u,'#aedfe1'],['B',u=>u+u*u,'#f3d19a']];
 for(const [index,[name,fn,color]] of plots.entries()){
  const points=Array.from({length:101},(_,i)=>i/100).map(i=>px(i).toFixed(2)+','+py(fn(i)).toFixed(2)).join(' ');
  board.append(svg('polyline',{points,fill:'none',stroke:color,'stroke-width':2.5,'stroke-dasharray':index?'6 3':'none'}));
  const dx=px(point)+(index?5:-5),y=fn(point);
  board.append(svg('line',{x1:dx,x2:dx,y1:py(y-uncertainty),y2:py(y+uncertainty),stroke:color,'stroke-width':4}),svg('circle',{cx:px(point),cy:py(y),r:4,fill:color}));
  board.append(svg('text',{x:65+index*80,y:18,fill:color,'font-size':13},'Model '+name));
 }
}
x.addEventListener('input',plot);err.addEventListener('input',plot);
$('bench-reset').addEventListener('click',()=>{x.value='0.20';err.value='0.08';plot();});
plot();
})();
