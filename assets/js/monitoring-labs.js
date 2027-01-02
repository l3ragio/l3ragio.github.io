/*!
 * Monitoring labs for "The Science of Monitoring" (l3ragio.github.io).
 *
 * The core functions implement the published definitions and are tested against
 * the Python reference (tools/figures/science-of-monitoring/semantics.py) by
 * tools/figures/science-of-monitoring/labs.test.mjs:
 *   crossing  Touch and Crossing, Def 4.1 (one sticky bit)
 *   touch     Touch and Crossing, Def 5.1 (strict local extremum against the threshold)
 *   tokens    Observation-Relative Monitorability, Defs 3.5, 3.8, 3.12
 *   verdict   one trigger of G(wp -> F<=k wq); no trigger means trivially true (Lemma 6.3)
 * Written without relying on line breaks, so HTML compression cannot change it.
 */
(function (root) {
  'use strict';

  /* ------------------------------------------------------------------ core */
  function crossing(trace, theta) {
    var s = 0, out = [], moving = Array.isArray(theta);
    for (var n = 0; n < trace.length; n++) {
      var above = trace[n] >= (moving ? theta[n] : theta);
      if (s === 0 && above) { out.push([n, 'V']); s = 1; }
      else if (s === 1 && !above) { out.push([n, 'I']); s = 0; }
    }
    return out;
  }

  function touch(trace, theta, thetaD) {
    var td = (thetaD === undefined || thetaD === null) ? theta : thetaD, out = [];
    var movingUp = Array.isArray(theta), movingDown = Array.isArray(td);
    for (var n = 1; n < trace.length - 1; n++) {
      var a = trace[n - 1], b = trace[n], c = trace[n + 1];
      if (a < b && c < b && b >= (movingUp ? theta[n] : theta)) { out.push([n, 'V']); }
      else if (a > b && c > b && b <= (movingDown ? td[n] : td)) { out.push([n, 'I']); }
    }
    return out;
  }

  function count(events, kind) {
    var k = kind || 'V', c = 0;
    for (var i = 0; i < events.length; i++) { if (events[i][1] === k) { c++; } }
    return c;
  }

  function round12(x) { var r = Math.round(x * 1e12) / 1e12; return r === 0 ? 0 : r; }

  var PRIORITY = { '0': 0, 'P+': 1, 'P-': 2, 'Q-': 3, 'Q+': 4 };

  function level(t, on, off) { return (t >= round12(on) && t < round12(off)) ? 1 : 0; }

  function tokens(sc, dt, nTicks, phase) {
    var ph = phase || 0, ts = [], p = [], q = [], ev = [], i;
    for (i = 0; i < nTicks; i++) {
      var t = round12((i + ph) * dt);
      ts.push(t);
      p.push(level(t, sc.tp, sc.tpEnd === undefined ? Infinity : sc.tpEnd));
      q.push(level(t, sc.tq, sc.tqEnd));
      ev.push([]);
    }
    var cp = crossing(p, 0.5), cq = crossing(q, 0.5);
    for (i = 0; i < cp.length; i++) { ev[cp[i][0]].push(cp[i][1] === 'V' ? 'P+' : 'P-'); }
    for (i = 0; i < cq.length; i++) { ev[cq[i][0]].push(cq[i][1] === 'V' ? 'Q+' : 'Q-'); }
    var toks = [], coll = [];
    for (i = 0; i < nTicks; i++) {
      var best = '0';
      for (var j = 0; j < ev[i].length; j++) { if (PRIORITY[ev[i][j]] > PRIORITY[best]) { best = ev[i][j]; } }
      toks.push(best);
      if (ev[i].length > 1) { coll.push(i); }
    }
    return { ts: ts, tokens: toks, collisions: coll, events: ev };
  }

  function verdict(toks, k) {
    var x = toks.indexOf('P+');
    if (x < 0) { return ['vacuous', null, null]; }
    for (var t = x; t < Math.min(toks.length, x + k + 1); t++) {
      if (toks[t] === 'Q+') { return ['answered', x, t]; }
    }
    if (x + k < toks.length) { return ['violated', x, null]; }
    return ['open', x, null];
  }

  function groundTruth(sc, k, dt) {
    if (!isFinite(sc.tp)) { return 'no antecedent'; }
    var d = round12(sc.tq - sc.tp);
    return (d >= 0 && d <= round12(k * dt)) ? 'holds' : 'fails';
  }

  function propSampling(sc, dt) {
    var ip = (sc.tpEnd === undefined ? Infinity : sc.tpEnd) - sc.tp;
    var delta = Math.min(ip, sc.tq - sc.tp);
    return delta > 0 && dt <= delta / 2 + 1e-9;
  }

  var CLASS_GLOSS = { '100': 'static-like', '110': 'bounded-temporal', '101': 'bounded-temporal',
    '111': 'bounded-temporal', '000': 'silent window', '010': 'out-of-window onset', '001': 'late retraction',
    '011': 'complex / race' };

  /* 4-band partition around the opener (ORM Def 3.9); null without an opener. */
  function bands(toks, k) {
    var x = toks.indexOf('P+');
    if (x < 0) { return null; }
    return toks.map(function (_, t) { return t < x ? 'pre' : (t === x ? 'x' : (t <= x + k ? 'win' : 'post')); });
  }

  /* (A, B, C) = (Q+ in win, Q- in win, P- in win), ORM Table 4. */
  function presence(toks, k) {
    var b = bands(toks, k);
    if (!b) { return null; }
    var w = toks.filter(function (_, t) { return b[t] === 'win'; });
    return [w.indexOf('Q+') >= 0 ? 1 : 0, w.indexOf('Q-') >= 0 ? 1 : 0, w.indexOf('P-') >= 0 ? 1 : 0];
  }

  /* What the record alone determines about the onsets (see semantics.explain). */
  function explain(toks, dt, k, phase) {
    var ph = phase || 0, np = toks.indexOf('P+'), nq = toks.indexOf('Q+');
    var t = function (n) { return (n + ph) * dt; };
    var out = { order: null, delay: null, within: null, alternatives: [] };
    if (np >= 0 && nq >= 0) {
      out.order = np < nq ? 'P first' : 'Q first';
      var lo = nq > 0 ? t(nq - 1) - t(np) : -Infinity, hi = np > 0 ? t(nq) - t(np - 1) : Infinity;
      out.delay = [lo, hi];
      if (out.order === 'P first') {
        out.within = hi <= k * dt + 1e-9 ? 'yes' : (lo >= k * dt - 1e-9 ? 'no' : 'undetermined');
      } else { out.within = 'no'; }
      return out;
    }
    if (nq >= 0) {
      out.order = 'undetermined';
      out.alternatives = ['P never rose', 'P rose in a tick shared with a Q event, before Q',
        'P rose in a tick shared with a Q event, after Q', 'P was a pulse between two samples'];
      return out;
    }
    if (np >= 0) {
      out.order = 'undetermined';
      out.alternatives = ['Q never rose', 'Q was a pulse between two samples', 'Q rises after the end of the record'];
      return out;
    }
    out.order = 'no onset';
    out.alternatives = ['neither rose', 'either or both were pulses between samples'];
    return out;
  }

  var core = { crossing: crossing, touch: touch, count: count, tokens: tokens, verdict: verdict,
    groundTruth: groundTruth, propSampling: propSampling, round12: round12, bands: bands,
    presence: presence, explain: explain, CLASS_GLOSS: CLASS_GLOSS,
    constantUpwardCrossings: constantUpwardCrossings, estimateUpwardCrossings: estimateUpwardCrossings };

  if (typeof module !== 'undefined' && module.exports) { module.exports = core; }
  if (typeof document === 'undefined') { return; }

  /* ------------------------------------------------------------------ drawing helpers */
  var NS = 'http://www.w3.org/2000/svg';
  var C = { ink: '#e8eef2', muted: '#9fb0bd', grid: '#2c3b48', panel: '#18232d', teal: '#4fe0c1',
    amber: '#ffc07a', rose: '#ff8f8f', blue: '#8ab4ff' };

  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var a in attrs) { if (Object.prototype.hasOwnProperty.call(attrs, a)) { e.setAttribute(a, attrs[a]); } }
    if (parent) { parent.appendChild(e); }
    return e;
  }

  function txt(parent, x, y, s, attrs) {
    var a = attrs || {};
    a.x = x; a.y = y;
    var t = el('text', a, parent);
    t.textContent = s;
    return t;
  }

  function marker(parent, x, y, kind, colour) {
    var d;
    if (kind === 'up') { d = 'M' + x + ',' + (y - 6) + 'L' + (x + 5.5) + ',' + (y + 4) + 'L' + (x - 5.5) + ',' + (y + 4) + 'Z'; }
    else if (kind === 'down') { d = 'M' + x + ',' + (y + 6) + 'L' + (x + 5.5) + ',' + (y - 4) + 'L' + (x - 5.5) + ',' + (y - 4) + 'Z'; }
    else { d = 'M' + x + ',' + (y - 6) + 'L' + (x + 5) + ',' + y + 'L' + x + ',' + (y + 6) + 'L' + (x - 5) + ',' + y + 'Z'; }
    el('path', { d: d, fill: colour }, parent);
  }

  function slider(form, key, label, min, max, step, value, fmt) {
    var id = form.getAttribute('data-uid') + '-' + key;
    var wrap = document.createElement('label');
    wrap.className = 'lab-control';
    wrap.setAttribute('for', id);
    var name = document.createElement('span');
    name.className = 'lab-control-name';
    name.id = id + '-label';
    name.textContent = label;
    var out = document.createElement('span');
    out.className = 'lab-control-value';
    out.setAttribute('aria-hidden', 'true');
    var input = document.createElement('input');
    input.type = 'range'; input.id = id; input.min = min; input.max = max; input.step = step; input.value = value;
    input.setAttribute('data-key', key);
    input.setAttribute('aria-labelledby', name.id);
    wrap.appendChild(name); wrap.appendChild(out); wrap.appendChild(input);
    form.appendChild(wrap);
    function show() {
      var formatted = fmt(parseFloat(input.value));
      out.textContent = formatted;
      input.setAttribute('aria-valuetext', formatted);
      var fill = (Number(input.value) - Number(min)) / (Number(max) - Number(min));
      input.style.setProperty('--lab-range-fill', (fill * 100) + '%');
    }
    input.addEventListener('input', show);
    show();
    return input;
  }

  function values(form) {
    var v = {}, inputs = form.querySelectorAll('input[data-key]');
    for (var i = 0; i < inputs.length; i++) { v[inputs[i].getAttribute('data-key')] = parseFloat(inputs[i].value); }
    return v;
  }

  function setupResults(form, svg, status) {
    // The full result remains available for reading. Announce only a compact summary
    // after a slider change instead of reading the entire list as it updates.
    status.removeAttribute('aria-live');
    var announcement = document.createElement('p');
    announcement.className = 'lab-announcement';
    announcement.setAttribute('role', 'status');
    status.after(announcement);
    function announce() { announcement.textContent = svg.getAttribute('aria-label'); }
    form.addEventListener('change', announce);
    return announce;
  }

  /* ------------------------------------------------------------------ lab A: sampling */
  // The rising roots of -amplitude*cos(2*pi*(frequency*t + phase/360)).
  // Count roots after the start and through the right endpoint.
  function constantUpwardCrossings(frequency, amplitude, phase, threshold, duration) {
    if (Math.abs(threshold) >= amplitude) { return 0; }
    var upwardCycle = Math.acos(-threshold / amplitude) / (2 * Math.PI);
    var left = phase / 360 - upwardCycle;
    return Math.floor(round12(left + frequency * duration)) - Math.floor(round12(left));
  }

  // Estimate strict below-to-above passages of two sinusoids using the model
  // difference, independent of the observation clock. A short pair of passages
  // near a tangency can fall between adjacent probes.
  function estimateUpwardCrossings(marginAt, duration, maxFrequency, scale) {
    var steps = Math.max(256, Math.ceil(256 * duration * maxFrequency));
    var tolerance = 64 * Number.EPSILON * scale;
    function signAt(t) {
      var margin = marginAt(t);
      return margin > tolerance ? 1 : (margin < -tolerance ? -1 : 0);
    }

    var previous = signAt(0), last, count = 0;
    for (var i = 1; i <= steps; i++) {
      last = signAt(duration * i / steps);
      if (last === 0) { continue; }
      if (previous < 0 && last > 0) { count++; }
      previous = last;
    }

    // Count a sign-changing endpoint at T, but never a touch at T.
    if (last === 0 && previous < 0 && signAt(duration + duration / (steps * 16)) > 0) {
      count++;
    }
    return count;
  }

  function samplingGroup(form, key, label) {
    var group = document.createElement('fieldset');
    group.className = 'lab-group';
    group.dataset.group = key;
    var heading = document.createElement('legend');
    heading.textContent = label;
    var controls = document.createElement('div');
    controls.className = 'lab-group-controls';
    controls.setAttribute('data-uid', 'lab-a');
    group.append(heading, controls);
    form.append(group);
    return { element: group, controls: controls };
  }

  var SAMPLING_MODES = [
    ['single', 'One signal'],
    ['compare', 'Two signals'],
    ['moving-threshold', 'Moving threshold']
  ];
  var SAMPLING_LEGEND = [
    ['a', 'Signal A'], ['b', 'Signal B'], ['threshold', 'Threshold'],
    ['sample', 'Sample'], ['crossing', 'Crossing'], ['touch', 'Touch']
  ];

  function samplingModes(chart) {
    var picker = document.createElement('fieldset');
    picker.className = 'lab-mode-picker';
    var title = document.createElement('legend');
    title.textContent = 'View';
    var options = document.createElement('div');
    options.className = 'lab-mode-options';
    SAMPLING_MODES.forEach(function (mode, index) {
      var label = document.createElement('label');
      label.className = 'lab-mode';
      var input = document.createElement('input');
      input.type = 'radio';
      input.name = 'sampling-view';
      input.value = mode[0];
      input.dataset.mode = mode[0];
      input.checked = index === 0;
      var text = document.createElement('span');
      text.textContent = mode[1];
      label.append(input, text);
      options.append(label);
    });
    picker.append(title, options);
    chart.before(picker);
    return picker;
  }

  function samplingLegend(chart) {
    var legend = document.createElement('ul');
    legend.className = 'lab-legend';
    legend.setAttribute('aria-label', 'Chart legend');
    SAMPLING_LEGEND.forEach(function (entry) {
      var item = document.createElement('li');
      var swatch = document.createElement('span');
      swatch.className = 'lab-swatch';
      swatch.dataset.swatch = entry[0];
      swatch.setAttribute('aria-hidden', 'true');
      item.append(swatch, entry[1]);
      legend.append(item);
    });
    chart.after(legend);
    return legend;
  }

  function samplingSignal(values, key) {
    var frequency = values[key + 'f'];
    var amplitude = values[key + 'a'];
    var phase = values[key + 'p'];
    return {
      key: key,
      name: 'Signal ' + key.toUpperCase(),
      colour: 'var(--sampling-' + key + ')',
      frequency: frequency,
      amplitude: amplitude,
      phase: phase,
      at: function (t) { return -amplitude * Math.cos(2 * Math.PI * (frequency * t + phase / 360)); }
    };
  }

  function samplingPath(times, curve, sx, sy) {
    return times.map(function (t, index) {
      return (index ? 'L' : 'M') + sx(t).toFixed(2) + ',' + sy(curve(t)).toFixed(2);
    }).join('');
  }

  function drawSampling(svg, width, time, ticks, signals, threshold, bound) {
    var left = 37, right = width - 18, top = 14, bottom = 164;
    var height = bottom + 54 + signals.length * 22;
    var palette = {
      grid: 'var(--sampling-grid)', background: 'var(--sampling-chart-bg)',
      ink: 'var(--sampling-chart-ink)', threshold: 'var(--sampling-threshold)'
    };
    var sx = function (t) { return left + (right - left) * t / time; };
    var sy = function (y) { return top + (bottom - top) * (1 - (y + bound) / (2 * bound)); };
    svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
    svg.replaceChildren();
    el('rect', { x: 0, y: 0, width: width, height: height, rx: 12, fill: palette.background }, svg);

    [-bound, 0, bound].forEach(function (value) {
      var y = sy(value);
      el('line', { x1: left, y1: y, x2: right, y2: y, stroke: palette.grid }, svg);
      txt(svg, left - 7, y + 4, String(value), { fill: palette.ink, 'font-size': 11, 'text-anchor': 'end' });
    });
    ticks.forEach(function (t) {
      el('line', { x1: sx(t), y1: top, x2: sx(t), y2: bottom, stroke: palette.grid, opacity: 0.6 }, svg);
    });

    var steps = Math.max(240, Math.ceil(time * 120));
    var times = Array.from({ length: steps + 1 }, function (_, index) { return time * index / steps; });
    el('path', { 'data-series': 'threshold', d: samplingPath(times, threshold, sx, sy),
      fill: 'none', stroke: palette.threshold, 'stroke-width': 1.8, 'stroke-dasharray': '3 4' }, svg);
    signals.forEach(function (signal, lane) {
      var plot = el('g', { 'data-signal': signal.key }, svg);
      el('path', { 'data-series': signal.key, d: samplingPath(times, signal.at, sx, sy),
        fill: 'none', stroke: signal.colour, 'stroke-width': 2.2,
        'stroke-dasharray': lane ? '7 3' : '' }, plot);
      var eventY = bottom + 48 + lane * 22;
      el('line', { x1: left, y1: eventY, x2: right, y2: eventY, stroke: palette.grid }, plot);
      txt(plot, left - 8, eventY + 4, signal.key.toUpperCase(),
        { fill: signal.colour, 'font-size': 12, 'font-weight': 700, 'text-anchor': 'end' });
      ticks.forEach(function (t, index) {
        el('circle', { cx: sx(t), cy: sy(signal.samples[index]), r: lane ? 2.6 : 3.1,
          fill: lane ? signal.colour : palette.background, stroke: signal.colour, 'stroke-width': 1.3,
          'data-sample': signal.key }, plot);
      });
      signal.crossing.forEach(function (e) {
        if (e[1] === 'V') { marker(plot, sx(ticks[e[0]]), eventY - 5, 'up', signal.colour); }
      });
      signal.touch.forEach(function (e) {
        if (e[1] === 'V') { marker(plot, sx(ticks[e[0]]), eventY + 5, 'diamond', signal.colour); }
      });
    });

    var divisions = Math.min(Math.floor(time), Math.floor((right - left) / 40));
    var step = Math.max(1, Math.ceil(time / divisions));
    for (var t = 0; t < time - 0.5; t += step) {
      txt(svg, sx(t), bottom + 20, String(t), { fill: palette.ink, 'font-size': 11, 'text-anchor': 'middle' });
    }
    txt(svg, right, bottom + 20, time + ' s', { fill: palette.ink, 'font-size': 11, 'text-anchor': 'end' });
  }

  function samplingStatus(status, signals, sampleRate, moving) {
    status.replaceChildren();
    signals.forEach(function (signal) {
      var heading = document.createElement('li');
      heading.className = 'lab-status-head';
      heading.dataset.signal = signal.key;
      heading.textContent = signal.name;
      status.append(heading);

      var difference = round12(sampleRate - 2 * signal.frequency);
      var nyquist = difference > 0 ? 'Above' : (difference < 0 ? 'Below' : 'At');
      var alias = Math.abs(signal.frequency - sampleRate * Math.round(signal.frequency / sampleRate));
      var stats = [
        ['model-crossings', moving ? 'Estimated model upcrossings' : 'Model upcrossings', signal.upward],
        ['crossing', 'Crossing validations', count(signal.crossing)],
        ['touch', 'Touch validations', count(signal.touch)],
        ['nyquist', 'Sampling vs. 2 × signal frequency', nyquist],
        ['alias', 'Principal signal alias', alias.toFixed(2) + ' Hz']
      ];
      stats.forEach(function (stat) {
        var item = document.createElement('li');
        item.className = 'lab-sampling-stat';
        item.dataset.signal = signal.key;
        item.dataset.stat = stat[0];
        var label = document.createElement('span');
        label.textContent = stat[1];
        var value = document.createElement('strong');
        value.textContent = stat[2];
        item.append(label, value);
        if (stat[0] === 'crossing' && signal.initialActive) {
          var note = document.createElement('small');
          note.textContent = 'Includes an initial sample at or above threshold';
          item.append(note);
        }
        status.append(item);
      });
    });
  }

  function sampling(root) {
    var form = root.querySelector('.lab-form'), svg = root.querySelector('.lab-chart');
    var status = root.querySelector('.lab-status');
    var modes = samplingModes(svg), legend = samplingLegend(svg);
    var announce = setupResults(form, svg, status);
    var clock = samplingGroup(form, 'clock', 'Sampling clock');
    var a = samplingGroup(form, 'a', 'Signal A');
    var b = samplingGroup(form, 'b', 'Signal B');
    var threshold = samplingGroup(form, 'threshold', 'Threshold');
    var mode = 'single', width = 640;

    var hz = function (x) { return x.toFixed(2) + ' Hz'; };
    var level = function (x) { return x.toFixed(2); };
    var degrees = function (x) { return x + '°'; };
    function signalControls(group, key, frequency, amplitude, phase) {
      slider(group.controls, key + 'f', 'Frequency', 0.25, 3, 0.05, frequency, hz);
      slider(group.controls, key + 'a', 'Amplitude', 0.25, 1.5, 0.05, amplitude, level);
      slider(group.controls, key + 'p', 'Phase', 0, 355, 5, phase, degrees);
    }
    slider(clock.controls, 'fs', 'Sampling rate', 0.5, 12, 0.05, 2.2, function (x) { return x.toFixed(2) + ' samples/s'; });
    slider(clock.controls, 'ph', 'Sampling phase', 0, 0.99, 0.01, 0, function (x) { return Math.round(100 * x) + '% of tick'; });
    slider(clock.controls, 'T', 'Duration', 1, 8, 0.5, 3, function (x) { return x.toFixed(1) + ' s'; });
    signalControls(a, 'a', 1, 1, 0);
    signalControls(b, 'b', 1.45, 0.85, 125);
    slider(threshold.controls, 'th', 'Level / centre', -1.5, 1.5, 0.05, 0.5, level);
    var thresholdMotion = [
      slider(threshold.controls, 'ta', 'Amplitude', 0, 1.5, 0.05, 0.45, level),
      slider(threshold.controls, 'tf', 'Frequency', 0.25, 3, 0.05, 0.55, hz),
      slider(threshold.controls, 'tp', 'Phase', 0, 355, 5, 0, degrees)
    ];
    thresholdMotion.forEach(function (input) { input.parentElement.classList.add('lab-oscillation'); });

    function render() {
      var v = values(form);
      var compare = mode !== 'single';
      var moving = mode === 'moving-threshold' && v.ta > 0;
      var signals = compare ? [samplingSignal(v, 'a'), samplingSignal(v, 'b')] : [samplingSignal(v, 'a')];
      var th = function (t) { return moving ? v.th + v.ta * Math.sin(2 * Math.PI * (v.tf * t + v.tp / 360)) : v.th; };
      var ticks = [];
      for (var index = 0; (index + v.ph) / v.fs <= v.T + 1e-12; index++) {
        ticks.push((index + v.ph) / v.fs);
      }
      var sampledThreshold = moving ? ticks.map(function (t) { return round12(th(t)); }) : v.th;
      signals.forEach(function (signal) {
        signal.samples = ticks.map(function (t) { return round12(signal.at(t)); });
        signal.crossing = crossing(signal.samples, sampledThreshold);
        signal.touch = touch(signal.samples, sampledThreshold);
        signal.initialActive = signal.crossing.length > 0 && signal.crossing[0][0] === 0;
        signal.upward = moving
          ? estimateUpwardCrossings(function (t) { return signal.at(t) - th(t); }, v.T, Math.max(signal.frequency, v.tf), signal.amplitude + v.ta + Math.abs(v.th))
          : constantUpwardCrossings(signal.frequency, signal.amplitude, signal.phase, v.th, v.T);
      });
      var extent = Math.max(v.aa, compare ? v.ba : 0, Math.abs(v.th) + (moving ? v.ta : 0));
      var bound = Math.ceil((extent + 0.05) * 2) / 2;
      drawSampling(svg, width, v.T, ticks, signals, th, bound);
      samplingStatus(status, signals, v.fs, moving);
      svg.setAttribute('aria-label', signals.map(function (signal) {
        return signal.name + ': ' + (moving ? 'about ' : '') + signal.upward + ' model upcrossings, ' +
          count(signal.crossing) + ' sampled crossing validations, ' + count(signal.touch) + ' sampled touch validations.';
      }).join(' '));
    }
    function updateMode() {
      b.element.hidden = mode === 'single';
      legend.querySelector('[data-swatch="b"]').parentElement.hidden = mode === 'single';
      thresholdMotion.forEach(function (input) { input.parentElement.hidden = mode !== 'moving-threshold'; });
      render();
    }

    modes.addEventListener('change', function (event) {
      mode = event.target.value;
      updateMode();
      announce();
    });
    form.addEventListener('input', render);
    updateMode();
    var observer = new ResizeObserver(function () {
      var actual = Math.round(svg.getBoundingClientRect().width);
      if (actual > 0 && width !== actual) {
        width = actual;
        render();
      }
    });
    observer.observe(svg);
  }

  /* ------------------------------------------------------------------ lab C: implication */
  function implication(root) {
    var form = root.querySelector('.lab-form'), svg = root.querySelector('svg'), status = root.querySelector('.lab-status');
    form.setAttribute('data-uid', 'lab-c');
    setupResults(form, svg, status);
    slider(form, 'tp', 'antecedent P rises at (s)', 0.1, 4, 0.05, 1.3, function (x) { return x.toFixed(2); });
    slider(form, 'wp', 'P stays up for (s)', 0.1, 9, 0.05, 9, function (x) { return x >= 9 ? 'until the end' : x.toFixed(2); });
    slider(form, 'tq', 'consequent Q rises at (s)', 0.1, 7, 0.05, 1.7, function (x) { return x.toFixed(2); });
    slider(form, 'w', 'Q stays up for (s)', 0.1, 9, 0.05, 9, function (x) { return x >= 9 ? 'until the end' : x.toFixed(2); });
    slider(form, 'dt', 'tick length Δt (s)', 0.1, 1.5, 0.05, 1, function (x) { return x.toFixed(2); });
    slider(form, 'ph', 'tick phase', 0, 0.95, 0.05, 0, function (x) { return x.toFixed(2); });
    slider(form, 'k', 'window k (ticks)', 1, 12, 1, 3, function (x) { return String(Math.round(x)); });

    var BAND = { pre: ['pre', C.muted, 0.10], x: ['x', C.ink, 0.30], win: ['window', C.teal, 0.22], post: ['post', C.muted, 0.05] };

    function list(rows) {
      rows.forEach(function (row) {
        var li = document.createElement('li'); li.className = row[2] || '';
        if (row[0] === null) { li.className = 'lab-status-head'; li.textContent = row[1]; status.appendChild(li); return; }
        var a = document.createElement('span'); a.textContent = row[0] + ': ';
        var b = document.createElement('strong'); b.textContent = row[1];
        li.appendChild(a); li.appendChild(b); status.appendChild(li);
      });
    }

    function render() {
      var v = values(form), k = Math.round(v.k), T = 9, W = 640, Hh = 286, L = 34, R = 12;
      var sc = { tp: v.tp, tpEnd: v.wp >= 9 ? Infinity : v.tp + v.wp, tq: v.tq, tqEnd: v.w >= 9 ? Infinity : v.tq + v.w };
      var n = Math.floor(round12(T / v.dt - v.ph)) + 1, r = tokens(sc, v.dt, n, v.ph), vd = verdict(r.tokens, k);
      var bd = bands(r.tokens, k), pr = presence(r.tokens, k), ex = explain(r.tokens, v.dt, k, v.ph);
      var sx = function (t) { return L + (W - L - R) * Math.max(0, Math.min(T, t)) / T; };
      while (svg.firstChild) { svg.removeChild(svg.firstChild); }
      el('rect', { x: 0, y: 0, width: W, height: Hh, fill: C.panel, rx: 8 }, svg);
      /* bins: an edge reported at tick n happened in (t_{n-1}, t_n] */
      if (bd) {
        var seen = {};
        r.ts.forEach(function (t, i) {
          var a = i ? r.ts[i - 1] : 0, s = BAND[bd[i]];
          el('rect', { x: sx(a), y: 34, width: Math.max(0.5, sx(t) - sx(a)), height: Hh - 104, fill: s[1], opacity: s[2] * 0.55 }, svg);
          el('rect', { x: sx(a), y: 8, width: Math.max(0.5, sx(t) - sx(a)), height: 20, fill: s[1], opacity: s[2] + 0.15 }, svg);
          if (!seen[bd[i]]) { seen[bd[i]] = [a, t]; } else { seen[bd[i]][1] = t; }
        });
        Object.keys(seen).forEach(function (key) {
          var m = (sx(seen[key][0]) + sx(seen[key][1])) / 2;
          if (sx(seen[key][1]) - sx(seen[key][0]) > 14) { txt(svg, m, 22, BAND[key][0], { fill: C.ink, 'font-size': 11, 'font-weight': 700, 'text-anchor': 'middle' }); }
        });
      } else {
        txt(svg, W / 2, 22, 'no opener recorded: no bands, no window', { fill: C.amber, 'font-size': 12, 'font-weight': 700, 'text-anchor': 'middle' });
      }
      r.ts.forEach(function (t) { el('line', { x1: sx(t), x2: sx(t), y1: 34, y2: Hh - 70, stroke: C.grid }, svg); });
      function stepPath(on, off, base) {
        var lo = base + 34, hi = base;
        var rise = 'M' + sx(0) + ',' + lo + 'L' + sx(on) + ',' + lo + 'L' + sx(on) + ',' + hi;
        if (off > T) { return rise + 'L' + sx(T) + ',' + hi; }
        return rise + 'L' + sx(off) + ',' + hi + 'L' + sx(off) + ',' + lo + 'L' + sx(T) + ',' + lo;
      }
      el('path', { d: stepPath(sc.tp, sc.tpEnd, 48), fill: 'none', stroke: C.blue, 'stroke-width': 1.8 }, svg);
      el('path', { d: stepPath(sc.tq, sc.tqEnd, 110), fill: 'none', stroke: C.blue, 'stroke-width': 1.8 }, svg);
      txt(svg, 12, 76, 'P', { fill: C.blue, 'font-size': 13, 'font-weight': 700 });
      txt(svg, 12, 138, 'Q', { fill: C.blue, 'font-size': 13, 'font-weight': 700 });
      txt(svg, 6, 200, 'rec', { fill: C.muted, 'font-size': 10 });
      r.tokens.forEach(function (tok, i) {
        var lab = tok === '0' ? '·' : tok.replace('+', '⊤').replace('-', '⊥');
        txt(svg, sx(r.ts[i]), 200, lab, { fill: tok.charAt(0) === 'Q' ? C.teal : (tok === '0' ? C.muted : C.ink), 'font-size': 12, 'font-weight': 700, 'text-anchor': 'middle' });
        if (r.collisions.indexOf(i) >= 0) { el('rect', { x: sx(r.ts[i]) - 13, y: 184, width: 26, height: 22, fill: 'none', stroke: C.rose, 'stroke-width': 1.5, rx: 3 }, svg); }
      });
      if (ex.delay && ex.order === 'P first') {
        /* the possible positions of each reported onset: its bin */
        var bin = function (tick) { return [tick ? r.ts[tick - 1] : 0, r.ts[tick]]; };
        [[r.tokens.indexOf('P+'), 222, 'P↑ somewhere here'], [r.tokens.indexOf('Q+'), 238, 'Q↑ somewhere here']].forEach(function (b) {
          var iv = bin(b[0]);
          el('rect', { x: sx(iv[0]), y: b[1] - 8, width: Math.max(2, sx(iv[1]) - sx(iv[0])), height: 9, fill: C.amber, opacity: 0.55, rx: 2 }, svg);
          txt(svg, sx(iv[1]) + 6, b[1], b[2], { fill: C.amber, 'font-size': 10 });
        });
      }
      for (var s = 0; s <= T; s++) { txt(svg, sx(s), Hh - 10, String(s), { fill: C.muted, 'font-size': 11, 'text-anchor': 'middle' }); }
      var words = { answered: ['answered within the window', 'ok'], violated: ['violation reported', 'bad'],
        vacuous: ['no trigger recorded: trivially true, no information', 'warn'], open: ['the window is still open', ''] };
      var truth = groundTruth(sc, k, v.dt);
      var agreement = { answered: truth === 'holds', violated: truth === 'fails' }[vd[0]];
      var sig = r.tokens.map(function (tok, i) { return tok === '0' ? null : tok.replace('+', '⊤').replace('-', '⊥') + '@' + i; }).filter(Boolean).join('  ');
      svg.setAttribute('aria-label', 'Record verdict: ' + words[vd[0]][0] + '. Ground truth: ' + truth + '. Order of the onsets from the record: ' + ex.order + '.');
      status.innerHTML = '';
      var fmt = function (x) { return isFinite(x) ? x.toFixed(2) + ' s' : (x > 0 ? '+∞' : '−∞'); };
      var orderWords = { 'P first': ['P rose before Q', 'ok'], 'Q first': ['Q rose before P', 'warn'],
        'undetermined': ['undetermined from the reported onsets', 'warn'], 'no onset': ['neither onset recorded', 'warn'] };
      list([[null, 'What the monitor records'],
        ['Signature', sig || 'empty', ''],
        ['Window class (A, B, C)', pr ? '(' + pr.join(', ') + ') ' + CLASS_GLOSS[pr.join('')] : 'none: no opener', ''],
        ['Verdict', words[vd[0]][0], words[vd[0]][1]],
        [null, 'What the record determines about the world'],
        ['Order of the onsets', orderWords[ex.order][0], orderWords[ex.order][1]],
        ['Delay from P↑ to Q↑', ex.delay ? 'between ' + fmt(ex.delay[0]) + ' and ' + fmt(ex.delay[1]) : 'unknown', ''],
        ['Within k·Δt = ' + (k * v.dt).toFixed(2) + ' s', ex.within || 'unknown', ex.within === 'undetermined' || !ex.within ? 'bad' : ''],
        [null, 'The world'],
        ['Ground truth, same bound', truth === 'holds' ? 'Q rises in time' : (truth === 'fails' ? 'Q does not rise in time' : truth), ''],
        ['Record and physical response', agreement === undefined ? 'no definitive response verdict' : (agreement ? 'agree' : 'disagree'),
          agreement === undefined ? 'warn' : (agreement ? 'ok' : 'bad')],
        ['Δt ≤ δ/2, the sampling clause of the soundness result', propSampling(sc, v.dt) ? 'met' : 'not met', '']]);
    }
    form.addEventListener('input', render);
    render();
  }

  function init() {
    var a = document.querySelectorAll('[data-lab="sampling"]'), c = document.querySelectorAll('[data-lab="implication"]'), i;
    for (i = 0; i < a.length; i++) { sampling(a[i]); a[i].classList.add('lab-ready'); }
    for (i = 0; i < c.length; i++) { implication(c[i]); c[i].classList.add('lab-ready'); }
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
  root.MonitoringLabs = core;
})(typeof window !== 'undefined' ? window : this);
