import { describe, expect, it } from 'vitest';
import { entradaJoystick, recortarAlRadio, ZONA_MUERTA } from './joystick.ts';

const RADIO = 50;

describe('joystick táctil', () => {
  it('arriba avanza y a la derecha va de lado', () => {
    const arriba = entradaJoystick({ dx: 0, dy: -RADIO }, RADIO);
    expect(arriba.avance).toBeCloseTo(1);
    expect(arriba.lateral).toBeCloseTo(0);
    const derecha = entradaJoystick({ dx: RADIO, dy: 0 }, RADIO);
    expect(derecha.lateral).toBeCloseTo(1);
    expect(derecha.avance).toBeCloseTo(0);
  });

  it('no se mueve dentro de la zona muerta', () => {
    expect(
      entradaJoystick({ dx: RADIO * ZONA_MUERTA * 0.9, dy: 0 }, RADIO),
    ).toEqual({ avance: 0, lateral: 0, giro: 0 });
  });

  it('a medio camino anda más despacio', () => {
    const medio = entradaJoystick({ dx: 0, dy: -RADIO / 2 }, RADIO);
    expect(medio.avance).toBeGreaterThan(0.2);
    expect(medio.avance).toBeLessThan(0.6);
  });

  it('fuera del círculo no pasa de 1', () => {
    const lejos = entradaJoystick({ dx: 300, dy: -400 }, RADIO);
    expect(Math.hypot(lejos.avance, lejos.lateral)).toBeCloseTo(1);
  });

  it('recorta el mando al radio manteniendo la dirección', () => {
    expect(recortarAlRadio({ dx: 30, dy: 40 }, 10)).toEqual({ dx: 6, dy: 8 });
    expect(recortarAlRadio({ dx: 3, dy: 4 }, 10)).toEqual({ dx: 3, dy: 4 });
  });
});
