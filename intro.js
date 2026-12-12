/* Portadas animadas: un motion graphic por proyecto.
   La pieza se separó en capas con Canva (fondo limpio + elementos; tools/Capas.cs las recorta). Sobre ellas se
   dibujan gráficos en las coordenadas de la imagen original (una capa SVG con su mismo tamaño), así todo escala
   igual en escritorio y en celular. Cada portada cuenta la idea de su proyecto y termina exactamente en la pieza
   original: al acabar, las capas se retiran y queda la imagen, sin costura.
   Oficio (HyperFrames · motion.md y motion-doctrine): llegadas con colas largas, causa y efecto en el mismo
   instante, una pausa antes del momento principal, títulos quietos al llegar y ninguna entrada repetida.
   Corre cuando la portada está a la vista (proyecto.js); con movimiento reducido no se monta. */
window.Intro = (() => {
  const G = window.gsap, NS = 'http://www.w3.org/2000/svg', B = 'assets/img/capas/';
  // Capas de cada portada, de atrás hacia adelante, y tamaño de la pieza original
  const L = {
    qubik: ['cubo-fantasma', 'logo', 'nombre', 'lema'],
    minecode: ['mine', 'code'],
    cocolution: ['letras', 'coco-1', 'coco-2', 'lema', 'punto-1', 'punto-2', 'punto-3'],
    nationals: ['patrocinadores', 'titulo', 'figura', 'iconos', 'banda'],
    jinetes: ['marca', 'titulo', 'lineas', 'info', 'fecha', 'cierre'],
    // Lusso: la portada del catálogo; sus capas son páginas reales del mismo catálogo (de la más profunda a la de encima)
    lusso: ['catalogo-07', 'catalogo-08', 'catalogo-13', 'catalogo-17', 'catalogo-18', 'catalogo-20', 'catalogo-22', 'catalogo-24', 'catalogo-30', 'catalogo-32', 'catalogo-35', 'catalogo-36'],
    luna: ['florero', 'logo', 'titulo', 'especial', 'copy'],
    rave: ['rayo-izq', 'rayo-der', 'botella', 'texto-izq', 'texto-der'],
  };
  const SIZE = { qubik: [1600, 902], minecode: [1600, 1200], cocolution: [1600, 1237], nationals: [1080, 1350], jinetes: [1414, 2000], lusso: [1080, 1920], luna: [1080, 1350], rave: [1600, 1089] };
  const blurIn = { autoAlpha: 1, filter: 'blur(0px)' };
  // Proyectos cuyas capas no salen de un recorte sino de piezas del propio proyecto
  const SRC = { lusso: { bg: 'assets/img/catalogo-01-1600.jpg', layer: (n) => `assets/img/${n}-800.jpg` } };

  // Herramientas de dibujo sobre la pieza, en px de la imagen original
  function kit(cam, W, H, frame) {
    const k = W / Math.max(1, frame.clientWidth); // unidades de imagen por px de pantalla: los trazos miden lo mismo en cualquier pantalla
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('class', 'mg');
    cam.append(svg);
    const s = (tag, a = {}, parent = svg) => { const e = document.createElementNS(NS, tag); Object.entries(a).forEach(([n, v]) => e.setAttribute(n, v)); parent.append(e); return e; };
    // Trazo que se dibuja (pathLength 1): grosor en px de pantalla
    const stroke = (d, w, color, parent = svg) => s('path', { d, fill: 'none', stroke: color, 'stroke-width': (w * k).toFixed(2), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, parent);
    const draw = (tl, el, d, t, ease = 'power2.inOut') => tl.to(el, { attr: { 'stroke-dashoffset': 0 }, duration: d, ease }, t);
    const pc = (v, t) => (v / t * 100).toFixed(3) + '%';
    const origin = (x, y) => `${pc(x, W)} ${pc(y, H)}`;
    // Un trozo de una capa (una línea de texto, una letra): copia recortada que se anima por su cuenta
    const slice = (img, [x0, y0, x1, y1]) => {
      const c = img.cloneNode(); c.style.visibility = '';
      c.style.clipPath = `inset(${pc(y0, H)} ${pc(W - x1, W)} ${pc(H - y1, H)} ${pc(x0, W)})`;
      c.style.transformOrigin = origin((x0 + x1) / 2, (y0 + y1) / 2);
      img.parentNode.insertBefore(c, img.nextSibling); img.style.visibility = 'hidden';
      return c;
    };
    const div = (cls, x, y) => { const e = document.createElement('span'); e.className = 'fx ' + cls; if (x != null) Object.assign(e.style, { left: pc(x, W), top: pc(y, H) }); cam.append(e); return e; };
    const label = (x, y, txt, size, fill, parent) => { const t = s('text', { x, y, fill, 'font-size': (size * k).toFixed(1), 'font-weight': 600, 'letter-spacing': (0.12 * size * k).toFixed(1) }, parent); t.style.fontFamily = 'var(--font)'; t.textContent = txt; return t; };
    return { svg, s, stroke, draw, pc, origin, slice, div, label, k, W, H };
  }

  // Un rayo: se enciende, parpadea y queda
  const strike = (tl, el, at) => tl.fromTo(el, { autoAlpha: 0 }, { keyframes: [{ autoAlpha: 1, duration: 0.04 }, { autoAlpha: 0.12, duration: 0.06 }, { autoAlpha: 1, duration: 0.07 }], ease: 'none' }, at);

  const S = {
    /* Qubik Timer · «dos manos sobre el cubo y un botón de inicio en su centro».
       La retícula isométrica de 30° del manual se traza; sobre ella el cubo se construye con nodos, como en el
       programa, y se rellena. Se pulsa el botón de inicio y corre un cronómetro; las manos golpean el cubo y lo
       detienen. El tiempo se convierte en el nombre de la marca. */
    qubik({ tl, q, K }) {
      const { s, stroke, draw, label, k } = K;
      const ghost = q('cubo-fantasma'), logo = q('logo'), name = q('nombre'), lema = q('lema');
      const C = [201, 428], acc = getComputedStyle(document.documentElement).getPropertyValue('--c-qubik').trim() || '#9be27a';
      G.set([ghost, name, lema], { autoAlpha: 0 });
      G.set(logo, { clipPath: 'circle(0% at 12.56% 47.45%)' });
      // Retícula: verticales y dos familias a ±30°, que se desvanece hacia los bordes
      const defs = s('defs'), gr = s('radialGradient', { id: 'qg', cx: C[0], cy: C[1], r: 360, gradientUnits: 'userSpaceOnUse' }, defs);
      s('stop', { offset: 0, 'stop-color': '#fff' }, gr); s('stop', { offset: 0.5, 'stop-color': '#fff', 'stop-opacity': 0.55 }, gr); s('stop', { offset: 1, 'stop-color': '#fff', 'stop-opacity': 0 }, gr);
      const mk = s('mask', { id: 'qm', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 1600, height: 902 }, defs);
      s('rect', { x: 0, y: 0, width: 1600, height: 902, fill: 'url(#qg)' }, mk);
      const grid = s('g', { mask: 'url(#qm)' }), t30 = Math.tan(Math.PI / 6), X0 = -170, X1 = 580;
      const lines = [];
      for (let n = -4; n <= 4; n++) lines.push([Math.abs(n), `M${C[0] + n * 110},${C[1] - 380} L${C[0] + n * 110},${C[1] + 380}`]);
      for (let m = -4; m <= 4; m++) {
        const y0 = C[1] + m * 125.5;
        lines.push([Math.abs(m), `M${X0},${y0 - t30 * (X0 - C[0])} L${X1},${y0 - t30 * (X1 - C[0])}`]);
        lines.push([Math.abs(m), `M${X0},${y0 + t30 * (X0 - C[0])} L${X1},${y0 + t30 * (X1 - C[0])}`]);
      }
      lines.forEach(([d0, d]) => draw(tl, stroke(d, 1, 'rgba(242,242,239,.2)', grid), 0.75, 0.05 + d0 * 0.07, 'power2.out'));
      // El cubo: aristas y nodos de ancla sobre la retícula
      const V = [[201, 303], [311, 366], [311, 491], [201, 554], [92, 491], [92, 366], [201, 428]], P = (i) => V[i].join(',');
      const edge = stroke(`M${P(0)} L${P(1)} L${P(2)} L${P(3)} L${P(4)} L${P(5)} Z M${P(5)} L${P(6)} L${P(1)} M${P(6)} L${P(3)}`, 1.6, '#f2f2ef');
      draw(tl, edge, 0.8, 0.45);
      const a = 7 * k, nodes = V.map(([x, y]) => s('rect', { x: x - a / 2, y: y - a / 2, width: a, height: a, fill: '#171717', stroke: '#f2f2ef', 'stroke-width': (1.3 * k).toFixed(2) }));
      G.set(nodes, { scale: 0, transformOrigin: '50% 50%' });
      tl.to(nodes, { scale: 1, duration: 0.3, ease: 'back.out(2.2)', stagger: 0.09 }, 0.5);
      // Relleno: el vector se pinta desde el centro del cubo
      tl.to(logo, { clipPath: 'circle(15% at 12.56% 47.45%)', duration: 0.55, ease: 'power2.inOut' }, 1.25)
        .set(logo, { clipPath: 'none' }, 1.82)
        .to([edge, ...nodes], { autoAlpha: 0, duration: 0.3 }, 1.55);
      // Botón de inicio: el cubo se hunde un poco y sale el pulso del botón
      const ring = s('circle', { cx: 201, cy: 362, r: 16, fill: 'none', stroke: '#f2f2ef', 'stroke-width': (2 * k).toFixed(2) });
      G.set(ring, { autoAlpha: 0 });
      tl.to(logo, { scale: 0.965, transformOrigin: '12.56% 47.45%', duration: 0.07, ease: 'power2.in' }, 1.98)
        .to(logo, { scale: 1, duration: 0.3, ease: 'power2.out' }, 2.05)
        .fromTo(ring, { autoAlpha: 1, attr: { r: 16 } }, { autoAlpha: 0, attr: { r: 90 }, duration: 0.55, ease: 'power2.out', immediateRender: false }, 2.05);
      // Cronómetro
      const tx = s('text', { x: 342, y: 477, fill: '#f2f2ef', 'font-size': 126, 'font-weight': 600, 'letter-spacing': -3 });
      tx.style.fontFamily = 'var(--font)'; tx.style.fontVariantNumeric = 'tabular-nums'; tx.textContent = '0.00';
      G.set(tx, { autoAlpha: 0 });
      const clock = { v: 0 };
      tl.set(tx, { autoAlpha: 1 }, 2.05)
        .to(clock, { v: 5.27, duration: 1.1, ease: 'none', onUpdate: () => { tx.textContent = clock.v.toFixed(2); } }, 2.05);
      // Las manos golpean el cubo: el tiempo se detiene en el mismo instante
      const T = 3.15;
      tl.to(logo, { scaleY: 0.9, scaleX: 1.05, transformOrigin: '12.56% 61.4%', duration: 0.08, ease: 'power2.out' }, T)
        .to(logo, { scaleY: 1, scaleX: 1, duration: 0.45, ease: 'back.out(2.2)' }, T + 0.08)
        .set(tx, { attr: { fill: acc } }, T)
        .fromTo(tx, { scale: 1.05, transformOrigin: '0% 50%' }, { scale: 1, duration: 0.3, ease: 'power3.out', immediateRender: false }, T);
      // El tiempo se vuelve el nombre
      tl.to(tx, { autoAlpha: 0, filter: 'blur(8px)', duration: 0.18 }, T + 0.45)
        .fromTo(name, { autoAlpha: 0, filter: 'blur(10px)' }, { ...blurIn, duration: 0.3, ease: 'power2.out' }, T + 0.5)
        .to(grid, { autoAlpha: 0, duration: 0.6 }, T + 0.35)
        .fromTo(ghost, { autoAlpha: 0, xPercent: 4 }, { autoAlpha: 1, xPercent: 0, duration: 1, ease: 'expo.out' }, T + 0.5)
        .fromTo(lema, { autoAlpha: 0, filter: 'blur(8px)' }, { ...blurIn, duration: 0.35 }, T + 0.75);
      return T + 1.55;
    },

    /* Mine Code · audífonos: «la "O" se convierte en un auricular».
       Suena música: un ecualizador ocupa la pieza. Las barras se recogen en un solo punto y forman el auricular
       de la «O». El auricular late y su sonido se expande en ondas que van descubriendo el lettering. */
    minecode({ tl, q, K }) {
      const { s, stroke, draw, k } = K;
      const mine = q('mine'), code = q('code'), c = '#80f6fb';
      const O = [756, 836], R = 168, dot = [688, 832];
      const wave = (r) => `circle(${r}% at ${(O[0] / 16).toFixed(2)}% ${(O[1] / 12).toFixed(2)}%)`;
      G.set([mine, code], { clipPath: wave(0) });
      // Ecualizador: alturas calculadas del tiempo (cada cuadro sale igual siempre)
      const N = 54, x0 = 150, x1 = 1450, bw = 12, g = s('g');
      const bars = Array.from({ length: N }, (_, i) => ({ x: x0 + (x1 - x0) * i / (N - 1), el: s('rect', { x: 0, y: 600, width: bw, height: 0, rx: bw / 2, fill: c }, g) }));
      const maxd = Math.max(O[0] - x0, x1 - O[0]), st = { t: 0 };
      const clamp = (v) => Math.min(1, Math.max(0, v)), smooth = (v) => v * v * (3 - 2 * v);
      const render = () => {
        const t = st.t;
        bars.forEach((b, i) => {
          const env = Math.sin(Math.PI * (i + 0.5) / N) ** 0.7;
          const amp = 0.22 + 0.78 * Math.abs(Math.sin(i * 0.55 + t * 9.3) * Math.cos(i * 0.23 - t * 6.1));
          const grow = clamp((t - Math.abs(i - N / 2) / N * 0.5) / 0.25);
          const ge = smooth(clamp((t - 0.95 - (1 - Math.abs(b.x - O[0]) / maxd) * 0.25) / 0.4)); // las de afuera se recogen primero
          const h = (300 * env * amp + 16) * grow * (1 - ge);
          const x = b.x + (O[0] - b.x) * ge, y = 600 + (O[1] - 600) * ge;
          b.el.setAttribute('x', (x - bw / 2).toFixed(1)); b.el.setAttribute('y', (y - h / 2).toFixed(1)); b.el.setAttribute('height', Math.max(0, h).toFixed(1));
          b.el.setAttribute('opacity', (1 - clamp((ge - 0.75) / 0.25)).toFixed(2));
        });
      };
      render();
      tl.to(st, { t: 1.7, duration: 1.7, ease: 'none', onUpdate: render }, 0);
      // El auricular: el anillo de la «O» se traza y aparece el botón
      const ring = stroke(`M${O[0] - R},${O[1]} a${R},${R} 0 1,0 ${2 * R},0 a${R},${R} 0 1,0 ${-2 * R},0`, 3, c);
      draw(tl, ring, 0.42, 1.4, 'power2.out');
      const bud = s('circle', { cx: dot[0], cy: dot[1], r: 22, fill: c });
      G.set(bud, { scale: 0, transformOrigin: '50% 50%' });
      tl.to(bud, { scale: 1, duration: 0.3, ease: 'back.out(2.5)' }, 1.62)
        // late una vez (pausa antes del sonido)
        .to(ring, { scale: 1.07, transformOrigin: '50% 50%', duration: 0.09, ease: 'power2.out' }, 2.02)
        .to(ring, { scale: 1, duration: 0.3, ease: 'power2.out' }, 2.11);
      // El sonido sale en ondas y descubre las letras
      const T = 2.05;
      [0, 0.16, 0.32].forEach((d) => {
        const w = s('circle', { cx: O[0], cy: O[1], r: R, fill: 'none', stroke: c, 'stroke-width': (5 * k).toFixed(2) });
        G.set(w, { autoAlpha: 0 });
        tl.fromTo(w, { autoAlpha: 0.9, attr: { r: R, 'stroke-width': 5 * k } }, { autoAlpha: 0, attr: { r: R * 6.5, 'stroke-width': 1 * k }, duration: 1.15, ease: 'power1.in', immediateRender: false }, T + d);
      });
      tl.to([code, mine], { clipPath: wave(80), duration: 1.1, ease: 'power1.in' }, T)
        .set([code, mine], { clipPath: 'none' }, T + 1.12)
        .to([ring, bud], { autoAlpha: 0, duration: 0.25 }, T + 0.2);
      return T + 1.25;
    },

    /* Cocolution · «el coco partido reemplaza las "O"».
       Cae un coco entero y se agrieta. Al partirse, cada mitad vuela a su «O» y de ellas salen las demás letras.
       El cuentagotas toma los colores del coco (cáscara, pulpa, blanco) y deja la paleta. */
    cocolution({ tl, q, K }) {
      const { s, stroke, draw, slice } = K;
      const brown = '#3b1f0e', cream = '#f6f1dc';
      const c1 = q('coco-1'), c2 = q('coco-2'), lema = q('lema'), dots = ['punto-1', 'punto-2', 'punto-3'].map(q);
      const boxes = [[212, 448, 306, 578], [460, 448, 554, 578], [708, 448, 790, 578], [814, 448, 910, 578], [934, 448, 1022, 578], [1048, 448, 1088, 578], [1114, 448, 1232, 578], [1260, 448, 1362, 578]];
      const letters = boxes.map((b) => slice(q('letras'), b));
      G.set([c1, c2, lema, ...dots, ...letters], { autoAlpha: 0 });
      G.set(c1, { transformOrigin: '24.06% 41.4%' }); G.set(c2, { transformOrigin: '39.31% 41.3%' });
      // El coco entero cae y rebota
      const M = [507, 512], coco = s('g');
      s('circle', { cx: M[0], cy: M[1], r: 74, fill: brown }, coco);
      [[-44, -26, 30, -14], [-10, -48, 36, -6], [8, 14, 34, -16]].forEach(([x, y, dx, dy]) => s('path', { d: `M${M[0] + x},${M[1] + y} q${dx / 2},${dy - 10} ${dx},${dy}`, fill: 'none', stroke: '#5c3520', 'stroke-width': 6, 'stroke-linecap': 'round' }, coco));
      G.set(coco, { y: -640, svgOrigin: `${M[0]} ${M[1] + 74}` });
      tl.to(coco, { y: 0, duration: 0.55, ease: 'power3.in' }, 0.15)
        .to(coco, { scaleY: 0.8, scaleX: 1.14, duration: 0.08, ease: 'power2.out' }, 0.7)
        .to(coco, { scaleY: 1, scaleX: 1, duration: 0.38, ease: 'back.out(2)' }, 0.78);
      // Se agrieta (pausa) y se parte
      const crack = stroke(`M${M[0] + 4},${M[1] - 74} l-12,24 l15,15 l-13,21 l13,17 l-11,22 l9,18 l-5,31`, 3, cream);
      draw(tl, crack, 0.2, 1.1, 'power2.in');
      const T = 1.38;
      tl.set([coco, crack], { autoAlpha: 0 }, T)
        .fromTo(c1, { autoAlpha: 1, xPercent: 7.625, rotation: 50, scale: 0.92 }, { xPercent: 0, rotation: 0, scale: 1, duration: 0.62, ease: 'power3.out', immediateRender: false }, T)
        .fromTo(c2, { autoAlpha: 1, xPercent: -7.625, rotation: -50, scale: 0.92 }, { xPercent: 0, rotation: 0, scale: 1, duration: 0.62, ease: 'power3.out', immediateRender: false }, T);
      // Esquirlas de la cáscara
      [[-1, -0.6], [-0.7, 0.8], [0.2, -1], [0.9, -0.5], [0.8, 0.9]].forEach(([dx, dy], i) => {
        const p = s('circle', { cx: M[0], cy: M[1], r: 7 + (i % 2) * 3, fill: i % 2 ? brown : cream });
        G.set(p, { autoAlpha: 0 });
        tl.fromTo(p, { autoAlpha: 1, x: 0, y: 0 }, { autoAlpha: 0, x: dx * 170, y: dy * 130, duration: 0.55, ease: 'power2.out', immediateRender: false }, T);
      });
      // Las letras salen de las mitades del coco hacia su lugar
      const src = [385, 385, 629, 629, 629, 629, 629, 629], delay = [0.1, 0, 0.06, 0.12, 0.17, 0.21, 0.25, 0.29];
      letters.forEach((el, i) => {
        const cx = (boxes[i][0] + boxes[i][2]) / 2;
        tl.fromTo(el, { autoAlpha: 0, xPercent: (src[i] - cx) / 16, scale: 0.3 }, { autoAlpha: 1, xPercent: 0, scale: 1, duration: 0.62, ease: 'power3.out' }, T + 0.22 + delay[i]);
      });
      // Cuentagotas: toma cada color del coco y lo deja en la paleta
      const pick = [[350, 478, 685], [398, 528, 786], [640, 500, 884]], drops = [];
      pick.forEach(([sx, sy, dx], i) => {
        const loupe = s('circle', { cx: sx, cy: sy, r: 16, fill: 'none', stroke: brown, 'stroke-width': 3 });
        const ln = stroke(`M${sx},${sy + 16} C${sx},${sy + 170} ${dx},${770 - 150} ${dx},${770}`, 1.4, brown);
        G.set(loupe, { scale: 0, transformOrigin: '50% 50%' });
        const t0 = 2.35 + i * 0.12;
        tl.to(loupe, { scale: 1, duration: 0.25, ease: 'back.out(2.5)' }, t0);
        draw(tl, ln, 0.42, t0 + 0.12, 'power2.inOut');
        tl.fromTo(dots[i], { autoAlpha: 0, scale: 0.4, transformOrigin: `${(dx / 16).toFixed(2)}% 66%` }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' }, t0 + 0.5);
        drops.push(loupe, ln);
      });
      tl.to(drops, { autoAlpha: 0, duration: 0.35 }, 3.25)
        .fromTo(lema, { autoAlpha: 0, clipPath: 'inset(0% 50% 0% 50%)' }, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55, ease: 'power3.out' }, 3.1);
      return 3.75;
    },

    /* Colombian Nationals · «la figura del Reto Cafetero se construyó con piezas de cubo Rubik».
       Sobre el afiche aparece una cara de cubo revuelta, con los tonos del café. Gira cuatro capas, como en un
       intento, y al resolverse cada pieza se voltea: debajo estaba la figura. */
    nationals({ tl, q, cam, K }) {
      const { s, slice, k } = K;
      const banda = q('banda'), spons = q('patrocinadores'), icons = q('iconos');
      const rows = [[212, 180, 866, 271], [212, 271, 866, 348], [212, 348, 866, 470]].map((b) => slice(q('titulo'), b));
      G.set([spons, ...rows], { autoAlpha: 0 }); G.set(banda, { yPercent: 18 });
      tl.to(banda, { yPercent: 0, duration: 0.7, ease: 'power3.out' }, 0.1)
        .fromTo(spons, { autoAlpha: 0, yPercent: -4 }, { autoAlpha: 1, yPercent: 0, duration: 0.6, ease: 'power3.out' }, 0.25);
      // El título cae como un sello, línea por línea; «PEREIRA» sacude la pieza
      rows.forEach((r, i) => tl.fromTo(r, { autoAlpha: 0, scale: 1.35 }, { autoAlpha: 1, scale: 1, duration: 0.26, ease: 'power3.in' }, 0.4 + i * 0.14));
      tl.to(cam, { keyframes: [{ y: 6, duration: 0.05 }, { y: -3, duration: 0.06 }, { y: 0, duration: 0.12 }], ease: 'none' }, 0.94);
      // Cara del cubo: fondo oscuro y piezas de color, recortadas por la cara redondeada
      const N = 7, CS = 62, X0 = 322, Y0 = 470, PAD = 4, SZ = CS - PAD * 2, F = N * CS;
      const defs = s('defs'), cp = s('clipPath', { id: 'nf' }, defs);
      s('rect', { x: X0, y: Y0, width: F, height: F, rx: 22 }, cp);
      const face = s('g', { 'clip-path': 'url(#nf)' });
      const back = [], st = [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) back.push(s('rect', { x: X0 + c * CS, y: Y0 + r * CS, width: CS, height: CS, fill: '#241106' }, face));
      const pal = ['#f2dcae', '#d9a05c', '#a35a24', '#6a3312', '#e9be78', '#c07a3c'];
      let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      let grid = Array.from({ length: N * N }, () => pal[Math.floor(rnd() * pal.length)]);
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) st.push(s('rect', { x: X0 + c * CS + PAD, y: Y0 + r * CS + PAD, width: SZ, height: SZ, rx: 9, fill: grid[r * N + c] }, face));
      G.set([...back, ...st], { autoAlpha: 0 }); G.set(st, { scale: 0.3, transformOrigin: '50% 50%' }); G.set(back, { transformOrigin: '50% 50%' });
      const fig = q('figura'); G.set(fig, { autoAlpha: 0 });
      tl.set(fig, { autoAlpha: 1 }, 1.3)
        .to(back, { autoAlpha: 1, duration: 0.25, stagger: { each: 0.006, from: 'center', grid: [N, N] } }, 0.95)
        .to(st, { autoAlpha: 1, scale: 1, duration: 0.34, ease: 'back.out(1.8)', stagger: { each: 0.012, from: 'center', grid: [N, N] } }, 1.0);
      // Cuatro giros de capa. La pieza que sale por un lado entra por el otro (una copia), como en el cubo.
      const turns = [['row', 2, 1], ['col', 4, 1], ['row', 5, -1], ['col', 1, -1]];
      turns.forEach(([type, idx, dir], m) => {
        const t = 1.5 + m * 0.36, row = type === 'row', prop = row ? 'x' : 'y';
        const ids = Array.from({ length: N }, (_, j) => (row ? idx * N + j : j * N + idx));
        const out = ids[dir > 0 ? N - 1 : 0], tmp = st[out].cloneNode();
        tmp.setAttribute('fill', grid[out]); tmp.setAttribute(row ? 'x' : 'y', (row ? X0 : Y0) + (dir > 0 ? -1 : N) * CS + PAD);
        face.append(tmp); G.set(tmp, { autoAlpha: 0 });
        const next = grid.slice(); ids.forEach((id, j) => { next[ids[(j + dir + N) % N]] = grid[id]; });
        tl.set(tmp, { autoAlpha: 1 }, t)
          .fromTo([...ids.map((i) => st[i]), tmp], { [prop]: 0 }, { [prop]: CS * dir, duration: 0.3, ease: 'power3.inOut' }, t)
          .add(() => { next.forEach((f, i) => st[i].setAttribute('fill', f)); G.set(ids.map((i) => st[i]), { [prop]: 0 }); tmp.remove(); }, t + 0.3);
        grid = next;
      });
      // Pausa y se resuelve: cada pieza se voltea y deja ver la figura
      const T = 3.0, flip = { each: 0.03, from: 'start', grid: [N, N] };
      tl.to(st, { scaleX: 0, duration: 0.2, ease: 'power2.in', stagger: flip }, T)
        .to(back, { scaleX: 0, duration: 0.2, ease: 'power2.in', stagger: flip }, T + 0.03);
      icons.classList.add('brush');
      tl.fromTo(icons, { '--m': '14%' }, { '--m': '90%', duration: 0.6, ease: 'steps(12)', onComplete: () => icons.classList.remove('brush') }, T + 0.35);
      return T + 1.0;
    },

    /* Jinetes · lanzamiento nocturno, «Domina cualquier terreno».
       Oscuridad total, cerca del faro. El faro se enciende, la cámara retrocede y su luz descubre las montañas.
       Pasan las estelas rojas de la velocidad y el afiche llega a su paso. */
    jinetes({ tl, q, cam, bg, K }) {
      const { slice, div } = K;
      const marca = q('marca'), info = q('info'), fecha = q('fecha'), cierre = q('cierre'), lineas = q('lineas');
      const rows = [[240, 300, 1200, 362], [240, 392, 1200, 500], [240, 508, 1200, 642]].map((b) => slice(q('titulo'), b));
      G.set([marca, info, fecha, cierre, ...rows], { autoAlpha: 0 }); G.set(lineas, { scaleX: 0, transformOrigin: '49.5% 50%' });
      G.set(cam, { scale: 2.6, transformOrigin: '96% 29%' }); G.set(bg, { filter: 'brightness(0.06)' });
      const glow = div('glow', 1357, 580), flare = div('flare', 1357, 580);
      tl.fromTo(glow, { autoAlpha: 0 }, { keyframes: [{ autoAlpha: 1, duration: 0.05 }, { autoAlpha: 0.15, duration: 0.07 }, { autoAlpha: 1, duration: 0.08 }], ease: 'none' }, 0.35)
        .fromTo(flare, { autoAlpha: 0, scaleX: 0.1 }, { autoAlpha: 1, scaleX: 1, duration: 0.4, ease: 'expo.out' }, 0.5)
        // La cámara retrocede mientras la luz llega al paisaje
        .to(cam, { scale: 1, duration: 1.35, ease: 'power3.inOut' }, 0.8)
        .to(bg, { filter: 'brightness(1)', duration: 1.4, ease: 'power2.inOut' }, 0.8);
      // Estelas de velocidad
      [36, 44, 53, 61, 70, 78].forEach((y, i) => {
        const e = div('streak'); e.style.top = y + '%';
        tl.fromTo(e, { autoAlpha: 1, xPercent: 240 }, { xPercent: -260, duration: 0.42, ease: 'power2.in', immediateRender: false }, 1.55 + i * 0.05);
      });
      tl.fromTo(marca, { autoAlpha: 0, filter: 'blur(8px)' }, { ...blurIn, duration: 0.4 }, 1.8);
      rows.forEach((r, i) => tl.fromTo(r, { autoAlpha: 0, xPercent: 7, filter: 'blur(12px)' }, { ...blurIn, xPercent: 0, duration: 0.6, ease: 'expo.out' }, 1.9 + i * 0.09));
      tl.to(lineas, { scaleX: 1, duration: 0.55, ease: 'power3.out' }, 2.2);
      [info, fecha, cierre].forEach((el, i) => tl.fromTo(el, { autoAlpha: 0, filter: 'blur(8px)' }, { ...blurIn, duration: 0.4 }, 2.35 + i * 0.12));
      tl.to([glow, flare], { autoAlpha: 0, duration: 0.8 }, 2.4);
      return 3.25;
    },

    /* Zulher / Lusso · «toda la línea de productos, en el celular del cliente».
       El catálogo se recorre como en el teléfono: las páginas de producto pasan con el dedo, rápido al principio
       y cada vez más despacio, hasta llegar a la portada, que está en penumbra. Pausa. Se encienden las dos
       lámparas, la habitación se ilumina y una luz recorre el título dorado. */
    lusso({ tl, q, cam, bg, K }) {
      const { div, pc, W, H } = K;
      const pages = L.lusso.map(q).reverse(); // la de encima primero
      G.set(bg, { filter: 'brightness(0.42) saturate(0.8)' });
      // Recorrido: intervalos que se acortan y luego se alargan (el gesto acelera y frena)
      const n = pages.length;
      let t = 0.15;
      pages.forEach((p, i) => {
        const u = i / (n - 1), gap = 0.07 + 0.2 * Math.pow(Math.abs(u - 0.35) / 0.65, 2) + (i === n - 1 ? 0.12 : 0);
        tl.to(p, { yPercent: -100, duration: 0.3 + 0.25 * Math.max(0, u - 0.6), ease: 'power3.inOut' }, t);
        t += gap;
      });
      // Llega a la portada en penumbra; una pausa antes de encender
      const T = t + 0.45;
      const lamps = [[81, 482], [1002, 482]].map(([x, y]) => div('lamp', x, y));
      lamps.forEach((l, i) => tl.fromTo(l, { autoAlpha: 0 }, { keyframes: [{ autoAlpha: 1, duration: 0.05 }, { autoAlpha: 0.2, duration: 0.07 }, { autoAlpha: 1, duration: 0.09 }], ease: 'none' }, T + i * 0.12));
      tl.to(bg, { filter: 'brightness(1) saturate(1)', duration: 0.75, ease: 'power2.out' }, T + 0.12)
        .to(cam, { scale: 1.035, transformOrigin: '50% 40%', duration: 0.12, ease: 'power2.out' }, T + 0.12)
        .to(cam, { scale: 1, duration: 0.9, ease: 'power3.out' }, T + 0.24);
      // Una luz recorre el título dorado (copia recortada del título, más clara, enmascarada por una banda)
      const ti = bg.cloneNode(); ti.classList.add('shine');
      const [x0, y0, x1, y1] = [120, 140, 960, 390];
      ti.style.clipPath = `inset(${pc(y0, H)} ${pc(W - x1, W)} ${pc(H - y1, H)} ${pc(x0, W)})`;
      cam.append(ti);
      G.set(ti, { autoAlpha: 0, '--m': '4%' });
      tl.set(ti, { autoAlpha: 1 }, T + 0.5)
        .to(ti, { '--m': '98%', duration: 0.85, ease: 'power2.inOut' }, T + 0.5)
        .to(ti, { autoAlpha: 0, duration: 0.2 }, T + 1.3)
        .to(lamps, { autoAlpha: 0, duration: 0.5 }, T + 1.1);
      return T + 1.5;
    },

    /* Luna Gelato · la luna se vuelve el helado.
       Es de noche y hay estrellas. Una luna lila baja del cielo, se detiene sobre el vaso (pausa) y cae dentro:
       es la bola de gelato. Desde el vaso amanece y el día se abre en círculo. Las estrellas vuelan hasta el
       logo y forman su destello. La lavanda crece, la frase se lee línea por línea y «algo especial» se escribe
       a mano con la punta de la pluma. */
    luna({ tl, q, K }) {
      const { s, slice, k } = K;
      const logo = q('logo'), flor = q('florero'), esp = q('especial'), copy = q('copy');
      const rows = [[70, 320, 700, 460], [70, 460, 700, 560], [70, 560, 700, 650]].map((b) => slice(q('titulo'), b));
      G.set([logo, copy, ...rows], { autoAlpha: 0 }); G.set(flor, { clipPath: 'inset(100% 0% 0% 0%)' });
      const NAVY = '#1a2150', SC = [765, 702], SR = 128; // centro y radio de la bola de gelato en la foto
      const defs = s('defs');
      // La noche: un velo azul oscuro con un agujero que se abre desde el vaso (el amanecer)
      const mk = s('mask', { id: 'ln', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 1080, height: 1350 }, defs);
      s('rect', { x: 0, y: 0, width: 1080, height: 1350, fill: '#fff' }, mk);
      const hole = s('circle', { cx: SC[0], cy: SC[1], r: 0, fill: '#000' }, mk);
      const night = s('rect', { x: 0, y: 0, width: 1080, height: 1350, fill: NAVY, 'fill-opacity': 0.84, mask: 'url(#ln)' }); // deja ver el vaso en penumbra
      // La luna: un disco lila con su luz y una sombra de fase que se corre hasta dejarla llena
      const gr = s('radialGradient', { id: 'lg', cx: '38%', cy: '34%', r: '70%' }, defs);
      s('stop', { offset: 0, 'stop-color': '#d8c9f7' }, gr); s('stop', { offset: 0.6, 'stop-color': '#a88be0' }, gr); s('stop', { offset: 1, 'stop-color': '#7d5fc4' }, gr);
      const blur = s('filter', { id: 'lb', x: '-60%', y: '-60%', width: '220%', height: '220%' }, defs);
      s('feGaussianBlur', { stdDeviation: 34 }, blur);
      const clip = s('clipPath', { id: 'lc' }, defs);
      s('circle', { cx: 0, cy: 0, r: SR }, clip);
      const moon = s('g');
      const glow = s('circle', { cx: 0, cy: 0, r: SR * 1.25, fill: '#b49cf0', opacity: 0.55, filter: 'url(#lb)' }, moon);
      const disc = s('g', { 'clip-path': 'url(#lc)' }, moon);
      s('circle', { cx: 0, cy: 0, r: SR, fill: 'url(#lg)' }, disc);
      [[-40, -30, 18], [30, 20, 26], [-10, 50, 12], [48, -42, 10]].forEach(([x, y, r]) => s('circle', { cx: x, cy: y, r, fill: '#8f72cf', opacity: 0.45 }, disc)); // cráteres
      const shade = s('circle', { cx: -70, cy: -30, r: SR * 1.02, fill: NAVY, opacity: 0.92 }, disc);
      const pos = { x: 880, y: 230, s: 0.72 };
      const place = () => moon.setAttribute('transform', `translate(${pos.x.toFixed(1)},${pos.y.toFixed(1)}) scale(${pos.s.toFixed(3)})`);
      place();
      G.set(moon, { autoAlpha: 0 });
      // Estrellas de cuatro puntas, en el cielo
      const star = (x, y, r) => s('path', { d: `M${x},${y - r} Q${x},${y} ${x + r},${y} Q${x},${y} ${x},${y + r} Q${x},${y} ${x - r},${y} Q${x},${y} ${x},${y - r}Z`, fill: '#d9ccff' });
      let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const stars = Array.from({ length: 16 }, () => { const x = 60 + rnd() * 960, y = 40 + rnd() * 560, r = 7 + rnd() * 9; const el = star(x, y, r); el.dataset.x = x; el.dataset.y = y; return el; });
      stars.forEach((el) => G.set(el, { autoAlpha: 0, scale: 0.4, svgOrigin: `${el.dataset.x} ${el.dataset.y}` }));
      tl.to(stars, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power2.out', stagger: { each: 0.035, from: 'random' } }, 0.05)
        .to(stars, { keyframes: [{ scale: 0.55, duration: 0.25 }, { scale: 1, duration: 0.3 }], ease: 'sine.inOut', stagger: { each: 0.07, from: 'random' } }, 0.5);
      // La luna aparece y se llena mientras baja; se detiene sobre el vaso
      tl.to(moon, { autoAlpha: 1, duration: 0.4 }, 0.15)
        .to(shade, { attr: { cx: -SR * 2.3, cy: -60 }, duration: 1.1, ease: 'power2.inOut' }, 0.2)
        .to(pos, { x: SC[0], duration: 1.05, ease: 'power1.inOut', onUpdate: place }, 0.45)
        .to(pos, { y: SC[1] - 210, s: 1, duration: 1.05, ease: 'power2.inOut', onUpdate: place }, 0.45);
      // Pausa sobre el vaso. Cae dentro y se asienta: es la bola de helado
      const T = 1.85;
      tl.to(pos, { y: SC[1], duration: 0.26, ease: 'power3.in', onUpdate: place }, T - 0.26)
        .to(disc, { scaleY: 0.9, scaleX: 1.05, svgOrigin: `0 ${SR}`, duration: 0.08, ease: 'power2.out' }, T)
        .to(disc, { scaleY: 1, scaleX: 1, duration: 0.4, ease: 'back.out(2)' }, T + 0.08)
        // Amanece desde el vaso: el día se abre en círculo y la luna se funde con la foto
        .to(hole, { attr: { r: 1750 }, duration: 1.4, ease: 'power3.in' }, T)
        .to(glow, { attr: { r: SR * 2.2 }, opacity: 0, duration: 0.7, ease: 'power2.out' }, T)
        .to(disc, { autoAlpha: 0, duration: 0.45, ease: 'power1.in' }, T + 0.3);
      // Las estrellas vuelan al logo y forman su destello
      const LX = 262, LY = 50;
      stars.forEach((el, i) => {
        const dx = LX - el.dataset.x, dy = LY - el.dataset.y;
        tl.to(el, { x: dx, y: dy, scale: 0.35, duration: 0.6, ease: 'power3.in' }, T + 0.25 + i * 0.025)
          .to(el, { autoAlpha: 0, duration: 0.1 }, T + 0.75 + i * 0.025);
      });
      const L = T + 0.25 + 15 * 0.025 + 0.6, burst = star(LX, LY, 34);
      G.set(burst, { scale: 0, svgOrigin: `${LX} ${LY}` }); burst.setAttribute('fill', '#fff');
      tl.fromTo(logo, { autoAlpha: 0, filter: 'blur(8px)' }, { ...blurIn, duration: 0.35 }, L - 0.05)
        .to(burst, { scale: 1.3, rotation: 45, duration: 0.25, ease: 'power2.out' }, L)
        .to(burst, { scale: 0, rotation: 90, duration: 0.35, ease: 'power2.in' }, L + 0.25)
        // La lavanda crece desde abajo
        .to(flor, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power2.out' }, T + 0.4);
      // La frase, línea por línea
      rows.forEach((el, i) => tl.fromTo(el, { autoAlpha: 0, y: 14, filter: 'blur(8px)' }, { ...blurIn, y: 0, duration: 0.4, ease: 'power3.out' }, L + 0.1 + i * 0.16));
      // «algo especial»: se escribe de izquierda a derecha; la punta de la pluma va delante
      esp.classList.add('brush');
      const nib = s('circle', { r: 4.5 * k, fill: '#ee8fb1' }), w = { m: 6 };
      G.set(nib, { autoAlpha: 0 });
      const put = () => { const x = 1080 * w.m / 100 - 8; nib.setAttribute('cx', x.toFixed(1)); nib.setAttribute('cy', (708 + 32 * Math.sin(x / 26)).toFixed(1)); esp.style.setProperty('--m', w.m + '%'); };
      put();
      const W = L + 0.5;
      tl.set(nib, { autoAlpha: 1 }, W)
        .to(w, { m: 46, duration: 1, ease: 'power1.inOut', onUpdate: put, onComplete: () => esp.classList.remove('brush') }, W)
        .to(nib, { autoAlpha: 0, duration: 0.2 }, W + 1)
        .fromTo(copy, { autoAlpha: 0, filter: 'blur(8px)' }, { ...blurIn, duration: 0.4 }, W + 0.9)
        .set(night, { autoAlpha: 0 }, T + 1.4);
      return W + 1.25;
    },

    /* Rave Energy · «una explosión de energía», una valla que se lee en segundos.
       Todo está oscuro y la botella se carga de energía. Pausa. Estalla: caen los rayos, la onda sacude la
       valla, la botella se enciende y el mensaje golpea línea por línea. */
    rave({ tl, q, cam, bg, K }) {
      const { s, slice, div, k } = K;
      const ri = q('rayo-izq'), rd = q('rayo-der'), bot = q('botella');
      const left = [[74, 310, 580, 402], [74, 402, 580, 498], [72, 496, 331, 670], [331, 496, 560, 670]].map((b) => slice(q('texto-izq'), b));
      const right = [[1046, 346, 1514, 452], [1052, 454, 1438, 568], [1054, 570, 1514, 664]].map((b) => slice(q('texto-der'), b));
      G.set([ri, rd, ...left, ...right], { autoAlpha: 0 }); G.set(bot, { filter: 'brightness(0.12)' }); G.set(bg, { filter: 'brightness(0.35)' });
      const charge = div('charge', 810, 560), flash = div('flash');
      tl.fromTo(charge, { autoAlpha: 0, scale: 0.15 }, { autoAlpha: 0.9, scale: 1, duration: 0.95, ease: 'power2.in' }, 0.15)
        .to(bot, { filter: 'brightness(0.5)', duration: 0.95, ease: 'power2.in' }, 0.15);
      // Pausa: la carga se sostiene un instante. Luego estalla.
      const T = 1.38;
      strike(tl, ri, T); strike(tl, rd, T + 0.07);
      const shock = s('circle', { cx: 810, cy: 560, r: 60, fill: 'none', stroke: '#86ff6e', 'stroke-width': (10 * k).toFixed(2) });
      G.set(shock, { autoAlpha: 0 });
      tl.fromTo(flash, { autoAlpha: 0.6 }, { autoAlpha: 0, duration: 0.4, ease: 'power2.out', immediateRender: false }, T)
        .fromTo(shock, { autoAlpha: 0.95, attr: { r: 60 } }, { autoAlpha: 0, attr: { r: 1150, 'stroke-width': 1 * k }, duration: 0.75, ease: 'power2.out', immediateRender: false }, T)
        .fromTo(bot, { filter: 'brightness(1.9)', scale: 1.1, transformOrigin: '50.6% 51%' }, { filter: 'brightness(1)', scale: 1, duration: 0.65, ease: 'power3.out', immediateRender: false }, T)
        .to(bg, { filter: 'brightness(1)', duration: 0.5, ease: 'power2.out' }, T)
        .to(charge, { scale: 1.7, autoAlpha: 0, duration: 0.5, ease: 'power2.out' }, T)
        .to(cam, { keyframes: [{ xPercent: -1.1, duration: 0.04 }, { xPercent: 0.8, duration: 0.05 }, { xPercent: -0.45, duration: 0.05 }, { xPercent: 0.2, duration: 0.06 }, { xPercent: 0, duration: 0.08 }], ease: 'none' }, T);
      // El mensaje golpea
      const slam = (el, t) => tl.fromTo(el, { autoAlpha: 0, scale: 1.7, filter: 'blur(14px)' }, { ...blurIn, scale: 1, duration: 0.3, ease: 'power4.out' }, t);
      left.forEach((el, i) => slam(el, T + 0.28 + i * 0.09));
      right.forEach((el, i) => slam(el, T + 0.72 + i * 0.09));
      tl.to(cam, { keyframes: [{ yPercent: 0.5, duration: 0.04 }, { yPercent: 0, duration: 0.12 }], ease: 'none' }, T + 0.28 + 2 * 0.09 + 0.28)
        .to(cam, { keyframes: [{ yPercent: 0.5, duration: 0.04 }, { yPercent: 0, duration: 0.12 }], ease: 'none' }, T + 0.72 + 2 * 0.09 + 0.28);
      // Un último destello del rayo
      tl.to(rd, { keyframes: [{ autoAlpha: 0.25, duration: 0.05 }, { autoAlpha: 1, duration: 0.07 }], ease: 'none' }, T + 1.35);
      return T + 1.6;
    },
  };

  // Monta las capas sobre la imagen original (que sigue debajo: es la que abre el visor y la que queda al final).
  // Devuelve null si el proyecto no tiene capas.
  function mount(key, frame) {
    if (!G || !L[key] || !S[key] || !frame) return null;
    const [W, H] = SIZE[key];
    const lay = document.createElement('span'), cam = document.createElement('span');
    lay.className = 'lay'; lay.setAttribute('aria-hidden', 'true'); cam.className = 'cam'; lay.append(cam);
    const mk = (src) => { const i = new Image(); i.alt = ''; i.decoding = 'async'; i.src = src; cam.append(i); return i; };
    const src = SRC[key];
    const bg = mk(src ? src.bg : `${B}${key}/fondo.jpg`);
    const map = {}; L[key].forEach((n) => { map[n] = mk(src ? src.layer(n) : `${B}${key}/${n}.png`); });
    frame.append(lay);
    const imgs = [...cam.querySelectorAll('img')];
    // Lista cuando todas las capas se pueden pintar (si alguna falla, se queda la imagen original)
    const ready = Promise.all(imgs.map((i) => i.decode())).then(() => true, () => false);
    return {
      ready, lay,
      // Arma la animación detenida en su primer cuadro; proyecto.js la reproduce cuando la portada se ve
      timeline() {
        const tl = G.timeline({ paused: true });
        const K = kit(cam, W, H, frame);
        const dur = S[key]({ tl, q: (n) => map[n], cam, bg, lay, K });
        lay.classList.add('on');
        tl.add(() => lay.remove(), dur + 0.1);
        return tl;
      },
      drop() { lay.remove(); },
    };
  }
  return { mount, has: (k) => !!L[k] };
})();
