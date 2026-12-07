(() => {
  const controls = document.getElementById('breath-controls');
  const status = document.getElementById('breath-status');
  const plates = Array.from(document.querySelectorAll('[data-plate]'));
  const buttons = Array.from(controls.querySelectorAll('button'));
  const detail = {
    in: document.getElementById('breath-in').textContent,
    out: document.getElementById('breath-out').textContent
  };
  function show(phase) {
    for (const plate of plates) plate.style.display = plate.dataset.plate === phase ? '' : 'none';
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.breath === phase));
    status.textContent = detail[phase];
  }
  for (const button of buttons) button.addEventListener('click', () => show(button.dataset.breath));
  show('in');
  status.hidden = controls.hidden = false;
})();
