import { describe, expect, it } from 'vitest';
import {
  anotarFotograma,
  MAXIMO_FOTOGRAMAS,
  memoriaTextura,
  resumirFotogramas,
  textoTirones,
} from './medicion.ts';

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

describe('anotar fotogramas', () => {
  it('cambiar de ventana no baja la media', () => {
    const duraciones: number[] = [];
    for (let i = 0; i < 600; i += 1) {
      anotarFotograma(duraciones, 1 / 60, false);
    }
    anotarFotograma(duraciones, 10, true);
    const r = resumirFotogramas(duraciones);
    expect(r.media).toBeCloseTo(60);
    expect(r.tirones).toBe(0);
  });

  it('un parón con la pestaña a la vista sí cuenta', () => {
    const duraciones: number[] = [];
    anotarFotograma(duraciones, 10, false);
    expect(resumirFotogramas(duraciones).tirones).toBe(1);
  });

  it('no guarda más del máximo: descarta los más antiguos', () => {
    const duraciones = Array<number>(MAXIMO_FOTOGRAMAS).fill(1 / 240);
    anotarFotograma(duraciones, 0.5, false);
    expect(duraciones).toHaveLength(MAXIMO_FOTOGRAMAS);
    expect(duraciones.at(-1)).toBe(0.5);
  });
});

describe('texto de los tirones', () => {
  it('dice en qué segundo fue cada uno', () => {
    expect(textoTirones([0.6, 1.2, 14.4])).toBe('1 s, 1 s, 14 s');
    expect(textoTirones([])).toBe('');
  });

  it('enseña solo los últimos doce', () => {
    const muchos = Array.from({ length: 30 }, (_, i) => i);
    expect(textoTirones(muchos).split(', ')).toHaveLength(12);
    expect(textoTirones(muchos)).toMatch(/29 s$/);
  });
});

describe('memoria de texturas', () => {
  it('una imagen de 512 × 512 a 4 bytes con mipmaps ocupa un tercio más', () => {
    expect(memoriaTextura(512, 512, 4, false)).toBe(1048576);
    expect(memoriaTextura(512, 512, 4, true)).toBeCloseTo((1048576 * 4) / 3);
  });
});
