// Mejoras de Game On: formularios honestos, búsqueda y filtros. Sin dependencias.
'use strict';
(() => {
  const CORREO = 'comunidadesgameon@gmail.com';
  const aviso = (donde, texto) => {
    let p = donde.parentElement.querySelector('.go-aviso');
    if (!p) { p = document.createElement('p'); p.className = 'go-aviso'; p.setAttribute('role', 'status'); p.style.cssText = 'color:#ffb320;text-align:center;margin-top:1rem'; donde.after(p); }
    p.textContent = texto;
  };
  // Contacto: abre el correo del visitante (no hay servidor que reciba datos).
  document.querySelectorAll('.contact-form').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const [nombre, correo, motivo, mensaje] = [...f.querySelectorAll('input, textarea')].map((c) => c.value.trim());
    if (!nombre || !mensaje) return aviso(f, 'Escribe al menos tu nombre y el mensaje.');
    location.href = `mailto:${CORREO}?subject=${encodeURIComponent(motivo || 'Contacto Game On')}&body=${encodeURIComponent(`${mensaje}\n\n${nombre} ${correo}`)}`;
    aviso(f, 'Se abrirá tu aplicación de correo para completar el envío.');
  }));
  document.querySelectorAll('.newsletter-form').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    aviso(f, `El boletín aún no está activo y no guardamos tu correo. Escríbenos a ${CORREO}.`);
  }));
  // Búsqueda y categorías sobre las publicaciones de la página.
  const posts = [...document.querySelectorAll('.blog-item, .big-blog-item')];
  if (!posts.length) return;
  const filtrar = (q) => {
    const t = q.trim().toLowerCase();
    let n = 0;
    posts.forEach((p) => { const ok = p.textContent.toLowerCase().includes(t); p.style.display = ok ? '' : 'none'; if (ok) n++; });
    aviso(posts[posts.length - 1], t ? (n ? `${n} resultado(s) para "${q}"` : `Sin resultados para "${q}". Pulsa el filtro de nuevo para ver todo.`) : '');
  };
  let activo = '';
  document.querySelectorAll('.blog-filter a').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault(); activo = activo === a.textContent ? '' : a.textContent; filtrar(activo);
  }));
  document.querySelectorAll('.search-widget').forEach((f) => {
    f.addEventListener('submit', (e) => e.preventDefault());
    f.addEventListener('input', (e) => filtrar(e.target.value));
  });
})();
