import { describe, expect, it } from 'vitest';
import { encajar } from './encaje.ts';

describe('encajar un modelo en su caja', () => {
  it('reduce manteniendo la proporción y sin salirse por ningún lado', () => {
    const { escala, girar } = encajar(
      { x: 2, y: 1, z: 0.5 },
      { x: 1.8, y: 0.45, z: 0.5 },
    );
    expect(girar).toBe(false);
    expect(escala).toBeCloseTo(0.45);
  });

  it('gira un cuarto de vuelta si el lado largo va en el otro eje', () => {
    const { escala, girar } = encajar(
      { x: 0.5, y: 0.5, z: 2 },
      { x: 2, y: 1, z: 0.5 },
    );
    expect(girar).toBe(true);
    expect(escala).toBeCloseTo(1);
  });

  it('un modelo redondo no se gira y uno plano no da escalas infinitas', () => {
    expect(encajar({ x: 1, y: 1, z: 1 }, { x: 2, y: 1, z: 0.5 }).girar).toBe(
      false,
    );
    expect(encajar({ x: 1, y: 0, z: 1 }, { x: 2, y: 1, z: 2 }).escala).toBe(2);
    expect(encajar({ x: 0, y: 0, z: 0 }, { x: 2, y: 1, z: 2 }).escala).toBe(1);
  });
});
