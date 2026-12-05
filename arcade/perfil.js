'use strict';
const nick = document.getElementById('nick');
const estado = document.getElementById('estado');
try { nick.value = localStorage.getItem('gameon-apodo') || ''; } catch { /* sin almacenamiento */ }
document.getElementById('perfil').addEventListener('submit', (e) => {
  e.preventDefault();
  try { localStorage.setItem('gameon-apodo', nick.value.trim()); location.href = 'arcade.html'; }
  catch { estado.textContent = 'Tu navegador no permite guardar datos.'; }
});
document.getElementById('borrar').addEventListener('click', () => {
  try { Object.keys(localStorage).filter((k) => k.startsWith('gameon-')).forEach((k) => localStorage.removeItem(k)); } catch { /* sin almacenamiento */ }
  nick.value = ''; estado.textContent = 'Datos borrados.';
});
