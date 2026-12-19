import { describe, expect, it } from 'vitest';
import { combinarEntradas, entradaDesdeTeclas } from './teclado.ts';

describe('teclado', () => {
  it('WASD y flechas mueven; Q, E y flechas laterales giran', () => {
    expect(entradaDesdeTeclas(new Set(['KeyW']))).toEqual({
      avance: 1,
      lateral: 0,
      giro: 0,
    });
    expect(entradaDesdeTeclas(new Set(['ArrowDown', 'KeyD']))).toEqual({
      avance: -1,
      lateral: 1,
      giro: 0,
    });
    expect(entradaDesdeTeclas(new Set(['ArrowLeft'])).giro).toBe(-1);
    expect(entradaDesdeTeclas(new Set(['KeyE'])).giro).toBe(1);
  });

  it('dos teclas opuestas se anulan', () => {
    expect(entradaDesdeTeclas(new Set(['KeyW', 'KeyS'])).avance).toBe(0);
  });

  it('ignora las teclas que no mueven', () => {
    expect(entradaDesdeTeclas(new Set(['Space', 'KeyX']))).toEqual({
      avance: 0,
      lateral: 0,
      giro: 0,
    });
  });

  it('combina teclado y táctil sin pasar de 1', () => {
    expect(
      combinarEntradas(
        { avance: 1, lateral: 0, giro: 0 },
        { avance: 0.8, lateral: -0.5, giro: 0 },
      ),
    ).toEqual({ avance: 1, lateral: -0.5, giro: 0 });
  });
});
