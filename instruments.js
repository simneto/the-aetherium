(() => {
'use strict';
const $=id=>document.getElementById(id),byId=x=>instruments.find(i=>i.id===x);
function make(tag,text,attributes={}){
 const n=document.createElement(tag);if(text!=null)n.textContent=text;
 Object.entries(attributes).forEach(([k,v])=>n.setAttribute(k,v));return n;
}
function a([label,url]){return make('a',label,{href:url});}
const diagrams={
 mirror:['Single telescope mirror', '<path d="M80 39 Q119 100 80 161 M80 40 L238 100 L80 160 M20 72H106 M20 129H106"/> <circle cx="238" cy="100" r="6"/>'],
 segmented:['Segmented mirror', '<path d="M160 45l21 12v24l-21 12-21-12V57Z M139 81l21 12v24l-21 12-21-12V93Z M181 81l21 12v24l-21 12-21-12V93Z M160 117l21 12v24l-21 12-21-12v-24Z M118 45l21 12v24l-21 12-21-12V57Z M202 45l21 12v24l-21 12-21-12V57Z"/>'],
 shells:['Nested X-ray mirrors', '<path d="M64 40Q147 40 242 99 M64 63Q148 62 242 99 M64 138Q148 139 242 99 M64 161Q147 160 242 99 M16 42h56 M16 64h56 M16 139h56 M16 159h56"/> <circle cx="242" cy="99" r="7"/>'],
 array:['Radio dishes on three branches', '<path d="M160 104V35 M160 104l82 59 M160 104l-82 59"/> <circle cx="160" cy="35" r="10"/><circle cx="160" cy="70" r="9"/><circle cx="160" cy="104" r="9"/><circle cx="205" cy="136" r="9"/><circle cx="243" cy="163" r="10"/><circle cx="115" cy="136" r="9"/><circle cx="77" cy="163" r="10"/>'],
 transit:['Star with an orbiting planet and a dip in its light curve','<circle cx="161" cy="51" r="28"/><circle cx="164" cy="52" r="9" fill="#111c26"/><path d="M34 138h89l22 22h32l20-22h89 M34 175h252"/>'],
 interferometer:['Two arms of a laser interferometer', '<path d="M95 150V36 M95 150h187 M84 36h22 M282 139v22 M17 150h78 M95 150v32 M84 182h22"/> <rect x="90" y="145" width="10" height="10" transform="rotate(45 95 150)"/>']
};
function figure(key){
 const [label,marks]=diagrams[key];
 const fig=make('figure',null,{class:'instrument-figure'});
 // The schematic templates are fixed bundled artwork, not user data.
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 320 200');svg.setAttribute('aria-hidden','true');
 svg.innerHTML='<g fill="none" stroke="#e7c789" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+marks+'</g>';
 fig.append(svg,make('figcaption',label+' · schematic, not to scale'));
 return fig;
}
const picker=$('instrument-picker'), cards=$('instrument-comparison');
const first=$('first-instrument'),second=$('second-instrument');
const brevity={hubble:'Hubble',webb:'Webb',chandra:'Chandra',vla:'VLA',tess:'TESS',ligo:'LIGO'};
const buttons=new Map();
let picked=byId(location.hash.slice(1))||instruments[0];
for(const record of instruments){
 const control=make('button',brevity[record.id],{type:'button','aria-label':'Inspect '+brevity[record.id],'aria-pressed':'false'});
 control.onclick=()=>{picked=record;history.replaceState(null,'','#'+record.id);render();};
 picker.append(control);buttons.set(record.id,control);
 for(const s of [first,second])s.append(make('option',brevity[record.id],{value:record.id}));
}
function titled(label,value){
 const p=make('p');p.append(make('strong',label+': '),document.createTextNode(value));return p;
}
function render(){
 for(const [key,button] of buttons)button.setAttribute('aria-pressed',String(key===picked.id));
 const copy=make('div');
 copy.append(make('span',picked.type,{class:'badge science'}),make('h3',picked.name,{id:'instrument-title'}),
  titled('Band or signal',picked.band),titled('What it measures',picked.measure),titled('A useful observation',picked.example),
  titled('What it cannot tell you alone',picked.limit));
 const links=make('div',null,{class:'card-actions'});links.append(a(picked.next),a(picked.source));copy.append(links);
 const body=make('div',null,{class:'instrument-card'});body.append(copy,figure(picked.diagram));
 $('instrument-detail').replaceChildren(body);$('instrument-status').textContent='Showing '+picked.name;
}
window.addEventListener('hashchange',()=>{const record=byId(location.hash.slice(1));if(record){picked=record;render();}});
first.value='hubble';second.value='webb';
function compare(){
 cards.replaceChildren();
 for(const record of [byId(first.value),byId(second.value)]){
   const box=make('article',null,{class:'card'});
   box.append(make('h3',record.name),titled('Band or signal',record.band),titled('What it measures',record.measure),titled('Limit',record.limit));
   cards.append(box);
 }
}
first.addEventListener('change',compare);second.addEventListener('change',compare);
const briefs=[
 ['Read an exoplanet atmosphere','Compare absorption across infrared wavelengths during a transit.','webb','Webb is built for infrared spectra; a transit photometer identifies brightness dips but alone cannot attribute them to particular molecules.'],
 ['Find a regular stellar dimming','Measure how much a star’s brightness drops at recurring intervals.','tess','TESS is designed to search stellar light curves for transit candidates. Follow-up is still needed.'],
 ['Catch a merging compact pair','Record a passing gravitational wave as differential strain rather than photons arriving from the source.','ligo','LIGO tracks strain. Surveying incoming electromagnetic light is not enough to measure this signal.']
];
for(const [index,[heading,task,answer,lesson]] of briefs.entries()){
 const card=make('article',null,{class:'card'});
 const form=make('form',null,{class:'brief-controls'}),label=make('label','Choose an instrument',{for:'brief-'+index});
 const select=make('select',null,{id:'brief-'+index,required:'required','aria-label':'Instrument for: '+heading});
 select.append(make('option','Select a candidate',{value:''}));
 for(const i of instruments)select.append(make('option',brevity[i.id],{value:i.id}));
 const msg=make('p','',{class:'verdict',role:'status'});msg.hidden=true;
 form.append(label,select,make('button','Check choice',{type:'submit'}),msg);
 form.addEventListener('submit',event=>{
  event.preventDefault();msg.hidden=false;msg.textContent=select.value===answer?lesson:'That instrument is useful for other work. Compare what it measures with the signal named in this brief, then try again.';
 });
 select.addEventListener('change',()=>{msg.hidden=true;msg.textContent='';});
 card.append(make('h3',heading),make('p',task),form);$('brief-cards').append(card);
}
render();compare();
})();
