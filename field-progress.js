'use strict';
const FieldProgress=(()=>{
 const key='aetherium-exhibit-progress-v25';
 const allowed=new Set(['observation-visit','observation-note-1','observation-note-2','transmission-visit','transmission-check']);
 let memory=new Set(),fallback=false;
 function events(){
  if(fallback)return new Set(memory);
  try{
   const raw=JSON.parse(localStorage.getItem(key)||'[]');
   if(Array.isArray(raw))memory=new Set(raw.filter(x=>allowed.has(x)));
  }catch{}
  return new Set(memory);
 }
 function mark(id){
  if(!allowed.has(id))return false;
  const next=events();if(next.has(id))return true;
  next.add(id);memory=next;
  try{localStorage.setItem(key,JSON.stringify([...next]));return true;}catch{fallback=true;return false;}
 }
 return {mark,events};
})();
