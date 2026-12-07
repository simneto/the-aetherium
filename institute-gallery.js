(() => {
  'use strict';
  const dialog = document.getElementById('visit-viewer');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const cards = Array.from(document.querySelectorAll('.visit-card'));
  const entries = cards.map(card => ({
    link: card.querySelector('a[aria-label^="Open full image:"]'),
    title: card.querySelector('h3').textContent,
    alt: card.querySelector('img').alt
  })).filter(e => e.link);
  if (entries.length === 0) return;
  const title = document.getElementById('visit-viewer-title');
  const image = document.getElementById('visit-viewer-image');
  const caption = document.getElementById('visit-viewer-caption');
  const open = document.getElementById('visit-viewer-full');
  let selected = 0, trigger = null;
  function show(i){
    selected=(i+entries.length)%entries.length;
    const item=entries[selected];
    title.textContent=item.title;
    image.alt=item.alt;
    image.src=item.link.href;
    open.href=item.link.href;
    caption.textContent=(selected+1)+' of '+entries.length+' · '+item.alt;
  }
  entries.forEach((item,i)=>item.link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;
    event.preventDefault();
    trigger=item.link;
    show(i);
    dialog.showModal();
  }));
  document.getElementById('visit-viewer-close').addEventListener('click',()=>dialog.close());
  document.getElementById('visit-viewer-prev').addEventListener('click',()=>show(selected-1));
  document.getElementById('visit-viewer-next').addEventListener('click',()=>show(selected+1));
  dialog.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
      event.preventDefault();show(selected+(event.key==='ArrowRight'?1:-1));
    }
  });
  dialog.addEventListener('close',()=>{if(trigger)trigger.focus();});
})();
