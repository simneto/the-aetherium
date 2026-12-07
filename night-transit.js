(() => {
  'use strict';
  const stops=[...document.querySelectorAll('.ride-stop')];
  const map=[...document.querySelectorAll('.ride-map a')];
  const progress=document.getElementById('ride-progress');
  function show(focus){
    const stop=stops.find(s=>'#'+s.id===window.location.hash)||stops[0];
    for(const s of stops)s.hidden=s!==stop;
    for(const a of map){
      if(a.hash==='#'+stop.id)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
    progress.textContent='Stop '+(stops.indexOf(stop)+1)+' of '+stops.length;
    if(focus)stop.querySelector('h2').focus();
  }
  for(const link of document.querySelectorAll('[data-ride-link]')){
    link.addEventListener('click',event=>{
      if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      try {
        if(window.location.hash!==link.hash)history.pushState(null,'',link.hash);
      } catch {
        return;
      }
      event.preventDefault();
      show(true);
    });
  }
  window.addEventListener('popstate',()=>show(true));
  window.addEventListener('hashchange',()=>show(true));
  show(false);
  if(stops.some(s=>'#'+s.id===window.location.hash)){
    requestAnimationFrame(()=>document.querySelector(window.location.hash).scrollIntoView());
  }
  progress.hidden=false;
})();
