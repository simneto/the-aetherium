(() => {
'use strict';
const $=id=>document.getElementById(id), pins=[...document.querySelectorAll('.cell-pin')], modes=[...document.querySelectorAll('[data-mode]')], key=$('cell-key');
const parts=new Map(cellParts.map((p,i)=>[p.id,{...p,number:i+1}]));
let mode='animal',active='nucleus';
function inspect(id){
 const p=parts.get(id);
 if(!p||(p.plantOnly&&mode!=='plant'))return;
 active=id;
 $('part-class').textContent=p.plantOnly?'Plant cell in this comparison':'Shared by the two cells';
 $('part-name').textContent=p.number+'. '+p.title;
 $('part-short').textContent=p.summary;
 $('part-body').textContent=p.body;
 for(const b of [...pins,...key.children])b.setAttribute('aria-pressed',String(b.dataset.part===id&&!b.hidden));
}
function setMode(target){
 mode=target;
 for(const b of modes)b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
 for(const kind of ['animal','plant'])$(kind+'-drawing').classList.toggle('plate-hidden',kind!==mode);
 $('plate-name').textContent=mode==='animal'?'Animal cell · schematic':'Plant leaf cell · schematic';
 pins.forEach(b=>{b.hidden=b.dataset.cell!==mode;});
 const options=cellParts.filter(p=>mode==='plant'||!p.plantOnly).map(p=>{
  const b=document.createElement('button');b.type='button';b.dataset.part=p.id;b.textContent=parts.get(p.id).number+'. '+p.title;b.onclick=()=>inspect(p.id);return b;
 });
 key.replaceChildren(...options);
 inspect(parts.get(active).plantOnly&&mode==='animal'?'nucleus':active);
}
pins.forEach(b=>b.onclick=()=>inspect(b.dataset.part));
modes.forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
setMode('animal');$('cell-interactive').hidden=false;
})();
