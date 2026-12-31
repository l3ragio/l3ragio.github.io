// The signal station. All scores are integer hundredths until displayed.
(() => {
  'use strict';
  const bits = n => n.toString(2).padStart(3, '0');
  const decimal = n => (n / 100).toFixed(2);
  const choice = (weights, budget) => {
    const held = new Map([4, 2, 1].map((mask, i) => [mask, weights[i]]));
    const history = [];
    for (let k = 0; k < budget; k++) {
      let best;
      const masks = Array.from(held.keys()).sort((a,b) => a - b);
      for (const i of masks) for (const j of masks) {
        const a = held.get(i), b = held.get(j);
        if (a <= 50 || b <= 50 || held.has(i ^ j)) continue;
        const score = a + b + (i === j ? 0 : 15);
        if (!best || score > best.score) best = {i,j,score,weight:Math.min(a,b)};
      }
      if (!best) break;
      const {i,j,weight,score} = best;
      held.set(i ^ j, weight);
      history.push(`${bits(i)} ⊕ ${bits(j)} → ${bits(i ^ j)} (${decimal(score)})`);
    }
    const ready = held.get(6) > 50;
    return [
      history.length ? history.join(' · ') : 'No composition',
      `${held.size} held. ${ready ? '110 is ready at ' + decimal(held.get(6)) + '. R₁ with +. All five accept.' : '110 is missing. Stall. Only C and N accept.'}`
    ];
  };
  const yes = on => on ? 'yes' : 'no';
  const show = {
    attention(v) {
      return ['A','B'].flatMap(k => {
        const [steps,result] = choice([4,2,1].map(i => v[k+i]),v.steps);
        return [['Keeper '+k,steps],['Reading',result]];
      });
    },
    graph({direct,link,exit}) {
      const paths = [[direct ? 2 : null, link ? 1 : null], [exit ? 2 : null], []];
      const at = (start,n) => n === 0 ? start === 2 :
        paths[start].some(next => next !== null && at(next,n-1));
      const d = at(0,1), m = at(0,2);
      return [['From 001',`Direct ${yes(d)} · Two arrows ${yes(m)} · Reachable ${yes(d || m)}`],
        ['From Plate IX',`Direct ${yes(exit)} · Two arrows no · Reachable ${yes(exit)}`],
        ['Same reachable set',yes((d || m) === exit)],['Same direct set',yes(d === exit)]];
    },
    strips({weld,die}) {
      // Only show lengths through four. Positive lengths never shrink.
      const depth = [null,0,null,null,null];
      if (die) depth[3] = 1;
      if (weld) for (let n=2; n<=4; n++) for (let i=1; i<n; i++) {
        const candidate = 1 + Math.max(depth[i], depth[n-i]);
        depth[n] = Math.min(depth[n] ?? Infinity,candidate);
      }
      return [['Single strips through four holes',depth.slice(1).map((d,i) =>
        `${i+1} → ${d === null ? 'unavailable' : 'depth '+d}`).join(' · ')],
        ['One die stroke',die ? 'Three holes' : 'Unavailable']];
    },
    weight({weight,direct,link,exit,cancel,mute}) {
      const current = {direct,link,exit,cancel};
      const response = b => b ? 'Match' : 'Silent';
      const target = page => {
        if (page.cancel) return false;
        // Walk the reference graph independently of the threshold network.
        const edges = [
          [page.direct, '001', 'East'],
          [page.link, '001', 'IX'],
          [page.exit, 'IX', 'East']
        ];
        const pending = ['001'];
        while (pending.length) {
          const entry = pending.pop();
          if (entry === 'East') return true;
          for (const [present,from,to] of edges) {
            if (present && from === entry) pending.push(to);
          }
        }
        return false;
      };
      // The control stores half units. Keep the two reader architectures fixed.
      const program = copies => Array(copies).fill(weight / (2 * copies));
      const readers = [program(1), program(2)];
      const run = (w, page) => {
        const signals = w.map((_,i) => mute && i === 0 ? 0 :
          Number(Number(page.link) + Number(page.exit) >= 1.5));
        const score = w.reduce((s,v,i) => s + v * signals[i],
          Number(page.direct) - 2 * Number(page.cancel));
        return {signals, score, match:score >= 0.5};
      };
      const results = [['Book', response(target(current)) + ' on this page']];
      for (const w of readers) {
        const {signals,score,match} = run(w,current);
        const terms = w.map((v,i) => signals[i]+' × '+v).join(' + ');
        results.push([w.length === 1 ? 'One detector' : 'Two detectors',
          Number(direct)+' + '+terms+' − '+2*Number(cancel)+' = '+score+' → '+response(match)]);
      }
      const totals = readers.map(w => {
        const errors = [];
        for (const direct of [false,true]) for (const link of [false,true])
          for (const exit of [false,true]) for (const cancel of [false,true]) {
            const page = {direct,link,exit,cancel};
            const value = run(w,page).match;
            if (value !== target(page)) errors.push(value ? 'spoke on the cancelled double route' :
              'missed the live route via IX alone');
          }
        return (16-errors.length)+'/16'+(errors.length ? ' · '+errors.join(', ') : '');
      });
      results.push(['One detector, all pages',totals[0]],['Two detectors, all pages',totals[1]]);
      return results;
    }
  };
  const specs = {
    attention: [
      ...['A','B'].flatMap((k,row) => [4,2,1].map((n,i) =>
        [k+n,k+' · '+bits(n),row ? [90,60,55][i] : [90,80,60][i],0,100,5,decimal])),
      ['steps','Composition budget',1,0,5,1,String]
    ],
    graph: [['direct','001 → East tunnel',false],['link','001 → Plate IX',true],['exit','Plate IX → East tunnel',true]],
    strips: [['weld','Allow welding',false],['die','Allow the three-hole die',false]],
    weight: [
      ['weight','Total weight w',2,0,4,1,n => String(n/2)],
      ['direct','x · 001 → East tunnel',false],
      ['link','p · 001 → Plate IX',true],
      ['exit','q · Plate IX → East tunnel',true],
      ['cancel','z · Cancel the page',false],
      ['mute','Silence one detector in each reader',false]
    ]
  };
  for (const root of document.querySelectorAll('[data-mck]')) {
    const key = root.dataset.mck;
    const controls = root.querySelector('[data-controls]');
    const answer = root.querySelector('[data-answer]');
    const state = {};
    const resetters = [];
    const make = (tag, cls, content) => {
      const node = document.createElement(tag);
      if (cls) node.className = cls;
      if (content) node.textContent = content;
      return node;
    };
    const grid = make('div','lab-form');
    controls.append(grid);
    const paint = () => {
      const list = make('ul','lab-status');
      list.style.fontSize = '.95rem';
      for (const [heading,line] of show[key](state)) {
        const item = make('li');
        item.append(make('strong','',heading+' · '),line);
        list.append(item);
      }
      answer.replaceChildren(list);
    };
    for (const [id,label,initial,min,max,step,format] of specs[key]) {
      const row = make('div','lab-control');
      const field = make('input'), name = make('label','',label);
      field.id = 'mck-'+key+'-'+id;
      name.htmlFor = field.id;
      const display = make('span','lab-control-value');
      display.setAttribute('aria-hidden','true');
      const check = typeof initial === 'boolean';
      if (check) {
        field.type = 'checkbox';
        field.style.width = field.style.height = '1.25rem';
        name.style.paddingBlock = '.3rem';
        row.append(name,field);
      } else {
        Object.assign(field,{type:'range',min,max,step});
        field.style.minHeight = '1.6rem';
        row.append(name,display,field);
      }
      const read = () => {
        state[id] = check ? field.checked : Number(field.value);
        if (!check) {
          display.textContent = format(state[id]);
          field.setAttribute('aria-valuetext',display.textContent);
        }
      };
      field.addEventListener('input',() => {read(); paint();});
      resetters.push(() => {
        if (check) field.checked = initial;
        else field.value = initial;
        read();
      });
      grid.append(row);
    }
    const reset = make('button','btn btn-secondary my-2','Reset example');
    reset.setAttribute('aria-label','Reset '+root.querySelector('.lab-title').textContent);
    reset.type = 'button';
    const start = () => {resetters.forEach(f => f()); paint();};
    reset.addEventListener('click',start);
    controls.append(reset);
    start();
    controls.hidden = false;
    root.classList.add('lab-ready');
  }
})();

