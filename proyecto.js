// Página de proyecto: una sola plantilla; cada proyecto elige sus secciones.
// Textos tomados de los casos aprobados (PDF). Las piezas se muestran siempre completas.
(() => {
  const root = document.documentElement;
  const G = window.gsap;
  const { ideas: IDEAS, projects: P } = window.PORTAFOLIO;
  const IMG = 'assets/img/';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const key = new URLSearchParams(location.search).get('p');
  const p = P[key];
  const idea = IDEAS.find((i) => i.projects.includes(key));
  const main = document.getElementById('caso');
  const back = document.querySelector('[data-back]');
  // Texto del botón (con su copia para el giro) y el cable que conecta con su nodo
  const lbl = (t) => `<span class="t"><span>${t}</span><span aria-hidden="true">${t}</span></span><svg class="wire" viewBox="0 0 34 12" aria-hidden="true"><path d="M1 6h26"/><circle cx="29.5" cy="6" r="3.5"/></svg>`;
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>';
  const WA = 'https://wa.me/573242951074?text=Hola%20Jos%C3%A9%20Pablo%2C%20vi%20tu%20portafolio%20y%20quiero%20hablar%20de%20un%20proyecto.';
  const MAIL = 'mailto:josepabloarevalo2819@gmail.com?subject=Proyecto%20de%20dise%C3%B1o';

  const CLOSERS = window.PORTAFOLIO.closers;

  /* Secciones disponibles:
     text  · { label, text }                         párrafo grande
     reel  · { title, text, items }                  fila horizontal que avanza con el scroll
     grid  · { title, text, items, cols, stagger }   cuadrícula de piezas completas
     wide  · { title, text, items }                  piezas horizontales a todo el ancho
     notes · { items: [[título, texto]] }            tres notas de diseño */
  const CASES = window.PORTAFOLIO.cases; // textos de cada caso: data.js (los comparte el PDF)
  const c = CASES[key];

  if (p) {
    document.title = `${p.name} · José Pablo Arévalo`;
    root.style.setProperty('--pbg', `var(${p.bg})`);
    root.style.setProperty('--accent', `var(${p.c})`); root.style.setProperty('--fill', `var(${p.c})`); root.style.setProperty('--on-fill', 'var(--ink)');
    if (p.light) document.body.classList.add('light');
    const md = document.querySelector('meta[name="description"]'); if (md && c) md.content = `${p.name}: ${c.lead}`;
  }
  if (idea) back.href = `index.html#${idea.id}`;

  // Cada imagen lleva su ancho y alto reales: el navegador reserva el espacio antes de que cargue.
  // srcset deja que el celular baje la versión de 800 px y la pantalla grande la de 1600.
  const pic = (f, alt, sizes, lazy = true) => {
    const [w, h] = (window.MEDIDAS || {})[f] || [1600, 1600];
    return `<img src="${IMG}${f}-1600.jpg" srcset="${IMG}${f}-800.jpg 800w, ${IMG}${f}-1600.jpg 1600w" sizes="${sizes}" width="${w}" height="${h}" style="--r: ${(w / h).toFixed(4)}" alt="${alt}"${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}>`;
  };
  const SIZES = { reel: '(min-width: 1100px) 26vw, 76vw', wide: '(min-width: 1100px) 86vw, 100vw' };
  // El marco recorta la imagen solo mientras se descubre (reveal.js); lleva la proporción para su ancho máximo
  const frame = (f, inner) => { const [w, h] = (window.MEDIDAS || {})[f] || [1, 1]; return `<span class="frame" style="--r: ${(w / h).toFixed(4)}">${inner}</span>`; };
  // Sin pie de foto: el nombre de cada pieza queda en su texto alternativo (lo leen los lectores de pantalla)
  // Cada pieza es un botón: al tocarla se abre en grande (visor al final de este archivo)
  const fig = (f, cap, sizes, role = 'piece') => `<figure class="piece" data-a="${role}"><button class="zoom" type="button" aria-label="Ver en grande: ${cap}">${frame(f, pic(f, cap, sizes))}</button></figure>`;
  let reels = 0, heads = 0;
  // Flechas a los lados de la fila, a la altura de las piezas; debajo, el contador y la línea de avance
  const reelBtns = () => `<button class="arw to-prev" type="button" aria-label="Pieza anterior" aria-controls="reel-${reels}" aria-disabled="true">${arrow}</button><button class="arw to-next" type="button" aria-label="Pieza siguiente" aria-controls="reel-${reels}">${arrow}</button>`;
  const reelNav = (n) => `<div class="reel-nav" aria-hidden="true"><span class="reel-count"><b>01</b> / ${String(n).padStart(2, '0')}</span><span class="reel-bar"><i></i></span></div>`;
  // Encabezado de sección: número y cantidad de piezas, título y, pegado a él, el texto que explica la decisión
  // Sin numeración ni conteo de piezas: el título de la sala y, pegado a él, qué decide esa parte del trabajo
  const head = (s) => {
    if (!s.title) return '';
    return `<div class="block-head"><div class="bh-title"><h2 data-a="lines">${s.title}</h2></div>${s.text ? `<p class="deck" data-a="fill">${s.text}</p>` : ''}</div>`;
  };
  /* Muro de exposición: las piezas cuelgan a distintas escalas y alturas, como en una sala. La primera es la
     grande; las demás van de a dos, la segunda más abajo. El tamaño de cada una sale de su proporción: una
     vertical nunca ocupa tanto ancho como una horizontal (se vería enorme). */
  const wall = (items) => {
    const n = items.length, ratio = (f) => { const [w, h] = (window.MEDIDAS || {})[f] || [1, 1]; return w / h; };
    return items.map(([f, cap], i) => {
      const r = ratio(f), big = r >= 1.2 ? 8 : r >= 0.9 ? 6 : 5;
      let c, s, o = 0;
      if (n === 1) { c = 1; s = big; }
      else if (n === 2) { if (i === 0) { c = 1; s = Math.min(big, 5); } else { c = 6; s = 3; o = 22; } }
      else if (i === 0) { c = 1; s = big; }
      else {
        const k = Math.floor((i - 1) / 2), second = (i - 1) % 2 === 1, last = i === n - 1 && !second;
        if (last) { c = 3; s = r >= 1.2 ? 6 : 4; }
        else if (k % 2 === 0) { c = second ? 5 : 1; s = 4; o = second ? 14 : 0; }
        else { c = second ? 6 : 2; s = second ? 3 : 4; o = second ? 10 : 0; }
      }
      return `<figure class="piece w-${i % 3}" data-a="piece" style="--c: ${c}; --s: ${s}; --o: ${o}"><button class="zoom" type="button" aria-label="Ver en grande: ${cap}">${frame(f, pic(f, cap, `(min-width: 1100px) ${Math.round(s * 7)}vw, 100vw`))}</button></figure>`;
    }).join('');
  };
  const SECTION = {
    /* El encargo y la idea, en una sola sala: lo que pidió el cliente (cuerpo de lectura) y la idea que lo
       resolvió como titular grande; debajo, corrido a la derecha, por qué funciona. */
    text: (s) => `<section class="block story" data-sec><div class="wrap">
      <div class="brief"><p class="rot" data-a="fade">El encargo</p><p class="lead" data-a="fill">${c.lead}</p></div>
      ${c.focus ? `<figure class="detail" aria-hidden="true" style="--img: url(${IMG}${c.focus[3] || c.hero[0]}-1600.jpg)"><span class="detail-img"></span><span class="detail-ring"></span></figure>` : ''}
      <p class="rot story-label" data-a="fade">${s.label}</p>
      ${s.head ? `<h2 class="story-head" data-a="up">${s.head}</h2>` : ''}
      <p class="story-text" data-a="fill">${s.text}</p></div></section>`,
    reel: (s) => `<section class="block campaign"><div class="wrap" data-sec>${head(s)}</div>
      <div class="reel" data-reel><div class="reel-stage"><div class="reel-track" id="reel-${++reels}" tabindex="0" role="group" aria-label="${s.title}: ${s.items.length} piezas, desliza o usa las flechas">${s.items.map(([f, cap]) => fig(f, cap, SIZES.reel)).join('')}</div>
      ${reelBtns()}</div>${reelNav(s.items.length)}</div></section>`,
    // Sala: el título se queda fijo a la izquierda mientras el muro de piezas pasa a su lado (escritorio)
    grid: (s) => `<section class="block gal" data-sec><div class="wrap">
      <div class="gal-head"><div class="gal-pin"><h2 data-a="lines">${s.title}</h2>${s.text ? `<p class="deck" data-a="fill">${s.text}</p>` : ''}</div></div>
      <div class="gal-wall">${wall(s.items)}</div></div></section>`,
    wide: (s) => `<section class="block wide" data-sec><div class="wrap">${head(s)}${s.items.map(([f, cap]) => fig(f, cap, SIZES.wide, 'expand')).join('')}</div></section>`,
    // Catálogo completo: sus páginas en una sola fila horizontal, como se pasa un catálogo en el celular. No se
    // fija al scroll (serían 37 páginas de recorrido vertical): se arrastra, se desliza o se avanza con las flechas.
    catalog: (s) => `<section class="block campaign cat-block"><div class="wrap" data-sec>${head(s)}</div>
      <div class="reel is-free is-cat" data-reel><div class="reel-stage"><div class="reel-track" id="reel-${++reels}" tabindex="0" role="group" aria-label="${s.title}: ${s.items.length} páginas, arrastra, desliza o usa las flechas">${s.items.map(([f, cap]) => fig(f, cap, '(min-width: 1100px) 15vw, 46vw')).join('')}</div>
      ${reelBtns()}</div>${reelNav(s.items.length)}</div></section>`,
    notes: (s) => `<section class="block notes-block" data-sec><div class="wrap"><div class="notes">${s.items.map(([t, d]) => `<div data-a="row"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>`,
  };

  if (!c) {
    main.innerHTML = `<section class="soon"><div><p class="eyebrow">Proyecto</p>
      <h1>Proyecto no encontrado</h1><p>Puede que el enlace haya cambiado. Vuelve al mapa para ver todos los proyectos.</p>
      <a class="cta" href="index.html">${lbl('Volver al mapa')}</a></div></section>`;
  } else {
    const order = IDEAS.flatMap((i) => i.projects);
    const nk = p.next || order[(order.indexOf(key) + 1) % order.length], np = P[nk]; // el siguiente contrasta en color (data.js)
    // El nombre se dibuja tan grande como quepa en su espacio, en una línea o dos (nunca tres): --lc es la
    // cantidad de letras de su línea más larga (proyecto.css lo divide entre el ancho disponible)
    const lc = (n) => { if (n.length <= 12) return n.length; const w = n.split(' '); let best = n.length; for (let i = 1; i < w.length; i++) best = Math.min(best, Math.max(w.slice(0, i).join(' ').length, w.slice(i).join(' ').length)); return best; };
    main.innerHTML = `
    <section class="pc-hero${c.heroWide ? ' is-wide' : ''}"><div class="wrap">
      <div class="pc-name"><p class="eyebrow" data-h="fade">${idea.name} · ${p.tipo}</p><h1 style="--lc: ${lc(p.name)}">${p.name}</h1></div>
      <figure class="piece hero-piece"><button class="zoom" type="button" aria-label="Ver en grande: ${c.hero[1]}">${frame(c.hero[0], pic(c.hero[0], c.hero[1], c.heroWide ? '100vw' : '(min-width: 1100px) 640px, 100vw', false))}</button></figure>
      <div class="pc-text">
        <p class="pc-line" data-h="up">${p.titular}</p>
        <dl class="meta">${c.meta.map(([t, d]) => `<div data-h="up"><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
      </div>
    </div></section>
    ${c.stats ? `<section class="stats" data-sec><div class="wrap">${c.stats.map(([b, s]) => `<div class="stat" data-a="up"><b>${b}</b><span>${s}</span></div>`).join('')}</div></section>` : ''}
    ${c.sections.map((s) => SECTION[s.type](s)).join('')}
    <a class="next" href="proyecto.html?p=${nk}" data-project="${nk}" style="--nc: var(${np.c})" data-sec><div class="wrap">
      <div class="next-text"><small data-a="fade">Siguiente proyecto</small><strong data-a="lines">${np.name}</strong>
        <span class="next-sub" data-a="up">${np.titular}</span>
        <span class="go" data-a="up"><span>Ver el caso</span><svg class="wire" viewBox="0 0 34 12" aria-hidden="true"><path d="M1 6h26"/><circle cx="29.5" cy="6" r="3.5"/></svg></span></div>
      <figure class="piece next-piece" data-a="expand">${pic(np.img, '', '(min-width: 1100px) 34vw, 80vw')}</figure></div></a>
    <section class="closer" data-sec><div class="wrap"><h2 data-a="lines">${CLOSERS[idea.id]}</h2><div class="actions">
      <a class="cta" href="${WA}" target="_blank" rel="noopener" data-a="up">${lbl('Hablemos por WhatsApp')}</a>
      <a class="cta alt" href="${MAIL}" data-mail data-a="up">${lbl('Escríbeme un correo')}</a></div></div></section>`;
  }

  // Ir a otro proyecto con la cortina de su color
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-project]');
    if (!a || !window.PageWipe || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    PageWipe.go(a.href, `var(${P[a.dataset.project].bg})`, e.clientX || innerWidth / 2, e.clientY || innerHeight / 2);
  });

  // Filas horizontales: flechas, contador y línea de avance. Funcionan siempre, también sin animación.
  // Con la fila fijada (escritorio) la flecha lleva la página hasta la pieza; si no, desliza la fila.
  main.querySelectorAll('[data-reel]').forEach((reel) => {
    const track = reel.querySelector('.reel-track'), items = [...track.children];
    const count = reel.querySelector('.reel-count b'), fill = reel.querySelector('.reel-bar i');
    const prev = reel.querySelector('.arw.to-prev'), next = reel.querySelector('.arw.to-next');
    const pinned = () => reel._track && reel._track.scrollTrigger, free = reel.classList.contains('is-free');
    // Con mouse, la fila libre se arrastra como una tira de páginas (el dedo ya la desliza solo)
    if (free) {
      let down = null, moved = false;
      track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button) return; down = { x: e.clientX, l: track.scrollLeft }; moved = false; });
      addEventListener('pointermove', (e) => {
        if (!down) return;
        const dx = e.clientX - down.x;
        if (!moved && Math.abs(dx) > 6) { moved = true; track.classList.add('is-drag'); }
        if (moved) track.scrollLeft = down.l - dx;
      });
      addEventListener('pointerup', () => { if (!down) return; down = null; track.classList.remove('is-drag'); });
      // Un arrastre no abre la página en grande
      track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    }
    const max = () => pinned() ? Math.max(0, track.scrollWidth - innerWidth) : track.scrollWidth - track.clientWidth;
    // Cuánto hay que correr la fila para que la pieza quede en su sitio: al inicio, o al centro en celular
    const pos = (it) => {
      const v = !pinned() && innerWidth < 1100 ? it.offsetLeft + it.offsetWidth / 2 - track.clientWidth / 2 : it.offsetLeft - (parseFloat(getComputedStyle(track).paddingLeft) || 0);
      return Math.min(max(), Math.max(0, v));
    };
    const now = () => pinned() ? -(window.gsap ? G.getProperty(track, 'x') : 0) : track.scrollLeft;
    let want = null, wantT = 0;
    const sync = () => {
      const x = now(), m = max();
      let k = 0; items.forEach((it, i) => { if (pos(it) <= x + 8) k = i; });
      count.textContent = String(k + 1).padStart(2, '0');
      fill.style.transform = `scaleX(${m > 1 ? Math.min(1, Math.max(0, x / m)) : 1})`;
      prev.setAttribute('aria-disabled', String(x <= 2));
      next.setAttribute('aria-disabled', String(x >= m - 2));
    };
    const go = (dir) => {
      // Varios clics seguidos avanzan varias piezas: se parte del destino pendiente, no de donde va la fila
      const x = want !== null && performance.now() - wantT < 900 ? want : now();
      const ps = items.map(pos);
      // En el catálogo cada flecha pasa una pantalla de páginas; en las demás filas, una pieza
      const step = free ? Math.max(8, track.clientWidth * 0.7) : 8;
      let t = dir > 0 ? ps.find((v) => v > x + step) : ps.reverse().find((v) => v < x - step);
      if (t === undefined) t = dir > 0 ? max() : 0;
      want = t; wantT = performance.now();
      const st = pinned();
      if (st) {
        const y = st.start + (st.end - st.start) * (max() ? t / max() : 0);
        if (window.Smooth && Smooth.s) Smooth.s.scrollTo(y, true); else scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
      } else track.scrollTo({ left: t, behavior: reduce ? 'auto' : 'smooth' });
    };
    prev.addEventListener('click', () => prev.getAttribute('aria-disabled') !== 'true' && go(-1));
    next.addEventListener('click', () => next.getAttribute('aria-disabled') !== 'true' && go(1));
    track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1); } });
    track.addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
    reel._sync = sync; sync();
  });

  /* ---------- Visor: la pieza en grande, con flechas para recorrer su sección ---------- */
  const lb = document.createElement('dialog');
  lb.className = 'lb'; lb.setAttribute('aria-label', 'Pieza en grande');
  lb.innerHTML = `<figure class="lb-fig"><img alt=""></figure><p class="lb-count" aria-live="polite"></p>
    <button class="lb-x" type="button" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <button class="arw to-prev" type="button" aria-label="Pieza anterior">${arrow}</button><button class="arw to-next" type="button" aria-label="Pieza siguiente">${arrow}</button>`;
  document.body.append(lb);
  const lbImg = lb.querySelector('img'), lbCount = lb.querySelector('.lb-count');
  let group = [], at = 0, opener = null;
  const showAt = (i, dir = 0) => {
    at = (i + group.length) % group.length;
    const im = group[at].querySelector('img');
    lbImg.src = im.currentSrc.replace('-800.jpg', '-1600.jpg') || im.src; lbImg.alt = im.alt;
    lbCount.textContent = `${String(at + 1).padStart(2, '0')} / ${String(group.length).padStart(2, '0')}`;
    lb.querySelectorAll('.arw').forEach((b) => (b.hidden = group.length < 2));
    lbCount.hidden = group.length < 2; // una sola pieza: sin contador
    if (G && !reduce) G.fromTo(lbImg, { autoAlpha: 0, x: dir * 60, scale: dir ? 1 : 0.9 }, { autoAlpha: 1, x: 0, scale: 1, duration: 0.55, ease: 'expo.out' });
  };
  const closeLb = () => { if (!lb.open) return; lb.close(); };
  lb.addEventListener('close', () => { root.classList.remove('is-locked'); if (window.Smooth) Smooth.pause(false); if (opener) opener.focus({ preventScroll: true }); });
  main.addEventListener('click', (e) => {
    const b = e.target.closest('.zoom'); if (!b) return;
    const sec = b.closest('section') || main;
    group = [...sec.querySelectorAll('.zoom')]; opener = b;
    root.classList.add('is-locked'); if (window.Smooth) Smooth.pause(true);
    lb.showModal(); showAt(group.indexOf(b));
  });
  lb.querySelector('.lb-x').addEventListener('click', closeLb);
  lb.querySelector('.to-prev').addEventListener('click', () => showAt(at - 1, -1));
  lb.querySelector('.to-next').addEventListener('click', () => showAt(at + 1, 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); }); // clic en el fondo
  lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') showAt(at + 1, 1); if (e.key === 'ArrowLeft') showAt(at - 1, -1); });

  // Luz de fondo (atmos.js): el cursor lleva el color del proyecto y su pieza principal irradia
  if (window.Atmos) {
    Atmos.init();
    const acc = getComputedStyle(root).getPropertyValue('--accent').trim();
    Atmos.light(Atmos.of(main.querySelector('.hero-piece')), acc, 0.12, 560);
    const nx = main.querySelector('.next'); if (nx) Atmos.light(Atmos.of(nx.querySelector('.next-piece')), getComputedStyle(nx).getPropertyValue('--nc').trim(), 0.1, 480);
    Atmos.light(Atmos.of(document.querySelector('.sign'), 0.5, 0.6), acc, 0.07, 520);
  }
  if (window.Sign) Sign.init();

  /* Detalle: la pieza entera dentro de una ventana que, al bajar, se acerca al punto donde vive la idea (el
     isotipo, la «O», la figura…). El texto del concepto señala algo que se ve. */
  const det = main.querySelector('.detail');
  const detailAt = (u) => {
    if (!det) return;
    const [fx, fy, z, alt] = c.focus, [iw, ih] = (window.MEDIDAS || {})[alt || c.hero[0]] || [1, 1], ri = iw / ih;
    const W = det.clientWidth, H = det.clientHeight, zz = 1 + (z - 1) * u;
    const w = Math.max(W, H * ri) * zz, h = w / ri;
    const ox = Math.min(0, Math.max(W - w, W / 2 - (fx / 100) * w)), oy = Math.min(0, Math.max(H - h, H / 2 - (fy / 100) * h));
    const s = det.firstElementChild.style;
    s.backgroundSize = `${w.toFixed(1)}px ${h.toFixed(1)}px`; s.backgroundPosition = `${ox.toFixed(1)}px ${oy.toFixed(1)}px`;
    det.style.setProperty('--u', u.toFixed(3));
  };
  if (det) { detailAt(reduce || !G ? 1 : 0); addEventListener('resize', () => detailAt(Number(det.style.getPropertyValue('--u')) || 0)); }

  root.classList.add('ready');
  if (!G || reduce) return;
  G.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true }); // la barra del navegador del celular no recalcula la página
  if (window.Smooth) Smooth.init(); // desplazamiento suave en escritorio (smooth.js); va antes de cualquier ScrollTrigger
  const delay = PageWipe.reveal();
  // Portada por capas (intro.js): se monta ya, para que las capas carguen mientras pasa la cortina
  const intro = window.Intro ? Intro.mount(key, main.querySelector('.hero-piece .frame')) : null;

  // Barra: siempre a la vista (volver y el nombre llevan al mapa en todo momento); al bajar toma fondo para leerse
  const bar = document.querySelector('.pbar');
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => bar.classList.toggle('solid', s.scroll() > 80) });

  /* ---------- José Pablo trabajando sobre la pieza (motion graphic) ----------
     La herramienta de selección del programa de diseño (la flecha; la pluma del inicio sirve para trazar, no para
     seleccionar): en cada sección entra desde abajo, se para en la esquina de la pieza principal y arrastra una
     selección hasta la esquina opuesta. Suelta, aparecen los ocho manejadores, la pieza responde y el cursor sale.
     En los textos, la frase clave se selecciona al leerla. */
  const SEL_SVG = '<svg viewBox="0 0 32 32"><path d="M5 3v22.4l5.6-5.3 4.1 8.9 4.1-1.9-4.1-8.8h7.9Z"/></svg><span class="tag">José Pablo</span>';
  function penWork() {
    const small = innerWidth < 700, SZ = small ? 40 : 52, TIP = [SZ * 5 / 32, SZ * 3 / 32];
    // En el celular las piezas viven en filas que se deslizan de lado (recortan lo que sale de ellas) y la portada
    // ocupa todo el ancho: la flecha y el recuadro van en una capa fija sobre la pantalla que sigue a la pieza.
    const mob = innerWidth < 1100;
    let layer = null;
    if (mob) { layer = document.createElement('div'); layer.className = 'pwork'; layer.setAttribute('aria-hidden', 'true'); document.body.append(layer); }
    const select = (zoom, startAt) => {
      const fr = zoom.querySelector('.frame'); if (!fr) return;
      const cur = document.createElement('div'); cur.className = 'pen-cur is-arrow'; cur.setAttribute('aria-hidden', 'true'); cur.style.setProperty('--sz', SZ + 'px'); cur.innerHTML = SEL_SVG;
      const box = document.createElement('span'); box.className = 'psel'; box.setAttribute('aria-hidden', 'true'); box.innerHTML = '<i></i>'.repeat(8);
      const hs = [...box.children], m = { x: 0, y: 0 };
      if (mob) {
        const pbg = getComputedStyle(zoom).getPropertyValue('--pbg').trim(); if (pbg) box.style.setProperty('--pbg', pbg);
        cur.style.transformOrigin = `${TIP[0]}px ${TIP[1]}px`;
        layer.append(box, cur);
        return () => {
          // Medidas sobre la pantalla: el recuadro no pasa de los bordes (la portada va de lado a lado)
          const r0 = fr.getBoundingClientRect(), dx = Math.max(6, r0.left - 8) - r0.left, w = Math.min(innerWidth - 6, r0.right + 8) - Math.max(6, r0.left - 8), h = r0.height + 16;
          const o = { x: 0, y: 0 };
          const follow = () => { const r = fr.getBoundingClientRect(); o.x = r.left + dx; o.y = r.top - 8; box.style.transform = `translate3d(${o.x}px,${o.y}px,0)`; put(m.x, m.y); };
          const put = (x, y) => { cur.style.transform = `translate3d(${o.x + x - TIP[0]}px,${o.y + y - TIP[1]}px,0) scale(${cur._s || 1})`; };
          const clip = () => box.style.clipPath = `inset(0px ${Math.max(0, w - m.x - 10)}px ${Math.max(0, h - m.y - 10)}px 0px)`;
          G.set(box, { left: 0, top: 0, width: w, height: h, autoAlpha: 1, clipPath: 'inset(0% 100% 100% 0%)' }); G.set(hs, { autoAlpha: 0, scale: 0.4 });
          const press = { s: 1 };
          const sq = () => { cur._s = press.s; put(m.x, m.y); };
          m.x = w * 0.7; m.y = h + 90; G.ticker.add(follow); follow();
          G.timeline({ delay: startAt, onComplete: () => G.ticker.remove(follow) })
            .set(cur, { autoAlpha: 1 })
            // Sube hasta la esquina de la pieza: un arco suave, sin salir de la pantalla
            .to(m, { x: 0, y: 0, duration: 1.05, ease: 'power3.inOut' })
            .to(press, { s: 0.84, duration: 0.12, ease: 'power2.in', onUpdate: sq })
            // Arrastra la selección hasta la esquina opuesta
            .to(m, { x: w, y: h, duration: 1.1, ease: 'power2.inOut', onUpdate: clip }, '>-0.02')
            .to(press, { s: 1, duration: 0.22, ease: 'power2.out', onUpdate: sq })
            .add(() => { box.style.clipPath = 'none'; box.classList.add('is-live'); }, '<')
            .to(hs, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(1.7)', stagger: 0.035 }, '<')
            .fromTo(fr, { scale: 1 }, { scale: 1.02, duration: 0.25, ease: 'power2.out', yoyo: true, repeat: 1 }, '<')
            .to(m, { x: w - 70, y: h + 110, duration: 0.7, ease: 'power2.in' }, '+=0.45')
            .to(cur, { autoAlpha: 0, duration: 0.25 }, '-=0.25')
            .to(box, { autoAlpha: 0, duration: 0.6, ease: 'power1.out', onComplete: () => box.classList.remove('is-live') }, '+=1.6');
        };
      }
      zoom.append(box, cur);
      const run = () => {
        const x0 = fr.offsetLeft - 8, y0 = fr.offsetTop - 8, w = fr.offsetWidth + 16, h = fr.offsetHeight + 16;
        G.set(box, { left: x0, top: y0, width: w, height: h, autoAlpha: 1, clipPath: 'inset(0% 100% 100% 0%)' }); G.set(hs, { autoAlpha: 0, scale: 0.4 });
        const put = (x, y) => G.set(cur, { x: x0 + x - TIP[0], y: y0 + y - TIP[1] });
        const clip = () => box.style.clipPath = `inset(0px ${Math.max(0, w - m.x - 12)}px ${Math.max(0, h - m.y - 12)}px 0px)`;
        m.x = -w * 0.25; m.y = h + Math.min(260, h * 0.5); put(m.x, m.y);
        const tl = G.timeline({ delay: startAt });
        tl.set(cur, { autoAlpha: 1 })
          // Entra de abajo y se para en la esquina
          .to(m, { x: 0, y: 0, duration: 0.85, ease: 'power3.out', onUpdate: () => put(m.x, m.y) })
          .to(cur, { scale: 0.86, duration: 0.1, ease: 'power2.in', transformOrigin: `${TIP[0]}px ${TIP[1]}px` })
          // Arrastra la selección hasta la esquina opuesta
          .to(m, { x: w, y: h, duration: 0.9, ease: 'power2.inOut', onUpdate: () => { put(m.x, m.y); clip(); } }, '>-0.02')
          // Suelta: el clic levanta los manejadores y la pieza responde en el mismo instante
          .to(cur, { scale: 1, duration: 0.22, ease: 'power2.out' })
          .add(() => { box.style.clipPath = 'none'; box.classList.add('is-live'); }, '<')
          .to(hs, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(1.7)', stagger: 0.035 }, '<')
          .fromTo(fr, { scale: 1 }, { scale: 1.025, duration: 0.25, ease: 'power2.out', yoyo: true, repeat: 1 }, '<')
          // Se aparta y sale; la selección queda un momento y se suelta
          .to(m, { x: w + Math.min(220, w * 0.4), y: h + Math.min(200, h * 0.35), duration: 0.6, ease: 'power2.in', onUpdate: () => put(m.x, m.y) }, '+=0.35')
          .to(cur, { autoAlpha: 0, duration: 0.2 }, '-=0.2')
          .to(box, { autoAlpha: 0, duration: 0.6, ease: 'power1.out', onComplete: () => box.classList.remove('is-live') }, '+=1.6');
      };
      return run;
    };
    // Portada: se devuelve; la llama la entrada de la portada cuando termina (ver abajo)
    const hz = main.querySelector('.hero-piece .zoom'), heroRun = hz ? select(hz, 0) : null;
    // Una sola vez por trabajo: en la portada. Solo si el trabajo no tiene portada, en la primera pieza de la página.
    if (!heroRun) [...main.querySelectorAll('.block')].filter((sec) => sec.querySelector('.zoom')).slice(0, 1).forEach((sec) => {
      const z = sec.querySelector('.zoom'); if (!z) return;
      const r = select(z, 0.15); if (!r) return;
      // En el celular espera a que la pieza esté casi entera a la vista: así se ve el gesto completo
      const fz = z.querySelector('.frame');
      const st = mob ? () => (fz.offsetHeight < innerHeight * 0.72 ? 'center 52%' : 'top 14%') : (sec.querySelector('[data-reel]') ? 'top 70%' : 'top 62%');
      ScrollTrigger.create({ trigger: z, start: st, once: true, onEnter: r });
    });
    // Textos: la frase clave se selecciona (fondo del color del proyecto) de izquierda a derecha al leerla
    main.querySelectorAll('.story mark, .deck mark').forEach((mk) => {
      G.fromTo(mk, { '--sel': '0%' }, { '--sel': '100%', ease: 'none', scrollTrigger: { trigger: mk, start: 'top 78%', end: 'top 52%', scrub: 0.6 } });
    });
    return heroRun;
  }
  let heroIntro = Promise.resolve();
  document.fonts.ready.then(() => {
    // Portada (al cargar): el título entra letra a letra; rótulo y datos lo acompañan; la pieza se descubre
    const heroH = main.querySelector('.pc-hero h1');
    if (heroH) {
      // Las letras quedan separadas para siempre: así reaccionan al cursor (Reveal.live). autoSplit las vuelve
      // a separar si cambia el ancho (girar el celular), ya en su lugar.
      let first = true, chars = [];
      SplitText.create(heroH, { type: 'lines,chars', mask: 'lines', linesClass: 'mask-line', charsClass: 'tw', autoSplit: true, onSplit: (s) => { chars = s.chars; Reveal.live(heroH, s.chars); if (!first) G.set(s.chars, { '--w': 700 }); } });
      first = false;
      const tl = G.timeline({ delay, defaults: { ease: 'expo.out' } });
      let t = 0.32, gap = 0.09;
      // Cada letra sube y, mientras sube, pasa de trazo fino a su peso completo: la tinta llega con ella
      tl.fromTo(chars, { yPercent: 112, '--w': 240 }, { yPercent: 0, '--w': 700, duration: 1.3, stagger: { amount: 0.32, ease: 'power2.out' } }, 0)
        .from(main.querySelector('.pc-hero [data-h="fade"]'), { autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, 0)
        // La pieza sube mientras su máscara se abre de abajo hacia arriba y la imagen se aleja de un primer plano
        .from('.hero-piece', { y: 70, duration: 1.4 }, 0.06)
        .fromTo('.hero-piece .frame', { clipPath: 'inset(100% 0% 0% 0% round 4px)' }, { clipPath: 'inset(0% 0% 0% 0% round 4px)', duration: 1.25, ease: 'expo.inOut', clearProps: 'clipPath' }, 0.06)
        .fromTo(['.hero-piece .frame > img', intro && intro.lay].filter(Boolean), { scale: 1.45 }, { scale: 1, duration: 1.9, ease: 'expo.out' }, 0.06);
      main.querySelectorAll('.pc-hero [data-h="up"]').forEach((el) => { tl.from(el, { autoAlpha: 0, y: 22, duration: 0.8 }, t); t += gap; gap = Math.max(0.04, gap * 0.82); });
      // La portada animada espera en su primer cuadro y corre cuando la pieza está a la vista (en las portadas
      // anchas queda debajo del título) y ya se descubrió. Si las capas no cargan, se queda la imagen original.
      let opened = false, waiting = null;
      tl.call(() => { opened = true; if (waiting) waiting(); }, null, 0.95);
      const shown = (fn) => {
        let fired = false; const go = () => { if (fired) return; fired = true; if (opened) fn(); else waiting = fn; };
        // casi entera a la vista; si es más alta que la pantalla, cuando su parte de arriba llega cerca del borde
        const st = ScrollTrigger.create({ trigger: '.hero-piece .frame', once: true,
          start: () => { const h = document.querySelector('.hero-piece .frame').offsetHeight; return h < innerHeight * 0.85 ? 'center 62%' : `top+=${Math.round(h * 0.3)} 86%`; }, onEnter: go });
        // Si al cargar ya está a la vista (o le faltan unos píxeles), arranca sin esperar a que se baje
        if (st.start <= 24) go();
      };
      heroIntro = new Promise((done) => {
        if (!intro) { shown(done); return; }
        intro.ready.then((ok) => {
          if (!ok) { intro.drop(); shown(done); return; }
          const it = intro.timeline();
          it.eventCallback('onComplete', done);
          shown(() => it.play());
        });
      });
      // Profundidad al salir de la portada: solo en escritorio (en el celular la pieza y el texto van uno debajo
      // del otro y el desfase los montaba)
      if (innerWidth >= 1100) G.to('.hero-piece', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.pc-hero', start: 'top top', end: 'bottom top', scrub: 0.6 } });
      // La pieza principal se inclina hacia el cursor
      const hero = main.querySelector('.pc-hero');
      if (matchMedia('(pointer: fine)').matches) {
        const hx = G.quickTo('.hero-piece', 'x', { duration: 1, ease: 'power3' }), hr = G.quickTo('.hero-piece', 'rotation', { duration: 1, ease: 'power3' });
        hero.addEventListener('pointermove', (e) => { const u = e.clientX / innerWidth - 0.5; hx(u * 28); hr(u * 2.2); });
        hero.addEventListener('pointerleave', () => { hx(0); hr(0); });
      }
    }
    // Al salir de la portada, el texto sube un poco más lento que la página y se atenúa (misma sensación de profundidad que la pieza)
    if (innerWidth >= 1100) G.to(main.querySelector('.pc-text'), { yPercent: -18, opacity: 0.35, ease: 'none', scrollTrigger: { trigger: '.pc-hero', start: 'top top', end: 'bottom top', scrub: 0.5 } });
    // Filas horizontales: en escritorio avanzan mientras bajas. Se crean antes que el resto para que
    // las piezas de la fila puedan engancharse a su avance (reveal.js lee reel._track).
    G.matchMedia().add('(min-width: 1100px)', () => {
      main.querySelectorAll('.reel:not(.is-free)').forEach((reel) => {
        const track = reel.querySelector('.reel-track');
        reel.classList.add('is-pinned'); track.scrollLeft = 0;
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        reel._track = G.to(track, { x: () => -dist(), ease: 'none', onUpdate: () => reel._sync(),
          scrollTrigger: { trigger: reel, start: 'center 54%', /* algo por debajo del centro: la barra fija ocupa la franja de arriba */ end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, refreshPriority: 1 } });
      });
      return () => main.querySelectorAll('.reel:not(.is-free)').forEach((reel) => { reel._track = null; reel.classList.remove('is-pinned'); reel._sync(); });
    });
    // Salas: el título queda fijo mientras pasa el muro (ScrollSmoother mueve la página con transform, así que
    // position: sticky no sirve; se fija con ScrollTrigger). Las piezas bajas del muro suben un poco más rápido:
    // planos a distinta distancia.
    G.matchMedia().add('(min-width: 1100px)', () => {
      main.querySelectorAll('.gal').forEach((gal) => {
        const pin = gal.querySelector('.gal-pin'), wallEl = gal.querySelector('.gal-wall');
        if (wallEl.offsetHeight > pin.offsetHeight + 200) ScrollTrigger.create({ trigger: pin, start: 'top 128px', endTrigger: wallEl, end: () => `bottom ${128 + pin.offsetHeight}px`, pin: true, pinSpacing: false });
        wallEl.querySelectorAll('.piece').forEach((pc) => {
          const o = parseFloat(pc.style.getPropertyValue('--o')) || 0; if (!o) return;
          G.fromTo(pc, { yPercent: 6 }, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: pc, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
        });
      });
    });
    // El detalle se acerca mientras se lee el encargo y llega a la idea justo cuando aparece su titular
    if (det) { const z = { u: 0 }; G.to(z, { u: 1, ease: 'power1.inOut', onUpdate: () => detailAt(z.u), scrollTrigger: { trigger: det, start: 'top 85%', end: 'center 40%', scrub: 0.8 } }); }
    // Todo lo demás: mismo sistema en cada sección (reveal.js)
    Reveal(main);
    const heroRun = penWork();
    // La selección de la portada llega cuando la portada terminó de armarse
    if (heroRun) heroIntro.then(() => G.delayedCall(0.2, heroRun));
    // Cifras: cuentan ligadas al scroll, como todo lo demás
    main.querySelectorAll('.stat b').forEach((b, i) => {
      const m = b.textContent.match(/^(\d+)(.*)$/); if (!m) return;
      const o = { v: 0 }, end = +m[1], rest = m[2];
      G.to(o, { v: end, ease: 'power1.out', onUpdate: () => { b.textContent = Math.round(o.v) + rest; },
        scrollTrigger: { trigger: b, start: `top ${96 - i * 3}%`, end: `top ${62 - i * 3}%`, scrub: 0.5 } });
    });
    ScrollTrigger.refresh();
  });
  // Las imágenes ya reservan su espacio (medidas.js): basta un recálculo cuando todo terminó de cargar,
  // en vez de uno por imagen mientras el usuario baja (eso daba tirones).
  addEventListener('load', () => ScrollTrigger.refresh(), { once: true });})();
