(() => {
  // Annual season in Tangier, inclusive of January 7.
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Casablanca', month: 'numeric', day: 'numeric'
  }).formatToParts(new Date());
  const value = key => Number(parts.find(p => p.type === key).value);
  if (value('month') !== 12 && !(value('month') === 1 && value('day') <= 7)) return;

  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = 'assets/winter.css';


  const decor = document.createElement('div');
  decor.id = 'winter';
  decor.setAttribute('aria-hidden', 'true');
  decor.hidden = true;
  css.onload = () => decor.hidden = false;
  document.head.append(css);
  if (!document.querySelector('#site-header')) decor.classList.add('launch-winter');
  if (!document.querySelector('.hero--slider')) decor.classList.add('compact');

  // Each span follows a shallow parabola between two attachment points.
  const lights = document.createElement('div');
  lights.className = 'festoon';
  const colors = ['#ffd275', '#ff635d', '#fff1be', '#50d7b4', '#ffcc68', '#fff6db', '#ff6253', '#8fe1ff'];
  for (let span = 0; span < 6; span++) {
    const wire = document.createElement('div');
    wire.innerHTML = '<svg viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0 0 Q50 38 100 0" fill="none" stroke="#382e20" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>';
    colors.forEach((color, i) => {
      const t = (i + .5) / colors.length;
      const bulb = document.createElement('span');
      bulb.style.left = t * 100 + '%';
      bulb.style.top = 380 * t * (1 - t) + '%';
      bulb.style.color = color;
      bulb.style.transform = 'translateX(-50%) rotate(' + (t - .5) * 42 + 'deg)';
      bulb.style.animationDelay = -(span * .7 + i * 1.3) + 's';
      wire.append(bulb);
    });
    lights.append(wire);
  }
  decor.append(lights);
  for (let i = 0; i < 95; i++) {
    const flake = document.createElement('i');
    flake.style.left = Math.random() * 100 + '%';
    flake.style.width = 2 + Math.random() ** 2 * 5 + 'px';
    flake.style.opacity = .28 + Math.random() * .6;
    flake.style.animationDuration = 10 + Math.random() * 16 + 's';
    flake.style.animationDelay = -Math.random() * 26 + 's';
    decor.append(flake);
  }
  // Snow banks taper towards the centre to keep controls clear.
  decor.insertAdjacentHTML('beforeend', `
    <svg class="snow-bank" viewBox="0 0 1200 48" preserveAspectRatio="none">
      <defs>
        <linearGradient id="winter-ice" x2="0" y2="1">
          <stop stop-color="#fff"/><stop offset="1" stop-color="#bfdaef"/>
        </linearGradient>
      </defs>
      <path fill="url(#winter-ice)" d="M0 4 Q18 0 30 10 Q53 6 68 18 Q82 15 102 24 Q144 18 178 32 Q210 27 235 35 Q260 32 301 39 Q360 29 410 38 Q450 35 499 42 Q565 36 614 42 Q675 32 731 40 Q780 34 808 38 Q841 29 887 35 Q934 22 985 32 Q1014 21 1043 26 Q1082 12 1116 20 Q1135 9 1154 13 Q1178 0 1200 2 V48 H0Z"/>
      <path fill="white" d="M0 4 Q18 0 30 10 Q53 6 68 18 Q82 15 102 24 Q144 18 178 32 Q120 27 92 32 Q44 17 0 22Z M1200 2 Q1178 0 1154 13 Q1135 9 1116 20 Q1082 12 1043 26 Q1109 22 1120 28 Q1158 19 1200 20Z"/>
    </svg>`);
  const topBank = decor.querySelector('.snow-bank').cloneNode(true);
  topBank.querySelector('defs').remove();
  topBank.classList.add('snow-top');
  decor.append(topBank);

  {
    const ornaments = document.createElement('div');
    ornaments.className = 'ornaments';
    ornaments.innerHTML = '<b>❄︎</b><b>✧</b><b>❄︎</b>';
    for (const ball of ornaments.children) {
      ball.insertAdjacentHTML('beforeend', `
        <svg viewBox="0 0 100 40">
          <path fill="url(#winter-ice)" d="M2 29 Q5 16 17 13 Q21 6 32 7 Q42 0 53 4 Q69 1 78 10 Q93 12 98 29 Q98 37 91 34 Q87 24 80 26 Q74 27 73 20 Q63 17 58 22 Q51 25 45 20 Q34 17 29 25 Q23 30 19 25 Q14 24 11 33 Q4 40 2 29Z"/>
          <path fill="#fff" d="M4 25 Q7 16 17 13 Q21 6 32 7 Q42 0 53 4 Q69 1 78 10 Q90 12 95 23 Q78 15 65 16 Q51 19 39 15 Q20 16 4 25"/>
        </svg>`);
    }
    decor.append(ornaments);
  }
  document.body.prepend(decor);
})();
