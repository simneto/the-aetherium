'use strict';
const WorkspacePins=(()=>{
 const key='aetherium-workspace-pins-v1';
 const pages=new Set(['archives','compendium','signals','instruments','frontiers','systems','deep-time','evidence','casefiles','expeditions','reading-room','connections','chamber','night-shift','observation','transmissions','passport','viewfinder','unfiled']);
 let volatile=[];
 function clean(p){
  if(!p||typeof p.title!=='string'||typeof p.href!=='string'||typeof p.area!=='string')return null;
  const m=/^([a-z-]+)\.html(?:#[a-zA-Z0-9_-]+)?$/.exec(p.href);
  if(!m||!pages.has(m[1]))return null;
  return {href:p.href,title:p.title.slice(0,160),area:p.area.slice(0,40)};
 }
 let canRead=true;
 function items(){
  if(!canRead)return [...volatile];
  try {
   const raw=JSON.parse(localStorage.getItem(key)||'[]');
   const found=Array.isArray(raw)?raw.map(clean).filter(Boolean):[];
   volatile=[...new Map(found.map(p=>[p.href,p])).values()].slice(0,150);return [...volatile];
  }catch{canRead=false;return [...volatile];}
 }
 function write(next){
  volatile=next;
  try{localStorage.setItem(key,JSON.stringify(next));canRead=true;return true;}catch{canRead=false;return false;}
 }
 function toggle(entry){
  const p=clean(entry);if(!p)return {ok:false,pinned:false};
  const {href}=p,all=items(),present=all.some(x=>x.href===href);
  if(!present&&all.length>=150)return {ok:false,pinned:false,full:true};
  const ok=write(present?all.filter(x=>x.href!==href):[...all,p]);
  return {ok,pinned:!present};
 }
 return {items,toggle};
})();
