// Desplazamiento suave (ScrollSmoother, de GSAP): la página se desliza con algo de inercia en vez de saltar
// a cada golpe de la rueda del mouse.
// Solo en escritorio con mouse o trackpad: en celular el dedo ya da su propio deslizamiento natural, y
// tocarlo se siente raro. Con «movimiento reducido» activado no se usa.
// Lo fijo (barra de arriba, cortina, categorías abiertas, vista previa) vive fuera de #smooth-wrapper.
(() => {
  const G = window.gsap;
  window.Smooth = {
    s: null,
    init() {
      if (!G || !window.ScrollSmoother || !document.getElementById('smooth-wrapper')) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      G.registerPlugin(ScrollTrigger, ScrollSmoother);
      G.matchMedia().add('(min-width: 1100px) and (pointer: fine)', () => {
        this.s = ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 0.85, effects: false });
        // Si se llegó con un ancla (p. ej. index.html#contacto), ir allí sin animación
        const t = this.target(location.hash);
        if (t) requestAnimationFrame(() => this.s && this.s.scrollTo(t, false, 'top top'));
        return () => { if (this.s) this.s.kill(); this.s = null; };
      });
      // Enlaces internos (Sobre mí, Contacto, Saltar al contenido): deslizar hasta la sección.
      // Sin esto el navegador saltaría de golpe y el suavizado tendría que alcanzarlo.
      document.addEventListener('click', (e) => {
        if (!this.s) return;
        const a = e.target.closest('a[href^="#"]'); const t = a && this.target(a.getAttribute('href'));
        if (!t) return;
        e.preventDefault();
        this.s.scrollTo(t, true, 'top top');
        if (a.classList.contains('skip')) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
      });
    },
    // Solo las anclas que están dentro del contenido que se desliza (no las categorías, que son ventanas aparte)
    target(hash) {
      if (!hash || hash.length < 2) return null;
      const t = document.getElementById(decodeURIComponent(hash.slice(1)));
      return t && document.getElementById('smooth-content').contains(t) ? t : null;
    },
    // Con una categoría abierta, la página de atrás no se mueve
    pause(on) { if (this.s) this.s.paused(on); },
  };
})();
