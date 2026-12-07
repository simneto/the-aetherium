(() => {
  const controls = document.getElementById('m87-controls');
  const wave = document.getElementById('m87-wave');
  const baseline = document.getElementById('m87-baseline');
  const km = document.getElementById('m87-km');
  const result = document.getElementById('m87-result');
  const estimate = document.getElementById('m87-estimate');
  const ring = document.getElementById('m87-ring');
  const ringSize = 42;
  function update() {
    const kmNumber = Number(baseline.value);
    const radians = Number(wave.value) / kmNumber / 1e6;
    const scale = radians * (180 / Math.PI) * 3600 * 1e6;
    const rounded = Math.round(scale);
    const max = Math.max(scale, ringSize);
    km.textContent = kmNumber.toLocaleString('en-US') + ' km';
    const comparison = Math.abs(scale - ringSize) <= 2 ? 'about the same as' : scale < ringSize ? 'finer than' : 'coarser than';
    result.textContent = 'About ' + rounded + ' microarcseconds, ' + comparison + ' the measured 42-microarcsecond ring diameter.';
    estimate.style.width = (100 * scale / max) + '%';
    ring.style.width = (100 * ringSize / max) + '%';
  }
  wave.addEventListener('change', update);
  baseline.addEventListener('input', update);
  document.getElementById('m87-reset').addEventListener('click', () => {
    wave.value = '1.3';
    baseline.value = '10000';
    update();
  });
  update();
  controls.hidden = false;
})();
