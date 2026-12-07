(() => {
'use strict';
const $=id=>document.getElementById(id);
const bands={
 visible:{title:'Visible',caption:'The bright foreground rim stands out; the central dust column is dark and hides the embedded point.',base:'#0d222b',rim:'#d0be7f',cloud:'#193839',dust:'#070d13',stars:'#e1e8dd',count:27,core:false,outline:false},
 near:{title:'Near infrared',caption:'More point sources show through parts of the cloud. The embedded object is visible in this fictional band.',base:'#251f3e',rim:'#faae85',cloud:'#815d77',dust:'#583342',stars:'#fff0da',count:78,core:true,outline:false},
 mid:{title:'Mid-infrared',caption:'The display emphasizes broad dust structure, with fewer prominent points than in the near-infrared illustration.',base:'#191628',rim:'#b4b7e5',cloud:'#815b9d',dust:'#40294a',stars:'#d6bbf1',count:14,core:false,outline:true},
};
const features=[
 {id:'rim',label:'A · Bright rim',x:126,y:103,note:'Compare the structure’s edge. Its position stays the same but its contrast changes. That difference is about the display band, not a moving edge.',views:{visible:'strong and narrow',near:'bright with surrounding texture',mid:'diffuse and prominent'}},
 {id:'core',label:'B · Embedded point',x:204,y:161,note:'In the near-infrared drawing a point stands out at this coordinate. Its absence in another band does not prove the underlying object is absent.',views:{visible:'not distinguished from the column',near:'point visible',mid:'blended into diffuse structure'}},
 {id:'dust',label:'C · Broad dust shell',x:299,y:179,note:'The mid-infrared illustration emphasizes this extended patch. The same location may look faint when the display is showing a different part of the spectrum.',views:{visible:'faint at this location',near:'soft edge',mid:'broad and conspicuous'}},
];
const silhouettes='M45,238 C66,196 74,181 78,148 C82,116 109,116 119,101 C125,84 124,75 137,65 C149,58 167,65 169,79 C168,98 159,110 162,123 C165,142 197,158 216,165 C240,174 254,150 269,148 C286,143 299,150 308,161 C335,184 361,194 400,198 L400,250 L45,250Z';
const foreground='M79,250 C91,210 97,195 102,162 C107,133 124,133 132,119 C143,104 133,91 143,82 C155,74 161,86 156,104 C150,129 168,144 184,154 C206,168 218,185 236,212 L272,250Z';
function el(tag,text,attrs={}){
 const e=document.createElement(tag);if(text!=null)e.textContent=text;
 for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e;
}
function addLink(where,[label,href]){where.append(el('a',label,{href}));}
function S(tag,attrs,text){
 const e=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);
 if(text!=null)e.textContent=text;return e;
}
function seed(i){const x=Math.sin(i*154.376+218.928)*104354.877;return x-Math.floor(x);}
const left=$('left-band'),right=$('right-band'),list=$('feature-picker');
const params=new URLSearchParams(location.search);let selected=features.find(o=>o.id===params.get('feature'))||features[1];
for(const box of [left,right])for(const [name,item] of Object.entries(bands))box.append(el('option',item.title,{value:name}));
left.value=Object.hasOwn(bands,params.get('left'))?params.get('left'):'visible';
right.value=Object.hasOwn(bands,params.get('right'))?params.get('right'):'near';
const bmap=new Map();for(const f of features){
 const b=el('button',f.label,{type:'button','aria-pressed':'false'});b.onclick=()=>{selected=f;FieldProgress.mark('observation-visit');draw();};list.append(b);bmap.set(f.id,b);
}
function cloud(id,key){
 const b=bands[key],s=S('svg',{viewBox:'0 0 400 250',role:'img','aria-label':b.title+' schematic. '+b.caption});
 const defs=S('defs',{}), grad=S('radialGradient',{id:id+'-sky',cx:'57%',cy:'48%',r:'76%'});
 grad.append(S('stop',{offset:'0%','stop-color':b.cloud}),S('stop',{offset:'100%','stop-color':b.base}));defs.append(grad);
 const blur=S('filter',{id:id+'-soft',x:'-30%',y:'-30%',width:'160%',height:'160%'});
 blur.append(S('feGaussianBlur',{stdDeviation:11}));defs.append(blur);
 const fine=S('filter',{id:id+'-fine',x:'-30%',y:'-30%',width:'160%',height:'160%'});
 fine.append(S('feGaussianBlur',{stdDeviation:3}));defs.append(fine);s.append(defs);
 s.append(S('rect',{width:400,height:250,fill:'url(#'+id+'-sky)'}));
 for(let i=1;i<=13;i++){
  s.append(S('ellipse',{cx:seed(i+44)*400,cy:36+seed(i+76)*204,rx:26+seed(i+130)*80,ry:10+seed(i+65)*37,fill:i%3===0?b.rim:b.cloud,opacity:.19,filter:'url(#'+id+'-soft)',transform:'rotate(-12 200 125)'}));
 }
 for(let i=1;i<=b.count;i++){
  const x=6+seed(i+16)*388,y=6+seed(i+321)*226,rad=.35+seed(i+682)*1.5;
  s.append(S('circle',{cx:x,cy:y,r:rad,fill:b.stars,opacity:.35+seed(i+266)*.6}));
 }
 if(b.outline)s.append(S('path',{d:silhouettes,fill:'none',stroke:b.rim,'stroke-width':20,opacity:.63,filter:'url(#'+id+'-soft)'}));
 s.append(S('path',{d:silhouettes,fill:b.cloud,stroke:b.rim,'stroke-width':key==='visible'?2:4,opacity:key==='visible'?.9:.66,filter:'url(#'+id+'-fine)'}));
 s.append(S('path',{d:foreground,fill:b.dust,stroke:b.rim,'stroke-width':key==='visible'?1.4:2,opacity:key==='visible'?.97:.73}));
 if(b.outline){
  s.append(S('ellipse',{cx:299,cy:174,rx:62,ry:34,fill:b.rim,opacity:.47,filter:'url(#'+id+'-soft)'}));
  s.append(S('path',{d:'M243 207Q284 147 348 158Q372 165 388 183',stroke:b.rim,fill:'none','stroke-width':1.75,opacity:.66}));
 }
 if(b.core){
  s.append(S('circle',{cx:204,cy:161,r:8,fill:b.rim,opacity:.76,filter:'url(#'+id+'-fine)'}));
  s.append(S('path',{d:'M196 161h16m-8 -9v18',stroke:b.stars,'stroke-width':1.9}),S('circle',{cx:204,cy:161,r:2.2,fill:'#fff8e3'}));
 }
 for(const f of features){
  s.append(S('circle',{cx:f.x,cy:f.y,r:f===selected?13:4,fill:'none',stroke:f===selected?'#fff1bf':'#c9dbd7','stroke-width':f===selected?2:1,opacity:f===selected?1:.64,'stroke-dasharray':f===selected?'5 4':'none'}));
  s.append(S('text',{x:f.x+14,y:f.y-11,fill:'#fff1bf','font-size':15,'font-family':'monospace'},f.label[0]));
 }
 return s;
}
function draw(){
 for(const f of features)bmap.get(f.id).setAttribute('aria-pressed',String(f===selected));
 const box=$('image-frames');box.replaceChildren();
 for(const [side,key] of [['Left',left.value],['Right',right.value]]){
  const fig=el('figure',null,{class:'theater-frame'});
  fig.append(el('h3',side+' / '+bands[key].title),cloud(side.toLowerCase(),key),el('figcaption',bands[key].caption));box.append(fig);
 }
 $('feature-summary').textContent=selected.label+'. Left: '+selected.views[left.value]+'. Right: '+selected.views[right.value]+'. '+selected.note;
 const u=new URL(location.href);
 u.searchParams.set('left',left.value);u.searchParams.set('right',right.value);u.searchParams.set('feature',selected.id);
 try{history.replaceState(null,'',u);}catch{}
}
for(const box of [left,right])box.addEventListener('change',()=>{FieldProgress.mark('observation-visit');draw();});
for(const source of observationTheater.sources)addLink($('image-sources'),source);
const prompts=[
 {title:'A point appears in only one pane',notes:'The point at B is clear in the near-infrared pane but cannot be distinguished in the visible pane.',choices:['There was no object at B until the band changed.','The views differ in what they reveal. Check obscuration, sensitivity and alignment before inferring why.','The brightest display colors give a temperature directly.'],answer:1,why:'You can report a difference between the views. The cause needs more evidence; a display does not establish that the object appeared or vanished.'},
 {title:'Two images are colored differently',notes:'A diffuse patch looks lavender in one false-color pane and almost invisible in another.',choices:['The colors alone prove which patch is hotter.','The scene moved when the instrument changed.','Check what wavelengths and display scales the colors represent before comparing intensities.'],answer:2,why:'Assigned colors and scaling vary between bands and instruments. Compare the captions and calibrated data if you need a quantitative claim.'},
];
for(const [i,row] of prompts.entries()){
 const card=el('article',null,{class:'card'}),form=el('form',null,{class:'theater-brief-form'});
 const select=el('select',null,{id:'theater-note-'+i,required:'required','aria-label':'Observing note '+(i+1)});
 select.append(el('option','Choose an inference',{value:''}));
 row.choices.forEach((choice,index)=>select.append(el('option',choice,{value:index})));
 const verdict=el('p',null,{class:'verdict',role:'status'});verdict.hidden=true;
 form.append(el('label','Observing note '+(i+1),{for:'theater-note-'+i}),select,el('button','Check note',{type:'submit'}),verdict);
 form.addEventListener('submit',e=>{e.preventDefault();verdict.hidden=false;FieldProgress.mark('observation-visit');if(+select.value===row.answer)FieldProgress.mark('observation-note-'+(i+1));verdict.textContent=+select.value===row.answer?row.why:'That inference asks more of the images than the comparison can establish.';});
 select.addEventListener('change',()=>{verdict.hidden=true;});
 card.append(el('h3',row.title),el('p',row.notes),form);$('theater-briefs').append(card);
}
draw();
})();
