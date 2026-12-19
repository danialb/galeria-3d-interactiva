import { describe, expect, it } from 'vitest';
import {
  DISTANCIA,
  elegirObraCercana,
  MARGEN_DISTANCIA,
  type ObraEnPared,
} from './proximidad.ts';

// Dos cuadros en la pared norte (z = 0), mirando al sur (+z).
const A: ObraEnPared = {
  id: 'a',
  centro: { x: 0, z: 0 },
  normal: { x: 0, z: 1 },
};
const B: ObraEnPared = {
  id: 'b',
  centro: { x: 3, z: 0 },
  normal: { x: 0, z: 1 },
};
const OBRAS = [A, B];
/** Guiñada 0 mira al norte (-z): de frente a los cuadros. */
const AL_NORTE = 0;

describe('proximidad', () => {
  it('elige la obra que tiene delante y cerca', () => {
    expect(elegirObraCercana({ x: 0, z: 1.5 }, AL_NORTE, OBRAS, null)).toBe(
      'a',
    );
  });

  it('ninguna si está lejos', () => {
    expect(
      elegirObraCercana({ x: 0, z: DISTANCIA + 0.1 }, AL_NORTE, OBRAS, null),
    ).toBeNull();
  });

  it('ninguna si está de espaldas al cuadro', () => {
    expect(
      elegirObraCercana({ x: 0, z: 1.5 }, Math.PI, OBRAS, null),
    ).toBeNull();
  });

  it('ninguna si está detrás de la pared', () => {
    expect(elegirObraCercana({ x: 0, z: -1 }, Math.PI, OBRAS, null)).toBeNull();
  });

  it('entre dos obras a la vista, la más cercana', () => {
    // Mirando al norte, las dos caben en el cono de visión.
    const guinada = AL_NORTE;
    expect(elegirObraCercana({ x: 1.2, z: 1.6 }, guinada, OBRAS, null)).toBe(
      'a',
    );
    expect(elegirObraCercana({ x: 1.8, z: 1.6 }, guinada, OBRAS, null)).toBe(
      'b',
    );
  });

  it('con margen: la obra que ya se enseña aguanta un poco más lejos', () => {
    const p = { x: 0, z: DISTANCIA + MARGEN_DISTANCIA / 2 };
    expect(elegirObraCercana(p, AL_NORTE, OBRAS, null)).toBeNull();
    expect(elegirObraCercana(p, AL_NORTE, OBRAS, 'a')).toBe('a');
  });

  it('con margen: no salta a otra obra mientras la actual sigue valiendo', () => {
    // En el punto medio, B estaría igual de cerca; se queda con A.
    expect(elegirObraCercana({ x: 1.5, z: 1.5 }, -0.2, OBRAS, 'a')).toBe('a');
  });

  it('si la obra actual ya no vale, cambia limpiamente a otra', () => {
    expect(elegirObraCercana({ x: 3, z: 1.5 }, AL_NORTE, OBRAS, 'a')).toBe('b');
  });
});
