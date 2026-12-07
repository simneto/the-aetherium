(() => {
'use strict';
const $=id=>document.getElementById(id);
function make(tag,text,attrs={}){
const n=document.createElement(tag);if(text!=null)n.textContent=text;
for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;
}
function link(text,href){return make('a',text,{href});}
function safeRead(key,fallback){
 try{const d=JSON.parse(localStorage.getItem(key)||'null');return d==null?fallback:d;}catch{return fallback;}
}
function setFrom(key){const value=safeRead(key,[]);return new Set(Array.isArray(value)?value.filter(x=>typeof x==='string'):[]);}
const pins=$('workspace-pins'),feedback=$('workspace-feedback'),exporter=$('export-workspace');
function drawPins(returnFocus=false){
 const rows=WorkspacePins.items();
 pins.replaceChildren();exporter.disabled=!rows.length;
 if(!rows.length){
  const li=make('li','Your queue is empty. Open Institute Search and choose “Pin to Workspace” on a result.',{class:'workspace-empty'});
  pins.append(li);
 } else for(const p of rows){
  const row=make('li'), text=make('div');
  text.append(link(p.title,p.href),make('small',p.area));
  const remove=make('button','Remove from queue',{type:'button','aria-label':'Remove '+p.title});
  remove.onclick=()=>{
   const result=WorkspacePins.toggle(p);
   feedback.textContent=result.ok?'Removed '+p.title+'.':'Removed for now, but browser storage did not save the change.';
   drawPins(true);
  };
  row.append(text,remove);pins.append(row);
 }
 if(returnFocus){const target=pins.querySelector('button')||document.querySelector('a[href="finder.html"]:not(.exp-nav a)');target?.focus();}
}
exporter.onclick=()=>{
 const rows=WorkspacePins.items();
 if(!rows.length)return;
 const body=['The Aetherium — Research queue','Only pinned site references. Paths are relative to the starting page and exclude notes.','',...rows.map(p=>'- '+p.title+' ['+p.area+'] — '+p.href)].join('\n')+'\n';
 const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
 const download=make('a','',{href:url,download:'aetherium-research-queue.txt'});
 document.body.append(download);
 download.click();download.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
 feedback.textContent='Prepared a text download with '+rows.length+' pinned items.';
};
function card(title,metric,text){
 const c=make('article',null,{class:'card'});
 c.append(make('h3',title),make('p',metric,{class:'workspace-metric'}),make('p',text));
 $('workspace-progress').append(c);return c;
}
function progress(){
 $('workspace-progress').replaceChildren();
 const bookmarks=setFrom('aetherium-field-bookmarks');
 const recent=entries.filter(([id])=>bookmarks.has(id));
 const entryCard=card('Compendium bookmarks',String(recent.length)+' saved','Change bookmarks in the Compendium.');
 if(recent.length){
  const list=make('ul',null,{class:'workspace-bookmarks'});
  for(const [slug,kind,title] of recent){const li=make('li');li.append(link(title,'compendium.html#'+slug));list.append(li);}entryCard.append(list);
 }
 entryCard.append(link('Browse the Compendium','compendium.html'));
 const done=setFrom('aetherium-field-reviewed-cases');
 const closed=cases.filter(([id])=>done.has(id)).length;
 const c=card('Anomaly Casefiles',closed+' of '+cases.length+' closed','Your checked conclusions are preserved.');
 const open=cases.find(([id])=>!done.has(id));
 c.append(link(open?'Continue '+open[2]:'Review Casefiles',open?'casefiles.html#'+open[0]:'casefiles.html'));
 const reviews=setFrom('aetherium-connections-progress-v1');
 const doneStops=connections.reduce((n,r)=>n+r.steps.filter(([s])=>reviews.has(r.id+':'+s)).length,0);
 const allStops=connections.reduce((n,r)=>n+r.steps.length,0);
 const routes=card('Question-led routes',doneStops+' of '+allStops+' stops reviewed','Each route tracks only the stops you explicitly marked.');
 const unfinished=connections.find(r=>!r.steps.every(([s])=>reviews.has(r.id+':'+s)));
 routes.append(link(unfinished?'Continue a route':'Browse Connections',unfinished?'connections.html#'+unfinished.id:'connections.html'));
 const missions=safeRead('aetherium-genesis-nexus-v1',{});
 let count=0,total=0;
 for(const m of RESEARCH_MISSIONS){
  const snapshot=Array.isArray(missions?.[m.id]?.checked)?missions[m.id].checked:[];
  total+=m.steps.length;count+=m.steps.filter((_,i)=>snapshot.includes(i)).length;
 }
 const m=card('Research Nexus missions',count+' of '+total+' stages reviewed','Original mission storage is read-only here.');
 m.append(link('Open the Research Nexus','nexus.html'));
}
window.addEventListener('storage',()=>{drawPins();progress();});drawPins();progress();
})();
