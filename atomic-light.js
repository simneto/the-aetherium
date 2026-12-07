(() => {
  'use strict';
  const control = document.getElementById('light-picker');
  const select = document.getElementById('light-range');
  const status = document.getElementById('light-status');
  const charts = [...document.querySelectorAll('[data-light]')];
  const copy = {full:'Full view: 9 selected lines across 3 neutral elements.',zoom:'Close-up: 1 helium line and 2 sodium lines. Sodium’s pair is about 0.60 nm apart.'};
  function show(){
    for(const chart of charts) chart.hidden = chart.dataset.light !== select.value;
    status.textContent = copy[select.value];
  }
  select.addEventListener('change',show);
  show();
  control.hidden = false;
  status.hidden = false;
})();
