(() => {
'use strict';
const $=id=>document.getElementById(id), chart=$('coast-chart'), choice=$('coast-date');
const rows=[...$('coast-data').rows].map(el=>{
 const cells=[...el.cells].map(cell=>cell.textContent.trim());
 return {el,label:cells[0],year:Number(cells[0]),observed:Number(cells[1].replaceAll(',','')),modeled:Number(cells[2].replaceAll(',',''))};
});
const shape=(tag,attrs,label)=>{
 const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));
 if(label)el.textContent=label;
 return el;
};
const fmt=new Intl.NumberFormat('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}),x=y=>96+(y-1932)*5.5, y=a=>236-(a-14000)*.032;
for(const d of rows){const opt=document.createElement('option');opt.value=d.label;opt.textContent=d.label;choice.append(opt);}
for(const v of [14000,16000,18000,20000]){
 chart.append(shape('line',{x1:92,y1:y(v),x2:567,y2:y(v),stroke:'#536d78'}),shape('text',{x:84,y:y(v)+6,'text-anchor':'end'},v.toLocaleString('en-US')));
}
for(const v of [1932,1956,1980,2004,2016])chart.append(shape('text',{x:x(v),y:265,'text-anchor':'middle'},String(v)));
chart.append(shape('text',{x:18,y:23},'km²'));
const points=shape('g',{'aria-hidden':'true'});chart.append(points);
function render(){
 const selected=rows.find(d=>d.label===choice.value);
 points.replaceChildren(shape('path',{d:'M'+x(selected.year)+' 32V236',stroke:'#ded3b5','stroke-width':1.5,'stroke-dasharray':'5 5'}));
 for(const d of rows){
  d.el.classList.toggle('selected',d===selected);
  if($('coast-show-modeled').checked)points.append(shape('circle',{cx:x(d.year),cy:y(d.modeled),r:d===selected?8:5,fill:'#91deda',stroke:'#16252e','stroke-width':2}));
  if($('coast-show-observed').checked){
   const s=d===selected?12:8;
   points.append(shape('rect',{x:x(d.year)-s/2,y:y(d.observed)-s/2,width:s,height:s,fill:'#f8ce88',stroke:'#332b29','stroke-width':1.5}));
  }
 }
 $('coast-readout').textContent=selected.label+': observed '+fmt.format(selected.observed)+' km²; modeled '+fmt.format(selected.modeled)+' km².';
}
for(const id of ['coast-show-observed','coast-show-modeled','coast-date'])$(id).addEventListener('change',render);
choice.value=rows[rows.length-1].label;render();$('coast-chart-area').hidden=false;
})();
