import { N, nuevo, girar, paso } from './snake.js';
const $ = (id) => document.getElementById(id);
const leer = (k) => { try { return Number(localStorage.getItem(k)) || 0; } catch { return 0; } };
const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };
let apodo = 'Jugador';
try { apodo = localStorage.getItem('gameon-apodo') || apodo; } catch { /* sin almacenamiento */ }
$('apodo').textContent = apodo;

// Pestañas
const detener = [];
document.querySelectorAll('[data-juego]').forEach((b) => b.addEventListener('click', () => {
  detener.forEach((f) => f());
  document.querySelectorAll('[data-juego]').forEach((x) => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('.panel').forEach((p) => { p.hidden = p.id !== b.dataset.juego; });
}));

// Snake
const ctx = $('lienzo').getContext('2d');
let s = nuevo(); let reloj = null;
function dibujar() {
  const t = $('lienzo').width / N;
  ctx.fillStyle = '#0b1026'; ctx.fillRect(0, 0, t * N, t * N);
  if (s.comida) { ctx.fillStyle = '#ffb320'; ctx.fillRect(s.comida.x * t + 3, s.comida.y * t + 3, t - 6, t - 6); }
  s.cuerpo.forEach((c, i) => { ctx.fillStyle = i ? '#8a4bff' : '#4ce0c3'; ctx.fillRect(c.x * t + 1, c.y * t + 1, t - 2, t - 2); });
  $('s-puntos').textContent = s.puntos; $('s-record').textContent = leer('gameon-snake');
}
function pausar() { clearTimeout(reloj); reloj = null; $('s-boton').textContent = s.fin ? 'Jugar otra vez' : 'Jugar'; }
function ciclo() {
  paso(s);
  if (s.puntos > leer('gameon-snake')) guardar('gameon-snake', s.puntos);
  dibujar();
  if (s.fin) { $('s-estado').textContent = `Fin del juego, ${apodo}: ${s.puntos} puntos.`; return pausar(); }
  reloj = setTimeout(ciclo, Math.max(70, 150 - s.puntos / 3));
}
$('s-boton').addEventListener('click', () => {
  if (reloj) return pausar();
  if (s.fin) s = nuevo();
  $('s-estado').textContent = 'Usa flechas, WASD o los botones.';
  $('s-boton').textContent = 'Pausar'; reloj = setTimeout(ciclo, 150);
});
const DIR = { arriba: { x: 0, y: -1 }, abajo: { x: 0, y: 1 }, izquierda: { x: -1, y: 0 }, derecha: { x: 1, y: 0 } };
const TECLAS = { ArrowUp: 'arriba', w: 'arriba', ArrowDown: 'abajo', s: 'abajo', ArrowLeft: 'izquierda', a: 'izquierda', ArrowRight: 'derecha', d: 'derecha' };
addEventListener('keydown', (e) => { const d = TECLAS[e.key]; if (d && reloj) { e.preventDefault(); girar(s, DIR[d]); } });
document.querySelectorAll('[data-dir]').forEach((b) => b.addEventListener('click', () => girar(s, DIR[b.dataset.dir])));
document.addEventListener('visibilitychange', () => { if (document.hidden && reloj) pausar(); });
detener.push(pausar); dibujar();

// Memoria
let abiertas = []; let movimientos = 0; let parejas = 0; let espera;
function barajar(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function memoria() {
  clearTimeout(espera); abiertas = []; movimientos = 0; parejas = 0;
  const iconos = ['🎮', '🕹️', '👾', '🐉', '⚔️', '🚀', '🤖', '🍜'];
  $('m-estado').textContent = 'Encuentra las 8 parejas.';
  $('tablero').replaceChildren(...barajar([...iconos, ...iconos]).map((icono, i) => {
    const b = document.createElement('button');
    b.className = 'carta'; b.type = 'button'; b.textContent = '?'; b.setAttribute('aria-label', `Carta ${i + 1}, oculta`);
    b.addEventListener('click', () => {
      if (abiertas.length === 2 || b.textContent !== '?') return;
      b.textContent = icono; b.setAttribute('aria-label', `Carta ${i + 1}, ${icono}`); abiertas.push({ b, icono, i });
      if (abiertas.length < 2) return;
      movimientos++;
      const [x, y] = abiertas;
      if (x.icono === y.icono) {
        parejas++; abiertas = []; x.b.classList.add('ok'); y.b.classList.add('ok');
        $('m-estado').textContent = parejas === 8 ? `🏆 ¡Completado en ${movimientos} movimientos!` : `Parejas: ${parejas}/8 · Movimientos: ${movimientos}`;
      } else espera = setTimeout(() => { abiertas.forEach((c) => { c.b.textContent = '?'; c.b.setAttribute('aria-label', `Carta ${c.i + 1}, oculta`); }); abiertas = []; }, 800);
    });
    return b;
  }));
}
$('m-boton').addEventListener('click', memoria); memoria();

// Reflejos
let tEspera; let inicio = 0;
const zona = $('zona');
function reposo(texto = 'Pulsa para empezar') { clearTimeout(tEspera); tEspera = null; inicio = 0; zona.className = 'zona'; zona.textContent = texto; $('r-record').textContent = leer('gameon-reflejos') || '—'; }
zona.addEventListener('click', () => {
  if (inicio) {
    const ms = Math.round(performance.now() - inicio); const mejor = leer('gameon-reflejos');
    if (!mejor || ms < mejor) guardar('gameon-reflejos', ms);
    return reposo(`${ms} ms. Pulsa para repetir`);
  }
  if (tEspera) return reposo('¡Muy pronto! Pulsa para repetir');
  zona.className = 'zona espera'; zona.textContent = 'Espera el verde…';
  tEspera = setTimeout(() => { inicio = performance.now(); zona.className = 'zona ya'; zona.textContent = '¡YA!'; }, 1200 + Math.random() * 2500);
});
detener.push(() => reposo()); reposo();
