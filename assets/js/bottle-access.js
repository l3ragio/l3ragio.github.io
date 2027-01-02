// SPDX-License-Identifier: Apache-2.0
// Sample a selected ray diagram at integer assessments. Subticks are for the eye.
(() => {
  'use strict';
  const page = document.getElementById('perfume-clock');
  if (!page) return;

  // [time, x, y] at wall reflections, in the coordinates of the engraving.
  // Three noninteracting points. No step depends on the camera or on a timer.
  const paths = [
    [
      [0, 647, 666],
      [2.107, 587.0, 600.214],
      [11.6237, 858.0, 303.081],
      [16.4626, 720.206, 152.0],
      [18.4164, 664.571, 213.0],
      [20.3701, 608.936, 152.0],
      [33.01, 249.0, 546.645],
      [42.0702, 507.0, 829.524],
      [42.1175, 505.654, 831.0],
      [51.1304, 249.0, 549.597],
      [63.8648, 611.628, 152.0],
      [65.8186, 667.263, 213.0],
      [67.7723, 722.898, 152.0],
      [72.5167, 858.0, 300.129],
      [82.0334, 587.0, 597.262],
      [89.8079, 808.389, 840.0],
      [94.7458, 949.0, 685.83],
      [100.0, 799.379, 521.781]
    ],
    [
      [0, 774, 481],
      [5.1314, 638.871, 377.781],
      [21.3436, 912.68, 840.0],
      [23.4941, 949.0, 778.688],
      [39.54, 678.0, 321.212],
      [45.4751, 778.238, 152.0],
      [50.1978, 858.0, 286.647],
      [66.2437, 587.0, 744.124],
      [69.6065, 643.795, 840.0],
      [85.4006, 910.542, 389.704],
      [97.6868, 587.0, 636.842],
      [100.0, 647.916, 683.373]
    ],
    [
      [0, 881, 689],
      [2.7207, 949.0, 615.721],
      [13.5635, 678.0, 323.682],
      [19.9377, 837.314, 152.0],
      [22.2025, 893.92, 213.0],
      [24.4673, 950.525, 152.0],
      [37.9297, 1287.0, 514.596],
      [48.2523, 1029.0, 792.625],
      [49.6771, 1064.61, 831.0],
      [58.575, 1287.0, 591.345],
      [74.8869, 879.305, 152.0],
      [86.4605, 590.04, 463.722],
      [97.9132, 778.465, 840.0],
      [100.0, 812.797, 771.44]
    ]
  ];
  const get = selector => page.querySelector(selector);
  const rail = get('input');
  const go = get('.phial-go');
  const charge = [...page.querySelectorAll('[data-spent]')];
  const steps = [...page.querySelectorAll('[data-at]')];
  const answer = get('.phial-answer');
  const dots = [...page.querySelectorAll('.phial-dot')];
  const count = get('.phial-total');
  const number = get('label span');
  const final = Number(rail.max);
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let spent = false;
  let frame = null;
  let previousAnswer = '';

  function position(ray, tick) {
    for (let i = 1; i < ray.length; i++) {
      const [end, u, v] = ray[i];
      if (tick > end) continue;
      const [start, x, y] = ray[i - 1];
      const fraction = (tick - start) / (end - start);
      return [x + fraction * (u - x), y + fraction * (v - y)];
    }
    return ray[ray.length - 1].slice(1);
  }

  function occupancy(tick, draw) {
    let n = 0;
    for (const [j, ray] of paths.entries()) {
      const [x, y] = position(ray, tick);
      if (draw) {
        dots[j].style.left = (100 * x / 1536) + '%';
        dots[j].style.top = (100 * y / 1024) + '%';
      }
      // In this chamber a ray can cross the boundary only through the mouth.
      if (y >= 233 && Math.abs(x - 768) < (y < 340 ? 115 : 218)) n++;
    }
    return n;
  }

  function readAt(t) {
    const n = occupancy(t, false);
    const all = n === paths.length;
    const empty = spent && t > 0;
    if (t === 0) return [n, true, spent
      ? 'Yes. We take the opening picture and use up the charge.'
      : 'Yes. We let this exposure go and keep our charge.'];
    if (all) return [n, !empty, empty
      ? 'No. All three are back. We spent our only charge at the start.'
      : 'Yes. All three are back. We could take the picture and still choose to let this tick go.'];
    const where = ['All three are outside.', 'Two are still outside.', 'One is outside.'][n];
    return [n, false, 'No. ' + where + (empty ? ' The camera is empty too.' : ' The camera is ready.')];
  }

  function show(value) {
    const t = Math.round(value);
    occupancy(value, true);
    const [n, ready, message] = readAt(t);
    rail.value = t;
    rail.style.setProperty('--fill', t + '%');
    rail.setAttribute('aria-valuetext', 'Tick ' + t + '. ' + n + ' of 3 inside. ' + message);
    number.textContent = t;
    count.textContent = n + ' of 3';
    if (message !== previousAnswer) {
      previousAnswer = message;
      answer.textContent = message;
      page.dataset.available = ready ? 'yes' : 'no';
    }
    steps.forEach(btn => btn.setAttribute('aria-current', String(+btn.dataset.at === t)));
    charge.forEach(btn => btn.setAttribute('aria-pressed', String(Boolean(+btn.dataset.spent) === spent)));
  }

  function stop() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    go.removeAttribute('data-running');
    go.querySelector('b').textContent = +rail.value === final ? 'Replay' : 'Play';
  }

  function jump(t) {
    show(t);
    stop();
  }

  function play() {
    if (frame !== null) return jump(+rail.value);
    const from = +rail.value === final ? 0 : +rail.value;
    show(from);
    go.setAttribute('data-running', '');
    go.querySelector('b').textContent = 'Pause';
    const start = performance.now();
    function advance(now) {
      const t = Math.min(final, from + (now - start) / 118);
      if (t >= final) return jump(final);
      show(Math.max(from, t));
      frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
  }

  function motion() {
    jump(+rail.value);
    go.hidden = still.matches;
  }
  go.addEventListener('click', play);
  rail.addEventListener('pointerdown', () => jump(+rail.value));
  rail.addEventListener('input', () => jump(+rail.value));
  steps.forEach(btn => btn.addEventListener('click', () => jump(+btn.dataset.at)));
  charge.forEach(btn => btn.addEventListener('click', () => {
    spent = Boolean(+btn.dataset.spent);
    jump(+rail.value);
  }));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) jump(+rail.value);
  });
  still.addEventListener('change', motion);
  function reveal() {
    rail.value = 0;
    motion();
    get('.phial-original').hidden = true;
    get('.phial-note').hidden = false;
    get('.phial-run').hidden = false;
  }
  // Keep the printable triptych if the illustrated stage cannot be loaded.
  const room = new Image();
  room.onload = () => {
    get('.phial-stage').style.setProperty('--phial-plate', 'url("' + room.src + '")');
    reveal();
  };
  room.src = page.dataset.room;
})();
