(() => {
  const controls = document.getElementById('kin-controls');
  const status = document.getElementById('kin-status');
  const branches = document.querySelectorAll('[data-route]');
  const forks = document.querySelectorAll('[data-fork]');
  const buttons = controls.querySelectorAll('button');
  const pairs = {
    hippo: { branches: ['whale','hippo'], message: 'Whales and hippos meet at the more recent fork. Their branches are closest among the living groups shown here.' },
    deer: { branches: ['whale','trunk','deer'], message: 'Whales and deer meet at the older fork. Their common ancestor also lies on the path to hippos.' }
  };
  function select(key) {
    const pair = pairs[key];
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.pair === key));
    for (const branch of branches) branch.dataset.active = String(pair.branches.includes(branch.dataset.route));
    for (const fork of forks) fork.dataset.active = String(fork.dataset.fork === key);
    status.textContent = pair.message;
  }
  for (const button of buttons) button.addEventListener('click', () => select(button.dataset.pair));
  select('hippo');
  controls.hidden = status.hidden = false;
})();
