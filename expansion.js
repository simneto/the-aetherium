(() => {
'use strict';
const id = name => document.getElementById(name);
const wing = document.body.dataset.wing;
const labels = {science:'Established science',open:'Open research',canon:'Fictional canon'};
const current = document.querySelector('.exp-nav a[href="'+wing+'.html"]');
if (current) current.setAttribute('aria-current','page');
function el(tag,text,attrs={}) {
  const node=document.createElement(tag);
  if(text!=null) node.textContent=text;
  for(const [key,value] of Object.entries(attrs)) node.setAttribute(key,String(value));
  return node;
}
function link([name,href]) { return el('a',name,{href}); }
function load(key,fallback) {
  try { return JSON.parse(localStorage.getItem('aetherium-field-'+key)) ?? fallback; } catch { return fallback; }
}
function save(key,value) {
  try { localStorage.setItem('aetherium-field-'+key,JSON.stringify(value)); } catch { /* Preview stays usable without storage. */ }
}
function fragment() {
  try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; }
}
function reveal() {
  const target=id(fragment());
  if(target) requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
}
function badge(kind) { return el('span',labels[kind],{class:'badge '+kind}); }
function card(key,kind,title,text) {
  const node=el('article',null,{class:'card',id:key});
  if(kind) node.append(badge(kind));
  node.append(el('h3',title),el('p',text));
  return node;
}

if (wing==='institute') {
  for (const [key,title,text,art] of [
    ['compendium','The Compendium','Browse 47 connected concepts, open questions and lore records.','library'],
    ['signals','Signal Laboratory','Read a transit, shift a spectrum, and average a noisy signal.','colony'],
    ['casefiles','Anomaly Casefiles','Review the evidence in six fictional training dossiers.','rail'],
    ['expeditions','Expedition Log','Visit six field sites and open the questions they lead to.','ocean'],
    ['reading-room','Reading Room','Follow six cross-wing trails to real source material.','dream'],
  ]) {
    const node=card('wing-'+key,null,title,text);
    const img=el('img',null,{class:'cover',src:'assets/'+art+'.webp',alt:'',loading:'lazy',width:'600',height:'200'});
    node.prepend(img);
    node.append(link(['Enter '+title,key+'.html']));
    id('wings').append(node);
  }
}

if (wing==='compendium') {
  const saved=new Set(load('bookmarks',[]));
  const query=id('search-entries'), choose=id('entry-type'), only=id('saved-only');
  function update(focusKey='') {
    const words=query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const found=entries.filter(([key,kind,title,text])=>
      (!choose.value||choose.value===kind)&&(!only.checked||saved.has(key))&&
      words.every(word=>[key,labels[kind],title,text].join(' ').toLowerCase().includes(word)));
    id('entry-count').textContent=found.length+' of '+entries.length+' entries';
    const dest=id('entries');dest.replaceChildren();
    for (const [key,kind,title,text,question,source,next] of found) {
      const node=card(key,kind,title,text);
      const details=el('details');details.append(el('summary','Question to investigate'),el('p',question));
      if(source) details.append(link(source));
      const row=el('div',null,{class:'card-actions'});
      const button=el('button','Save entry',{type:'button',class:'book','data-bookmark':key,
        'aria-label':'Save '+title,'aria-pressed':saved.has(key)});
      button.textContent=saved.has(key)?'Saved':'Save entry';
      button.onclick=()=>{
        if(saved.has(key)) saved.delete(key); else saved.add(key);
        save('bookmarks',[...saved]);
        if(only.checked&&!saved.has(key)) update(key);
        else {button.setAttribute('aria-pressed',String(saved.has(key)));button.textContent=saved.has(key)?'Saved':'Save entry';}
      };
      row.append(button,link(next));node.append(details,row);dest.append(node);
    }
    if(!found.length) dest.append(el('p','No matching entries. Try a different class or fewer search words.'));
    if(focusKey) (dest.querySelector('button[data-bookmark]')||only).focus();
  }
  query.addEventListener('input',()=>update());
  choose.addEventListener('change',()=>update());
  only.addEventListener('change',()=>update());
  update();
}

if(wing==='casefiles') {
  const completed=new Set(load('reviewed-cases',[]));
  const status=()=>id('case-progress').textContent=completed.size+' of '+cases.length+' cases closed';
  for (const [key,number,title,evidence,question,options,answer,note,next] of cases) {
    const section=el('section',null,{class:'panel',id:key});
    const titleId=key+'-title';
    section.setAttribute('aria-labelledby',titleId);
    const flag=el('span',completed.has(key)?' · Review complete':'',{class:'case-closed'});
    const serial=el('p','CASE '+number+' · Fictional dossier',{class:'kicker'});serial.append(flag);
    const heading=el('h2',title,{id:titleId});
    const prompt=el('h3',question,{id:key+'-question'});
    const group=el('div',null,{class:'case-options',role:'group','aria-labelledby':key+'-question'});
    const verdict=el('p',completed.has(key)?note:'',{class:'verdict',role:'status'});
    verdict.hidden=!completed.has(key);
    options.forEach((choice,index)=>{
      const button=el('button',choice,{type:'button'});
      button.onclick=()=>{
        verdict.hidden=false;
        if(index===answer) {
          verdict.textContent=note;
          completed.add(key);save('reviewed-cases',[...completed]);
          flag.textContent=' · Review complete';status();
        } else {
          verdict.textContent='That goes further than the evidence. Look for an observation that would separate the explanations.';
        }
      };
      group.append(button);
    });
    section.append(serial,heading,el('p',evidence),prompt,group,verdict,el('p',null));
    section.lastElementChild.append(link(next));id('cases').append(section);
  }
  status();
}

if(wing==='expeditions') {
  for(const [key,number,title,art,log,exercise,next] of expeditions) {
    const node=card(key,'canon',title,log);
    node.prepend(el('img',null,{class:'cover',src:'assets/'+art+'.webp',alt:'',loading:'lazy',width:'600',height:'200'}));
    const directions=el('details');directions.append(el('summary','Field exercise '+number),el('p',exercise));
    node.append(directions,link(next));id('expedition-logs').append(node);
  }
}
if (wing==='reading-room') {
  for(const [key,title,text,...steps] of trails) {
    const node=card(key,null,title,text);node.classList.add('trail');
    const list=el('ol');
    steps.forEach((step,i)=>{const li=el('li');li.append(link(step));if(i===steps.length-1)li.append(' (external source)');list.append(li);});
    node.append(list);id('trails').append(node);
  }
}

if (wing==='signals') {
  const NS='http://www.w3.org/2000/svg';
  const svg=(tag,attr,text)=>{
    const n=document.createElementNS(NS,tag);
    for (const [k,v] of Object.entries(attr)) n.setAttribute(k,String(v));
    if(text!=null)n.textContent=text;
    return n;
  };
  function axes(board,y,labels) {
    board.replaceChildren();
    for(let i=0;i<5;i++){
      const current=42+i*(y-76)/4;
      board.append(svg('line',{x1:45,x2:615,y1:current,y2:current,stroke:'#41606b','stroke-width':.75}));
      if(labels?.[i]) board.append(svg('text',{x:37,y:current+4,fill:'#bed1d6','font-size':11,'text-anchor':'end'},labels[i]));
    }
  }
  function trace(board,points,color,width=2) {
    board.append(svg('polyline',{points:points.map(([x,y])=>x.toFixed(2)+','+y.toFixed(2)).join(' '),fill:'none',stroke:color,'stroke-width':width,'stroke-linejoin':'round'}));
  }
  function random(i) { const s=Math.sin(i*127.1+311.7)*43758.5453; return 2*(s-Math.floor(s))-1; }
  function transit() {
    const ratio=+id('radius').value, noise=+id('noise').value, depth=ratio*ratio;
    id('radius-label').textContent=ratio.toFixed(2);id('noise-label').textContent=(noise*100).toFixed(2)+'%';
    const p=id('transit-plot');axes(p,240,['102%','99.5%','97%','94.5%','92%']);
    const model=[],sample=[];
    for(let i=0;i<=114;i++){
      const x=45+i*5;const phase=(i-57)/57;const occultation=Math.max(0,Math.min(1,(.48-Math.abs(phase))/.18));
      const f=1-depth*occultation;const y=42+(1.02-f)*1640;
      model.push([x,y]);sample.push([x,y-1640*noise*random(i)]);
    }
    trace(p,model,'#f3d19a',1.8);trace(p,sample,'#a9e1df',1.25);
    id('transit-readout').textContent='Modeled depth: '+(depth*100).toFixed(2)+'%. Gold: noise-free model. Cyan: synthetic measurements.';
  }
  function redshift() {
    const z=+id('shift').value;id('shift-label').textContent=z.toFixed(2);
    const p=id('spectrum-plot');p.replaceChildren();
    const x=nm=>84+(nm-350)*525/1000;
    for (const [y,name,color] of [[50,'Rest','#f3d19a'],[103,'Shifted','#aedfe1']]) {
      p.append(svg('text',{x:10,y:y+4,fill:color,'font-size':13},name));
      p.append(svg('line',{x1:84,x2:609,y1:y,y2:y,stroke:'#41606b'}));
      [410,486,656].forEach(w=>{
        const pos=x(y===50?w:w*(1+z));
        p.append(svg('line',{x1:pos,x2:pos,y1:y-14,y2:y+14,stroke:color,'stroke-width':3}));
      });
    }
    [400,600,800,1000,1200].forEach(w=>p.append(svg('text',{x:x(w),y:147,fill:'#bed1d6','text-anchor':'middle','font-size':12},w+' nm')));
    id('spectrum-readout').textContent='Reference line: 656 nm. Observed model wavelength: '+(656*(1+z)).toFixed(1)+' nm.';
  }
  function noise() {
    const cycles=+id('cycles').value;id('cycles-label').textContent=cycles;
    const p=id('noise-plot');axes(p,240);
    const model=[],combined=[];
    for(let i=0;i<=114;i++){
      const x=45+5*i, t=i/114;
      const pulse=.56*Math.exp(-((t-.43)**2)/.008)-.29*Math.exp(-((t-.62)**2)/.004);
      let sum=0;for(let c=0;c<cycles;c++) sum+=random(i+c*463);
      model.push([x,122-pulse*73]);combined.push([x,122-(pulse+sum/cycles)*73]);
    }
    trace(p,model,'#f3d19a',1.8);trace(p,combined,'#a9e1df',1.25);
    id('noise-readout').textContent='Averaging '+cycles+(cycles===1?' synchronized cycle.':' synchronized cycles.')+' Gold: known pulse. Cyan: average of noisy samples.';
  }
  for(const [names,render] of [[['radius','noise'],transit],[['shift'],redshift],[['cycles'],noise]]) {
    names.forEach(n=>id(n).addEventListener('input',render));render();
  }
}
reveal();
window.addEventListener('hashchange',reveal);
})();
