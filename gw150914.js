(() => {
  const controls = document.getElementById('gw-controls');
  const status = document.getElementById('gw-status');
  const desc = document.getElementById('gw-chart-desc');
  const trace = document.getElementById('gw-h');
  const buttons = Array.from(controls.querySelectorAll('button'));
  const deltaX = 0.0069 / 0.18 * 299;
  function select(view) {
    const aligned = view === 'aligned';
    if (aligned) trace.setAttribute('transform', 'translate(' + -deltaX + ' 188) scale(1 -1)');
    else trace.removeAttribute('transform');
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.view === view));
    const result = aligned ? 'Aligned view: Hanford is shifted 6.9 milliseconds earlier and inverted. The strongest oscillations now line up more closely.' : 'Unaligned view: each trace keeps its own arrival time and sign. Hanford recorded the signal later than Livingston.';
    status.textContent = result;
    desc.textContent = 'The two filtered strain traces grow larger and oscillate faster near the end of the signal. ' + result;
  }
  for (const button of buttons) button.addEventListener('click', () => select(button.dataset.view));
  select('aligned');
  controls.hidden = status.hidden = false;
})();
