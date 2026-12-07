(() => {
  'use strict';
  const clues = [...document.querySelectorAll('details[data-clue]')];
  const meter = document.getElementById('horizon-progress');
  const form = document.getElementById('horizon-form');
  const feedback = document.getElementById('horizon-feedback');
  const seen = new Set();
  function count(){
    for(const c of clues) if(c.open) seen.add(c.dataset.clue);
    meter.textContent=seen.size+' of '+clues.length+' clues opened';
  }
  for(const c of clues)c.addEventListener('toggle',count);
  count();meter.hidden=false;
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const value=new FormData(form).get('finding');
    const copy={
      portal:'Check the back of the plate and the routing slip. They identify two archived camera channels, not doorways.',
      climate:'Two stills show conditions at two moments. To describe each place’s climate, you’d need repeated measurements over many years.',
      records:'That fits all three clues. The timestamps describe different recordings, and neither is a long-term climate record.'
    };
    feedback.textContent=copy[value]||'Choose a conclusion, then check your field note.';
  });
  form.hidden=false;
})();
