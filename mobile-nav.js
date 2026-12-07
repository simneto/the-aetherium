(() => {
  'use strict';
  const nav=document.querySelector('header nav');
  if(!nav)return;
  const bp=window.matchMedia('(max-width:760px)');
  const b=document.createElement('button');
  b.className='wing-menu-toggle';b.type='button';b.textContent='Explore the wings';
  if(!nav.id)nav.id='institute-wing-nav';b.setAttribute('aria-controls',nav.id);
  nav.before(b);
  function set(open){nav.hidden=!open;b.setAttribute('aria-expanded',String(open));}
  function refresh(){set(!bp.matches);}
  refresh();
  bp.addEventListener('change',refresh);
  b.addEventListener('click',()=>set(nav.hidden));
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&bp.matches&&!nav.hidden&&(nav.contains(document.activeElement)||document.activeElement===b)){
      set(false);b.focus();
    }
  });
})();
