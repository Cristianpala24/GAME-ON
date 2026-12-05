// Lógica pura de Snake.
export const N = 20;
const igual = (a, b) => a.x === b.x && a.y === b.y;
export function comidaLibre(cuerpo, azar = Math.random) {
  const libres = [];
  for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) if (!cuerpo.some((c) => c.x === x && c.y === y)) libres.push({ x, y });
  return libres.length ? libres[Math.floor(azar() * libres.length)] : null;
}
export function nuevo() {
  const cuerpo = [{ x: 5, y: 10 }, { x: 4, y: 10 }, { x: 3, y: 10 }];
  return { cuerpo, dir: { x: 1, y: 0 }, siguiente: { x: 1, y: 0 }, comida: comidaLibre(cuerpo), puntos: 0, fin: false };
}
export function girar(s, d) { if (d.x + s.dir.x !== 0 || d.y + s.dir.y !== 0) s.siguiente = d; }
export function paso(s) {
  if (s.fin) return s;
  s.dir = s.siguiente;
  const cabeza = { x: s.cuerpo[0].x + s.dir.x, y: s.cuerpo[0].y + s.dir.y };
  const come = s.comida && igual(cabeza, s.comida);
  const resto = come ? s.cuerpo : s.cuerpo.slice(0, -1);
  if (cabeza.x < 0 || cabeza.y < 0 || cabeza.x >= N || cabeza.y >= N || resto.some((c) => igual(c, cabeza))) { s.fin = true; return s; }
  s.cuerpo = [cabeza, ...resto];
  if (come) { s.puntos += 10; s.comida = comidaLibre(s.cuerpo); if (!s.comida) s.fin = true; }
  return s;
}
