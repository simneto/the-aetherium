(() => {
  const panel = document.getElementById('heart-interactive');
  const status = document.getElementById('heart-status');
  const route = Array.from(document.querySelectorAll('#heart-route li'));
  const marks = Array.from(document.querySelectorAll('[data-stop]'));
  let step = 0;
  function move(to) {
    step = (to + route.length) % route.length;
    marks.forEach((mark, i) => mark.dataset.active = String(i === step));
    const entry = route[step];
    const label = document.createElement('strong');
    label.textContent = (step + 1) + ' of ' + route.length + ' · ' + entry.dataset.name;
    status.replaceChildren(label, document.createElement('br'), document.createTextNode(entry.textContent));
  }
  document.getElementById('heart-prev').addEventListener('click', () => move(step - 1));
  document.getElementById('heart-next').addEventListener('click', () => move(step + 1));
  document.getElementById('heart-reset').addEventListener('click', () => move(0));
  move(0);
  panel.hidden = false;
})();
