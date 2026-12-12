// Pie de todas las páginas: la firma.
// «José Pablo» en grande, en contorno fino. Cerca del cursor cada letra se entinta: gana peso y ancho
// (ejes wght y wdth de Bricolage Grotesque). En el celular, o si el cursor no está, una ola lenta la recorre.
// Referencia: «Variable Font Hover By Letter» (Fancy Components) en 21st.
// Al lado, la hora local de Armenia: la página vive en el mismo tiempo que quien la diseñó.
(() => {
  window.Sign = {
    init() {
      const G = window.gsap, sign = document.querySelector('.sign > span'), foot = document.getElementById('pie');
      if (!sign || !foot || sign.dataset.ready) return;
      sign.dataset.ready = '1';
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
      sign.innerHTML = [...sign.textContent].map((ch) => (ch === ' ' ? '<span class="sp"> </span>' : `<span class="ch">${ch}</span>`)).join('');
      const chs = [...sign.querySelectorAll('.ch')], P = chs.map(() => 0);
      // El relleno toma el color del texto de la página (crema sobre oscuro, tinta sobre claro)
      const [r, g, b] = (getComputedStyle(sign).color.match(/\d+/g) || [239, 239, 236]).map(Number);
      const paint = (i, p) => { const el = chs[i]; el.style.fontVariationSettings = `'wght' ${(300 + 500 * p).toFixed(0)}, 'wdth' ${(78 + 22 * p).toFixed(1)}`; el.style.color = `rgba(${r},${g},${b},${p.toFixed(3)})`; };

      const clock = foot.querySelector('[data-clock]');
      if (clock) {
        const fmt = new Intl.DateTimeFormat('es-CO', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Bogota' });
        const tick = () => { clock.textContent = fmt.format(new Date()); };
        tick(); setInterval(tick, 20000);
      }
      if (reduce || !G) { chs.forEach((_, i) => paint(i, 1)); return; }

      let fx = -1e4, fy = 0, seen = false, inside = false;
      new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(foot);
      if (fine) { foot.addEventListener('pointermove', (e) => { fx = e.clientX; fy = e.clientY; inside = true; }); foot.addEventListener('pointerleave', () => { inside = false; }); }
      // El centro de cada letra respecto a la firma: se mide una vez cada tanto, no letra por letra en cada cuadro
      let rel = [], n = 0;
      G.ticker.add(() => {
        if (!seen) return;
        const t = performance.now() / 1000;
        // Sin cursor: una ola cruza la firma cada 7 s
        const wave = ((t % 7) / 4.2) * 1.4 - 0.2, sr = sign.getBoundingClientRect();
        const px = inside ? fx : sr.left + sr.width * wave, py = inside ? fy : sr.top + sr.height / 2, R = Math.max(220, sr.width * 0.16);
        if (n++ % 30 === 0 || rel.length !== chs.length) rel = chs.map((el) => { const q = el.getBoundingClientRect(); return [q.left + q.width / 2 - sr.left, q.top + q.height / 2 - sr.top]; });
        chs.forEach((el, i) => {
          const d = Math.hypot(sr.left + rel[i][0] - px, (sr.top + rel[i][1] - py) * 0.6);
          const target = Math.max(0, 1 - d / R) ** 1.4, v = P[i] + (target - P[i]) * 0.12;
          if (Math.abs(v - P[i]) > 0.001 || (target === 0 && P[i] !== 0)) { P[i] = Math.abs(v) < 0.002 ? 0 : v; paint(i, P[i]); }
        });
      });
      // Entrada: las letras suben desde la línea base, una vez
      if (window.ScrollTrigger) G.from(chs, { yPercent: 105, duration: 1.1, ease: 'expo.out', stagger: { each: 0.035 }, scrollTrigger: { trigger: foot, start: 'top 85%', once: true } });
    },
  };
})();
