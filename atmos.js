// Luz de fondo de toda la página: el negro deja de ser plano.
// No es decoración suelta: cada luz sale de algo que pasa en la página.
//   · Cada idea del mapa irradia, muy suave, su propio color; cuando la señal del trazo pasa por ella,
//     o cuando se la señala, se enciende un momento (Atmos.flare).
//   · La punta del hilo que baja por la página lleva una luz cobalto: al hacer scroll, la luz va bajando
//     con la lectura, por Sobre mí y Contacto, hasta el pie.
//   · El cursor lleva una luz del color de la página.
// Encima va una grana fina (CSS, en home.css) que le da textura de impresión.
// Un solo canvas fijo detrás de todo, a media resolución (la luz es difusa), y solo mientras la pestaña está visible.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const Q = 0.5; // resolución del canvas
  let cv, ctx, W = 0, H = 0, mx = -1e4, my = -1e4, cl = 0, cur = [108, 134, 255];
  const lights = [], flares = [];
  const t0 = performance.now(), now = () => (performance.now() - t0) / 1000;

  const rgb = (c) => { // acepta #hex, rgb() o nombres que el navegador resuelva
    const probe = rgb.p || (rgb.p = document.createElement('span'));
    probe.style.color = c; document.body.append(probe);
    const m = getComputedStyle(probe).color.match(/\d+(\.\d+)?/g) || [239, 239, 236]; probe.remove();
    return m.slice(0, 3).map(Number);
  };

  function resize() {
    W = innerWidth; H = innerHeight;
    cv.width = Math.ceil(W * Q); cv.height = Math.ceil(H * Q);
  }
  function glow(x, y, r, [R, G, B], a) {
    if (a < 0.004 || x < -r || y < -r || x > W + r || y > H + r) return;
    const g = ctx.createRadialGradient(x * Q, y * Q, 0, x * Q, y * Q, r * Q);
    g.addColorStop(0, `rgba(${R},${G},${B},${a})`);
    g.addColorStop(0.45, `rgba(${R},${G},${B},${a * 0.42})`);
    g.addColorStop(1, `rgba(${R},${G},${B},0)`);
    ctx.fillStyle = g; ctx.fillRect((x - r) * Q, (y - r) * Q, r * 2 * Q, r * 2 * Q);
  }
  function draw() {
    const t = reduce ? 0 : now();
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.globalCompositeOperation = 'lighter';
    for (const L of lights) {
      const p = L.at(); if (!p) continue;
      // Cada luz respira y deriva despacio, cada una a su ritmo: el fondo nunca está quieto del todo
      const b = 1 + 0.18 * Math.sin(t * 0.5 + L.ph), dx = Math.sin(t * 0.21 + L.ph) * 26, dy = Math.cos(t * 0.17 + L.ph * 1.3) * 20;
      glow(p[0] + dx, p[1] + dy, L.r * (0.94 + 0.06 * b), L.c, L.a * b * (p[2] ?? 1));
    }
    for (let i = flares.length - 1; i >= 0; i--) {
      const f = flares[i], k = (t - f.t) / 2.6;
      if (k >= 1) { flares.splice(i, 1); continue; }
      const e = k < 0.12 ? k / 0.12 : 1 - (k - 0.12) / 0.88; // sube rápido, se apaga despacio
      glow(f.x, f.y, 260 + 180 * k, f.c, 0.2 * f.s * e * e);
    }
    if (fine && !reduce) {
      cl += ((mx > -1e3 ? 1 : 0) - cl) * 0.06;
      // La luz del cursor toma el color de la página (cobalto en el inicio, el del proyecto en cada caso)
      glow(mx, my, 360, cur, 0.075 * cl);
      glow(mx, my, 120, cur, 0.04 * cl);
    }
  }
  // En el celular la luz se redibuja a 30 cuadros por segundo: es difusa y lenta, no se nota, y deja libre la
  // mitad del tiempo para que el scroll y la pluma vayan fluidos
  let last = 0;
  function loop(ts) { if (!document.hidden && (fine || ts - last > 31)) { last = ts; draw(); } requestAnimationFrame(loop); }

  window.Atmos = {
    init() {
      const acc = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
      if (acc) cur = rgb(acc);
      cv = document.createElement('canvas'); cv.className = 'atmos'; cv.setAttribute('aria-hidden', 'true');
      document.body.prepend(cv); ctx = cv.getContext('2d');
      resize(); addEventListener('resize', resize);
      if (fine) { addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true }); document.addEventListener('pointerleave', () => { mx = my = -1e4; }); }
      if (reduce) { addEventListener('scroll', draw, { passive: true }); requestAnimationFrame(draw); return; }
      requestAnimationFrame(loop);
    },
    // at() devuelve [x, y, intensidad opcional] en la pantalla, o null si la luz no está
    light(at, color, a = 0.1, r = 360) { lights.push({ at, c: rgb(color), a, r, ph: Math.random() * 6.28 }); },
    flare(x, y, color, s = 1) { if (reduce) return; flares.push({ x, y, c: rgb(color), s, t: now() }); if (flares.length > 8) flares.shift(); },
    // Centro de un elemento en pantalla (desplazado por fx/fy de su ancho/alto)
    of(el, fx = 0.5, fy = 0.5) { return () => { if (!el || !el.isConnected) return null; const r = el.getBoundingClientRect(); if (!r.width && !r.height) return null; return [r.left + r.width * fx, r.top + r.height * fy]; }; },
  };
})();
