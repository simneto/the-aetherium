(() => {
  'use strict';
  const control = document.getElementById('cave-picker');
  const select = document.getElementById('cave-view');
  const status = document.getElementById('cave-status');
  const grid = document.querySelector('.cave-crossings');
  const cases = [...grid.querySelectorAll('[data-cave]')];
  const copy = {both:'Showing both cross-sections.',mammoth:'Showing Mammoth Cave: carbon dioxide from above.',carlsbad:'Showing Carlsbad Cavern: sulfur from below.'};
  function display(){
    const value = select.value;
    grid.classList.toggle('is-single', value !== 'both');
    for(const view of cases) view.hidden = value !== 'both' && value !== view.dataset.cave;
    status.textContent = copy[value];
  }
  select.addEventListener('change', display);
  display();
  control.hidden = false;
})();
