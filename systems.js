(() => {
'use strict';
const $=id=>document.getElementById(id);
const capture=$('capture'),list=$('stock-bars');
let stocks=[40,30,30],tick=0;
const names=['Atmosphere','Biosphere','Water'];
const renderCarbon=()=>{
 $('capture-value').textContent=capture.value+'%';
 list.replaceChildren();
 names.forEach((name,i)=>{
  const item=document.createElement('li'), label=document.createElement('label'), m=document.createElement('meter');
  m.id='system-stock-'+i;m.min=0;m.max=100;m.value=stocks[i];m.textContent=stocks[i].toFixed(2);
  label.htmlFor=m.id;label.textContent=name+': '+stocks[i].toFixed(2)+' units';item.append(label,m);list.append(item);
 });
 $('carbon-readout').textContent='Step '+tick+'. Closed total: '+stocks.reduce((a,b)=>a+b,0).toFixed(2)+' units.';
};
$('carbon-step').onclick=()=>{
 const [air,life,water]=stocks;
 const airLife=air*(+capture.value/100), lifeAir=life*.10, airWater=air*.04, waterAir=water*.02;
 stocks=[air-airLife-airWater+lifeAir+waterAir,life+airLife-lifeAir,water+airWater-waterAir];
 tick++;renderCarbon();
};
$('carbon-reset').onclick=()=>{stocks=[40,30,30];tick=0;capture.value='10';renderCarbon();};
capture.addEventListener('input',()=>{$('capture-value').textContent=capture.value+'%';});
const rate=$('map-rate'), seed=$('map-seed'), chart=$('system-plot');
const ns='http://www.w3.org/2000/svg';
function svg(tag,attrs,text){const el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);if(text!=null)el.textContent=text;return el;}
const px=i=>43+i*9.2, py=v=>198-v*168;
function chartMap(){
 const r=+rate.value, eps=+seed.value;
 $('rate-value').textContent=r.toFixed(2);$('seed-value').textContent=eps.toFixed(3);
 const one=[.31], two=[.31+eps];
 for(let n=0;n<60;n++){
  const a=one.at(-1),b=two.at(-1);
  one.push(r*a*(1-a));two.push(r*b*(1-b));
 }
 chart.replaceChildren();
 for(const value of [0,.25,.50,.75,1]){
  chart.append(svg('line',{x1:43,x2:595,y1:py(value),y2:py(value),stroke:'#344b57'}));
  chart.append(svg('text',{x:35,y:py(value)+4,fill:'#c0cfd2','text-anchor':'end','font-size':12},value));
 }
 for(const step of [0,15,30,45,60])chart.append(svg('text',{x:px(step),y:219,fill:'#c0cfd2','text-anchor':'middle','font-size':12},step));
 for(const [i,arr] of [one,two].entries()){
  const color=i?'#f3d19a':'#aedfe1';
  chart.append(svg('polyline',{points:arr.map((y,n)=>px(n).toFixed(2)+','+py(y).toFixed(2)).join(' '),stroke:color,fill:'none','stroke-width':2,'stroke-dasharray':i?'5 4':'none'}));
  chart.append(svg('text',{x:60+i*110,y:18,fill:color,'font-size':13},i?'Run B (dashed)':'Run A (solid)'));
 }
 const values=one.map((v,i)=>Math.abs(v-two[i]));
 $('map-readout').textContent='After 60 steps: A = '+one.at(-1).toFixed(3)+', B = '+two.at(-1).toFixed(3)+'. Largest separation in this run: '+Math.max(...values).toFixed(3)+'.';
}
for(const control of [rate,seed])control.addEventListener('input',chartMap);
document.querySelectorAll('[data-r]').forEach(btn=>btn.onclick=()=>{rate.value=btn.dataset.r;chartMap();});
renderCarbon();chartMap();
})();
