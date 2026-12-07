(() => {
  'use strict';
  const KEY = 'aetherium.evidence-guide.reviewed.v1';
  const labels = [...document.querySelectorAll('.method-check')];
  const inputs = labels.map(label => label.querySelector('input'));
  const progress = document.getElementById('method-progress');
  const meter = progress.querySelector('progress');
  const status = document.getElementById('method-count');
  const storage = document.getElementById('method-storage');
  const available = new Set(inputs.map(i => i.value));
  let reviewed = new Set(),persistent = true;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (Array.isArray(saved)) reviewed = new Set(saved.filter(x => available.has(x)));
  } catch {
    persistent = false;
  }
  function render() {
    for (const i of inputs) i.checked = reviewed.has(i.value);
    meter.value = reviewed.size;
    status.textContent = reviewed.size + ' of ' + available.size + ' cases reviewed';
    if(!persistent) storage.textContent = 'Reading marks are available for this visit only.';
  }
  inputs.forEach(input => input.addEventListener('change', () => {
    if(input.checked) reviewed.add(input.value);
    else reviewed.delete(input.value);
    if(persistent) {
      try { localStorage.setItem(KEY,JSON.stringify([...reviewed])); }
      catch { persistent = false; }
    }
    render();
  }));
  render();
  progress.hidden = false;
  labels.forEach(label => label.hidden = false);
})();
