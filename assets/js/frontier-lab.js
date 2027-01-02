/* Figure 4 and Figure 5 of Understanding versus Complexity, v1.2.
   Only integer ticks carry observations. Lines between ticks guide the eye. */
(() => {
  'use strict';

  const app = document.querySelector('#frontier-lab');
  if (!app) return;

  const budget = 3;
  const failureTick = 5;
  const marginCycle = [-3, -2, 0, 1, 0, -2];
  const baseline = [7, 6, 4, 3, 4, 6];
  const savings = [3, 4, 3, 1, 0, 1];
  const ticks = (end) => Array.from({ length: end + 1 }, (_, tick) => tick);
  const modes = {
    budget: {
      end: 18, period: 6, offset: 3, tick: 5,
      description: 'Figure 4(a, c) · Track every current task against a fixed budget of three queries.'
    },
    rules: {
      end: 5, period: 2, offset: 1, tick: 1,
      description: 'Figure 5 · Compare the budget in actual queries with the frontier measured in baseline queries.'
    },
    reach: {
      end: 14, period: 6, offset: 0, tick: 3,
      description: 'Figure 4(d) · Follow the acquisition at tick 3, the account at 6, and the change in global absorption at 9 and 12.'
    }
  };

  const find = (selector) => app.querySelector(selector);
  const period = find('#frontier-period');
  const phase = find('#frontier-phase');
  const tickInput = find('#frontier-tick');
  const windowInput = find('#frontier-window');
  const rules = find('#frontier-rules');
  const plots = find('[data-frontier-plots]');
  const results = find('[data-frontier-results]');
  const announcement = find('[data-frontier-announcement]');
  const inputs = [period, phase, tickInput, windowInput];
  let mode = 'budget';
  let plotState;

  function readSettings() {
    return {
      every: period.valueAsNumber, offset: phase.valueAsNumber,
      tick: tickInput.valueAsNumber, window: windowInput.valueAsNumber, useRules: rules.checked
    };
  }

  function point(statement, holds, tick, detail) {
    return { statement, kind: 'any', from: tick, until: tick, holds, detail };
  }

  function experiment(settings) {
    const { tick, useRules } = settings;
    if (mode === 'rules') {
      const saved = useRules ? savings : savings.map(() => 0);
      const cost = baseline.map((value, t) => value - saved[t]);
      const frontier = saved.map((value) => budget + value);
      const holds = cost.map((value) => value <= budget);
      return {
        charts: [
          { title: 'Baseline cost and frontier', values: baseline, threshold: frontier,
            label: 'Frontier = 3 + queries saved', min: 0, max: 8, levels: [0, 3, 6, 8], holds },
          { title: 'Cost with the available primitives', values: cost, threshold: budget,
            label: 'Fixed budget = 3 queries', min: 0, max: 8, levels: [0, 3, 6, 8], holds }
        ],
        claims: [
          point(`At tick ${tick}, the task fits within three queries.`, holds, tick,
            `Baseline ${baseline[tick]}, saved ${saved[tick]}, actual cost ${cost[tick]} queries.`),
          { statement: 'At least one format in this cycle fits within three queries.', kind: 'any', from: 0, until: 5, holds },
          { statement: 'Every format in this cycle fits within three queries.', kind: 'all', from: 0, until: 5, holds }
        ]
      };
    }

    if (mode === 'reach') {
      const sequences = ticks(modes.reach.end);
      const statements = [
        ['All six reference families are within reach', sequences.map((t) => t >= 3)],
        ['Every held reference solver is understood', sequences.map((t) => t < 3 || t >= 6)],
        ['Opacity is absorbed across the whole domain', sequences.map((t) => t < 3 || (t >= 6 && t < 9) || t >= 12)]
      ];
      return {
        charts: statements.map(([title, holds]) => ({
          title, values: holds.map(Number), threshold: 0.5, label: 'Truth threshold',
          min: -0.22, max: 1.38, levels: [], holds, stepped: true
        })),
        claims: statements.map(([title, holds]) => point(`At tick ${tick}, ${title[0].toLowerCase()}${title.slice(1)}.`, holds, tick))
      };
    }

    const margin = ticks(modes.budget.end).map((t) => marginCycle[t % marginCycle.length]);
    const holds = margin.map((value) => value >= 0);
    const deadline = failureTick + settings.window;
    return {
      charts: [{ title: 'Margin to the three-query budget', values: margin, threshold: 0,
        label: 'Threshold = 0 queries', min: -3.4, max: 2.3, levels: [-3, 0, 1], holds, deadline }],
      claims: [
        point(`At tick ${tick}, every current task fits within three queries.`, holds, tick,
          `Worst cost ${budget - margin[tick]} queries against a budget of ${budget}.`),
        { statement: 'Every current task fits within budget at every tick from 0 to 18.',
          kind: 'all', from: 0, until: 18, holds },
        { statement: 'Every sampled tick is within budget.',
          kind: 'all', from: 0, until: 18, holds, sampleOnly: true },
        { statement: `The failure at tick 5 recovers within ${settings.window} ${settings.window === 1 ? 'tick' : 'ticks'}.`,
          kind: 'any', from: failureTick + 1, until: deadline, holds,
          detail: `The failure at 5 is given. The deadline includes tick ${deadline}.` }
      ]
    };
  }

  function verdict(claim, observations, required = claim.until - claim.from + 1) {
    // For a finite universal claim, one counterexample settles it. For an
    // existential claim, one witness settles it. Other cases need all ticks.
    const all = claim.kind === 'all';
    const relevant = observations.filter((t) => t >= claim.from && t <= claim.until);
    const decisive = relevant.find((t) => claim.holds[t] !== all);
    if (decisive !== undefined) {
      return { label: all ? 'Falsified' : 'Confirmed', detail: `Tick ${decisive}` };
    }
    if (relevant.length === required) {
      const detail = claim.sampleOnly ? `All ${relevant.length} samples` : (claim.from === claim.until ? `Tick ${claim.from}` : `Ticks ${claim.from}–${claim.until}`);
      return { label: all ? 'Confirmed' : 'Falsified', detail };
    }
    const detail = relevant.length === 0 ? 'No sample in range' : 'Some ticks unobserved';
    return { label: 'Undetermined', detail };
  }

  function renderChart(chart, state, width) {
    const height = chart.stepped ? 99 : 172;
    const left = chart.stepped ? 16 : 27;
    const right = width - 18;
    const top = 24;
    const bottom = height - 23;
    const end = chart.values.length - 1;
    const x = (t) => left + (t * (right - left)) / end;
    const y = (v) => bottom - ((v - chart.min) * (bottom - top)) / (chart.max - chart.min);
    const path = (values, stepped = false) => values.map((value, t) => {
      if (!t) return `M${x(t)},${y(value)}`;
      return stepped ? `H${x(t)}V${y(value)}` : `L${x(t)},${y(value)}`;
    }).join(' ');
    const threshold = Array.isArray(chart.threshold) ? chart.threshold : chart.values.map(() => chart.threshold);
    const labelEvery = end <= 6 ? 1 : (end === 14 ? 3 : (width < 460 ? 3 : 2));
    const grid = chart.levels.map((v) =>
      `<path class="frontier-grid" d="M${left},${y(v)}H${right}"/><text x="5" y="${y(v) + 4}">${v}</text>`).join('');
    const axis = ticks(end).filter((t) => t % labelEvery === 0 || t === end).map((t) =>
      `<text x="${x(t)}" y="${height - 5}" text-anchor="middle">${t}</text>`).join('');
    const points = chart.values.map((value, t) =>
      `<circle class="${chart.holds[t] ? 'frontier-holds' : 'frontier-fails'}" cx="${x(t)}" cy="${y(value)}" r="3.3"/>`).join('');
    const sampleMarks = state.samples.map((t) =>
      `<rect class="frontier-sample" x="${x(t) - 5.3}" y="${y(chart.values[t]) - 5.3}" width="10.6" height="10.6"/>`).join('');
    const deadline = chart.deadline === undefined ? '' :
      `<rect class="frontier-window" x="${x(failureTick)}" y="${top}" width="${x(chart.deadline) - x(failureTick)}" height="${bottom - top}"/>
       <path class="frontier-deadline" d="M${x(chart.deadline)},${top}V${bottom}"/>`;
    return `
      <div class="frontier-plot">
        <p class="frontier-plot-title">${chart.title}</p>
        <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${chart.title}. ${chart.label}. Tick ${state.tick} is selected.">
          <text class="frontier-reference" x="${left}" y="14">${chart.label}</text>
          ${deadline}${grid}
          <path class="frontier-grid" d="M${left},${bottom}H${right}"/>
          <path class="frontier-cursor" d="M${x(state.tick)},${top}V${bottom}"/>
          <path class="frontier-threshold" d="${path(threshold)}"/>
          <path class="frontier-series" d="${path(chart.values, chart.stepped)}"/>
          ${points}${sampleMarks}
          <circle class="frontier-selected" cx="${x(state.tick)}" cy="${y(chart.values[state.tick])}" r="8.3"/>
          ${axis}
        </svg>
      </div>`;
  }

  function renderPlots() {
    const width = Math.max(230, plots.clientWidth - 2);
    plots.innerHTML = plotState.charts.map((chart) => renderChart(chart, plotState, width)).join('');
  }

  function update() {
    phase.max = String(period.valueAsNumber - 1);
    phase.disabled = period.valueAsNumber === 1;
    for (const input of inputs) {
      const value = input.valueAsNumber;
      const unit = input === tickInput ? '' : (value === 1 ? ' tick' : ' ticks');
      const output = input.labels[0].querySelector('output');
      output.value = `${value}${unit}`;
      input.setAttribute('aria-valuetext', output.value);
    }

    const settings = readSettings();
    const model = experiment(settings);
    const everyTick = ticks(modes[mode].end);
    const samples = everyTick.filter((t) => t % settings.every === settings.offset);
    plotState = { charts: model.charts, samples, tick: settings.tick };
    renderPlots();

    let sampleSummary = samples.length ? `Sampled ticks · ${samples.join(', ')}` : 'No ticks sampled in this interval.';
    if (mode !== 'reach' && samples.length) {
      const positive = samples.filter((t) => model.charts[0].holds[t]).length;
      sampleSummary += ` · ${positive} hold, ${samples.length - positive} fail`;
    }
    find('[data-frontier-samples]').textContent = sampleSummary;
    const summaries = [];
    results.innerHTML = model.claims.map((claim) => {
      const complete = verdict(claim, everyTick);
      const evidence = verdict(claim, samples, claim.sampleOnly ? samples.length : undefined);
      summaries.push(claim.sampleOnly ? `${claim.statement} Sample record ${evidence.label}.`
        : `${claim.statement} Model ${complete.label}. Sample evidence ${evidence.label}.`);
      const outcome = (label, { label: value, detail }) => `
        <span class="frontier-result"><span>${label}</span>
          <strong data-verdict="${value.toLowerCase()}">${value}</strong><small>${detail}</small>
        </span>`;
      const outcomes = claim.sampleOnly ? outcome('Sample record', evidence)
        : outcome('Full model', complete) + outcome('Sample evidence', evidence);
      return `<li><p class="frontier-claim">${claim.statement}</p>
        ${claim.detail ? `<p class="frontier-detail">${claim.detail}</p>` : ''}
        <div class="frontier-outcomes">${outcomes}</div></li>`;
    }).join('');
    announcement.textContent = summaries.join(' ');
  }

  function reset() {
    const setting = modes[mode];
    period.value = setting.period;
    phase.max = setting.period - 1;
    phase.value = setting.offset;
    tickInput.max = setting.end;
    tickInput.value = setting.tick;
    rules.checked = true;
    windowInput.value = 2;
    find('[data-frontier-description]').textContent = setting.description;
    find('[data-frontier-rule-control]').hidden = mode !== 'rules';
    find('[data-frontier-window]').hidden = mode !== 'budget';
    update();
  }

  inputs.forEach((input) => input.addEventListener('input', update));
  rules.addEventListener('change', update);
  app.querySelectorAll('input[name="frontier-mode"]').forEach((input) =>
    input.addEventListener('change', () => { mode = input.value; reset(); }));
  find('[data-frontier-reset]').addEventListener('click', reset);
  find('[data-frontier-dense]').addEventListener('click', () => { period.value = 1; update(); });

  app.classList.add('lab-ready');
  find('[data-frontier-app]').hidden = false;
  reset();
  if (typeof ResizeObserver === 'function') new ResizeObserver(renderPlots).observe(plots);
})();