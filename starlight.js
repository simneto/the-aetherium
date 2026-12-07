(() => {
  'use strict';
  const control = document.getElementById('visit-control');
  const select = document.getElementById('transit-visit');
  const status = document.getElementById('visit-status');
  const groups = [...document.querySelectorAll('[data-transit-visit]')];
  const info = {
    all: 'All four visits · 664 measurements · About a 1.6% dip near mid-transit.',
    1: 'Visit 1 · 166 measurements · Includes points close to the midpoint.',
    2: 'Visit 2 · 166 measurements · One planetary orbit after Visit 1.',
    3: 'Visit 3 · 166 measurements · No measurement within about 20 minutes of the midpoint.',
    4: 'Visit 4 · 166 measurements · Five planetary orbits after Visit 1.'
  };
  const show = () => {
    for (const g of groups) {
      const visible = select.value === 'all' || select.value === g.dataset.transitVisit;
      if (visible) g.removeAttribute('display');
      else g.setAttribute('display', 'none');
    }
    status.textContent = info[select.value];
  };
  select.addEventListener('change', show);
  show();
  control.hidden = false;
})();