// The two observers. The original, printable SVG is also the no-script view.
(() => {
  'use strict';
  const figure = document.querySelector('#two-keepers');
  const original = figure?.querySelector('img');
  if (!original || figure.querySelector('.mck-overlap')) return;

  // Each record gives the midpoint of the M,C centers, their horizontal
  // half-distance, the M radius, the K center, and the C and K radii.
  // From stop 6 for A and 7 for B, C stays inside M. Rewinding replays history.
  const a3=[222,154,88,100,222,308,100,100];
  const a6=[227,177,28,124,308,300,63,99];
  const b5=[314,163,66,88,218,292,88,88];
  const stations = [
    [[184,157,52,110,184,247,110,110], [296,215,52,110,296,305,110,110]],
    [[249,172,52,110,249,262,110,110], [274,206,52,110,274,296,110,110]],
    [a3, [294,206,52,110,294,296,110,110]],
    [a3, [303,166,74,84,303,296,84,84]],
    [[210,159,68,99,308,300,99,99], b5],
    [a6, b5],
    [a6, [295,171,24,112,218,292,59,88]],
    [[217,178,22,121,285,302,61,97], [320,169,22,109,265,280,56,90]]
  ];
  const stride=20;
  // Anchors in radii relative to each center. A label stays with its disc.
  const offsets = [
    [[-.48,-.27,.06,-.65,-.47,.50],[-.42,-.20,.52,-.28,.13,.57]],
    [[-.53,-.48,.00,-.66,-.59,.25],[-.46,-.10,.55, .38,.32,.61]],
    [[-.48,-.27,.06,-.65,-.47,.50],[-.42,-.20,.52,-.28,.35,.47]],
    [[-.48,-.27,.06,-.65,-.47,.50],[ .00,-.19,.51,-.39,.40,.42]],
    [[-.48,-.27,.06,-.65, .50,-.08],[-.32,-.60,.50,-.36,-.61,.30]],
    [[-.58,-.32,-.24,-.12,.46,.12],[-.32,-.60,.50,-.36,-.61,.30]],
    [[-.58,-.32,-.24,-.12,.46,.12],[.00,-.70,.47,.03,-.52,.35]],
    [[-.58,-.32,-.24,-.12,.46,.12],[.00,-.70,.47,.03,-.52,.35]]
  ];
  const x = [266,231];
  const distance = (a,b) => Math.hypot(a[0]-b[0], a[1]-b[1]);
  // A common point is witnessed by a center or a pair of boundary arcs.
  function common(centers,radii) {
    const inside = p => centers.every((q,i)=>distance(p,q)<=radii[i]+1e-8);
    if (centers.some(inside)) return true;
    for (const [i,j] of [[0,1],[1,2],[0,2]]) {
      const [a,b]=[centers[i],centers[j]], [r,s]=[radii[i],radii[j]];
      const d=distance(a,b);
      if (!d || d>r+s || d<Math.abs(r-s)) continue;
      const ux=(b[0]-a[0])/d, uy=(b[1]-a[1])/d;
      const l=(d*d+r*r-s*s)/(2*d), h=Math.sqrt(Math.max(0,r*r-l*l));
      for(const sign of [-1,1]) {
        if(inside([a[0]+l*ux+sign*h*uy,a[1]+l*uy-sign*h*ux])) return true;
      }
    }
    return false;
  }
  function geometry(value,index) {
    const i=Math.min(stations.length-2,Math.floor(value/stride));
    const t=value/stride-i;
    const next=stations[i+1][index];
    const [u,v,h,rm,kx,ky,rc,rk]=stations[i][index].map((n,j)=>n+t*(next[j]-n));
    const centers=[[u-h,v],[u+h,v],[kx,ky]], radii=[rm,rc,rk];
    const [m,c,k]=centers;
    // Each keeper has a permanent chain, M-C-K for A and C-M-K for B.
    // The overlap margins are concave on every linear segment.
    const mc=rm+rc-distance(m,c), mk=rm+rk-distance(m,k), ck=rc+rk-distance(c,k);
    if (Math.min(mc,index===0?ck:mk)<18) throw Error('Insufficient overlap');
    const absorbed=2*h+rc<=rm;
    // If C protrudes, its rightmost point witnesses R2 in this layout.
    if (!absorbed && (distance([c[0]+rc,v],k)<=rk || value>=(5+index)*stride))
      throw Error('Invalid drift');
    const bits=centers.map((p,j)=>Number(distance(p,x)<=radii[j])).join('');
    const region=['000','100','010','001','110','101','011','111'].indexOf(bits);
    const triple=common(centers,radii);
    const contact=triple ? 'R7 is nonempty' : mk>=0 && ck>=0 ?
      'All pairs · no R7' : mk>=0 ? 'K meets M only' : 'K meets C only';
    const opacity=absorbed ? 'R2 empty · C ⊆ M' : 'R2 present';
    const delta = offsets[i][index].map((n,j)=>n+t*(offsets[i+1][index][j]-n));
    // The K labels cross horizontally between stops 4 and 5.
    if (i===3) delta[5] += (index ? .17 : -.36)*4*t*(1-t);
    const anchors = centers.map(([x,y],j)=>[x+radii[j]*delta[2*j], y+radii[j]*delta[2*j+1]]);
    return {centers,radii,bits,region,anchors,contact,opacity};
  }

  const style = document.createElement('style');
  style.textContent = `
    .mck-overlap{color:#142f42;background:#fffdf8;border:1px solid #c9d6d3;border-radius:12px;
      overflow:hidden;box-sizing:border-box;font:normal 16px/1.35 Arial,Helvetica,sans-serif;
      width:100%;max-width:480px;margin:0 auto;text-align:left;letter-spacing:normal;color-scheme:light}
    .mck-overlap svg{display:block;width:100%;height:auto;margin:0;max-width:none}
    .mck-overlap .mck-track{background:#edf5f2;padding:10px 16px 5px;
      border-block:1px solid #c7d9d4}
    .mck-overlap .mck-track-top,.mck-overlap .mck-stops{display:flex;align-items:center;justify-content:space-between}
    .mck-overlap label{font:700 15px/1.3 Arial,Helvetica,sans-serif;color:#142f42;cursor:pointer}
    .mck-overlap button{appearance:none;display:inline-flex;align-items:center;justify-content:center;
      padding:0 6px;border:0;border-radius:6px;min-height:26px;margin:0;cursor:pointer;background:transparent;
      font:600 14px/1 Arial,Helvetica,sans-serif;color:#075d65;box-shadow:none}
    .mck-overlap .mck-stops{margin:0 -7px}
    .mck-overlap .mck-stops button{width:28px}
    .mck-overlap button[aria-pressed=true]{color:white;background:#075d65}
    .mck-overlap button:hover{background:#c9e6df;color:#104050}
    .mck-overlap input[type=range]{display:block;cursor:pointer;min-height:28px;height:28px;border:none;
      padding:0;margin:0;width:100%;box-sizing:border-box;accent-color:#08676c;direction:ltr}
    .mck-overlap :focus-visible{outline:2px solid #9a5015;outline-offset:1px}
    .mck-overlap .mck-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
    .mck-overlap-fallback{display:none!important}
    @media print{.mck-overlap{display:none!important}.mck-overlap-fallback{display:block!important}}
  `;
  const panel = document.createElement('div');
  panel.className = 'mck-overlap';
  panel.innerHTML = `
    <svg viewBox="0 0 480 430" role="img" aria-label="Solid sets for keeper A and dashed sets for keeper B. M is blue, C yellow and K red. The fitting x stays fixed."></svg>
    <div class="mck-track">
      <div class="mck-track-top"><label for="mck-overlap-position">Move the six circles</label><button type="button" aria-label="Reset both keepers">↺ Reset</button></div>
      <input id="mck-overlap-position" type="range" min="0" max="140" step="1" value="0" aria-describedby="mck-position-tip">
      <div class="mck-stops" role="group" aria-label="Eight stages of the drift"></div>
      <span class="mck-sr" id="mck-position-tip">Use the arrows for small changes or select a numbered position. Move left to revisit an earlier state. Each triple stays connected.</span>
    </div>
    <svg viewBox="0 0 480 272" aria-hidden="true"></svg>
    <div class="mck-sr" aria-live="polite" aria-atomic="true"></div>`;
  const [main,details] = panel.querySelectorAll('svg');
  const slider = panel.querySelector('input');
  const live = panel.querySelector('[aria-live]');
  const draw = (parent,tag,attrs,content) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg',tag);
    for (const [k,v] of Object.entries(attrs)) el.setAttribute(k,v);
    if (content !== undefined) el.textContent = content;
    parent.append(el);
    return el;
  };
  const ink = '#142f42';
  const text = (g,px,py,t,size,fill=ink) => draw(g,'text',{
    x:px,y:py,fill,'font-size':size,'font-weight':700,'text-anchor':'middle',
    'font-family':'Arial, Helvetica, sans-serif'
  },t);
  const dims = (el,[cx,cy],r) => {
    el.setAttribute('cx',cx); el.setAttribute('cy',cy); el.setAttribute('r',r);
  };
  const shades = ['#3bbcff','#ffdb05','#ff4b57'];
  const strokes = ['#0877b8','#ab7500','#c4303d'];
  const letters = ['#005b93','#765000','#a31f2a'];
  // Separate fill and outline layers keep the contour of either observer visible.
  function layers(svg) {
    return ['fills','edges','labels'].map(name=>draw(svg,'g',{'data-layer':name}));
  }
  const large = layers(main);
  const small = layers(details);
  function makeTriple(groups,j,mini) {
    const [fills,edges,labels] = groups;
    const who = 'AB'[j], data = [];
    for (const n of [1,2,0]) {
      const key = 'MCK'[n]+'-'+who;
      const fill = draw(fills,'circle',{'data-circle':key,fill:shades[n],
        'fill-opacity':(mini?[.50,.68,.44]:[.32,.42,.26])[n]});
      const halo = draw(edges,'circle',{fill:'none',stroke:'#fff','stroke-width':mini?0:4.5});
      const edge = draw(edges,'circle',{fill:'none',stroke:strokes[n],
        'stroke-width':mini?2.3:3,...(j?{'stroke-dasharray':mini?'5 3':'10 6'}:{})});
      let label;
      if (!mini) {
        label = draw(labels,'g',{stroke:'#fff','stroke-width':4,
          'stroke-linejoin':'round','paint-order':'stroke','data-tag':key});
        text(label,-5,7,'MCK'[n],27,letters[n]);
        text(label,12,12,who,17,letters[n]);
      }
      data[n] = {shapes:[fill,halo,edge],label};
    }
    return data;
  }
  draw(details,'path',{d:'M240 12V258',stroke:'#c3cfca','stroke-width':1.4});
  const views = ['A','B'].map((who,j) => {
    const mid=120+240*j;
    draw(main,'path',{d:'M'+(mid-79)+' 24h44',stroke:ink,'stroke-width':3.5,
      ...(j?{'stroke-dasharray':'10 6'}:{})});
    text(main,mid+23,31,'Keeper '+who,21);
    return {big:makeTriple(large,j,false),mini:makeTriple(small,j,true),
      dot:draw(details,'circle',{'data-point':who,fill:ink,stroke:'#fff','stroke-width':1.5}),
      title:text(details,mid,205,'',21),state:text(details,mid,232,'',20,'#275e59'),
      opacity:text(details,mid,257,'',20,'#715000')};
  });
  const point=draw(main,'circle',{'data-point':'x',fill:ink,stroke:'#fff','stroke-width':1.7});
  dims(point,x,5);
  draw(main,'text',{x:x[0]+10,y:x[1]-6,fill:ink,stroke:'white','stroke-width':3,
    'paint-order':'stroke','font-family':'Georgia, serif','font-size':24,'font-weight':700,
    'font-style':'italic'},'x');
  function paint(view,g,j) {
    const {centers,radii,region,bits,anchors,contact,opacity} = g;
    const bounds = axis => {
      const low=Math.min(...centers.map((p,n)=>p[axis]-radii[n]));
      const high=Math.max(...centers.map((p,n)=>p[axis]+radii[n]));
      return [(low+high)/2,high-low];
    };
    const [cx,width]=bounds(0), [cy,height]=bounds(1);
    const scale=Math.min(214/width,170/height);
    const project = p=>[120+240*j+scale*(p[0]-cx),94+scale*(p[1]-cy)];
    centers.forEach((p,n)=>{
      const item=view.big[n], r=radii[n];
      for(const el of item.shapes) dims(el,p,r);
      item.label.setAttribute('transform','translate('+anchors[n].join(' ')+')');
      for(const el of view.mini[n].shapes) dims(el,project(p),scale*r);
    });
    dims(view.dot,project(x),3.4);
    view.title.textContent='AB'[j]+' · x in R'+region+' ('+bits+')';
    view.state.textContent=contact;
    view.opacity.textContent=opacity;
    return 'Keeper '+'AB'[j]+', x in R'+region+' ('+bits+'). '+contact+'. '+opacity+'.';
  }
  const choices = ['Original fitting','Both classify x in R7','Only B has a triple intersection',
    'Both have pairwise overlaps only','K meets only C for A and only M for B',
    'R2 disappears for A','R2 disappears for B','Both keep R2 empty as the circles move'];
  const stops=choices.map((label,i)=>{
    const button=document.createElement('button');
    button.type='button';
    button.setAttribute('aria-label',(i+1)+' · '+label);
    button.title=label;
    button.textContent=i+1;
    button.addEventListener('click',()=>update(i*stride));
    panel.querySelector('.mck-stops').append(button);
    return button;
  });
  function update(value) {
    slider.value=value;
    const status=views.map((view,j)=>paint(view,geometry(value,j),j)).join(' ');
    stops.forEach((button,i)=>button.setAttribute('aria-pressed',String(i*stride===value)));
    slider.setAttribute('aria-valuetext',(value/stride+1).toFixed(2)+' of 8. '+status);
    if (live.textContent!==status) live.textContent=status;
  }
  slider.addEventListener('input',()=>update(slider.valueAsNumber));
  panel.querySelector('button').addEventListener('click',()=>update(0));
  update(0);
  document.head.append(style);
  original.loading="eager";
  const fallback=original.closest('a,picture') || original;
  fallback.classList.add('mck-overlap-fallback');
  fallback.before(panel);
})();
