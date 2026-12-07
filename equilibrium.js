(() => {
  'use strict';
  const controls = document.getElementById('eq-controls');
  const starting = document.getElementById('eq-start');
  const time = document.getElementById('eq-time');
  const normal = document.getElementById('eq-normal');
  const fast = document.getElementById('eq-fast');
  const ruler = document.getElementById('eq-ruler');
  const normalDot = document.getElementById('eq-normal-dot');
  const fastDot = document.getElementById('eq-fast-dot');
  const moment = document.getElementById('eq-moment');
  const normalText = document.getElementById('eq-reference-read');
  const fastText = document.getElementById('eq-fast-read');
  const x = t => 46 + t * 36.6;
  const y = percent => 206 - percent * 1.7;
  const amount = (initial, speed, t) => 75 + (initial - 75) * Math.exp(-.4 * speed * t);
  const trace = (initial, speed) => Array.from({length:81}, (_,i) => {
    const t = i/8;
    return (i ? 'L' : 'M') + x(t).toFixed(2) + ' ' + y(amount(initial,speed,t)).toFixed(2);
  }).join('');
  function redraw(){
    const initial = Number(starting.value);
    normal.setAttribute('d',trace(initial,1));
    fast.setAttribute('d',trace(initial,2));
    inspect();
  }
  function inspect(){
    const initial = Number(starting.value);
    const t = Number(time.value);
    const b1 = amount(initial,1,t);const b2 = amount(initial,2,t);
    ruler.setAttribute('d','M'+x(t)+' 36V206');
    normalDot.setAttribute('cx',x(t));normalDot.setAttribute('cy',y(b1));
    fastDot.setAttribute('cx',x(t));fastDot.setAttribute('cy',y(b2));
    moment.textContent = 'At time '+t.toFixed(1);
    normalText.textContent = 'Reference: '+b1.toFixed(1)+'% B';
    fastText.textContent = 'Both rates ×2: '+b2.toFixed(1)+'% B';
    time.setAttribute('aria-valuetext',t.toFixed(1)+' model time units');
  }
  starting.addEventListener('change',redraw);
  time.addEventListener('input',inspect);
  redraw();
  controls.hidden = false;
})();
