// Transición entre páginas: una cortina del color del proyecto crece desde el clic
// y, en la página nueva, se levanta para descubrirla. Mismo color a ambos lados = continuidad.
// Usa la animación nativa del navegador (Web Animations), no GSAP: así puede correr fuera del hilo
// principal justo cuando el navegador está más ocupado (cargando la página siguiente).
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const native = 'animate' in Element.prototype;
  const KEY = 'jp-wipe';
  const make = (color) => { const w = document.createElement('div'); w.className = 'wipe'; w.style.setProperty('--wipe', color); (document.querySelector('dialog[open]') || document.body).append(w); return w; };

  window.PageWipe = {
    go(url, color, x = innerWidth / 2, y = innerHeight / 2) {
      if (reduce || !native) { location.href = url; return; }
      try { sessionStorage.setItem(KEY, color); } catch (e) {}
      const w = make(color);
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)); // hasta la esquina más lejana
      w.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${r}px at ${x}px ${y}px)` }],
        { duration: 520, easing: 'cubic-bezier(.33, 1, .68, 1)', fill: 'forwards' });
      // La cortina ya cubre casi todo a los 400 ms: se navega sin esperar el final.
      // Es un temporizador, no depende de que la animación termine (si el navegador la pausa, igual se navega).
      setTimeout(() => { location.href = url; }, 400);
    },
    reveal() {
      let color = null;
      try { color = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); } catch (e) {}
      if (!color || reduce || !native) return 0;
      const w = make(color);
      const a = w.animate([{ clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 100% 0%)' }],
        { duration: 750, easing: 'cubic-bezier(.87, 0, .13, 1)', fill: 'forwards' });
      a.onfinish = () => w.remove();
      setTimeout(() => w.remove(), 1500); // por si el navegador no llega a terminarla
      return 0.3; // la página empieza a entrar mientras la cortina sube
    },
  };
  // Al volver con el botón atrás, la página viene de caché: quitar cortinas viejas
  addEventListener('pageshow', (e) => { if (e.persisted) document.querySelectorAll('.wipe').forEach((w) => w.remove()); });
})();
