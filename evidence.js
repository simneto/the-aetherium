(() => {
'use strict';
const get=id=>document.getElementById(id);
const schedule = new Map();
function record(source,title,path){
  if(!source)return;
  const [label,url]=source;
  if (!schedule.has(url)) schedule.set(url,{label,url,host:new URL(url).hostname.replace(/^www\./,''),links:new Map()});
  schedule.get(url).links.set(path,title);
}
entries.forEach(([slug,kind,title,_,q,source])=>record(source,title,'compendium.html#'+slug));
trails.forEach(([slug,title,summary,...steps])=>record(steps.at(-1),title,'reading-room.html#'+slug));
instruments.forEach(i=>record(i.source,i.name,'instruments.html#'+i.id));
if(typeof geologyRecords!=='undefined') geologyRecords.forEach(([id,title,detail,source])=>record(source,title,id.includes('#')?id:'geology.html#'+id));
if(typeof handbookRecords!=='undefined') handbookRecords.forEach(([id,title,meaning,group,tags,source])=>record(source,title+' · Handbook','handbook.html#'+id));
if(typeof scienceRecords!=='undefined') scienceRecords.forEach(([path,title,subject,detail,source])=>record(source,title,path));
if(typeof lifeRecords!=='undefined') lifeRecords.forEach(([path,title,detail,source])=>record(source,title,path));
if(typeof cellParts!=='undefined') cellParts.forEach(p=>record(['OpenStax: Eukaryotic Cells','https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells'],p.title+' · Cell Atlas','cell-atlas.html#'+p.id));
const list=[...schedule.values()].sort((a,b)=>a.label.localeCompare(b.label));
function add(where,tag,text,attributes={}){
  const el=document.createElement(tag);el.textContent=text;
  for(const [k,v] of Object.entries(attributes))el.setAttribute(k,v);
  where.append(el);return el;
}
const filter=get('source-host'),query=get('source-query');
for (const host of [...new Set(list.map(x=>x.host))].sort())add(filter,'option',host,{value:host});
function render(){
  const terms=query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results=list.filter(s=>(!filter.value||filter.value===s.host)&&
    terms.every(t=>[s.label,s.host,...s.links.values()].join(' ').toLowerCase().includes(t)));
  const dest=get('source-results');dest.replaceChildren();
  get('source-count').textContent=results.length+' of '+list.length+' unique sources';
  for(const source of results){
    const c=add(dest,'article','',{class:'card'});
    add(c,'span',source.host,{class:'badge'});
    const h=add(c,'h3','');add(h,'a',source.label,{href:source.url});
    add(c,'p','Used in:');
    const refs=add(c,'ul','');
    for(const [href,title] of source.links){const li=add(refs,'li','');add(li,'a',title,{href});}
  }
  if(!results.length)add(dest,'p','No sources match those filters.');
}
query.addEventListener('input',render);filter.addEventListener('change',render);render();
})();
