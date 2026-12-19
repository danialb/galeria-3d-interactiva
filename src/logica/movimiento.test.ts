import { describe, expect, it } from 'vitest';
import {
  CABECEO_MAXIMO,
  calcularDesplazamiento,
  direccionMirada,
  girarConTeclado,
  girarMirada,
  normalizarAngulo,
  VELOCIDAD,
  VELOCIDAD_GIRO,
} from './movimiento.ts';

const QUIETO = { avance: 0, lateral: 0, giro: 0 };

describe('movimiento', () => {
  it('con guiñada 0 mira al norte (-z), como la cámara de Three.js', () => {
    const d = direccionMirada(0);
    expect(d.x).toBeCloseTo(0);
    expect(d.z).toBeCloseTo(-1);
  });

  it('avanza a la velocidad fijada por segundo, sin depender de los fotogramas', () => {
    const entrada = { ...QUIETO, avance: 1 };
    const unSegundo = calcularDesplazamiento(entrada, 0, 1);
    expect(unSegundo.z).toBeCloseTo(-VELOCIDAD);

    // 60 fotogramas de 1/60 s llegan al mismo sitio que uno de 1 s.
    let z = 0;
    for (let i = 0; i < 60; i++) {
      z += calcularDesplazamiento(entrada, 0, 1 / 60).z;
    }
    expect(z).toBeCloseTo(-VELOCIDAD);
  });

  it('en diagonal no va más rápido', () => {
    const d = calcularDesplazamiento(
      { avance: 1, lateral: 1, giro: 0 },
      0.7,
      1,
    );
    expect(Math.hypot(d.x, d.z)).toBeCloseTo(VELOCIDAD);
  });

  it('respeta una entrada parcial del joystick (andar despacio)', () => {
    const d = calcularDesplazamiento({ ...QUIETO, avance: 0.5 }, 0, 1);
    expect(Math.hypot(d.x, d.z)).toBeCloseTo(VELOCIDAD / 2);
  });

  it('el paso lateral va a la derecha de la mirada', () => {
    // Mirando al este (-π/2), la derecha es el sur (+z).
    const d = calcularDesplazamiento(
      { ...QUIETO, lateral: 1 },
      -Math.PI / 2,
      1,
    );
    expect(d.x).toBeCloseTo(0);
    expect(d.z).toBeCloseTo(VELOCIDAD);
  });

  it('sin entrada no se mueve', () => {
    expect(calcularDesplazamiento(QUIETO, 1, 1)).toEqual({ x: 0, z: 0 });
  });

  it('gira con el teclado a la velocidad fijada', () => {
    const o = girarConTeclado({ guinada: 0, cabeceo: 0.2 }, 1, 0.5);
    expect(o.guinada).toBeCloseTo(-VELOCIDAD_GIRO * 0.5);
    expect(o.cabeceo).toBe(0.2);
  });

  it('el ratón a la derecha gira a la derecha y hacia abajo baja la mirada', () => {
    const o = girarMirada({ guinada: 0, cabeceo: 0 }, 100, 100, 0.001);
    expect(o.guinada).toBeCloseTo(-0.1);
    expect(o.cabeceo).toBeCloseTo(-0.1);
  });

  it('limita la mirada arriba y abajo', () => {
    const arriba = girarMirada({ guinada: 0, cabeceo: 0 }, 0, -1e6, 0.01);
    const abajo = girarMirada({ guinada: 0, cabeceo: 0 }, 0, 1e6, 0.01);
    expect(arriba.cabeceo).toBe(CABECEO_MAXIMO);
    expect(abajo.cabeceo).toBe(-CABECEO_MAXIMO);
  });

  it('normaliza los ángulos para que no crezcan sin fin', () => {
    expect(normalizarAngulo(3 * Math.PI)).toBeCloseTo(Math.PI);
    expect(normalizarAngulo(-Math.PI / 2 - 4 * Math.PI)).toBeCloseTo(
      -Math.PI / 2,
    );
    expect(normalizarAngulo(0)).toBe(0);
  });
});
