import { describe, expect, it } from 'vitest';
import {
  aleatorio,
  contarPasos,
  frecuenciaEnBucle,
  muestrasAcorde,
  muestrasAmbiente,
  muestrasPaso,
  ZANCADA,
} from './sonido.ts';

const MUESTREO = 8000;

function pico(muestras: Float32Array): number {
  return Math.max(...Array.from(muestras, Math.abs));
}

describe('sonidos generados', () => {
  it('ajusta la frecuencia a un número entero de ondas por bucle', () => {
    expect(frecuenciaEnBucle(146.83, 8) * 8).toBe(Math.round(146.83 * 8));
    expect(frecuenciaEnBucle(0.01, 8)).toBe(1 / 8);
  });

  it('el ruido con semilla sale siempre igual y entre 0 y 1', () => {
    const a = aleatorio(5);
    const b = aleatorio(5);
    for (let i = 0; i < 100; i++) {
      const valor = a();
      expect(valor).toBe(b());
      expect(valor).toBeGreaterThanOrEqual(0);
      expect(valor).toBeLessThan(1);
    }
  });

  it('el acorde dura lo pedido, no satura y empieza y acaba casi igual (bucle limpio)', () => {
    const muestras = muestrasAcorde(MUESTREO, 2);
    expect(muestras).toHaveLength(2 * MUESTREO);
    expect(pico(muestras)).toBeCloseTo(0.8);
    const primera = muestras[0] ?? 1;
    const ultima = muestras[muestras.length - 1] ?? 1;
    // El salto del final al principio es como entre dos muestras seguidas.
    let saltoMaximo = 0;
    for (let i = 1; i < muestras.length; i++) {
      saltoMaximo = Math.max(
        saltoMaximo,
        Math.abs((muestras[i] ?? 0) - (muestras[i - 1] ?? 0)),
      );
    }
    expect(Math.abs(primera - ultima)).toBeLessThanOrEqual(saltoMaximo);
  });

  it('el ambiente se funde a cero en los extremos', () => {
    const muestras = muestrasAmbiente(MUESTREO, 1);
    expect(muestras).toHaveLength(MUESTREO);
    expect(muestras[0]).toBeCloseTo(0);
    expect(Math.abs(muestras[muestras.length - 1] ?? 1)).toBeLessThan(0.01);
    expect(pico(muestras)).toBeCloseTo(0.6);
  });

  it('el paso es corto y se apaga', () => {
    const muestras = muestrasPaso(MUESTREO);
    expect(muestras.length).toBeLessThan(0.2 * MUESTREO);
    expect(pico(muestras)).toBeCloseTo(0.9);
    const final = muestras.slice(-50);
    expect(pico(final)).toBeLessThan(0.05);
  });
});

describe('pasos', () => {
  it('suena uno cada zancada y guarda lo que sobra', () => {
    let estado = contarPasos(0, ZANCADA / 2);
    expect(estado.sonar).toBe(false);
    estado = contarPasos(estado.acumulado, ZANCADA / 2 + 0.1);
    expect(estado.sonar).toBe(true);
    expect(estado.acumulado).toBeCloseTo(0.1);
  });

  it('girar sin andar (o retroceder un recorrido negativo) no suena', () => {
    expect(contarPasos(0, 0)).toEqual({ sonar: false, acumulado: 0 });
    expect(contarPasos(0.2, -1)).toEqual({ sonar: false, acumulado: 0.2 });
  });
});
