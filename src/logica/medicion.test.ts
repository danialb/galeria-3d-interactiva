import { describe, expect, it } from 'vitest';
import { memoriaTextura, resumirFotogramas } from './medicion.ts';

describe('resumen de fotogramas', () => {
  it('60 FPS estables: media y p5 de 60, sin tirones', () => {
    const r = resumirFotogramas(Array<number>(600).fill(1 / 60));
    expect(r.media).toBeCloseTo(60);
    expect(r.p5).toBeCloseTo(60);
    expect(r.tirones).toBe(0);
    expect(r.segundos).toBeCloseTo(10);
  });

  it('el peor 5 % y los tirones de más de 100 ms', () => {
    const duraciones = [
      ...Array<number>(95).fill(1 / 60),
      ...Array<number>(5).fill(0.2),
    ];
    const r = resumirFotogramas(duraciones);
    expect(r.p5).toBeCloseTo(5);
    expect(r.tirones).toBe(5);
    expect(r.media).toBeLessThan(60);
  });

  it('sin fotogramas, todo a cero', () => {
    expect(resumirFotogramas([])).toEqual({
      media: 0,
      p5: 0,
      tirones: 0,
      segundos: 0,
    });
  });
});

describe('memoria de texturas', () => {
  it('una imagen de 512 × 512 a 4 bytes con mipmaps ocupa un tercio más', () => {
    expect(memoriaTextura(512, 512, 4, false)).toBe(1048576);
    expect(memoriaTextura(512, 512, 4, true)).toBeCloseTo((1048576 * 4) / 3);
  });
});
