// Sistema único de movimiento al hacer scroll (home y proyectos).
// TODO va ligado al scroll: cada elemento se mueve mientras bajas, al ritmo de quien lee, y vuelve atrás
// si subes. Antes había dos niveles mezclados (unos ligados al scroll, otros que entraban de una vez y ya
// habían terminado cuando llegabas), y por eso unas partes se veían quietas.
// Papeles, marcados con data-a:
//   lines  → títulos: letra a letra, cada una sube desde la máscara de su línea con un leve giro.
//   fade   → rótulos: solo aparecen, sin moverse.
//   fill   → párrafos: las palabras se encienden de tenue a pleno. El texto que se lee no se mueve.
//   up     → datos, botones: suben un poco. Los que comparten fila llegan en ola, no en bloque.
//   row    → filas con línea superior (índice, notas, datos): la línea se dibuja y el contenido sube detrás.
//   piece  → piezas: una máscara se abre sobre ellas mientras la imagen se aleja (1,3×→1×); en escritorio,
//            cada columna flota a su propia profundidad y todas se inclinan con la velocidad del scroll.
//   expand → pieza ancha: se abre de una ventana a la pieza completa; en escritorio se queda fija mientras tanto.
// Cada recorrido termina cuando el elemento está en el tercio inferior de la pantalla: al leerlo, ya está quieto.
(() => {
  const G = window.gsap;
  const ST = (trigger, start, end, extra) => ({ trigger, start, end, scrub: 0.5, ...extra });

  // Letras vivas: con el mouse cerca, las letras de un título se aligeran y toman el color de la página
  // (variable --t, que leen font-variation-settings y color en el CSS de .tw). Solo con mouse o trackpad.
  const LIVE = new Map(), fineP = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let px = -1e4, py = -1e4, liveOn = false;
  const startLive = () => {
    if (liveOn || !fineP || !G || matchMedia('(prefers-reduced-motion: reduce)').matches) return; liveOn = true;
    addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; }, { passive: true });
    document.addEventListener('pointerleave', () => { px = py = -1e4; });
    G.ticker.add(() => {
      LIVE.forEach((o, el) => {
        if (!el.isConnected) { LIVE.delete(el); return; }
        const r = el.getBoundingClientRect();
        const near = py > r.top - 160 && py < r.bottom + 160 && px > r.left - 160 && px < r.right + 160;
        if (!near && !o.any) return;
        o.any = false;
        o.chars.forEach((c, i) => {
          let tgt = 0;
          if (near) { const q = c.getBoundingClientRect(), d = Math.hypot(q.left + q.width / 2 - px, (q.top + q.height / 2 - py) * 1.2); tgt = Math.max(0, 1 - d / 170) ** 1.6; }
          const v = o.v[i] + (tgt - o.v[i]) * 0.14, nv = Math.abs(v) < 0.003 ? 0 : v;
          if (nv !== o.v[i]) { o.v[i] = nv; c.style.setProperty('--t', nv.toFixed(3)); }
          if (nv) o.any = true;
        });
      });
    });
  };
  const live = (el, chars) => { if (!fineP) return; LIVE.set(el, { chars, v: chars.map(() => 0), any: false }); startLive(); };

  window.Reveal = function (root = document) {
    if (!G) return;
    G.registerPlugin(ScrollTrigger, SplitText);
    const desk = matchMedia('(min-width: 1100px)').matches;

    // Títulos: cada letra sube desde la máscara de su línea, con un leve giro que se endereza al llegar.
    // autoSplit vuelve a dividir si cambia el ancho (girar el celular) y rehace su animación.
    root.querySelectorAll('[data-a="lines"]').forEach((el) => {
      // Mientras sube, cada letra pasa de trazo fino a su peso completo (eje wght, variable --w): la tinta llega con ella
      SplitText.create(el, { type: 'lines,words,chars', mask: 'lines', linesClass: 'mask-line', charsClass: 'tw', autoSplit: true,
        // (en el celular sin el cambio de peso: rehacer el texto en cada cuadro del scroll lo frenaba)
        onSplit: (s) => { Reveal.live(el, s.chars); return G.fromTo(s.chars, { yPercent: 118, rotation: 7, ...(desk ? { '--w': 240 } : {}) }, { yPercent: 0, rotation: 0, ...(desk ? { '--w': 700 } : {}), transformOrigin: '0% 100%', ease: 'power3.out',
          stagger: { amount: Math.min(0.9, s.chars.length * 0.025) }, scrollTrigger: ST(el, 'top 96%', 'top 62%') }); } });
    });

    root.querySelectorAll('[data-a="fade"]').forEach((el) => {
      G.from(el, { opacity: 0, ease: 'none', scrollTrigger: ST(el, 'top 97%', 'top 80%') });
    });

    // Párrafos: divididos en palabras (no en líneas), así que se reacomodan solos si cambia el ancho
    root.querySelectorAll('[data-a="fill"]').forEach((el) => {
      const sp = new SplitText(el, { type: 'words', wordsClass: 'w' });
      const long = sp.words.length > 30;
      G.fromTo(sp.words, { opacity: 0.16 }, { opacity: 1, ease: 'none', stagger: 0.1,
        scrollTrigger: ST(el, 'top 90%', long ? 'bottom 55%' : 'bottom 62%') });
    });

    // Apoyo: los hermanos de una misma fila arrancan escalonados (3 % de pantalla entre uno y otro)
    root.querySelectorAll('[data-a="up"]').forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => c.dataset.a === 'up');
      const i = Math.min(sibs.indexOf(el), 5);
      G.from(el, { opacity: 0, y: 28, ease: 'power2.out', scrollTrigger: ST(el, `top ${98 - i * 3}%`, `top ${80 - i * 3}%`) });
    });

    // Filas (índice de trabajo, notas, datos): la línea superior se dibuja de izquierda a derecha y el
    // contenido sube detrás de ella. Las que comparten renglón arrancan escalonadas; las de una lista
    // vertical ya llegan una tras otra porque cada una tiene su propio disparador.
    root.querySelectorAll('[data-a="row"]').forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => c.dataset.a === 'row');
      const i = Math.min(sibs.slice(0, sibs.indexOf(el)).filter((s) => s.offsetTop === el.offsetTop).length, 3);
      // La línea es un fondo de 1 px (no un borde): se puede dibujar sin tocar el diseño de la fila
      G.set(el, { borderTopColor: 'transparent', backgroundImage: 'linear-gradient(var(--hair), var(--hair))', backgroundRepeat: 'no-repeat', backgroundPosition: '0 0' });
      G.timeline({ scrollTrigger: ST(el, `top ${98 - i * 4}%`, `top ${74 - i * 4}%`) })
        .fromTo(el, { backgroundSize: '0% 1px' }, { backgroundSize: '100% 1px', ease: 'power2.inOut', duration: 1 }, 0)
        .from(el.children, { opacity: 0, y: 24, ease: 'power2.out', duration: 0.7, stagger: 0.08 }, 0.22);
    });

    // Piezas: suben mientras una máscara se abre sobre ellas y la imagen se aleja de un primer plano (1,3×→1×).
    // Al terminar, la máscara se suelta y la pieza queda completa con su sombra.
    const OPEN = 'inset(0% 0% 0% 0% round 4px)', FREE = 'inset(-30% -30% -30% -30% round 4px)';
    const unveil = (p, clipFrom, from, trigger) => {
      const frame = p.querySelector('.frame') || p, img = frame.querySelector('img');
      const tl = G.timeline({ scrollTrigger: trigger });
      // Celular: sin máscara (repintar la imagen en cada cuadro frena el scroll); sube, aparece y se aleja,
      // todo en propiedades que mueve la tarjeta gráfica
      if (!desk) {
        return tl.fromTo(p, { opacity: 0, x: 0, xPercent: 0, rotation: 0, ...from, y: Math.min(60, from.y || 0) }, { opacity: 1, y: 0, ease: 'power2.out', duration: 1 }, 0)
          .fromTo(img, { scale: 1.05 }, { scale: 1, ease: 'power2.out', duration: 1 }, 0);
      }
      tl.fromTo(p, { opacity: 0, x: 0, y: 0, xPercent: 0, rotation: 0, ...from }, { opacity: 1, x: 0, y: 0, xPercent: 0, rotation: 0, ease: 'power2.out', duration: 1 }, 0)
        .fromTo(frame, { clipPath: clipFrom }, { clipPath: OPEN, ease: 'power3.inOut', duration: 0.94 }, 0)
        .fromTo(img, { scale: 1.06 }, { scale: 1, ease: 'power2.out', duration: 1 }, 0)
        .set(frame, { clipPath: FREE }, 1);
      return tl;
    };
    root.querySelectorAll('[data-a="piece"]').forEach((p) => {
      const reel = p.closest('.reel'), track = reel && reel._track;
      if (track && p.getBoundingClientRect().left > innerWidth * 0.8) {
        // En la fila fijada: cada pieza ya está en su lugar (nunca se separa de la anterior); mientras entra
        // por el borde, su máscara se abre de izquierda a derecha y la imagen se aleja. Termina antes del
        // último cuarto de la pantalla, así nunca queda un hueco vacío en la fila.
        unveil(p, 'inset(0% 100% 0% 0% round 4px)', { opacity: 0.35 },
          { trigger: p, containerAnimation: track, start: 'left 100%', end: 'left 78%', scrub: 0.3 });
      } else if (reel) {
        // Las primeras de la fila suben con ella, en ola
        const i = Math.min(7, [...reel.querySelectorAll('[data-a="piece"]')].indexOf(p));
        unveil(p, 'inset(100% 0% 0% 0% round 4px)', { y: 110 }, ST(reel, `top ${104 - i * 5}%`, `top ${62 - i * 5}%`));
      } else {
        unveil(p, 'inset(100% 0% 0% 0% round 4px)', { y: 90 }, ST(p, 'top 104%', 'top 60%'));
      }
    });

    // Imágenes vivas (solo con mouse): la pieza se inclina hacia el cursor como una lámina que se toma con la
    // mano, y un brillo la recorre donde está el cursor. Referencia: «Tilt Card» (Spell) en 21st.
    if (desk && matchMedia('(pointer: fine)').matches) {
      root.querySelectorAll('.zoom .frame, .hero-piece > .frame').forEach((fr) => {
        if (fr.querySelector('.glare')) return;
        const gl = document.createElement('i'); gl.className = 'glare'; gl.setAttribute('aria-hidden', 'true'); fr.append(gl);
        G.set(fr, { transformPerspective: 1000 });
        const rx = G.quickTo(fr, 'rotationX', { duration: 0.7, ease: 'power3' }), ry = G.quickTo(fr, 'rotationY', { duration: 0.7, ease: 'power3' });
        const k = fr.closest('.is-cat') ? 7 : 9; // las páginas pequeñas del catálogo se inclinan un poco menos
        fr.addEventListener('pointermove', (e) => {
          const r = fr.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height;
          ry((u - 0.5) * k); rx((0.5 - v) * k);
          fr.style.setProperty('--gx', (u * 100).toFixed(1) + '%'); fr.style.setProperty('--gy', (v * 100).toFixed(1) + '%');
          fr.classList.add('is-tilt');
        });
        fr.addEventListener('pointerleave', () => { rx(0); ry(0); fr.classList.remove('is-tilt'); });
      });
    }

    // Al salir por arriba, cada pieza se aleja y se apaga: la atención pasa a la que viene
    root.querySelectorAll('.grid [data-a="piece"], .cat [data-a="piece"]').forEach((p) => {
      const fr = p.querySelector('.frame');
      G.fromTo(fr, { opacity: 1, scale: 1 }, { opacity: 0.25, scale: 0.92, ease: 'none', immediateRender: false, scrollTrigger: ST(p, 'bottom 32%', 'bottom -8%') });
    });

    if (desk) {
      // Catálogo: cada columna avanza a su propia velocidad, como planos a distinta distancia
      root.querySelectorAll('.cat').forEach((cat) => {
        const cols = getComputedStyle(cat).gridTemplateColumns.split(' ').length, speed = [0, 22, 9, 30, 14, 26];
        cat.querySelectorAll('[data-a="piece"]').forEach((p, i) => {
          const s = speed[i % cols];
          if (s) G.fromTo(p, { yPercent: s / 2 }, { yPercent: -s / 2, ease: 'none', scrollTrigger: ST(cat, 'top bottom', 'bottom top', { scrub: 0.8 }) });
        });
      });
      // Profundidad: cada columna de una cuadrícula avanza a su propia velocidad (leve, 4–9 %).
      // yPercent no choca con el «y» de la entrada: GSAP los suma.
      root.querySelectorAll('.grid').forEach((grid) => {
        const cols = parseInt(getComputedStyle(grid).getPropertyValue('--cols')) || 3;
        const speed = cols < 2 ? [6] : [4, 9, 6.5, 8];
        grid.querySelectorAll('[data-a="piece"]').forEach((p, i) => {
          const s = speed[i % speed.length];
          G.fromTo(p, { yPercent: s / 2 }, { yPercent: -s / 2, ease: 'none', scrollTrigger: ST(grid, 'top bottom', 'bottom top', { scrub: 0.6 }) });
        });
      });
    }

    // Pieza ancha: se abre desde una ventana redondeada hasta su tamaño completo mientras la imagen se aleja.
    // En escritorio la pieza se queda fija en pantalla mientras se abre: el scroll «abre el telón».
    root.querySelectorAll('[data-a="expand"]').forEach((fig) => {
      const frame = fig.querySelector('.frame') || fig, img = frame.querySelector('img');
      const wide = !!fig.closest('.wide'); // «Siguiente proyecto» también se abre, pero no se fija y conserva su zoom al señalarlo
      const trigger = desk && wide
        ? { trigger: fig, start: 'center 54%', end: '+=70%', pin: true, scrub: 0.6, refreshPriority: 1 }
        : ST(fig, 'top 96%', 'center 55%');
      const tl = G.timeline({ scrollTrigger: trigger })
        .fromTo(fig, { opacity: 0.2 }, { opacity: 1, ease: 'none', duration: 0.2 }, 0);
      // En el celular la ventana se abre con escala (la mueve la tarjeta gráfica), no con máscara
      if (desk) tl.fromTo(frame, { clipPath: 'inset(22% 30% 22% 30% round 18px)' }, { clipPath: OPEN, ease: 'power2.inOut', duration: 0.94 }, 0).set(frame, { clipPath: FREE }, 1);
      else tl.fromTo(frame, { scale: 0.62 }, { scale: 1, ease: 'power2.inOut', duration: 0.94 }, 0);
      if (wide) tl.fromTo(img, { scale: 1.08 }, { scale: 1, ease: 'power2.out', duration: 1 }, 0);
    });

    // Las piezas se inclinan apenas según la velocidad del scroll (hasta 3,5°) y se enderezan al detenerse:
    // la página responde a la mano de quien la recorre. Solo con mouse o trackpad en escritorio.
    if (desk && matchMedia('(pointer: fine)').matches) {
      const frames = [...root.querySelectorAll('.piece .frame')];
      // La fila horizontal no se inclina: al avanzar de lado, la inclinación hacía ver las piezas desalineadas
      const flat = frames.filter((f) => !f.closest('.reel'));
      const sy = flat.length && G.quickSetter(flat, 'skewY', 'deg');
      const lean = { k: 0 }, clamp = G.utils.clamp(-3.5, 3.5);
      const apply = () => { if (sy) sy(lean.k); };
      if (flat.length) ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => {
        const k = clamp(s.getVelocity() / -450);
        if (Math.abs(k) > Math.abs(lean.k)) { lean.k = k; G.to(lean, { k: 0, duration: 0.9, ease: 'power3', overwrite: true, onUpdate: apply }); }
      } });
    }

    // Avance de lectura: una línea fina arriba, del color de la página, que crece mientras bajas
    if (!document.querySelector('.progress')) {
      const bar = document.createElement('div');
      bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true');
      document.body.append(bar);
      G.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
    }
  };

  window.Reveal.live = live;

  // Con teclado, un enlace o botón que recibe el foco se lleva al centro: ahí ya terminó su entrada y se ve completo
  document.addEventListener('focusin', (e) => {
    const el = e.target.closest && e.target.closest('[data-a] a, a[data-a], [data-a] button');
    if (!el || el.closest('dialog')) return;
    const r = el.getBoundingClientRect();
    if (r.top > innerHeight * 0.7 || r.bottom < 0) {
      if (window.Smooth && Smooth.s) Smooth.s.scrollTo(el, true, 'center center');
      else el.scrollIntoView({ block: 'center' });
    }
  });
})();
