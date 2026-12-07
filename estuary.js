(() => {
'use strict';
const $=id=>document.getElementById(id);
const nodes={
 algae:['Phytoplankton','Producer','Photosynthetic organisms suspended in water. Some zooplankton graze on them.',135,390,'producer'],
 marsh:['Marsh plants','Producer','Marsh plants use sunlight to grow. Dead fragments contribute to detritus in the water and sediment.',450,390,'producer'],
 detritus:['Detritus','Nonliving resource','Dead organic material supports organisms that feed on it or associated microbes. It is not a living producer.',450,298,'resource'],
 plankton:['Zooplankton','Consumer','In this web zooplankton graze on phytoplankton, and juvenile fish eat them.',100,217,'consumer'],
 shrimp:['Grass shrimp','Consumer','This modeled route feeds shrimp through detrital material. Real shrimp diets vary.',360,217,'consumer'],
 juvenile:['Juvenile fish','Consumer','Two pathways reach these fish in the diagram. The paths show possible feeding, not how much the fish eat.',230,126,'consumer'],
 predator:['Predatory fish','Consumer','Larger predatory fish can feed on smaller fish. The diagram leaves out many other possible prey.',330,43,'consumer']
};
const links=[
 ['algae','plankton'],['marsh','detritus','input'],['detritus','shrimp'],['plankton','juvenile'],['shrimp','juvenile'],['juvenile','predator']
];
const plate=$('web-plate'), buttons=new Map(), edges=[], scenarios=[...document.querySelectorAll('[data-scenario]')];
let selected='juvenile',scenario='full';
for(const [id,[title,role,desc,x,y,type]] of Object.entries(nodes)){
 const b=document.createElement('button');b.type='button';b.className='web-node';b.dataset.node=id;b.dataset.role=type;
 b.style.setProperty('--node-x',x/6+'%');b.style.setProperty('--node-y',y/4.4+'%');b.textContent=title;
 b.onclick=()=>{selected=id;render();};buttons.set(id,b);plate.append(b);
}
for(const [from,to,kind] of links){
 const [, , ,x1,y1]=nodes[from], [,,,x2,y2]=nodes[to];
 const edge=document.createElementNS('http://www.w3.org/2000/svg','path');
 edge.setAttribute('d','M '+x1+' '+(y1-31)+' Q '+x1+' '+((y1+y2)/2)+' '+x2+' '+(y2+34));
 edge.setAttribute('class','web-edge'+(kind?' '+kind:''));$('web-lines').append(edge);edges.push({from,to,edge});
}
function render(){
 const missing=scenario==='no-plankton'?'plankton':null;
 if(selected===missing)selected='juvenile';
 for(const b of scenarios)b.setAttribute('aria-pressed',String(b.dataset.scenario===scenario));
 for(const [id,b] of buttons){b.disabled=id===missing;b.setAttribute('aria-pressed',String(id===selected));}
 const active=edges.filter(({from,to})=>from!==missing&&to!==missing);
 for(const e of edges){
  e.edge.classList.toggle('removed',!active.includes(e));
  e.edge.classList.toggle('hot',e.from===selected||e.to===selected);
 }
 const [name,role,desc]=nodes[selected];
 $('web-name').textContent=name;$('web-role').textContent=role;$('web-description').textContent=desc;
 const list=(where,which)=>active.filter(e=>e[where]===selected).map(e=>nodes[e[which]][0]).join(', ')||'No link shown.';
 $('web-upstream').textContent=selected==='algae'||selected==='marsh'?'Sunlight supplies energy; it is not drawn as a node.':list('to','from');
 $('web-downstream').textContent=list('from','to');
 $('web-note').textContent=missing?'Zooplankton links are hidden. The detritus → grass shrimp → juvenile fish route is still shown. The model does not tell you if it can supply enough food.':'Both routes are visible. Choose a node to highlight the links that connect directly to it.';
}
for(const b of scenarios)b.onclick=()=>{scenario=b.dataset.scenario;render();};
render();$('web-interactive').hidden=false;
})();
