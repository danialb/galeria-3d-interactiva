import { describe, expect, it } from 'vitest';
import {
  ANCHO_SALA,
  FONDO_SALA,
  HUECOS,
  MUEBLES,
  OBSTACULOS,
  PAREDES,
  RADIO_VISITANTE,
  SALIDA,
  FUENTE_MUSICA,
} from './sala.ts';
import type { Punto, Rectangulo } from '../logica/geometria.ts';

function dentroDeLaSala(p: Punto, margen = 0): boolean {
  return (
    Math.abs(p.x) <= ANCHO_SALA / 2 - margen &&
    Math.abs(p.z) <= FONDO_SALA / 2 - margen
  );
}

function chocaCirculo(p: Punto, radio: number, r: Rectangulo): boolean {
  const cx = Math.max(r.minX, Math.min(p.x, r.maxX));
  const cz = Math.max(r.minZ, Math.min(p.z, r.maxZ));
  return Math.hypot(p.x - cx, p.z - cz) < radio;
}

describe('plano de la sala', () => {
  it('tiene 8 huecos para obras, sin repetir', () => {
    expect(HUECOS).toHaveLength(8);
    expect(new Set(HUECOS.map((h) => h.id)).size).toBe(8);
  });

  it('cuelga cada hueco en la cara interior de una pared, mirando hacia dentro', () => {
    for (const hueco of HUECOS) {
      expect(dentroDeLaSala(hueco.centro)).toBe(true);
      expect(Math.hypot(hueco.normal.x, hueco.normal.z)).toBeCloseTo(1);
      // Un paso hacia la normal queda dentro de la sala y lejos de la pared.
      const delante = {
        x: hueco.centro.x + hueco.normal.x,
        z: hueco.centro.z + hueco.normal.z,
      };
      expect(dentroDeLaSala(delante, 0.5)).toBe(true);
    }
  });

  it('deja los muebles dentro de la sala y sin tocar paredes', () => {
    for (const mueble of MUEBLES) {
      expect(dentroDeLaSala(mueble.centro, mueble.ancho / 2)).toBe(true);
      for (const pared of PAREDES) {
        expect(chocaCirculo(mueble.centro, 0.1, pared.rect)).toBe(false);
      }
    }
  });

  it('pone la fuente de música dentro de la sala, lejos de las paredes', () => {
    expect(dentroDeLaSala(FUENTE_MUSICA.centro, 1)).toBe(true);
    for (const obstaculo of OBSTACULOS) {
      expect(chocaCirculo(FUENTE_MUSICA.centro, 0.5, obstaculo)).toBe(false);
    }
  });

  it('pone el punto de salida dentro y sin chocar con nada', () => {
    expect(dentroDeLaSala(SALIDA.posicion, RADIO_VISITANTE)).toBe(true);
    for (const obstaculo of OBSTACULOS) {
      expect(chocaCirculo(SALIDA.posicion, RADIO_VISITANTE, obstaculo)).toBe(
        false,
      );
    }
  });
});
