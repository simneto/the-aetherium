(() => {
  'use strict';
  const control = document.getElementById('aloha-control');
  const select = document.getElementById('aloha-series');
  const status = document.getElementById('aloha-status');
  const groups = [...document.querySelectorAll('[data-ph-series]')];
  const key = document.querySelector('.aloha-key');
  const labels = {
    both: 'Both series · 249 measured and 346 calculated values. Each series uses the same axis.',
    measured: 'Directly measured at 25 °C · 249 values, 1992–2024.',
    calculated: 'Calculated at 25 °C · 346 values, 1988–2024.'
  };
  function draw() {
    for (const g of groups) {
      if (select.value === 'both' || select.value === g.dataset.phSeries) g.removeAttribute('display');
      else g.setAttribute('display', 'none');
    }
    [...key.children].forEach((li, i) => {
      li.hidden = select.value !== 'both' && select.value !== ['measured', 'calculated'][i];
    });
    status.textContent = labels[select.value];
  }
  select.addEventListener('change', draw);
  draw();
  control.hidden = false;
})();
