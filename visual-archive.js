(() => {
  'use strict';
  const form=document.getElementById('va-filter');
  const input=document.getElementById('va-query');
  const select=document.getElementById('va-group');
  const count=document.getElementById('va-count');
  const empty=document.getElementById('va-empty');
  const pairs=[...document.querySelectorAll('[data-set]')].map(group=>[group,[...group.querySelectorAll('[data-card]')],group.querySelector('h2').textContent]);
  const fold=str=>str.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const terms=new Map(pairs.flatMap(([,cards,title])=>cards.map(card=>[card,fold(title+' '+card.querySelector('h3').textContent+' '+card.querySelector('img').alt)])));
  const params=new URLSearchParams(location.search);
  input.value=(params.get('q')||'').slice(0,90);
  select.value=pairs.some(([g])=>g.dataset.set===params.get('set'))?params.get('set'):'';
  function filter(save){
    const words=fold(input.value).split(' ').filter(Boolean);
    let shown=0;
    for(const [group,cards] of pairs){
      let local=0;
      for(const card of cards){
        const match=(!select.value||select.value===group.dataset.set)&&words.every(word=>terms.get(card).includes(word));
        card.hidden=!match;
        if(match)local++;
      }
      group.hidden=local===0;shown+=local;
    }
    count.textContent=shown+' of '+terms.size+' artworks shown';
    empty.hidden=shown!==0;
    if(save){
      const u=new URL(location.href);
      if(input.value.trim())u.searchParams.set('q',input.value.trim());else u.searchParams.delete('q');
      if(select.value)u.searchParams.set('set',select.value);else u.searchParams.delete('set');
      try { history.replaceState(null,'',u); } catch {}
    }
  }
  const index=document.getElementById('archive-index');
  function alignAnchor(){
    const anchor=location.hash.slice(1);
    const match=pairs.find(([group])=>group.id===anchor);
    if(match&&match[0].hidden){input.value='';select.value='';filter(true);requestAnimationFrame(()=>match[0].scrollIntoView());}
  }
  index.addEventListener('click',event=>{
    const a=event.target.closest('a');
    if(!a||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    const match=pairs.find(([group])=>('#'+group.id)===a.hash);
    if(match&&match[0].hidden){input.value='';select.value='';filter(true);}
  });
  window.addEventListener('hashchange',alignAnchor);
  input.addEventListener('input',()=>filter(true));
  select.addEventListener('change',()=>filter(true));
  form.addEventListener('submit',event=>{event.preventDefault();filter(true);});
  form.addEventListener('reset',()=>setTimeout(()=>filter(true),0));
  filter(false);alignAnchor();form.hidden=false;
})();
