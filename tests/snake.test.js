import test from 'node:test';
import assert from 'node:assert/strict';
import { nuevo, paso, girar } from '../arcade/snake.js';
test('avanza y come', () => { const s = nuevo(); s.comida = { x: 6, y: 10 }; paso(s); assert.equal(s.puntos, 10); assert.equal(s.cuerpo.length, 4); });
test('no permite invertir la dirección', () => { const s = nuevo(); girar(s, { x: -1, y: 0 }); paso(s); assert.equal(s.cuerpo[0].x, 6); });
test('termina al chocar con el borde', () => { const s = nuevo(); s.comida = { x: 0, y: 0 }; for (let i = 0; i < 25; i++) paso(s); assert.ok(s.fin); });
