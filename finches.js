(() => {
  const controls = document.getElementById('finch-controls');
  const status = document.getElementById('finch-status');
  const buttons = Array.from(controls.querySelectorAll('button'));
  const plates = document.querySelectorAll('[data-plate]');
  const reports = {
    early: '1977: Relatively larger-beaked medium ground finches survived better as easy-to-open seeds grew scarce.',
    late: '2000s: Relatively smaller-beaked medium ground finches survived better when competition with large ground finches depleted the food supply.'
  };
  function select(era) {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.era === era));
    for (const plate of plates) {
      const favored = plate.dataset.plate === era;
      plate.dataset.favored = String(favored);
      plate.querySelector('.finch-mark').textContent = favored ? 'Higher survival' : '';
    }
    status.textContent = reports[era];
  }
  for (const button of buttons) button.addEventListener('click', () => select(button.dataset.era));
  select('early');
  controls.hidden = status.hidden = false;
})();
