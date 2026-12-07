(() => {
'use strict';
const $=id=>document.getElementById(id);
const carrier=$('carrier'), offset=$('difference'),chart=$('beat-chart');
const play=$('play-tones'),stop=$('stop-tones'),status=$('audio-state');
const ns='http://www.w3.org/2000/svg';
let ctx=null,active=null,generation=0,state='idle';
function svg(tag,attrs,text){
 const node=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));
 if(text!=null)node.textContent=text;return node;
}
const px=t=>48+548*t,py=v=>117-83*v;
function setAudio(s,text){
 state=s;status.textContent=text;play.disabled=s!=='idle';stop.disabled=s==='idle';
}
function draw(){
 const a=+carrier.value,d=+offset.value,b=a+d;
 $('difference-value').textContent=d+' Hz';
 $('beat-readout').textContent='Tone A: '+a+' Hz. Tone B: '+b+' Hz. '+(d?'Beat rate: '+d+' per second. Time between peaks: '+(1/d).toFixed(2)+' s.':'Unison: no periodic beat.');
 chart.replaceChildren();
 for(const y of [-1,-.5,0,.5,1]){
  chart.append(svg('line',{x1:48,x2:596,y1:py(y),y2:py(y),stroke:'#344d5a'}));
 }
 for(const [t,label] of [[0,'0 s'],[.25,'0.25'],[.5,'0.5'],[.75,'0.75'],[1,'1 s']]){
  chart.append(svg('line',{x1:px(t),x2:px(t),y1:34,y2:200,stroke:'#2d424c'}),svg('text',{x:px(t),y:225,'text-anchor':'middle',fill:'#c4d1d5','font-size':14},label));
 }
 chart.append(svg('text',{x:53,y:24,fill:'#f2cb90','font-size':14},'Upper and lower bounds of the combined wave'));
 for(const sign of [1,-1]){
  const points=Array.from({length:401},(_,i)=>i/400)
    .map(t=>px(t).toFixed(1)+','+py(sign*Math.abs(Math.cos(Math.PI*d*t))).toFixed(1)).join(' ');
  chart.append(svg('polyline',{points,fill:'none',stroke:sign===1?'#efc48b':'#a9dbde','stroke-width':2.6}));
 }
 if(active&&ctx&&ctx.state==='running'){
  for(const [i,o] of active.oscs.entries())o.frequency.setTargetAtTime(i?b:a,ctx.currentTime,.015);
 }
}
function end(message){
 generation++;
 if(active&&ctx){
  const track=active;active=null;
  const time=ctx.currentTime;
  track.gain.gain.cancelScheduledValues(time);
  track.gain.gain.setTargetAtTime(0,time,.008);
  track.oscs.forEach(o=>{try{o.stop(time+.04);}catch{}});
 }
 setAudio('idle',message);
}
play.addEventListener('click',async()=>{
 if(state!=='idle')return;
 const my=++generation;FieldProgress.mark('transmission-visit');
 setAudio('starting','Starting audio…');
 try{
  const A=window.AudioContext||window.webkitAudioContext;
  if(!A)throw new Error('audio unavailable');
  if(!ctx||ctx.state==='closed')ctx=new A();
  await ctx.resume();
  if(my!==generation)return;
  if(ctx.state!=='running')throw new Error('audio suspended');
  const g=ctx.createGain(),time=ctx.currentTime;
  g.gain.setValueAtTime(0,time);g.gain.linearRampToValueAtTime(.075,time+.06);
  g.gain.setValueAtTime(.075,time+4.86);g.gain.linearRampToValueAtTime(0,time+5);
  g.connect(ctx.destination);
  const oscs=[+carrier.value,+carrier.value+(+offset.value)].map(f=>{
   const o=ctx.createOscillator();o.type='sine';o.frequency.setValueAtTime(f,time);o.connect(g);return o;
  });
  const track={gain:g,oscs};active=track;
  oscs.at(-1).addEventListener('ended',()=>{
   track.oscs.forEach(o=>o.disconnect());g.disconnect();
   if(active===track){active=null;setAudio('idle','Playback ended.');}
  },{once:true});
  oscs.forEach(o=>{o.start(time);o.stop(time+5);});
  setAudio('playing','Playing two quiet test tones for up to five seconds.');
 }catch{
  if(my===generation)end('Sound could not start here. The visual comparison is still available.');
 }
});
stop.addEventListener('click',()=>end('Sound stopped.'));
window.addEventListener('pagehide',()=>{if(state!=='idle')end('Sound stopped.');});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state!=='idle')end('Sound stopped while the page was hidden.');});
const changed=()=>{FieldProgress.mark('transmission-visit');draw();};
carrier.addEventListener('change',changed);offset.addEventListener('input',changed);
document.querySelectorAll('[data-offset]').forEach(b=>b.onclick=()=>{offset.value=b.dataset.offset;changed();});
$('pulse-form').addEventListener('submit',e=>{
 e.preventDefault();const result=$('pulse-result');result.hidden=false;FieldProgress.mark('transmission-visit');if($('pulse-answer').value==='3')FieldProgress.mark('transmission-check');
 result.textContent=$('pulse-answer').value==='3'?'Correct. 223 − 220 = 3 pulses per second. The slow pulse is expected from the two test tones; it does not by itself establish an extra transmitter.':'Compare the frequencies by subtraction rather than adding them. Listen or use the Unison and Slow pulse presets first.';
});
$('pulse-answer').addEventListener('change',()=>{$('pulse-result').hidden=true;});
draw();
})();
