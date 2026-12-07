(() => {
  const controls = document.getElementById('thermal-controls');
  const mass = document.getElementById('heat-mass');
  const energy = document.getElementById('heat-energy');
  const kj = document.getElementById('heat-kj');
  function update() {
    const m = Number(mass.value);
    const q = 1000 * Number(energy.value);
    kj.textContent = energy.value + ' kJ';
    energy.setAttribute('aria-valuetext', energy.value + ' kilojoules');
    for (const [material, c] of [['water',4186],['al',900]]) {
      const rise = q / (m * c);
      document.getElementById('heat-'+material).textContent = (20+rise).toFixed(1) + ' °C';
      document.getElementById('rise-'+material).textContent = 'Rise: +' + rise.toFixed(1) + ' °C';
      document.getElementById('bar-'+material).style.setProperty('--rise', (100*rise/45) + '%');
    }
  }
  mass.addEventListener('change', update);
  energy.addEventListener('input', update);
  document.getElementById('heat-reset').addEventListener('click', () => { mass.value='1'; energy.value='10'; update(); });
  update();
  controls.hidden = false;
})();
