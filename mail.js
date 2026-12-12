// Botones de correo: abren un correo nuevo con la dirección, el asunto y un saludo ya escritos.
// En computador se abre Gmail en una pestaña (un enlace mailto: no hace nada si el equipo no tiene
// un programa de correo configurado, que es lo más común). En el celular se usa mailto:, que abre
// la app de correo que la persona tenga (Gmail, Outlook, Correo).
// Uso: <a data-mail href="mailto:…">. Se ejecuta también sobre lo que se pinta después (proyecto.js).
(() => {
  const TO = 'josepabloarevalo2819@gmail.com';
  const SUBJECT = 'Proyecto de diseño';
  const BODY = 'Hola José Pablo, vi tu portafolio y quiero hablar de un proyecto.\n\n';
  const q = (s) => encodeURIComponent(s);
  const WEB = `https://mail.google.com/mail/?view=cm&fs=1&to=${TO}&su=${q(SUBJECT)}&body=${q(BODY)}`;
  const APP = `mailto:${TO}?subject=${q(SUBJECT)}&body=${q(BODY)}`;

  // El enlace queda como mailto: (funciona sin JavaScript); en computador, el clic abre Gmail.
  // Se decide al hacer clic, no al cargar: así responde al dispositivo que de verdad se está usando.
  window.Mail = { wire(scope = document) { scope.querySelectorAll('a[data-mail]').forEach((a) => { a.href = APP; }); } };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-mail]');
    if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || matchMedia('(pointer: coarse)').matches) return;
    e.preventDefault();
    window.open(WEB, '_blank', 'noopener');
  });
  // Copiar la dirección: para quien prefiere escribir desde su propio correo
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch (err) { return; }
    const label = b.querySelector('[data-copy-label]') || b, was = label.textContent;
    label.textContent = 'Copiado'; b.classList.add('is-done');
    setTimeout(() => { label.textContent = was; b.classList.remove('is-done'); }, 1600);
  });
  if (document.readyState !== 'loading') Mail.wire(); else document.addEventListener('DOMContentLoaded', () => Mail.wire());
})();
