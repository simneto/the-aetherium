(() => {
'use strict';
const $=id=>document.getElementById(id);
const sceneForHash=()=>viewfinderScenes.find(x=>x.id===location.hash.slice(1))||viewfinderScenes[0];
let scene=sceneForHash(),details=false,spot=0;
const controls=$('viewfinder-scenes'),quiet=$('quiet-dialog'),quietOpen=$('quiet-open');
const picks=new Map();
function n(tag,text,attrs={}){
 const item=document.createElement(tag);if(text!=null)item.textContent=text;
 for(const [k,v] of Object.entries(attrs))item.setAttribute(k,v);
 return item;
}
function select(target){
 scene=target;spot=0;
 try{history.replaceState(null,'','#'+target.id);}catch{}
 draw();
}
for(const s of viewfinderScenes){
 const b=n('button',s.title, {type:'button','aria-pressed':'false','aria-controls':'viewfinder'});
 b.onclick=()=>select(s);controls.append(b);picks.set(s.id,b);
}
function step(d){
 const i=viewfinderScenes.indexOf(scene);
 select(viewfinderScenes[(i+d+viewfinderScenes.length)%viewfinderScenes.length]);
}
function picture(id){const image=$(id);image.src='assets/'+scene.file+'.webp';image.alt=scene.alt;}
function drawSpots(){
 const modal=$('field-details');modal.hidden=!details;
 const toggle=$('toggle-details');toggle.setAttribute('aria-pressed',String(details));
 toggle.textContent=details?'Hide field details':'Show field details';
 const overlay=$('viewfinder-reticles');overlay.replaceChildren();$('viewfinder-spots').replaceChildren();
 if(!details)return;
 scene.spots.forEach(([title,x,y,note],index)=>{
  const badge=n('span',String(index+1),{class:'viewfinder-reticle'+(index===spot?' active':'')});
  badge.style.left=x+'%';badge.style.top=y+'%';overlay.append(badge);
  const b=n('button',(index+1)+'. '+title,{type:'button','aria-pressed':String(index===spot)});
  b.onclick=()=>{spot=index;drawSpots();$('viewfinder-spots').children[index].focus();};
  $('viewfinder-spots').append(b);
 });
 $('viewfinder-clue').textContent=scene.spots[spot][0]+': '+scene.spots[spot][3];
}
function draw(){
 for(const [id,b] of picks)b.setAttribute('aria-pressed',String(id===scene.id));
 picture('viewfinder-image');picture('quiet-image');
 $('viewfinder-kicker').textContent='Field frame '+(viewfinderScenes.indexOf(scene)+1)+' / '+scene.mode;
 $('viewfinder-name').textContent=scene.title;
 $('viewfinder-scene').textContent=scene.scene;
 $('viewfinder-status').textContent='Viewing '+scene.title+'.';
 $('quiet-title').textContent='Quiet view: '+scene.title;
 $('viewfinder-record').replaceChildren(n('a',scene.link[0],{href:scene.link[1]}));
 if(scene.id==='quiet-stack')$('viewfinder-record').append(' · ',n('a','Investigate the Unfiled Room',{href:'unfiled.html'}));
 drawSpots();
}
$('toggle-details').onclick=()=>{details=!details;drawSpots();};
$('scene-prev').onclick=()=>step(-1);$('scene-next').onclick=()=>step(1);
$('quiet-prev').onclick=()=>step(-1);$('quiet-next').onclick=()=>step(1);
quietOpen.onclick=()=>{
 if(typeof quiet.showModal==='function'){quiet.showModal();$('quiet-close').focus();}
 else{quiet.setAttribute('open','');$('quiet-close').focus();}
};
quiet.querySelector('form').addEventListener('submit',e=>{
 if(typeof quiet.close!=='function'){e.preventDefault();quiet.removeAttribute('open');quietOpen.focus();}
});
quiet.addEventListener('close',()=>quietOpen.focus());
quiet.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'){e.preventDefault();step(-1);}
 if(e.key==='ArrowRight'){e.preventDefault();step(1);}
 if(e.key==='Escape'&&typeof quiet.close!=='function'){quiet.removeAttribute('open');quietOpen.focus();}
});
window.addEventListener('hashchange',()=>{scene=sceneForHash();spot=0;draw();});
draw();
})();
