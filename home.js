// Fase 3 · Home — Concepto A «Mapa de ideas» (v3, GSAP)
(() => {
  const root = document.documentElement;
  if (!window.gsap) { root.classList.remove('js'); }
  const G = window.gsap;
  if (G) { G.registerPlugin(ScrollTrigger, SplitText); ScrollTrigger.config({ ignoreMobileResize: true }); }
  if (window.Smooth) Smooth.init(); // desplazamiento suave en escritorio (smooth.js); va antes de cualquier ScrollTrigger
  if (window.Atmos) Atmos.init(); // luz de fondo de toda la página (atmos.js)

  const { ideas: IDEAS, projects: P } = window.PORTAFOLIO;
  const IMG = 'assets/img/';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desk = () => matchMedia('(min-width: 1100px)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const projectUrl = (key) => `proyecto.html?p=${key}`;
  const diag = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';

  /* ================= Mapa: ideas como tipografía + piezas clicables ================= */
  const FAN = { 'idea-marca': [['minecode', 'minecode-06'], ['cocolution', 'cocolution-05'], ['qubik', 'qubik-01']],
    'idea-eventos': [['nationals', 'torneo-01'], ['jinetes', 'jinetes-flyer']], // una pieza por proyecto: se lee que son dos
    'idea-contenido': [['luna', 'luna-carrusel-2'], ['rave', 'rave-mupi'], ['lusso', 'lusso-01']] };
  const stack = document.getElementById('stack');
  stack.innerHTML = IDEAS.map((idea) => {
    const cls = 'n-' + idea.id.replace('idea-', '');
    const fan = FAN[idea.id].map(([k, img]) => `<a href="${projectUrl(k)}" data-project="${k}" aria-label="Ver proyecto ${P[k].name}"><img src="${IMG}${img}-800.jpg" width="${(window.MEDIDAS[img] || [800, 800])[0]}" height="${(window.MEDIDAS[img] || [800, 800])[1]}" style="--r: ${((window.MEDIDAS[img] || [1, 1])[0] / (window.MEDIDAS[img] || [1, 1])[1]).toFixed(4)}" alt=""></a>`).join('');
    return `
    <article class="node ${cls}" data-node data-intro style="--c: ${idea.c}">
      <a class="node-link" href="#${idea.id}" data-open="${idea.id}" aria-haspopup="dialog">
        <span class="num">${idea.n}</span>
        <h2>${idea.name}</h2>
        <p>${idea.lede}</p>
        <span class="more">Ver ${idea.projects.length} proyectos <svg class="wire" viewBox="0 0 34 12" aria-hidden="true"><path d="M1 6h26"/><circle cx="29.5" cy="6" r="3.5"/></svg></span>
      </a>
      <div class="fan${FAN[idea.id].length === 2 ? ' is-two' : ''}">${fan}</div>
    </article>`;
  }).join('') + `
    <div class="minis">
      <a class="mini m-sobre" href="#sobre-mi" data-node data-intro><span class="av"><img src="${IMG}jose-pablo-800.jpg" alt=""></span><span><span class="title">Sobre mí<span class="go" aria-hidden="true">→</span></span><small>Quién está detrás</small></span></a>
      <div class="mini m-contacto" data-node data-intro><span class="av" aria-hidden="true"></span><span>
        <a class="title" href="#contacto">Contacto</a>
        <span class="links">
          <a href="https://wa.me/573242951074?text=Hola%20Jos%C3%A9%20Pablo%2C%20vi%20tu%20portafolio%20y%20quiero%20hablar%20de%20un%20proyecto." target="_blank" rel="noopener">WhatsApp ${diag}</a>
          <a data-mail href="mailto:josepabloarevalo2819@gmail.com?subject=Proyecto%20de%20dise%C3%B1o">Correo ${diag}</a>
        </span></span></div>
    </div>`;

  /* ================= Categorías: título + lista de proyectos ================= */
  document.getElementById('ideas').innerHTML = IDEAS.map((idea) => {
    const tabs = IDEAS.map((x) => `<a href="#${x.id}" data-switch="${x.id}" style="--tc: ${x.c}"${x.id === idea.id ? ' aria-current="page"' : ''}>${x.short}</a>`).join('');
    const rows = idea.projects.map((k, j) => {
      const p = P[k];
      return `<li data-in><a href="${projectUrl(k)}" data-project="${k}" data-peek="${IMG}${p.img}-800.jpg" style="--pc: var(${p.c})">
        <span class="n">0${j + 1}</span>
        <img class="thumb" src="${IMG}${p.img}-800.jpg" width="${(window.MEDIDAS[p.img] || [800, 800])[0]}" height="${(window.MEDIDAS[p.img] || [800, 800])[1]}" style="--r: ${((window.MEDIDAS[p.img] || [1, 1])[0] / (window.MEDIDAS[p.img] || [1, 1])[1]).toFixed(4)}" alt="" loading="lazy" decoding="async">
        <span><span class="t">${p.name}</span><span class="s">${p.tipo} · ${p.rol}</span></span>
        <span class="go"><svg class="wire" viewBox="0 0 34 12" aria-hidden="true"><path d="M1 6h26"/><circle cx="29.5" cy="6" r="3.5"/></svg></span></a></li>`;
    }).join('');
    return `
    <dialog class="idea" id="${idea.id}" aria-labelledby="t-${idea.id}" style="--c: ${idea.c}">
      <div class="idea-bar">
        <button class="back" type="button" data-close><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M10 18l-6-6 6-6"/></svg><span>Volver al mapa</span></button>
        <nav class="tabs" aria-label="Categorías">${tabs}</nav>
        <button class="close" type="button" data-close aria-label="Cerrar"><span>Cerrar</span><i class="x" aria-hidden="true"></i></button>
      </div>
      <div class="idea-main">
        <header class="idea-head">
          <p class="eyebrow" data-in>${idea.n} · ${idea.projects.length} proyectos</p>
          <h2 class="idea-title" id="t-${idea.id}" style="--fit: ${Math.min(20.5, 150 / idea.name.replace(/ \S+$/, '').length).toFixed(2)}">${idea.name.replace(/ (\S+)$/, ' <span>$1</span>')}</h2>
          <p class="lede" data-in>${idea.lede}</p>
        </header>
        <ol class="plist">${rows}</ol>
      </div>
    </dialog>`;
  }).join('');

  // Barra fija: toma fondo apenas la página deja de estar arriba del todo
  const hbar = document.querySelector('.hbar');
  const solid = () => hbar.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', solid, { passive: true }); solid();

  const board = document.getElementById('board');
  const hub = document.querySelector('[data-hub]');
  const nodes = [...document.querySelectorAll('[data-node]')];
  const ideaNodes = nodes.filter((n) => n.matches('.node'));
  const miniNodes = nodes.filter((n) => n.matches('.mini'));
  const dialogs = [...document.querySelectorAll('dialog.idea')];
  const svg = document.getElementById('wires');
  const NS = 'http://www.w3.org/2000/svg';

  // Ir a un proyecto: la cortina del color del proyecto crece desde el clic
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-project]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const p = P[a.dataset.project];
    hidePeek();
    PageWipe.go(a.href, `var(${p.bg})`, e.clientX || innerWidth / 2, e.clientY || innerHeight / 2);
  });

  if (!G) return; // sin GSAP: todo visible y navegable, sin movimiento

  /* ================= Geometría de los hilos ================= */
  const depth = new Map([[hub, 0.25], ...ideaNodes.map((n, i) => [n, [1, 1.25, 0.9][i]]), ...miniNodes.map((n) => [n, 0.6])]);
  const off = new Map([hub, ...nodes].map((el) => [el, { x: 0, y: 0, lift: 0 }]));
  const anchorOf = (n) => n.querySelector('.node-link') || n; // el hilo llega al texto, no al abanico
  let base = new Map(), wires = [];
  const bend = new Map(nodes.map((n) => [n, { k: 0.18 }])); // curvatura de cada hilo: al señalar la idea, vibra como una cuerda

  // Los abanicos nunca tapan texto. Se mide el espacio real de cada uno (más el margen que gana al
  // abrirse con el hover) contra las líneas de texto del mapa; si chocan, el abanico se achica de a poco.
  const HOVER_PAD = 44; // lo que se desplazan y crecen las piezas al señalarlas
  const textRects = () => { // [rectángulo, nodo dueño]: un abanico no se compara con el texto de su propia idea
    const rs = [];
    const lines = (el) => { const r = document.createRange(); r.selectNodeContents(el); [...r.getClientRects()].forEach((x) => rs.push([x, hub])); };
    hub.querySelectorAll('.role, h1, .sub').forEach(lines);
    rs.push([hub.querySelector('.cta').getBoundingClientRect(), hub]);
    nodes.forEach((n) => (n.matches('.node') ? n.querySelectorAll('.node-link > *') : [n]).forEach((el) => rs.push([el.getBoundingClientRect(), n])));
    return rs.filter(([r]) => r.width && r.height);
  };
  function fitFans() {
    const fans = ideaNodes.map((n) => n.querySelector('.fan'));
    fans.forEach((f) => f.style.removeProperty('--fk'));
    if (!desk()) return;
    const hits = (a, b) => a.left - HOVER_PAD < b.right && a.right + HOVER_PAD > b.left && a.top - HOVER_PAD < b.bottom && a.bottom + 12 > b.top; // al señalarlas suben; hacia abajo solo crecen un poco
    const txt = textRects();
    const bar = document.querySelector('.hbar').getBoundingClientRect(), boardTop = board.getBoundingClientRect().top;
    // Espacio del abanico: la unión de sus piezas en su lugar de reposo. Se mide el diseño (offset), no la
    // pieza en pantalla, para que el resultado no dependa de si la entrada o un hover las están moviendo.
    // +10 px cubren el giro de reposo (hasta 9°).
    const box = (f) => {
      const o = f.getBoundingClientRect();
      return [...f.children].reduce((u, a) => ({ left: Math.min(u.left, o.left + a.offsetLeft - 10), right: Math.max(u.right, o.left + a.offsetLeft + a.offsetWidth + 10),
        top: Math.min(u.top, o.top + a.offsetTop - 10), bottom: Math.max(u.bottom, o.top + a.offsetTop + a.offsetHeight + 10) }),
      { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity });
    };
    const near = (a, b, pad) => a.left - pad < b.right && a.right + pad > b.left && a.top - pad < b.bottom && a.bottom + pad > b.top;
    // Hasta 4 pasadas: achicar un abanico puede liberar espacio para otro
    for (let pass = 0; pass < 4; pass++) {
      let changed = false;
      fans.forEach((f) => {
        const others = fans.filter((o) => o !== f).map(box);
        let k = parseFloat(f.style.getPropertyValue('--fk')) || 1;
        for (; k >= 0.55; k -= 0.05) {
          f.style.setProperty('--fk', k.toFixed(2));
          const r = box(f);
          const clash = txt.some(([t, owner]) => owner !== f.parentElement && hits(r, t))
            || others.some((o) => near(r, o, 28))                       // ni encima de otro abanico
            || r.top - 8 < boardTop + bar.height;                        // ni debajo de la barra fija
          if (!clash) break;
          changed = true;
        }
      });
      if (!changed) break;
    }
  }

  function measure() {
    const b = board.getBoundingClientRect();
    base = new Map();
    [hub, ...nodes].forEach((el) => {
      const r = anchorOf(el).getBoundingClientRect(), o = off.get(el);
      base.set(el, { l: r.left - b.left - o.x, t: r.top - b.top - o.y, w: r.width, h: r.height });
    });
  }
  const boxOf = (el) => { const r = base.get(el), o = off.get(el); return { l: r.l + o.x, t: r.t + o.y, w: r.w, h: r.h }; };
  const edge = (cx, cy, w, h, dx, dy, pad = 16) => {
    const t = Math.min((w / 2 + pad) / Math.abs(dx || 1e-6), (h / 2 + pad) / Math.abs(dy || 1e-6));
    return [cx + dx * t, cy + dy * t];
  };
  function geometry() {
    const H = boxOf(hub), out = [];
    if (desk()) {
      const hx = H.l + H.w / 2, hy = H.t + H.h / 2;
      nodes.forEach((n) => {
        const r = boxOf(n), nx = r.l + r.w / 2, ny = r.t + r.h / 2;
        const [sx, sy] = edge(hx, hy, H.w * 0.86, H.h, nx - hx, ny - hy);
        const [ex, ey] = edge(nx, ny, r.w, r.h, hx - nx, hy - ny);
        const k = bend.get(n).k, mx = (sx + ex) / 2 + (ey - sy) * k, my = (sy + ey) / 2 - (ex - sx) * k;
        out.push([n, `M${sx.toFixed(1)},${sy.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`, sx, sy, ex, ey]);
      });
    } else {
      const R = ideaNodes.map(boxOf);
      const cubic = (n, sx, sy, ex, ey) => { const k = (ey - sy) * 0.55; out.push([n, `M${sx},${sy} C${sx},${sy + k} ${ex},${ey - k} ${ex},${ey}`, sx, sy, ex, ey]); };
      const top = (r, i) => [r.l + r.w * (i % 2 ? 0.9 : 0.1), r.t - 14];
      cubic(ideaNodes[0], H.l + 60, H.t + H.h + 14, ...top(R[0], 0));
      for (let i = 1; i < R.length; i++) cubic(ideaNodes[i], R[i - 1].l + R[i - 1].w * (i % 2 ? 0.92 : 0.08), R[i - 1].t + R[i - 1].h + 14, ...top(R[i], i));
      const last = R[R.length - 1];
      // En cadena: de la última idea a «Sobre mí» y de ahí a «Contacto», un solo camino para una sola pluma
      let prev = last;
      miniNodes.forEach((m) => { const r = boxOf(m); cubic(m, prev.l + prev.w / 2, prev.t + prev.h + 14, r.l + r.w / 2, r.t - 14); prev = r; });
    }
    return out;
  }
  /* ================= Escritorio: un solo trazo ================= */
  // En vez de hilos que salen del centro (eso es un mapa mental), una sola línea de pluma recorre el mapa:
  // entra por la izquierda, pasa por cada idea, rodea el mensaje central y sale por la derecha hacia el
  // resto de la página, donde sigue como el hilo que baja hasta el contacto. Cada idea es un punto de
  // anclaje del trazo, con sus manejadores, como en Illustrator.
  let S = null, mode = null, mapSeen = true, mx = -1e4, my = -1e4;
  const ideaBy = (k) => ideaNodes.find((n) => n.classList.contains('n-' + k));
  const miniBy = (k) => miniNodes.find((n) => n.classList.contains('m-' + k));
  // El trazo está vivo: sus puntos de control ondulan despacio, cada uno a su ritmo, y se acercan al cursor
  // cuando pasa cerca, como una cuerda que se tensa. Los anclajes (las ideas) siguen a su idea cuando esta
  // se mueve con el cursor, así la línea nunca se despega de lo que une.
  function strokeGeo() {
    const b = board.getBoundingClientRect(), W = b.width, H = b.height;
    const rel = (el) => { const r = el.getBoundingClientRect(); return { l: r.left - b.left, t: r.top - b.top, w: r.width, h: r.height }; };
    const rest = (n) => off.get(n) || { x: 0, y: 0 };
    const numPt = (n) => { const r = rel(n.querySelector('.num')), o = rest(n); return [r.l - 22 - o.x, r.t + r.h / 2 - o.y]; };
    const avPt = (m) => { const r = rel(m.querySelector('.av')), o = rest(m); return [r.l + r.w / 2 - o.x, r.t + r.h / 2 - o.y]; };
    const nodes = [ideaBy('marca'), ideaBy('contenido'), miniBy('contacto'), miniBy('sobre'), ideaBy('eventos')];
    const [M, R, C, So, E] = [numPt(nodes[0]), numPt(nodes[1]), avPt(nodes[2]), avPt(nodes[3]), numPt(nodes[4])];
    const X = W - 30, lerp = (a, b2, k) => a + (b2 - a) * k;
    // Por debajo de «Redes y publicidad» (nunca sobre su texto) y luego hacia el contacto
    const rb = rel(nodes[1].querySelector('.node-link')), Yb = Math.min(H - 14, Math.max(rb.t + rb.h + 30 - rest(nodes[1]).y, C[1] + 46));
    // Cada punto: [x, y, amplitud de onda, nodo al que sigue (anclajes)]
    const P = (x, y, a = 0, n = null) => ({ x, y, a, n });
    // Bajo «Redes y publicidad» el trazo gira hacia el contacto con una curva amplia (antes era una esquina de
    // 34 px que, al terminar de entintarse, se veía cuadrada)
    const rr = Math.max(24, Math.min(150, Yb - R[1] - 24, (C[0] - 200 - R[0]) * 0.5));
    const hx = Math.max(R[0] + rr + 20, C[0] - 200), um = Math.hypot(60, 96), ux = 60 / um, uy = -96 / um, ul = Math.max(20, Math.min(80, (Yb - C[1]) / -uy));
    const cmds = [
      ['M', P(-10, M[1] - 80)],
      ['C', P(M[0] - 6, M[1] - 80, 1), P(M[0], M[1] - 46, 0.5, nodes[0]), P(M[0], M[1], 0, nodes[0]), 0],
      ['C', P(M[0], lerp(M[1], R[1], 0.33), 1.4, nodes[0]), P(R[0], lerp(M[1], R[1], 0.66), 1.4, nodes[1]), P(R[0], R[1], 0, nodes[1]), 1],
      ['L', P(R[0], Yb - rr, 0, nodes[1])], ['C', P(R[0], Yb - rr * 0.45), P(R[0] + rr * 0.45, Yb), P(R[0] + rr, Yb)],
      ['C', P(lerp(R[0] + rr, hx, 0.33), Yb, 1.2), P(lerp(R[0] + rr, hx, 0.66), Yb, 1.2), P(hx, Yb)],
      // Sube al contacto ya en la dirección con la que sale de él: pasa por el ancla sin quiebre
      ['C', P(lerp(hx, C[0], 0.5), Yb, 0.4), P(C[0] - ux * ul, C[1] - uy * ul, 0.4, nodes[2]), P(C[0], C[1], 0, nodes[2]), 2],
      // Entra a «Sobre mí» y sale de él en la misma dirección (hacia arriba): sin esquina en el ancla
      ['C', P(C[0] + 60, C[1] - 96, 1.3, nodes[2]), P(So[0] - 40, So[1] + 100, 1.3, nodes[3]), P(So[0], So[1], 0, nodes[3]), 3],
      ['C', P(So[0] + 56, So[1] - 140, 1.3, nodes[3]), P(E[0], E[1] + 180, 1.3, nodes[4]), P(E[0], E[1], 0, nodes[4]), 4],
      ['C', P(E[0], E[1] - 120, 1, nodes[4]), P(X, E[1] - 120, 1), P(X, E[1] + 24)], ['L', P(X, H + 2)],
    ];
    let i = 0; cmds.forEach((c) => c.forEach((q) => { if (q && typeof q === 'object') { q.ph = i * 1.93; q.dx = 0; q.dy = 0; i++; } }));
    return { cmds, nodes, exit: [X, H] };
  }
  const measurer = document.createElementNS(NS, 'path');
  function buildStroke() {
    svg.textContent = '';
    const mk = (tag, attrs) => { const el = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v)); return el; };
    const g = strokeGeo();
    const defs = mk('defs', {}), mask = mk('mask', { id: 'sm', maskUnits: 'userSpaceOnUse' });
    const draw = mk('path', { class: 'draw', pathLength: 1 });
    mask.append(draw); defs.append(mask); svg.append(defs, measurer);
    measurer.style.display = 'none';
    const path = mk('path', { class: 'stroke', mask: 'url(#sm)' });
    // Tinta: un tramo por idea (del punto anterior hasta ella), que la pluma pinta del color de esa idea
    const ink = mk('g', { class: 's-ink' });
    const lights = g.nodes.concat([null]).map(() => mk('path', { class: 'i-seg', pathLength: 1 }));
    // El tramo que la pluma está trazando: sigue al cursor como una banda elástica y se curva mientras arrastra
    const live = mk('path', { class: 'i-seg live' });
    // Anclas de entrada y salida del trazo (sin idea): las pone la pluma al empezar y al terminar
    const ends = [0, 1].map(() => mk('rect', { width: 8, height: 8, class: 'p-end' }));
    ink.append(...lights, live, ...ends);
    const nib = mk('circle', { r: 4, class: 'nib' }); // la punta de la pluma (entrada)
    svg.append(path, ink);
    // El cursor de la herramienta pluma, con su nombre, como en un archivo compartido: es José Pablo trabajando en el mapa
    board.querySelectorAll('.pen-cur').forEach((el) => el.remove());
    const cur = document.createElement('div'); cur.className = 'pen-cur'; cur.setAttribute('aria-hidden', 'true');
    cur.innerHTML = '<svg viewBox="0 0 32 32"><path d="M3 29 8.6 14.6 17.4 5.8 26.2 14.6 17.4 23.4Z"/><path class="slit" d="M3 29 12.6 19.4"/><circle cx="13.6" cy="18.4" r="1.9"/></svg><span class="tag">José Pablo</span>';
    board.append(cur);
    const stops = g.nodes.map((n) => {
      const el = mk('g', { class: 'stop' }), hl = mk('path', { class: 'handle' }), k1 = mk('circle', { r: 2.6, class: 'knob' }), k2 = mk('circle', { r: 2.6, class: 'knob' }), an = mk('rect', { width: 8, height: 8, class: 'anchor' });
      el.append(hl, k1, k2, an); el.style.setProperty('--c', getComputedStyle(n).getPropertyValue('--c').trim() || 'var(--cream)');
      svg.append(el);
      return { node: n, el, hl, k1, k2, an, f: 0, x: 0, y: 0, hk: 0 };
    });
    svg.append(nib);
    S = { path, draw, ink, lights, live, ends, nib, cur, stops, L: 1, exit: g.exit, g, n: 0 };
    placeStroke(g);
  }
  // Arma el trazo para el instante t (segundos). measure: recalcula dónde cae cada idea sobre la línea
  function frameStroke(t, measure) {
    const g = S.g;
    let d = '', acc = [];
    g.cmds.forEach((c) => {
      const pts = c.slice(1).filter((q) => q && typeof q === 'object');
      d += ' ' + c[0] + pts.map((q) => {
        const o = q.n ? off.get(q.n) || { x: 0, y: 0 } : { x: 0, y: 0 };
        const x = q.x + o.x, y = q.y + o.y;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');
      if (measure) acc.push(d);
      const si = c[c.length - 1];
      if (typeof si === 'number') { const end = pts[pts.length - 1], o = end.n ? off.get(end.n) || { x: 0, y: 0 } : { x: 0, y: 0 }; const st = S.stops[si]; st.x = end.x + o.x; st.y = end.y + o.y; st.di = acc.length - 1; }
    });
    [S.path, S.draw, ...S.lights].forEach((el) => el.setAttribute('d', d));
    if (measure) {
      S.L = S.path.getTotalLength() || 1;
      S.stops.forEach((st) => { measurer.setAttribute('d', acc[st.di]); st.f = measurer.getTotalLength() / S.L; });
    }
    // Manejadores sobre la tangente del trazo en cada idea
    S.stops.forEach((st) => {
      const a = S.path.getPointAtLength(Math.max(0, st.f * S.L - 3)), c = S.path.getPointAtLength(Math.min(S.L, st.f * S.L + 3));
      let dx = c.x - a.x, dy = c.y - a.y; const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m;
      const h = 22 * st.hk, x = st.x, y = st.y, ax = x - dx * h, ay = y - dy * h, bx = x + dx * h, by = y + dy * h;
      st.dir = [dx, dy];
      const on = st.hk > 0.04 ? '' : '0'; st.hl.style.opacity = on; st.k1.style.opacity = on; st.k2.style.opacity = on;
      st.hl.setAttribute('d', `M${ax.toFixed(1)},${ay.toFixed(1)} L${bx.toFixed(1)},${by.toFixed(1)}`);
      st.k1.setAttribute('cx', ax); st.k1.setAttribute('cy', ay); st.k2.setAttribute('cx', bx); st.k2.setAttribute('cy', by);
      st.an.setAttribute('x', x - 4); st.an.setAttribute('y', y - 4);
    });
  }
  function placeStroke(g = strokeGeo()) {
    if (!S) return;
    S.g = g; S.exit = g.exit;
    frameStroke(performance.now() / 1000, true);
  }
  // El trazo queda fijo; solo acompaña a cada idea cuando esta se mueve con el cursor
  new IntersectionObserver(([e]) => { mapSeen = e.isIntersecting; }).observe(board);
  if (!reduce) G.ticker.add(() => { if (S && mapSeen && !document.hidden) { frameStroke(performance.now() / 1000, (S.n++ % 12) === 0); if (S.render) S.render(); } });
  // La pluma de Illustrator, como se usa de verdad. El cursor va de idea en idea; mientras se mueve, una banda
  // elástica sale del último ancla y lo sigue. En cada idea hace clic y arrastra: del ancla salen sus dos
  // manejadores, que se estiran con el cursor, y el tramo que acaba de cerrar pasa de casi recto a su curva final
  // mientras arrastra. Al soltar, el tramo queda entintado del color de la idea, el ancla queda seleccionada (llena)
  // y la anterior se vacía y suelta sus manejadores. La idea responde al clic: abre su abanico de piezas.
  // Al terminar, la pluma sale, la tinta se seca y vuelve a empezar sobre la plantilla tenue del trazo.
  let strokeLoop = null;
  function flashStop(st) {
    st.el.classList.add('is-lit'); setTimeout(() => st.el.classList.remove('is-lit'), 900);
    if (window.Atmos) { const b = board.getBoundingClientRect(); Atmos.flare(b.left + st.x, b.top + st.y, getComputedStyle(st.el).getPropertyValue('--c'), 0.9); }
  }
  const TIP = [5, 47]; // la punta del cursor (52 px) dentro de su caja
  const DRAG = 34; // cuánto arrastra la pluma en cada ancla (px): el largo final de cada manejador
  function startStroke(delay = 0) {
    if (reduce || !S) return;
    if (strokeLoop) strokeLoop.kill();
    const order = [...S.stops].sort((a, b) => a.f - b.f), cur = S.cur, n = order.length;
    const color = (st) => (st ? getComputedStyle(st.el).getPropertyValue('--c').trim() : 'var(--cream)');
    const at = (f) => S.path.getPointAtLength(S.L * Math.min(1, Math.max(0, f)));
    // Anclas, en orden: la entrada (donde la línea ya está dentro del mapa), una por idea y la salida
    let f0 = 0; for (let k = 0; k < 60 && at(f0).x < 18; k++) f0 += 0.002;
    const fr = () => [f0, ...order.map((s) => s.f), 0.985];
    const st = { i: -1, m: 'off', t: 0, k: 0, d: 0 }; // tramo en curso, fase (move | bend | set), recorrido, curvatura, arrastre
    const dragOf = (j) => (j >= 1 && j <= n ? order[j - 1] : null); // ancla j: ¿es una idea (clic y arrastre)?
    // Dónde quedó el cursor al soltar el ancla j (en la punta de su manejador)
    const released = (j, F) => { const p = at(F[j]), o = dragOf(j); if (!o || !o.dir) return p; return { x: p.x + o.dir[0] * DRAG, y: p.y + o.dir[1] * DRAG }; };
    S.lights.forEach((el, i) => { el.style.stroke = color(order[i]); });
    const render = () => {
      const F = fr();
      S.lights.forEach((el, i) => {
        const done = i < st.i || (i === st.i && st.m === 'set');
        el.setAttribute('stroke-dasharray', done ? `0 ${F[i].toFixed(4)} ${(F[i + 1] - F[i]).toFixed(4)} 2` : '0 2');
      });
      S.ends.forEach((r, e) => { const p = at(F[e ? n + 1 : 0]); r.setAttribute('x', p.x - 4); r.setAttribute('y', p.y - 4); });
      let c = null;
      const j = st.i;
      if (j >= 0 && j <= n && (st.m === 'move' || st.m === 'bend')) {
        const A = at(F[j]), B = at(F[j + 1]), chord = Math.hypot(B.x - A.x, B.y - A.y) || 1;
        let E = B, w = st.k;
        if (st.m === 'move') {
          const s0 = j ? released(j, F) : A;
          E = { x: s0.x + (B.x - s0.x) * st.t, y: s0.y + (B.y - s0.y) * st.t };
          // La banda elástica: solo la curva del manejador de salida del ancla anterior, más tensa cuanto más lejos va
          w = 0.5 * Math.min(1, Math.hypot(E.x - A.x, E.y - A.y) / chord);
          c = E;
        } else {
          const o = dragOf(j + 1);
          c = o && o.dir ? { x: B.x + o.dir[0] * DRAG * st.d, y: B.y + o.dir[1] * DRAG * st.d } : B;
        }
        // El tramo: la cuerda hasta el cursor más la curvatura del trazo final, en la proporción w.
        // Un punto cada ~6 px de trazo: con pocos puntos las curvas largas se veían poligonales
        const N = Math.min(240, Math.max(28, Math.round(((F[j + 1] - F[j]) * S.L) / 6)));
        let d = '';
        for (let s = 0; s <= N; s++) {
          const u = s / N, r = at(F[j] + (F[j + 1] - F[j]) * u);
          const x = A.x + (E.x - A.x) * u + (r.x - (A.x + (B.x - A.x) * u)) * w;
          const y = A.y + (E.y - A.y) * u + (r.y - (A.y + (B.y - A.y) * u)) * w;
          d += (s ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
        }
        S.live.setAttribute('d', d);
        S.live.style.stroke = st.m === 'move' ? 'rgba(239,239,236,.7)' : color(order[j]);
        S.live.style.strokeWidth = st.m === 'move' ? '1.2' : '';
        S.live.style.opacity = '1';
      } else S.live.style.opacity = '0';
      if (c) G.set(cur, { x: c.x - TIP[0], y: c.y - TIP[1] });
    };
    S.render = render;
    const tint = (c) => cur.style.setProperty('--ic', c);
    const sel = (j, on) => { const o = dragOf(j); if (o) o.el.classList.toggle('sel', on); else S.ends[j ? 1 : 0].classList.toggle('sel', on); };
    const els = order.map((o) => o.el);
    const tl = G.timeline({ delay, repeat: -1 });
    const F0 = fr();
    // Entra: la pluma aparece en el borde y hace un clic simple (ancla de esquina)
    tl.set(st, { i: -1, m: 'off', t: 0, k: 0, d: 0 }, 0)
      .add(() => { G.set(cur, { x: at(F0[0]).x - TIP[0], y: at(F0[0]).y - TIP[1] }); tint(color(order[0])); render(); }, 0)
      .set(S.ink, { autoAlpha: 1 }, 0)
      .set(S.ends, { autoAlpha: 0 }, 0)
      .set(els, { autoAlpha: 0.3 }, 0)
      .fromTo(cur, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0)
      .to(cur, { scale: 0.84, duration: 0.1, ease: 'power2.in', transformOrigin: `${TIP[0]}px ${TIP[1]}px` }, 0.35)
      .to(cur, { scale: 1, duration: 0.2, ease: 'power2.out' }, 0.45)
      .set(S.ends[0], { autoAlpha: 1 }, 0.35)
      .add(() => sel(0, true), 0.35);
    let T = 0.6;
    for (let j = 0; j <= n; j++) {
      const o = dragOf(j + 1), F = fr(), A = j ? released(j, F) : at(F[0]), B = at(F[j + 1]);
      const dur = Math.min(1.5, Math.max(0.55, Math.hypot(B.x - A.x, B.y - A.y) / 430));
      // Se mueve al siguiente punto con la banda elástica detrás
      tl.set(st, { i: j, m: 'move', t: 0, k: 0, d: 0 }, T)
        .to(st, { t: 1, duration: dur, ease: 'power2.inOut' }, T);
      if (o) tl.add(() => tint(color(o)), T + dur * 0.4);
      T += dur;
      // Clic: el ancla aparece seleccionada, la anterior se vacía y suelta sus manejadores
      const prev = dragOf(j);
      tl.set(st, { m: 'bend', k: 0.5 }, T)
        .add(() => { sel(j, false); sel(j + 1, true); }, T)
        .to(cur, { scale: 0.84, duration: 0.08, ease: 'power2.in', transformOrigin: `${TIP[0]}px ${TIP[1]}px` }, T);
      if (prev) tl.to(prev, { hk: 0, duration: 0.16, ease: 'power2.in' }, T);
      if (o) {
        tl.to(o.el, { autoAlpha: 1, duration: 0.08 }, T)
          .add(() => {
            flashStop(o); o.el.classList.add('is-hot');
            if (o.node.querySelector('.fan') && hovered !== o.node) fanEls(o.node).forEach((a, k) => G.to(a, { ...fanHot[sl(a, k)], duration: 0.7, ease: 'expo.out', overwrite: 'auto' }));
          }, T)
          // ...y arrastra: los manejadores se estiran y el tramo se curva en vivo
          .to(st, { d: 1, k: 1, duration: 0.55, ease: 'power2.out' }, T + 0.08)
          .to(o, { hk: DRAG / 22, duration: 0.55, ease: 'power2.out' }, T + 0.08)
          .to(cur, { scale: 1, duration: 0.18, ease: 'power2.out' }, T + 0.63)
          .set(st, { m: 'set' }, T + 0.63)
          .add(() => {
            o.el.classList.remove('is-hot');
            if (o.node.querySelector('.fan') && hovered !== o.node) fanEls(o.node).forEach((a, k) => G.to(a, { ...fanBase[sl(a, k)], scale: 1, duration: 0.8, ease: 'expo.out', overwrite: 'auto' }));
          }, T + 2.1);
        T += 0.63 + 0.85; // suelta, se queda un momento con la idea abierta y sigue
      } else {
        // La salida: un clic simple cierra el trazo
        tl.set(S.ends[1], { autoAlpha: 1 }, T)
          .to(st, { k: 1, duration: 0.2, ease: 'power2.out' }, T)
          .to(cur, { scale: 1, duration: 0.18, ease: 'power2.out' }, T + 0.1)
          .set(st, { m: 'set' }, T + 0.2);
        T += 0.5;
      }
    }
    // Suelta la selección, la pluma se va y la tinta se seca
    tl.add(() => sel(n + 1, false), T)
      .to(cur, { autoAlpha: 0, duration: 0.3 }, T + 0.2)
      .to([S.ink, ...els], { autoAlpha: (i) => (i ? 0.3 : 0), duration: 1.2, ease: 'power1.inOut' }, T + 0.5)
      .set(st, { i: -1, m: 'off' }, T + 2.3);
    strokeLoop = tl;
  }
  function buildWires() {
    mode = desk() ? 'desk' : 'mob';
    if (mode === 'desk') { wires = []; buildStroke(); return; }
    S = null; if (strokeLoop) { strokeLoop.kill(); strokeLoop = null; } board.querySelectorAll('.pen-cur').forEach((el) => el.remove());
    svg.textContent = '';
    // Celular: el mapa no lleva hilos propios. Lo recorre el mismo trazo continuo del hilo de la página
    // (buildThread), así una sola pluma dibuja todo el camino, del botón de arriba al de abajo, sin relevos ni saltos.
    wires = []; return;
  }
  function placePen(w) {
    const L = w.path.getTotalLength(); if (!L) return;
    const p = w.path.getPointAtLength(L * 0.5), q = w.path.getPointAtLength(Math.min(L, L * 0.5 + 2));
    let dx = q.x - p.x, dy = q.y - p.y; const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m;
    w.pen.style.display = L < 56 ? 'none' : ''; // en un hilo muy corto los manejadores lo taparían
    const h = Math.min(18, L * 0.2), ax = p.x - dx * h, ay = p.y - dy * h, bx = p.x + dx * h, by = p.y + dy * h;
    w.hl.setAttribute('d', `M${ax.toFixed(1)},${ay.toFixed(1)} L${bx.toFixed(1)},${by.toFixed(1)}`);
    w.k1.setAttribute('cx', ax); w.k1.setAttribute('cy', ay); w.k2.setAttribute('cx', bx); w.k2.setAttribute('cy', by);
    w.an.setAttribute('x', p.x - 3); w.an.setAttribute('y', p.y - 3);
  }
  function updateWires() {
    if (S) { placeStroke(); return; }
    geometry().forEach(([, d, sx, sy, ex, ey], i) => {
      const w = wires[i]; if (!w) return;
      w.path.setAttribute('d', d); w.draw.setAttribute('d', d); w.pulse.setAttribute('d', d);
      w.d1.setAttribute('cx', sx); w.d1.setAttribute('cy', sy);
      w.d2.setAttribute('cx', ex); w.d2.setAttribute('cy', ey);
      w.sx = sx; w.sy = sy; w.ex = ex; w.ey = ey; placePen(w);
      if (w.render) w.render();
    });
  }

  // La señal recorre el hilo y, al llegar, la idea responde: su nodo late y la retícula se tiñe con una onda de su color
  function pulseOnce(w, fast) {
    if (w.next) { w.next.kill(); w.next = null; }
    G.fromTo(w.pulse, { strokeDasharray: '0.3 1', strokeDashoffset: 0.3, autoAlpha: 1 }, {
      strokeDashoffset: -1, duration: fast ? 0.75 : 1.7 + Math.random() * 0.6, ease: fast ? 'power2.in' : 'power1.inOut', overwrite: true,
      onComplete: () => {
        G.fromTo(w.d2, { attr: { r: 8 } }, { attr: { r: 3.5 }, duration: 0.9, ease: 'expo.out' });
        w.next = G.delayedCall(3 + Math.random() * 4, () => pulseOnce(w));
      } });
  }
  const startPulses = (list, delay = 0) => { if (reduce) return; list.forEach((w, i) => { w.next = G.delayedCall(delay + i * 0.9 + Math.random() * 0.6, () => pulseOnce(w)); }); };

  /* ================= Entrada ================= */
  const fanBase = [{ x: 0, y: 0, rotation: -8 }, { x: 0, y: -10, rotation: 2 }, { x: 0, y: 4, rotation: 9 }];
  const fanHot = [{ x: -22, y: -14, rotation: -15 }, { x: 0, y: -26, rotation: 0 }, { x: 22, y: -2, rotation: 16 }];
  const fanEls = (n) => [...n.querySelectorAll('.fan a')];
  const sl = (a, k) => (a.parentNode.children.length === 2 ? k * 2 : k); // un abanico de dos usa las posiciones de los extremos
  ideaNodes.forEach((n) => fanEls(n).forEach((a, k) => G.set(a, fanBase[sl(a, k)])));

  function settle() { // estado final sin animación (movimiento reducido o llegada directa a una categoría)
    wires.forEach((w) => G.set(w.draw, { strokeDasharray: 'none' }));
    if (S) G.set(S.draw, { strokeDasharray: 'none' });
    root.classList.add('ready');
    startPulses(wires, 1.2); startStroke(1.2); T.live = true;
  }
  function intro(quick, delay = 0) {
    fitFans(); measure(); buildWires();
    if (reduce || quick) { settle(); return; }
    root.classList.add('ready');
    // Dividido solo para la entrada; al terminar vuelve a ser texto normal, que se reacomoda si cambia el ancho
    const split = new SplitText(hub.querySelector('h1'), { type: 'words,lines', mask: 'lines', linesClass: 'mask-line' });
    const tl = G.timeline({ delay, defaults: { ease: 'expo.out' } });
    tl.add(() => split.revert(), 1.85);
    tl.from(hub.querySelector('.role'), { autoAlpha: 0, y: 10, duration: 0.9 }, 0)
      .from(split.words, { yPercent: 120, rotate: 4, duration: 1.2, stagger: { amount: 0.5, ease: 'power2.out' } }, 0.05)
      .from(hub.querySelector('.sub'), { autoAlpha: 0, y: 18, duration: 1 }, 0.5)
      .from(hub.querySelector('.cta'), { autoAlpha: 0, y: 14, scale: 0.94, duration: 1 }, 0.58);
    if (desk() && S) {
      // La pluma dibuja el trazo de una vez; cada idea aparece justo cuando la línea llega a ella
      const T0 = 0.5, DUR = 2.4, inv = (f) => (f < 0.5 ? Math.sqrt(f / 2) : 1 - Math.sqrt((1 - f) / 2)); // inversa de power1.inOut
      G.set(S.stops.map((s) => s.el), { autoAlpha: 0 });
      tl.fromTo(S.draw, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: DUR, ease: 'power1.inOut',
        onUpdate() { const p = S.path.getPointAtLength(S.L * (1 - Number(G.getProperty(S.draw, 'strokeDashoffset')))); S.nib.setAttribute('cx', p.x); S.nib.setAttribute('cy', p.y); } }, T0)
        .fromTo(S.nib, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, T0)
        .to(S.nib, { autoAlpha: 0, duration: 0.4 }, T0 + DUR - 0.2);
      S.stops.forEach((st) => {
        const t = T0 + inv(st.f) * DUR;
        tl.fromTo(st.el, { autoAlpha: 0, scale: 0.2, svgOrigin: `${st.x} ${st.y}` }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'back.out(2.4)' }, t)
          .add(() => flashStop(st), t);
        landNode(tl, st.node, t - 0.06);
      });
      tl.add(() => startStroke(0.6), T0 + DUR);
    } else if (desk()) {
      tl.add(() => startPulses(wires, 0.2), 1.9);
    } else {
      // Cada idea aparece al entrar en pantalla; la pluma del hilo empieza cuando termina la portada
      G.set(nodes, { autoAlpha: 0 });
      nodes.forEach((n) => ScrollTrigger.create({ trigger: n, start: 'top 85%', once: true, onEnter: () => landNode(G.timeline(), n, 0) }));
      tl.add(() => { T.live = true; }, 1.2);
    }
  }
  // El cursor de la herramienta pluma (el mismo del trazo de escritorio)
  const PEN_SVG = '<svg viewBox="0 0 32 32"><path d="M3 29 8.6 14.6 17.4 5.8 26.2 14.6 17.4 23.4Z"/><path class="slit" d="M3 29 12.6 19.4"/><circle cx="13.6" cy="18.4" r="1.9"/></svg>';
  function landNode(tl, n, t) {
    const link = n.querySelector('.node-link');
    if (link) {
      tl.set(n, { autoAlpha: 1 }, t)
        .from(link.children, { autoAlpha: 0, y: 26, duration: 1, ease: 'expo.out', stagger: 0.06 }, t);
    } else {
      // Sobre mí / contacto: el círculo aparece girando y el texto se desliza detrás
      tl.set(n, { autoAlpha: 1 }, t)
        .from(n.querySelector('.av'), { scale: 0.6, autoAlpha: 0, rotation: -24, duration: 0.9, ease: 'back.out(1.6)' }, t)
        .from(n.querySelectorAll('.title, small, .links a'), { autoAlpha: 0, x: -24, duration: 0.9, ease: 'expo.out', stagger: 0.06 }, t + 0.12);
    }
    fanEls(n).forEach((a, k) => tl.fromTo(a,
      { x: (1 - k) * 40, y: 30, rotation: 0, scale: 0.5, autoAlpha: 0 },
      { ...fanBase[sl(a, k)], scale: 1, autoAlpha: 1, duration: 1, ease: 'back.out(1.6)' }, t + 0.16 + k * 0.06));
  }

  /* ================= Mapa vivo ================= */
  let tx = 0, ty = 0, cx = 0, cy = 0, hovered = null, running = true;
  function tick() {
    if (!running || !desk()) return;
    let still = Math.abs(tx - cx) < 0.0005 && Math.abs(ty - cy) < 0.0005;
    off.forEach((o, el) => { if (Math.abs((el === hovered ? -8 : 0) - o.lift) > 0.05) still = false; });
    if (still) return; // en reposo no hay nada que mover
    cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
    off.forEach((o, el) => {
      const k = depth.get(el) || 0;
      o.lift += ((el === hovered ? -8 : 0) - o.lift) * 0.14;
      o.x = cx * 24 * k; o.y = cy * 18 * k + o.lift;
      el.style.translate = el === hub ? `${o.x}px calc(-50% + ${o.y}px)` : `${o.x}px ${o.y}px`;
    });
    updateWires();
  }
  if (fine && !reduce) {
    board.addEventListener('pointermove', (e) => { const r = board.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5; });
    board.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
    G.ticker.add(tick);
  }
  nodes.forEach((n) => {
    const hot = (on) => {
      const x = wires.find((w) => w.node === n); if (x) [x.path, x.pen, x.d1, x.d2].forEach((el) => el.classList.toggle('is-hot', on));
      const st = S && S.stops.find((s) => s.node === n); if (st) st.el.classList.toggle('is-hot', on); // la idea señalada queda «seleccionada» en el trazo
      if (on && st && root.classList.contains('ready')) flashStop(st);
    };
    n.addEventListener('pointerenter', () => {
      hovered = n; hot(true);
      // El hilo vibra como una cuerda pulsada y le manda una señal rápida a la idea
      const w = wires.find((x) => x.node === n);
      if (w && fine && !reduce && desk() && root.classList.contains('ready')) {
        G.fromTo(bend.get(n), { k: 0.34 }, { k: 0.18, duration: 1.4, ease: 'elastic.out(1.1, 0.28)', overwrite: true, onUpdate: updateWires });
        pulseOnce(w, true);
      }
      if (fine && !reduce) fanEls(n).forEach((a, k) => G.to(a, { ...fanHot[sl(a, k)], duration: 0.7, ease: 'expo.out', overwrite: 'auto' }));
    });
    n.addEventListener('pointerleave', () => {
      if (hovered === n) hovered = null; hot(false);
      fanEls(n).forEach((a, k) => G.to(a, { ...fanBase[sl(a, k)], scale: 1, duration: 0.8, ease: 'expo.out', overwrite: 'auto' }));
    });
    // Cada pieza del abanico se levanta sola al señalarla
    if (fine && !reduce) fanEls(n).forEach((a, k) => {
      a.addEventListener('pointerenter', () => G.to(a, { ...fanHot[sl(a, k)], y: fanHot[sl(a, k)].y - 14, scale: 1.12, rotation: fanHot[sl(a, k)].rotation * 0.4, zIndex: 3, duration: 0.5, ease: 'expo.out', overwrite: 'auto' }));
      a.addEventListener('pointerleave', () => G.to(a, { ...fanHot[sl(a, k)], scale: 1, zIndex: 0, duration: 0.6, ease: 'expo.out', overwrite: 'auto' }));
    });
  });
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    if (!fine || reduce) return;
    const xTo = G.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
    const yTo = G.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.3); yTo((e.clientY - r.top - r.height / 2) * 0.3); });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });

  // Secciones de abajo
  if (!reduce) {
    document.fonts.ready.then(() => Reveal(document.querySelector('main') || document)); // mismo sistema que las páginas de proyecto
    const ph = document.querySelector('[data-parallax]');
    if (ph) G.fromTo(ph, { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: ph.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    // Al bajar, el mensaje central del mapa se queda un poco atrás y se atenúa: el mapa tiene profundidad
    // igual que las portadas de los proyectos. Se mueve el contenedor interno: el externo ya lleva el
    // centrado (translate -50 %) y el desplazamiento del cursor; si GSAP lo tocara, se sumarían y el texto subiría.
    G.to(hub.querySelector('.hub-in'), { yPercent: -16, opacity: 0.3, ease: 'none', scrollTrigger: { trigger: board, start: 'top top', end: 'bottom top', scrub: 0.5 } });
    // Al bajar, el mapa se abre: cada pieza de los abanicos se aleja del centro, gira y sube más rápido que la
    // página, cada una a su profundidad. Se mueve la imagen, no su enlace (el enlace lo usan la entrada y el hover).
    G.matchMedia().add('(min-width: 1100px)', () => {
      const mid = () => { const r = board.getBoundingClientRect(); return r.left + r.width / 2; };
      ideaNodes.forEach((n, i) => {
        const fan = n.querySelector('.fan');
        const side = () => { const r = fan.getBoundingClientRect(); return Math.sign(r.left + r.width / 2 - mid()) || (i % 2 ? 1 : -1); };
        fan.querySelectorAll('img').forEach((img, k) => {
          const d = [1, 1.35, 0.8][i] * (1 + k * 0.4);
          G.to(img, { x: () => side() * 60 * d, y: () => -140 * d, rotation: () => side() * 9 * d, scale: 1 + 0.08 * d, ease: 'none',
            scrollTrigger: { trigger: board, start: 'top top', end: 'bottom top', scrub: 0.7, invalidateOnRefresh: true } });
        });
      });
    });
  }

  /* ================= El hilo ================= */
  // Una línea de pluma que baja con la lectura: su punta va siempre a la altura del 60 % de la pantalla y se
  // dibuja con el scroll. Por delante se ve su recorrido punteado, que invita a bajar.
  //   Escritorio: continúa el trazo del mapa, baja por el margen de Sobre mí y Contacto y termina en el botón.
  //   Celular: es el camino entero. Sale del botón de arriba, zigzaguea por los huecos entre las ideas (cada idea
  //   es un ancla: la pluma hace clic, arrastra sus manejadores y abre su abanico), pasa por Sobre mí y Contacto
  //   y baja hasta el botón final. Una sola línea y una sola pluma, sin relevos: nada salta.
  // Referencia: «Svg follow scroll» (reuno-ui) en 21st.
  const mainEl = document.getElementById('contenido'), tsvg = document.getElementById('thread');
  const sobre = document.querySelector('.m-sobre'), sobreAv = sobre && sobre.querySelector('.av');
  const eyes = [document.querySelector('#sobre-mi .eyebrow'), document.querySelector('#contacto .eyebrow')];
  const endCta = document.querySelector('#contacto .actions .cta');
  const T = { frac: reduce ? 1 : 0, L: 1, ys: [], A: [], live: reduce || desk(), passed: 0 };
  const f1 = (v) => v.toFixed(1);
  // De a hasta b (más abajo): baja por la columna de a, cruza en el hueco g con una S suave y baja por la de b.
  // Las tangentes en cada unión son verticales, así la línea no tiene quiebres.
  const hop = (a, b, g) => {
    if (Math.abs(a.x - b.x) < 2) return ` L${f1(b.x)},${f1(b.y)}`;
    g = Math.min(Math.max(g, a.y + 16), b.y - 16);
    const r = Math.max(8, Math.min(90, g - a.y - 4, b.y - g - 4));
    return ` L${f1(a.x)},${f1(g - r)} C${f1(a.x)},${f1(g)} ${f1(b.x)},${f1(g)} ${f1(b.x)},${f1(g + r)} L${f1(b.x)},${f1(b.y)}`;
  };
  function buildThread() {
    if (!tsvg || !endCta || eyes.some((e) => !e)) return;
    const mob = !S;
    const mr = mainEl.getBoundingClientRect();
    const R = (el) => { const r = el.getBoundingClientRect(); return { l: r.left - mr.left, t: r.top - mr.top, r: r.right - mr.left, b: r.bottom - mr.top, w: r.width, h: r.height }; };
    const e1 = R(eyes[0]), e2 = R(eyes[1]), sec = R(document.getElementById('sobre-mi')), c = R(endCta);
    const X1 = Math.max(10, e1.l - 40), Y1 = e1.t + e1.h / 2, X2 = Math.max(10, e2.l - 40), Y2 = e2.t + e2.h / 2;
    const Yc = c.t + c.h / 2, Xc = Math.max(X2, c.l - 10);
    const A = []; // anclas: { x, y, c (color), node, mark (el trazo hasta ella) }
    let d;
    if (!mob) {
      const bd = R(board), S0 = [bd.l + S.exit[0], bd.t + S.exit[1]], k = (Y1 - S0[1]) * 0.55;
      d = `M${f1(S0[0])},${f1(S0[1])} C${f1(S0[0])},${f1(S0[1] + k)} ${f1(X1)},${f1(Y1 - k)} ${f1(X1)},${f1(Y1)}`;
      A.push({ x: S0[0], y: S0[1], start: true, mark: '' });
    } else {
      // Sale junto al botón de WhatsApp de la portada (sin el desplazamiento de su entrada)
      // (se descuentan su entrada y el desplazamiento del mensaje al bajar, para medir donde reposa)
      const W = mainEl.clientWidth, cta = hub.querySelector('.cta'), cr = R(cta), hin = hub.querySelector('.hub-in');
      const dy = (Number(G.getProperty(cta, 'y')) || 0) + (hin ? ((Number(G.getProperty(hin, 'yPercent')) || 0) / 100) * hin.offsetHeight : 0);
      let p = { x: Math.min(W - 14, cr.r + 14), y: cr.t - dy + cr.h / 2 }, below = cr.b - dy;
      d = `M${f1(p.x)},${f1(p.y)}`;
      A.push({ x: p.x, y: p.y, start: true, mark: '' });
      [...nodes].sort((n1, n2) => R(n1).t - R(n2).t).forEach((n) => {
        const idea = n.matches('.node'), box = idea ? R(n.querySelector('.node-link')) : R(n), fan = idea && n.querySelector('.fan');
        const top = fan ? Math.min(R(fan).t, box.t) : box.t;
        // Cada idea tiene su columna libre al lado (las ideas se alternan a izquierda y derecha); en Sobre mí y
        // Contacto, el ancla va a la izquierda del círculo
        const q = idea ? { x: box.l > 50 ? box.l / 2 : (box.r + W) / 2, y: box.t + 7 } : { x: Math.max(8, box.l - 12), y: box.t + box.h / 2 };
        d += hop(p, q, (below + top) / 2);
        A.push({ x: q.x, y: q.y, c: getComputedStyle(n).getPropertyValue('--c').trim(), node: n, mark: d });
        p = q; below = box.b;
      });
      d += hop(p, { x: X1, y: Y1 }, below + 34);
    }
    A.push({ x: X1, y: Y1, mark: d });
    d += ` L${f1(X1)},${f1(sec.b - 60)} C${f1(X1)},${f1(sec.b + 40)} ${f1(X2)},${f1(Y2 - 140)} ${f1(X2)},${f1(Y2)}`;
    A.push({ x: X2, y: Y2, mark: d });
    // Llega al botón con un giro amplio (o derecho, si el botón está justo debajo)
    const rc = Math.max(0, Math.min(70, Xc - X2, Yc - Y2 - 30));
    d += rc > 6 ? ` L${f1(X2)},${f1(Yc - rc)} C${f1(X2)},${f1(Yc - rc * 0.45)} ${f1(X2 + rc * 0.45)},${f1(Yc)} ${f1(X2 + rc)},${f1(Yc)} L${f1(Xc)},${f1(Yc)}` : ` L${f1(X2)},${f1(Yc)}`;
    if (!reduce) A.push({ x: rc > 6 ? Xc : X2, y: Yc, end: true, mark: d }); // el último clic es en el botón

    tsvg.setAttribute('width', mainEl.offsetWidth); tsvg.setAttribute('height', mainEl.offsetHeight);
    tsvg.innerHTML = `<path class="ghost" d="${d}"/><path class="line" d="${d}" pathLength="1" stroke-dasharray="1 1"/>`;
    const NSs = 'http://www.w3.org/2000/svg', mk = (tag, a) => { const e = document.createElementNS(NSs, tag); Object.entries(a).forEach(([k2, v]) => e.setAttribute(k2, v)); tsvg.append(e); return e; };
    const line = tsvg.querySelector('.line'), probe = mk('path', { class: 'probe' });
    T.line = line; T.L = line.getTotalLength() || 1;
    A.forEach((a) => { probe.setAttribute('d', a.mark || `M${a.x},${a.y}`); a.f = a.mark ? probe.getTotalLength() / T.L : 0; });
    probe.remove();
    // Tinta: al cerrar el tramo que llega a una idea, ese tramo queda del color de la idea
    A.forEach((a, i) => {
      if (!i || !a.c) return;
      a.ink = mk('path', { d, class: 'ink', pathLength: 1, 'stroke-dasharray': `0 ${A[i - 1].f.toFixed(5)} ${(a.f - A[i - 1].f).toFixed(5)} 2` });
      a.ink.style.stroke = a.c;
    });
    // Celular: en los tramos largos se ponen anclas intermedias (unos 400 px entre clics), como cuando se traza
    // a mano con la pluma: así cada gesto cabe en la pantalla y se ve completo
    if (!reduce) {
      for (let i = 0; i < A.length - 1; i++) {
        const len = (A[i + 1].f - A[i].f) * T.L; if (len < 470) continue;
        const k = Math.ceil(len / 400) - 1, f0 = A[i].f, f2 = A[i + 1].f;
        const add = Array.from({ length: k }, (_, m) => { const f = f0 + ((f2 - f0) * (m + 1)) / (k + 1), pt = line.getPointAtLength(T.L * f); return { x: pt.x, y: pt.y, f, mid: true }; });
        A.splice(i + 1, 0, ...add); i += k;
      }
      T.band = mk('path', { class: 'band' }); // la banda elástica: el tramo que sigue a la pluma antes del clic
    }
    // Anclas y sus manejadores: la pluma los estira al pasar por cada una (clic y arrastre)
    A.forEach((a, i) => {
      a.el = a.start ? mk('circle', { class: 'anchor' + (mob ? '' : ' is-hidden'), cx: f1(a.x), cy: f1(a.y), r: 4 })
        : mk('rect', { class: 'anchor', x: f1(a.x - 5), y: f1(a.y - 5), width: 10, height: 10 });
      if (a.c) a.el.style.setProperty('--c', a.c);
      if (a.start) return;
      const back = a.f > 0.999, p = line.getPointAtLength(T.L * a.f), q = line.getPointAtLength(back ? Math.max(0, T.L * a.f - 4) : Math.min(T.L, T.L * a.f + 4));
      let dx = back ? p.x - q.x : q.x - p.x, dy = back ? p.y - q.y : q.y - p.y; const m = Math.hypot(dx, dy) || 1;
      Object.assign(a, { dx: dx / m, dy: dy / m, hl: mk('path', { class: 'handle' }), k1: mk('circle', { r: 3, class: 'knob' }), k2: mk('circle', { r: 3, class: 'knob' }) });
      // se dibujan desde el punto exacto del trazo
      a.x = p.x; a.y = p.y;
    });
    T.tip = mk('circle', { class: 'tip', r: 5 });
    T.A = A;
    // Hasta dónde baja el trazo en cada punto (máximo acumulado), muestreado cada ~3 px: con esto se sabe qué
    // fracción del hilo cabe hasta la línea de lectura, interpolando entre muestras (sin escalones)
    const N = Math.min(4000, Math.max(300, Math.ceil(T.L / 3))); T.ys = new Float32Array(N + 1); let maxY = -Infinity;
    for (let i = 0; i <= N; i++) { maxY = Math.max(maxY, line.getPointAtLength((T.L * i) / N).y); T.ys[i] = maxY; }
    // La pluma: la del trazo del mapa sigue en escritorio; en el celular es la única
    if (!T.pen && !reduce) {
      T.pen = document.createElement('div'); T.pen.className = 'pen-cur thread-pen'; T.pen.setAttribute('aria-hidden', 'true');
      T.pen.innerHTML = PEN_SVG + '<span class="tag">José Pablo</span>';
      mainEl.append(T.pen);
    }
    if (T.pen) {
      const sz = desk() ? 52 : 34; T.pen.style.setProperty('--sz', sz + 'px'); T.tipOff = [sz * 5 / 52, sz * 47 / 52];
      T.pen.style.transformOrigin = `${T.tipOff[0]}px ${T.tipOff[1]}px`;
    }
    T.mob = !reduce; T.phone = mob; // en las dos pantallas la pluma trabaja por gestos
    if (T.mob) mobSync();
    else { T.passed = A.filter((a) => a.f <= T.frac).length; T.drawn = -1; paintThread(); }
  }

  /* ---------- Celular: la pluma trabaja como en el programa ----------
     No se arrastra con el scroll: cuando la siguiente ancla entra en la pantalla, la pluma hace el gesto completo
     y a su ritmo. Se mueve hasta el punto con la banda elástica detrás (el tramo se curva siguiendo a la pluma),
     hace clic, arrastra hacia afuera sacando los manejadores (el tramo toma su curva final) y suelta. Si bajas
     rápido, acelera un poco y los tramos que ya quedaron atrás se cierran de una vez. Al subir, la pluma deshace
     el trazo (como Ctrl+Z, rápido y hacia atrás) y al volver a bajar lo traza de nuevo. Igual en el computador. */
  const TG = { done: 0, busy: false, tl: null, px: 0, py: 0, s: 1, goal: 0, fwd: false };
  const HANDLE = 26;
  function penAt(x, y, s = TG.s) { TG.px = x; TG.py = y; TG.s = s; if (!T.pen) return; T.pen.style.transform = `translate(${f1(x - T.tipOff[0])}px, ${f1(y - T.tipOff[1])}px) scale(${s})`; T.tip.setAttribute('cx', f1(x)); T.tip.setAttribute('cy', f1(y)); }
  function handlesOf(a, len, o) {
    if (!a || !a.hl) return;
    const ax = a.x - a.dx * len, ay = a.y - a.dy * len, bx = a.x + a.dx * len, by = a.y + a.dy * len;
    a.hl.setAttribute('d', `M${f1(ax)},${f1(ay)} L${f1(bx)},${f1(by)}`);
    a.k1.setAttribute('cx', f1(ax)); a.k1.setAttribute('cy', f1(ay)); a.k2.setAttribute('cx', f1(bx)); a.k2.setAttribute('cy', f1(by));
    a.hl.style.opacity = o; a.k1.style.opacity = o; a.k2.style.opacity = o;
  }
  function lineTo(f) { T.frac = f; T.line.style.strokeDashoffset = 1 - f; }
  // Suelta el ancla i: el trazo llega hasta ella, toma su color y la idea responde
  function commit(i, live) {
    const a = T.A[i]; if (!a) return;
    lineTo(a.f); a.el.classList.add('is-on'); if (a.ink) a.ink.classList.add('is-in');
    if (a.end) endCta.classList.add('is-reached');
    if (live) reachAnchor(a);
  }
  // Rehace el estado tras medir de nuevo (girar el celular, cargar fuentes): lo ya trazado queda trazado
  function mobSync() {
    if (TG.tl) { TG.tl.kill(); TG.tl = null; }
    TG.busy = false; TG.fwd = false; TG.back = false; TG.done = Math.min(TG.done, T.A.length - 1);
    T.A.forEach((a, i) => { if (i <= TG.done) commit(i, false); handlesOf(a, HANDLE, i === TG.done && i > 0 ? 1 : 0); });
    T.band.style.opacity = 0; T.tip.style.opacity = 0;
    const a = T.A[TG.done]; penAt(a.x + (a.dx || 0) * (TG.done ? HANDLE : 0), a.y + (a.dy || 0) * (TG.done ? HANDLE : 0), 1);
  }
  // Puntos del tramo real entre dos anclas (para dibujar la banda elástica)
  function segPts(a, b) {
    const len = (b.f - a.f) * T.L, n = Math.max(12, Math.min(90, Math.round(len / 6)));
    return Array.from({ length: n + 1 }, (_, i) => { const p = T.line.getPointAtLength(T.L * (a.f + ((b.f - a.f) * i) / n)); return [p.x, p.y]; });
  }
  // Banda: entre la cuerda (de a a la pluma) y el tramo real (corrido para terminar en la pluma), según w
  function band(pts, a, b, tx, ty, w) {
    const n = pts.length - 1, ox = tx - b.x, oy = ty - b.y;
    let s = '';
    for (let i = 0; i <= n; i++) {
      const t = i / n, cx = a.x + (tx - a.x) * t, cy = a.y + (ty - a.y) * t, rx = pts[i][0] + ox * t, ry = pts[i][1] + oy * t;
      s += (i ? 'L' : 'M') + f1(cx + (rx - cx) * w) + ',' + f1(cy + (ry - cy) * w);
    }
    T.band.setAttribute('d', s);
  }
  function gesture(j) {
    const a = T.A[j], b = T.A[j + 1], pts = segPts(a, b);
    TG.busy = true; TG.fwd = true;
    T.band.style.stroke = b.c || ''; // la banda va del color de la idea a la que llega
    if (T.pen) T.pen.style.setProperty('--ic', b.c || 'var(--accent)');
    const sx = TG.px, sy = TG.py, dist = Math.hypot(b.x - sx, b.y - sy) || 1;
    // la mano no va en línea recta: un arco leve hacia afuera
    const side = j % 2 ? 1 : -1, cx = (sx + b.x) / 2 + (-(b.y - sy) / dist) * dist * 0.12 * side, cy = (sy + b.y) / 2 + ((b.x - sx) / dist) * dist * 0.12 * side;
    const st = { t: 0, w: 0.45, h: 0, s: 1 };
    const move = () => {
      const u = st.t, v = 1 - u, x = v * v * sx + 2 * v * u * cx + u * u * b.x, y = v * v * sy + 2 * v * u * cy + u * u * b.y;
      penAt(x, y, 1); band(pts, a, b, x, y, st.w * Math.min(1, u * 1.6));
    };
    const drag = () => {
      const len = HANDLE * st.h;
      handlesOf(b, len, 1); band(pts, a, b, b.x, b.y, st.w);
      penAt(b.x + b.dx * len, b.y + b.dy * len, st.s); // arrastra hacia afuera: la pluma termina en el manejador
    };
    const dur = Math.min(1.3, Math.max(0.6, dist / 380));
    TG.tl = G.timeline({ onComplete: () => { TG.tl = null; TG.busy = false; TG.fwd = false; TG.done = j + 1; } })
      .add(() => { T.band.style.opacity = 1; })
      .to(st, { t: 1, duration: dur, ease: 'power2.inOut', onUpdate: move })
      // clic: la pluma se hunde y el ancla anterior deja de estar seleccionada
      .to(st, { s: 0.82, duration: 0.11, ease: 'power2.in', onUpdate: () => penAt(b.x, b.y, st.s) })
      .add(() => { handlesOf(a, HANDLE, 0); b.el.classList.add('is-on'); })
      // arrastre: salen los manejadores y el tramo toma su curva
      .to(st, { h: 1, w: 1, duration: 0.55, ease: 'power2.out', onUpdate: drag })
      // suelta
      .to(st, { s: 1, duration: 0.18, ease: 'power2.out', onUpdate: () => penAt(TG.px, TG.py, st.s) })
      .add(() => { T.band.style.opacity = 0; commit(j + 1, true); }, '<')
      .to({}, { duration: 0.22 });
    TG.tl.timeScale(TG.speed || 1);
  }
  // Cuántas anclas ya deberían estar puestas: las que están por encima del 74 % de la pantalla
  function mobGoal() {
    const top = mainEl.getBoundingClientRect().top, lim = innerHeight * 0.74;
    let g = TG.done; while (g + 1 < T.A.length && T.A[g + 1].y + top < lim) g++;
    return g;
  }
  // Al subir: hasta qué ancla debe quedar el trazo (las que bajaron del 92 % de la pantalla se deshacen).
  // Entre el 74 % y el 92 % no pasa nada, así un scroll pequeño no hace y deshace el mismo tramo.
  function mobBack() {
    const top = mainEl.getBoundingClientRect().top, lim = innerHeight * 0.92;
    let g = TG.done + (TG.fwd ? 1 : 0); while (g > 0 && T.A[g].y + top > lim) g--;
    return g;
  }
  // Deshace hasta el ancla g: el trazo se recoge con la pluma encima, hacia atrás y rápido
  function retract(g) {
    if (TG.tl) { TG.tl.kill(); TG.tl = null; }
    if (TG.fwd) { const b = T.A[TG.done + 1]; T.band.style.opacity = 0; handlesOf(b, HANDLE, 0); b.el.classList.remove('is-on'); TG.fwd = false; }
    handlesOf(T.A[TG.done], HANDLE, 0);
    const to = T.A[g], st = { f: T.frac }, dist = Math.max(0, (st.f - to.f) * T.L);
    TG.busy = true; TG.back = true;
    T.A.forEach((a, i) => { if (i <= g) return; if (a.ink) a.ink.classList.remove('is-in'); if (a.end) endCta.classList.remove('is-reached'); });
    const rest = [to.x + (to.dx || 0) * (g ? HANDLE : 0), to.y + (to.dy || 0) * (g ? HANDLE : 0)], p0 = { x: TG.px, y: TG.py, u: 0 };
    TG.tl = G.timeline({ onComplete: () => { TG.tl = null; TG.busy = false; TG.back = false; TG.done = g; } })
      .to(st, { f: to.f, duration: Math.min(0.7, Math.max(0.25, dist / 1500)), ease: 'power2.inOut', onUpdate: () => {
        lineTo(st.f);
        T.A.forEach((a, i) => { if (i > g && a.f > st.f + 0.0005) a.el.classList.remove('is-on', 'is-lit'); });
        const p = T.line.getPointAtLength(T.L * st.f); penAt(p.x, p.y, 1);
      } })
      // la pluma vuelve a tomar el manejador del ancla en la que quedó
      .add(() => { p0.x = TG.px; p0.y = TG.py; })
      .to(p0, { u: 1, duration: 0.2, ease: 'power2.out', onUpdate: () => penAt(p0.x + (rest[0] - p0.x) * p0.u, p0.y + (rest[1] - p0.y) * p0.u, 1) })
      .add(() => handlesOf(to, HANDLE, g ? 1 : 0), '<');
  }
  function mobTick() {
    if (!T.live) return;
    // En el teléfono la pluma espera junto al botón de la portada; en el computador aparece con su primer gesto
    if (T.pen) T.pen.classList.toggle('is-on', T.phone || TG.done > 0 || !!TG.tl);
    if (!TG.back) { const g = mobBack(); if (g < TG.done + (TG.fwd ? 1 : 0)) { retract(g); return; } }
    const goal = mobGoal(), pend = goal - TG.done;
    // con trabajo acumulado acelera un poco, nunca como un salto
    TG.speed = pend > 1 ? Math.min(2.2, 1 + (pend - 1) * 0.45) : 1;
    if (TG.tl) { if (Math.abs(TG.tl.timeScale() - TG.speed) > 0.01) TG.tl.timeScale(TG.speed); return; }
    if (TG.busy || pend <= 0) return;
    if (pend > 3) { handlesOf(T.A[TG.done], HANDLE, 0); for (let i = TG.done + 1; i < goal; i++) { commit(i, false); handlesOf(T.A[i], HANDLE, 0); } TG.done = goal - 1; }
    gesture(TG.done);
  }
  function fracAt(y) {
    const ys = T.ys, N = ys.length - 1;
    if (!N || y <= ys[0]) return 0;
    if (y >= ys[N]) return 1;
    let lo = 0, hi = N;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (ys[m] >= y) hi = m; else lo = m; }
    const a = ys[lo], b = ys[hi];
    return (lo + (b > a ? (y - a) / (b - a) : 1)) / N;
  }
  // La pluma pasa por un ancla del mapa (celular): clic, la idea se enciende y abre su abanico un momento
  function reachAnchor(a) {
    if (!a.node) return;
    a.el.classList.add('is-lit'); setTimeout(() => a.el.classList.remove('is-lit'), 900);
    if (window.Atmos) { const m = mainEl.getBoundingClientRect(); Atmos.flare(m.left + a.x, m.top + a.y, a.c, 0.8); }
    const fan = fanEls(a.node); if (!fan.length) return;
    fan.forEach((el, k) => G.to(el, { ...fanHot[sl(el, k)], duration: 0.6, ease: 'expo.out', overwrite: 'auto' }));
    G.delayedCall(1.2, () => fan.forEach((el, k) => G.to(el, { ...fanBase[sl(el, k)], scale: 1, duration: 0.9, ease: 'expo.out', overwrite: 'auto' })));
  }
  function paintThread() {
    if (!T.line) return;
    const f = T.frac, L = T.L;
    if (Math.abs(f - T.drawn) * L < 0.25) return;
    T.drawn = f;
    T.line.style.strokeDashoffset = 1 - f;
    const p = T.line.getPointAtLength(L * f);
    T.tip.setAttribute('cx', f1(p.x)); T.tip.setAttribute('cy', f1(p.y)); T.tip.style.opacity = f > 0.002 && f < 0.999 ? 1 : 0;
    endCta.classList.toggle('is-reached', f > 0.995); // el hilo llega al botón y lo enciende
    // Al pasar por un ancla la pluma hace clic y arrastra: sus manejadores crecen 28 px siguiendo el trazo y
    // quedan mientras esa ancla es la última puesta, como en el programa
    let press = false, next = null;
    T.A.forEach((a, i) => {
      const reached = f >= a.f - 0.0005 && f > 0.002;
      a.el.classList.toggle('is-on', reached);
      if (a.ink) a.ink.classList.toggle('is-in', reached);
      if (!next && !reached) next = a;
      if (!a.hl) return;
      const nf = T.A[i + 1] ? T.A[i + 1].f : 1.01, on = reached && f < nf;
      const g = Math.min(1, Math.max(0, ((f - a.f) * L) / 40)), len = 28 * g;
      if (on && g < 1) press = true;
      const ax = a.x - a.dx * len, ay = a.y - a.dy * len, bx = a.x + a.dx * len, by = a.y + a.dy * len;
      a.hl.setAttribute('d', `M${f1(ax)},${f1(ay)} L${f1(bx)},${f1(by)}`);
      a.k1.setAttribute('cx', f1(ax)); a.k1.setAttribute('cy', f1(ay)); a.k2.setAttribute('cx', f1(bx)); a.k2.setAttribute('cy', f1(by));
      const o = on && g > 0.05 ? 1 : 0; a.hl.style.opacity = o; a.k1.style.opacity = o; a.k2.style.opacity = o;
    });
    // Anclas recién alcanzadas al bajar (al subir no se repite el gesto)
    const passed = T.A.filter((a) => f >= a.f - 0.0005 && f > 0.002).length;
    if (passed > T.passed) T.A.slice(T.passed, passed).forEach(reachAnchor);
    T.passed = passed;
    if (T.pen) {
      if (f > 0.988 && f < 0.999) press = true; // y al final hace clic en el botón
      T.pen.style.transform = `translate(${f1(p.x - T.tipOff[0])}px, ${f1(p.y - T.tipOff[1])}px) scale(${press ? 0.86 : 1})`;
      const ic = (next && next.c) || 'var(--accent)'; // del color de la idea hacia la que va
      if (ic !== T.ic) { T.ic = ic; T.pen.style.setProperty('--ic', ic); }
      T.pen.classList.toggle('is-on', f > 0.004 && f < 0.999);
    }
  }
  // La punta alcanza la línea de lectura con un suavizado que depende del tiempo, no de los cuadros: igual de
  // fluido a 60 o a 120 Hz, y sin escalones porque la fracción se interpola entre muestras
  if (!reduce) G.ticker.add((time, dt) => {
    if (!T.line || document.hidden) return;
    if (T.mob) { mobTick(); return; }
    const y = innerHeight * 0.6 - mainEl.getBoundingClientRect().top;
    const target = T.live ? fracAt(y) : 0;
    const k = 1 - Math.exp(-Math.min(dt, 64) / 110), cap = (2.4 * Math.min(dt, 64)) / T.L; // y nunca más de 2,4 px por ms: los cruces largos se ven como un trazo, no como un salto
    T.frac += Math.max(-cap, Math.min(cap, (target - T.frac) * k));
    if (Math.abs(target - T.frac) * T.L < 0.2) T.frac = target;
    paintThread();
  });
  document.fonts.ready.then(buildThread);
  ScrollTrigger.addEventListener('refresh', buildThread);

  /* ================= Contacto: piezas a distintas profundidades ================= */
  // Antes de despedirse, el mapa vuelve: siete piezas reales flotan junto al titular, cada una a su
  // profundidad (las lejanas son pequeñas y lentas, las cercanas grandes y rápidas). Llevan a su proyecto.
  // Referencia: «Parallax Floating» (Fancy Components) en 21st.
  const float = document.getElementById('float');
  if (float) {
    const wide = desk();
    // [proyecto, imagen, izquierda %, arriba %, alto px, profundidad, giro]
    const F = wide ? [
      ['nationals', 'torneo-03', 2, 6, 250, 1.25, -5], ['qubik', 'qubik-04', 46, 0, 118, 0.55, 3],
      ['luna', 'luna-carrusel-3', 66, 22, 230, 1.5, 6], ['rave', 'rave-valla-01', 28, 44, 116, 0.9, 2],
      ['minecode', 'minecode-pieza-1', 4, 62, 150, 0.6, -3], ['jinetes', 'jinetes-historia', 74, 62, 190, 1.1, -4],
      ['lusso', 'catalogo-31', 44, 70, 170, 0.7, 4],
    ] : (() => {
      // Celular: tres piezas enteras en abanico, medidas para que quepan en el ancho (antes se salían por los lados)
      const M = [['nationals', 'torneo-03', 14, 1, -5], ['luna', 'luna-carrusel-3', 0, 1.3, 2], ['jinetes', 'jinetes-historia', 10, 1.1, 5]];
      const cw = Math.max(260, float.clientWidth - 8), lap = 22, ws = (h) => M.map(([, f]) => { const [mw, mh] = window.MEDIDAS[f] || [800, 1000]; return h * mw / mh; });
      let h = 178, w = ws(h), tot = w.reduce((a, b) => a + b, 0) - lap * 2;
      if (tot > cw) { h = Math.floor(h * (cw + lap * 2) / (tot + lap * 2)); w = ws(h); tot = w.reduce((a, b) => a + b, 0) - lap * 2; }
      float.style.height = (h + 26) + 'px';
      let x = Math.max(0, (cw - tot) / 2);
      return M.map(([k, f, y, dz, r], i) => { const o = [k, f, (x / float.clientWidth) * 100, 0, h, dz, r, y]; x += w[i] - lap; return o; });
    })();
    float.innerHTML = F.map(([k, f, x, y, h, dz, r, ypx]) => {
      const [mw, mh] = window.MEDIDAS[f] || [800, 1000];
      return `<a href="${projectUrl(k)}" data-project="${k}" aria-label="Ver proyecto ${P[k].name}" data-z="${dz}" style="left:${x}%;top:${ypx != null ? ypx + 'px' : y + '%'};height:${h}px;width:${Math.round(h * mw / mh)}px;z-index:${Math.round(dz * 10)};rotate:${r}deg">`
        + `<img src="${IMG}${f}-800.jpg" width="${mw}" height="${mh}" alt="" loading="lazy" decoding="async"></a>`;
    }).join('');
    const pcs = [...float.querySelectorAll('a')];
    if (!reduce) {
      // Entrada: de la más cercana a la más lejana, en ola corta
      const order = [...pcs].sort((a, b) => b.dataset.z - a.dataset.z);
      G.from(order, { autoAlpha: 0, scale: 0.86, duration: 0.9, ease: 'expo.out', stagger: { each: 0.07, ease: 'power1.in' },
        scrollTrigger: { trigger: float, start: 'top 82%', once: true } });
      // Scroll: cada pieza sube a su velocidad
      pcs.forEach((a) => {
        const dz = +a.dataset.z;
        const amp = wide ? 90 : 22; // en el celular la franja es baja: poco recorrido para no tapar el titular
        G.fromTo(a, { y: amp * dz }, { y: -amp * dz, ease: 'none', scrollTrigger: { trigger: '#contacto', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
      });
      // Cursor: las cercanas se mueven más
      if (fine) {
        const sec = document.getElementById('contacto');
        const to = pcs.map((a) => [G.quickTo(a, 'xPercent', { duration: 1, ease: 'power3.out' }), G.quickTo(a, 'yPercent', { duration: 1, ease: 'power3.out' }), +a.dataset.z]);
        sec.addEventListener('pointermove', (e) => { const r = sec.getBoundingClientRect(), u = (e.clientX - r.left) / r.width - 0.5, v = (e.clientY - r.top) / r.height - 0.5; to.forEach(([fx, fy, dz]) => { fx(-u * 14 * dz); fy(-v * 10 * dz); }); });
        sec.addEventListener('pointerleave', () => to.forEach(([fx, fy]) => { fx(0); fy(0); }));
      }
    }
  }

  /* ================= Luces del fondo (atmos.js) ================= */
  if (window.Atmos) {
    const css = (el, v) => getComputedStyle(el).getPropertyValue(v).trim();
    const accent = css(root, '--accent') || '#6c86ff';
    Atmos.light(Atmos.of(hub.querySelector('.hub-in')), '#efefec', 0.045, 620);         // el mensaje central, apenas iluminado
    ideaNodes.forEach((n) => Atmos.light(Atmos.of(n.querySelector('.node-link'), 0.35, 0.25), css(n, '--c'), 0.085, 400)); // cada idea, de su color
    Atmos.light(Atmos.of(sobreAv), accent, 0.06, 260);
    Atmos.light(Atmos.of(document.querySelector('.m-contacto .av')), '#25d366', 0.045, 220);
    // La punta del hilo lleva la luz hacia abajo; cuando termina, se queda en el botón de contacto
    Atmos.light(() => { if (!T.line || T.frac < 0.002) return null; const mr = mainEl.getBoundingClientRect(); return [mr.left + Number(T.tip.getAttribute('cx')), mr.top + Number(T.tip.getAttribute('cy'))]; }, accent, 0.14, 440);
    Atmos.light(Atmos.of(document.querySelector('#sobre-mi .pic')), accent, 0.05, 420);
    if (float) { Atmos.light(Atmos.of(float, 0.3, 0.35), css(root, '--c-nationals') || '#c8894a', 0.07, 420); Atmos.light(Atmos.of(float, 0.75, 0.55), css(root, '--c-luna') || '#9b7fd4', 0.06, 380); }
    Atmos.light(Atmos.of(document.querySelector('.sign'), 0.5, 0.6), accent, 0.07, 520);
  }

  if (window.Sign) Sign.init(); // pie con la firma (sign.js)

  /* ================= La foto, seleccionada ================= */
  // Como en el programa de diseño: al llegar, el recuadro se arrastra desde la esquina y aparecen sus manejadores;
  // queda con el borde punteado en marcha (selección activa). Con el cursor encima, el lado más cercano se
  // estira hacia él y el manejador más próximo se toma, como si fueras a cambiar el tamaño.
  const pic = document.querySelector('#sobre-mi .pic'), sel = pic && pic.querySelector('.sel');
  if (sel && !reduce) {
    const hs = [...sel.children];
    G.set(sel, { clipPath: 'inset(0% 100% 100% 0%)' }); G.set(hs, { autoAlpha: 0, scale: 0.4 });
    ScrollTrigger.create({ trigger: pic, start: 'top 72%', once: true, onEnter: () => {
      G.timeline({ delay: 0.25 })
        .to(sel, { clipPath: 'inset(-12px -12px -12px -12px)', duration: 0.9, ease: 'power3.inOut' })
        .to(hs, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.7)', stagger: { each: 0.045, from: 'start' } }, 0.55)
        .add(() => { sel.classList.add('is-live'); G.set(sel, { clearProps: 'clipPath' }); });
    } });
    if (fine) {
      const S4 = ['--st', '--sr', '--sb', '--sl'].map((v) => G.quickTo(sel, v, { duration: 0.5, ease: 'power3' }));
      const PULL = 12, pos = [[0, 0], [0.5, 0], [1, 0], [1, 0.5], [1, 1], [0.5, 1], [0, 1], [0, 0.5]];
      let grab = -1;
      pic.addEventListener('pointermove', (e) => {
        const r = pic.getBoundingClientRect(), u = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), v = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        // top, right, bottom, left: el lado más cerca del cursor sale más
        [v, 1 - u, 1 - v, u].forEach((d, i) => S4[i](-10 - PULL * Math.pow(1 - d, 3)));
        let best = 0, bd = 9; pos.forEach(([x, y], i) => { const dd = Math.hypot(x - u, y - v); if (dd < bd) { bd = dd; best = i; } });
        if (best !== grab) { if (grab > -1) hs[grab].classList.remove('is-grab'); hs[best].classList.add('is-grab'); grab = best; }
      });
      pic.addEventListener('pointerleave', () => { S4.forEach((q) => q(-10)); if (grab > -1) hs[grab].classList.remove('is-grab'); grab = -1; });
    }
  }
  let rz, lastW = innerWidth;
  addEventListener('resize', () => {
    // En el celular la barra del navegador aparece y se esconde al bajar: eso cambia solo el alto y no debe
    // recalcular el mapa a mitad del scroll (la pluma saltaba)
    if (!fine && innerWidth === lastW) return;
    lastW = innerWidth;
    clearTimeout(rz);
    rz = setTimeout(() => { off.forEach((o) => { o.x = 0; o.y = 0; }); [hub, ...nodes].forEach((el) => (el.style.translate = '')); fitFans(); measure(); if (mode !== (desk() ? 'desk' : 'mob')) { buildWires(); settle(); } else updateWires(); ScrollTrigger.refresh(); }, 150);
  });

  /* ================= Vista previa que sigue al cursor ================= */
  const peek = document.querySelector('.peek'), peekImg = peek.querySelector('img');
  const px = G.quickTo(peek, 'x', { duration: 0.6, ease: 'power3' });
  const py = G.quickTo(peek, 'y', { duration: 0.6, ease: 'power3' });
  const pr = G.quickTo(peek, 'rotation', { duration: 0.7, ease: 'power3' });
  let lastX = 0;
  function hidePeek() { G.to(peek, { autoAlpha: 0, scale: 0.92, duration: 0.2, ease: 'power2.out', overwrite: 'auto' }); }
  if (fine && !reduce) {
    document.querySelectorAll('[data-peek]').forEach((a) => {
      a.addEventListener('pointerenter', (e) => {
        // La categoría abierta vive en la capa superior del navegador: la vista previa debe ir dentro
        const host = a.closest('dialog') || document.body;
        if (peek.parentElement !== host) host.append(peek);
        peekImg.src = a.dataset.peek;
        if (G.getProperty(peek, 'autoAlpha') < 0.05) { G.set(peek, { x: e.clientX + 40, y: e.clientY - 160 }); }
        G.to(peek, { autoAlpha: 1, scale: 1, duration: 0.55, ease: 'expo.out', overwrite: 'auto' });
      });
      a.addEventListener('pointerleave', hidePeek);
      // Con teclado también: la pieza aparece a la derecha de la fila que tiene el foco
      a.addEventListener('focus', () => {
        if (!a.matches(':focus-visible')) return;
        const host = a.closest('dialog') || document.body;
        if (peek.parentElement !== host) host.append(peek);
        peekImg.src = a.dataset.peek;
        const r = a.getBoundingClientRect(), h = peek.offsetHeight || 300;
        G.set(peek, { x: Math.min(r.right - 340, innerWidth - 320), y: Math.max(16, Math.min(r.top + r.height / 2 - h / 2, innerHeight - h - 16)), rotation: 0 });
        G.to(peek, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'expo.out', overwrite: 'auto' });
      });
      a.addEventListener('blur', hidePeek);
      a.addEventListener('pointermove', (e) => {
        const h = peek.offsetHeight || 300;
        px(Math.min(e.clientX + 40, innerWidth - 320)); py(Math.max(16, Math.min(e.clientY - h / 2, innerHeight - h - 16)));
        pr(G.utils.clamp(-8, 8, (e.clientX - lastX) * 0.5)); lastX = e.clientX;
      });
    });
    G.set(peek, { scale: 0.92 });
  }

  /* ================= Abrir una categoría =================
     Un solo gesto: la idea crece hasta ser la página y su título viaja a su lugar.
     La línea de tiempo se puede invertir a mitad. */
  let state = null;
  const FULL = 'inset(0px 0px 0px 0px)';
  const srcOf = (dlg) => document.querySelector(`[data-open="${dlg.id}"]`).closest('.node');
  const clipFrom = (src, dlg) => {
    const r = src.getBoundingClientRect(), d = dlg.getBoundingClientRect(), pad = 14;
    return `inset(${[r.top - d.top - pad, d.right - r.right - pad, d.bottom - r.bottom - pad, r.left - d.left - pad].map((v) => Math.max(0, v).toFixed(1) + 'px').join(' ')} round 6px)`;
  };
  const lock = (on) => { root.classList.toggle('is-locked', on); running = !on; if (window.Smooth) Smooth.pause(on); };
  const clearDlg = (dlg) => G.set([dlg, dlg.querySelector('.idea-title'), dlg.querySelector('.idea-bar'), ...dlg.querySelectorAll('[data-in]')], { clearProps: 'clipPath,opacity,visibility,transform' });

  function openIdea(dlg, push, instant) {
    const src = srcOf(dlg);
    if (state && state.dlg === dlg && state.closing) {
      state.closing = false; dlg.classList.remove('is-closing');
      dlg.close(); dlg.showModal(); lock(true);
      if (state.tl && !state.simple) state.tl.timeScale(1).play();
      else { G.killTweensOf([dlg, board]); G.to(dlg, { clipPath: FULL, autoAlpha: 1, duration: 0.6, ease: 'expo.inOut' }); G.to(board, { scale: 0.94, autoAlpha: 0.25, duration: 0.6, ease: 'expo.inOut' }); G.set(src, { autoAlpha: 0 }); }
      if (push) pushIdea(dlg);
      return;
    }
    if (state && state.dlg !== dlg) { switchIdea(dlg); return; }
    if (state) return;

    dlg.showModal(); dlg.scrollTop = 0; lock(true);
    const title = dlg.querySelector('.idea-title'), ins = dlg.querySelectorAll('[data-in]'), bar = dlg.querySelector('.idea-bar');
    const tl = G.timeline({ onReverseComplete: () => finish(dlg) });
    state = { dlg, src, tl, closing: false, simple: !!instant };
    if (reduce || instant) {
      tl.fromTo(dlg, { autoAlpha: 0 }, { autoAlpha: 1, duration: reduce ? 0.25 : 0.5 }).set(board, { autoAlpha: 0.25 });
      if (!reduce) tl.fromTo([title, ...ins], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.05 }, 0.05);
    } else {
      const a = src.querySelector('h2').getBoundingClientRect(), b = title.getBoundingClientRect();
      tl.fromTo(dlg, { clipPath: clipFrom(src, dlg) }, { clipPath: FULL, duration: 0.75, ease: 'expo.inOut' }, 0)
        .fromTo(title, { x: a.left - b.left, y: a.top - b.top, scale: a.width / b.width }, { x: 0, y: 0, scale: 1, duration: 0.75, ease: 'expo.inOut' }, 0)
        .to(board, { scale: 0.94, autoAlpha: 0.25, duration: 0.75, ease: 'expo.inOut' }, 0)
        .set(src, { autoAlpha: 0 }, 0)
        .fromTo(bar, { autoAlpha: 0, y: -16 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'expo.out' }, 0.4)
        .fromTo(ins, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: { each: 0.06, ease: 'power2.out' } }, 0.36);
    }
    if (push) pushIdea(dlg);
  }

  function closeIdea() {
    if (!state || state.closing) return;
    const { dlg, src } = state;
    state.closing = true; hidePeek();
    dlg.classList.add('is-closing');
    dlg.close(); dlg.show(); // deja de ser modal: la página responde mientras se cierra
    lock(false); running = desk();
    if (reduce) { finish(dlg); return; }
    if (state.tl && !state.simple && dlg.scrollTop < 40) { state.tl.timeScale(1.35).reverse(); return; }
    state.simple = true; if (state.tl) state.tl.pause();
    const tl = G.timeline({ onComplete: () => { if (state && state.closing) finish(dlg); } });
    tl.to(dlg, { clipPath: clipFrom(src, dlg), duration: 0.6, ease: 'expo.inOut' }, 0)
      .to(board, { scale: 1, autoAlpha: 1, duration: 0.6, ease: 'expo.inOut' }, 0)
      .to(dlg.querySelectorAll('.idea-bar, .idea-main'), { autoAlpha: 0, duration: 0.25, ease: 'power2.out' }, 0.1)
      .to(src, { autoAlpha: 1, duration: 0.2 }, 0.42);
  }

  function finish(dlg) {
    if (dlg.open) dlg.close();
    dlg.classList.remove('is-closing');
    if (state && state.tl) state.tl.kill();
    clearDlg(dlg); G.set(dlg.querySelectorAll('.idea-main'), { clearProps: 'opacity,visibility' });
    G.set(board, { clearProps: 'transform,opacity,visibility' });
    G.set(ideaNodes, { autoAlpha: 1 });
    lock(false);
    state = null;
  }

  function switchIdea(to) {
    const from = state.dlg;
    to.showModal(); to.scrollTop = 0;
    G.set(to, { clipPath: FULL });
    const tl = G.timeline({ onComplete: () => { from.close(); clearDlg(from); } });
    if (reduce) tl.fromTo(to, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 });
    else {
      tl.fromTo(to, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45, ease: 'power2.out' }, 0)
        .fromTo(to.querySelector('.idea-title'), { yPercent: 14, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1, ease: 'expo.out' }, 0.06)
        .fromTo(to.querySelectorAll('[data-in]'), { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06 }, 0.16);
    }
    if (state.tl) state.tl.kill();
    G.set(state.src, { autoAlpha: 1 });
    const src = srcOf(to); G.set(src, { autoAlpha: 0 });
    state = { dlg: to, src, tl: null, closing: false, simple: true };
    if (backPending) wantOpen = to; else history.replaceState({ idea: to.id }, '', '#' + to.id);
  }

  // Historial: abrir añade una entrada y cerrar vuelve atrás; nunca se retrocede de más
  let backPending = false, wantOpen = null;
  function pushIdea(dlg) {
    if (backPending) { wantOpen = dlg; return; }
    if (location.hash !== '#' + dlg.id) history.pushState({ idea: dlg.id }, '', '#' + dlg.id);
  }
  function requestClose() {
    if (!state) return;
    const id = state.dlg.id;
    closeIdea();
    if (backPending) { wantOpen = null; return; }
    if (history.state && history.state.idea === id) { backPending = true; history.back(); }
    else history.replaceState(null, '', location.pathname + location.search);
  }

  dialogs.forEach((dlg) => {
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); requestClose(); });
    dlg.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', requestClose));
    dlg.querySelectorAll('[data-switch]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault(); const to = document.getElementById(a.dataset.switch);
      if (to && to !== dlg) switchIdea(to);
    }));
  });
  document.querySelectorAll('[data-open]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault(); const d = document.getElementById(a.dataset.open); if (d) openIdea(d, true);
  }));
  addEventListener('popstate', () => {
    if (backPending) {
      backPending = false;
      if (wantOpen) { const d = wantOpen; wantOpen = null; if (state && state.dlg === d && !state.closing) pushIdea(d); }
      return;
    }
    const id = location.hash.slice(1), target = dialogs.find((d) => d.id === id);
    if (target) { if (!state || state.closing || state.dlg !== target) openIdea(target, false); }
    else if (state) closeIdea();
  });

  /* ================= Arranque ================= */
  const deep = dialogs.find((d) => '#' + d.id === location.hash);
  const wipeDelay = PageWipe.reveal();
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  let fontsOk = false; fontsReady.then(() => { fontsOk = true; });
  Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1200))]).then(() => {
    // Llegar directo a una categoría (p. ej. al volver de un proyecto): sin la entrada del mapa
    intro(!!deep, wipeDelay);
    if (deep) openIdea(deep, false, true);
    // Si la entrada arrancó sin la tipografía (espera máxima de 1,2 s), los textos se midieron con la fuente
    // de respaldo: al llegar la definitiva, y ya terminada la entrada, se vuelve a medir.
    if (!fontsOk) fontsReady.then(() => setTimeout(() => { fitFans(); measure(); updateWires(); }, 2400));
  });
})();
