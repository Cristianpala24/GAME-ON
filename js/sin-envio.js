// Intercepta los formularios de Nicepage antes de que envíen datos a terceros.
'use strict';
window.addEventListener('submit', (e) => {
  const form = e.target;
  if (!form.matches('.u-form form')) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  let aviso = form.querySelector('.go-aviso');
  if (!aviso) { aviso = document.createElement('p'); aviso.className = 'go-aviso'; aviso.setAttribute('role', 'status'); form.append(aviso); }
  aviso.textContent = 'La suscripción aún no está activa y no enviamos ni guardamos tu correo. Escríbenos a comunidadesgameon@gmail.com.';
  form.reset();
}, true);
