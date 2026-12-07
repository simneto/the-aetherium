(() => {
  const controls = document.getElementById('yucca-controls');
  const status = document.getElementById('yucca-status');
  const plates = Array.from(document.querySelectorAll('[data-plate]'));
  const buttons = Array.from(controls.querySelectorAll('button'));
  const stages = Array.from(document.querySelectorAll('#yucca-route li'), li => li.textContent);
  function select(index) {
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    plates.forEach((plate, i) => plate.dataset.active = String(i === index));
    status.textContent = 'Stage ' + (index + 1) + ' of ' + stages.length + '. ' + stages[index];
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
  select(0);
  status.hidden = controls.hidden = false;
})();
