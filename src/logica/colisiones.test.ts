import { describe, expect, it } from 'vitest';
import { OBSTACULOS, RADIO_VISITANTE, SALIDA } from '../datos/sala.ts';
import {
  chocaConRectangulo,
  moverConColisiones,
  resolverColisiones,
} from './colisiones.ts';
import type { Punto, Rectangulo } from './geometria.ts';
import { calcularDesplazamiento } from './movimiento.ts';

const R = 0.3;
// Una pared fina de norte a sur en x = 0.
const PARED: Rectangulo = { minX: 0, maxX: 0.2, minZ: -5, maxZ: 5 };

function noChoca(p: Punto, obstaculos: readonly Rectangulo[]): boolean {
  return obstaculos.every((o) => !chocaConRectangulo(p, R - 1e-9, o));
}

describe('colisiones', () => {
  it('no atraviesa una pared', () => {
    const fin = moverConColisiones({ x: -1, z: 0 }, { x: 2, z: 0 }, R, [PARED]);
    expect(fin.x).toBeCloseTo(-R);
    expect(fin.z).toBeCloseTo(0);
  });

  it('se desliza a lo largo de la pared al andar en diagonal', () => {
    const fin = moverConColisiones({ x: -0.5, z: 0 }, { x: 1, z: 1 }, R, [
      PARED,
    ]);
    expect(fin.x).toBeCloseTo(-R);
    expect(fin.z).toBeCloseTo(1);
  });

  it('un paso enorme (fotograma lento) no hace túnel', () => {
    const fin = moverConColisiones({ x: -1, z: 0 }, { x: 10, z: 0 }, R, [
      PARED,
    ]);
    expect(fin.x).toBeLessThan(0);
  });

  it('en una esquina interior queda fuera de las dos paredes', () => {
    const otra: Rectangulo = { minX: -5, maxX: 0.2, minZ: 0, maxZ: 0.2 };
    const fin = moverConColisiones({ x: -1, z: -1 }, { x: 2, z: 2 }, R, [
      PARED,
      otra,
    ]);
    expect(noChoca(fin, [PARED, otra])).toBe(true);
    expect(fin.x).toBeCloseTo(-R);
    expect(fin.z).toBeCloseTo(-R);
  });

  it('si aparece dentro de un obstáculo, sale por el lado más cercano', () => {
    const caja: Rectangulo = { minX: 0, maxX: 2, minZ: 0, maxZ: 2 };
    const fuera = resolverColisiones({ x: 0.1, z: 1 }, R, [caja]);
    expect(fuera.x).toBeCloseTo(-R);
    expect(fuera.z).toBe(1);
  });

  it('no queda atrapado: tras chocar puede alejarse de la pared', () => {
    const pegado = moverConColisiones({ x: -1, z: 0 }, { x: 2, z: 0 }, R, [
      PARED,
    ]);
    const lejos = moverConColisiones(pegado, { x: -1, z: 0 }, R, [PARED]);
    expect(lejos.x).toBeCloseTo(pegado.x - 1);
  });

  it('en la sala real, andar 60 s en cualquier dirección no sale nunca de ella', () => {
    for (let angulo = 0; angulo < 2 * Math.PI; angulo += Math.PI / 8) {
      let p = SALIDA.posicion;
      for (let i = 0; i < 600; i++) {
        const d = calcularDesplazamiento(
          { avance: 1, lateral: 0.3, giro: 0 },
          angulo + i * 0.01,
          0.1,
        );
        p = moverConColisiones(p, d, RADIO_VISITANTE, OBSTACULOS);
        expect(Math.abs(p.x)).toBeLessThanOrEqual(10 - RADIO_VISITANTE + 1e-6);
        expect(Math.abs(p.z)).toBeLessThanOrEqual(6 - RADIO_VISITANTE + 1e-6);
      }
    }
  });

  it('en la sala real, no cruza el tabique de una mitad a la otra', () => {
    // Desde la mitad sur, andar recto al norte junto a la pared oeste.
    const fin = moverConColisiones(
      { x: -8, z: 3 },
      { x: 0, z: -6 },
      RADIO_VISITANTE,
      OBSTACULOS,
    );
    expect(fin.z).toBeGreaterThan(0);
  });
});
