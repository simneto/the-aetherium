(() => {
  'use strict';
  const bench = document.getElementById('atom-bench');
  if (!bench) return;
  const specimens = new Map([...document.querySelectorAll('.atom-table tbody tr')].map(row =>
    [row.dataset.id, [...row.cells].map(cell => cell.textContent.trim())]));
  for (const [slot, initial] of [['a', 'c12'], ['b', 'c13']]) {
    const select = document.getElementById('atom-' + slot);
    const output = document.getElementById('atom-' + slot + '-data');
    for (const [id, [name]] of specimens) select.add(new Option(name, id));
    select.value = initial;
    function show() {
      const [name, protons, neutrons, electrons, charge] = specimens.get(select.value);
      const frag = document.createDocumentFragment();
      for (const [label, value] of [['Protons',protons], ['Neutrons',neutrons], ['Electrons',electrons]]) {
        const heading = document.createElement('strong');
        heading.className = 'atom-count';
        heading.textContent = label + ': ' + value;
        const dots = document.createElement('div');
        dots.className = 'atom-dots ' + label.toLowerCase();
        dots.setAttribute('aria-hidden', 'true');
        for (let i = 0; i < Number(value); i++) dots.append(document.createElement('i'));
        frag.append(heading, dots);
      }
      const total = document.createElement('strong');
      total.className = 'atom-charge';
      total.textContent = 'Charge: ' + charge;
      output.setAttribute('aria-label', name + ' particle counts');
      output.replaceChildren(frag, total);
    }
    select.addEventListener('change', show);
    show();
  }
  bench.hidden = false;
})();
