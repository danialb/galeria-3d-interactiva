import { describe, expect, it } from 'vitest';
import {
  AJUSTES,
  empezarVigilancia,
  nivelDesdeBusqueda,
  nivelInicial,
  nivelMaximo,
  vigilar,
  type Vigilancia,
} from './calidad.ts';

/** Pasa `segundos` a `fps` fotogramas por segundo. */
function simular(
  estado: Vigilancia,
  fps: number,
  segundos: number,
): Vigilancia {
  let actual = estado;
  for (let i = 0; i < Math.round(fps * segundos); i++) {
    actual = vigilar(actual, 1 / fps);
  }
  return actual;
}

describe('nivel inicial', () => {
  it('un ordenador empieza en alta y un móvil en media', () => {
    expect(nivelInicial({ tactil: false, nucleos: 8, memoriaGB: 8 })).toBe(
      'alta',
    );
    expect(nivelInicial({ tactil: true, nucleos: 8, memoriaGB: 4 })).toBe(
      'media',
    );
  });

  it('un dispositivo modesto empieza en baja', () => {
    expect(nivelInicial({ tactil: true, nucleos: 4 })).toBe('baja');
    expect(nivelInicial({ tactil: false, memoriaGB: 2 })).toBe('baja');
    expect(nivelInicial({ tactil: false, nucleos: 2 })).toBe('baja');
    // Un ordenador de 4 núcleos no es modesto.
    expect(nivelInicial({ tactil: false, nucleos: 4 })).toBe('alta');
  });

  it('sin datos de núcleos ni memoria se fía del tipo de pantalla', () => {
    expect(nivelInicial({ tactil: true })).toBe('media');
    expect(nivelMaximo({ tactil: true })).toBe('media');
    expect(nivelMaximo({ tactil: false })).toBe('alta');
  });

  it('?calidad= fija el nivel y descarta valores raros', () => {
    expect(nivelDesdeBusqueda('?calidad=baja')).toBe('baja');
    expect(nivelDesdeBusqueda('?medir&calidad=alta')).toBe('alta');
    expect(nivelDesdeBusqueda('?calidad=ultra')).toBeNull();
    expect(nivelDesdeBusqueda('')).toBeNull();
  });
});

describe('ajustes por nivel', () => {
  it('cumplen la tabla de docs/OBJETIVOS.md §4', () => {
    expect(AJUSTES.baja).toMatchObject({
      dprMaximo: 1,
      tamanoSombras: 512,
      focosConSombra: 1,
      ladoCuadroCerca: 512,
    });
    expect(AJUSTES.media).toMatchObject({
      dprMaximo: 1.5,
      tamanoSombras: 1024,
      focosConSombra: 2,
      ladoCuadroCerca: 1024,
    });
    expect(AJUSTES.alta.tamanoSombras).toBe(2048);
    expect(AJUSTES.alta.dprMaximo).toBe(2);
  });
});

describe('calidad adaptable', () => {
  it('baja un nivel si la media de 2 s cae de 28 FPS', () => {
    const estado = simular(empezarVigilancia('alta', 'alta'), 20, 2.1);
    expect(estado.nivel).toBe('media');
  });

  it('no baja de «baja»', () => {
    const estado = simular(empezarVigilancia('baja', 'alta'), 10, 10);
    expect(estado.nivel).toBe('baja');
  });

  it('se queda si va entre 28 y 55 FPS', () => {
    const estado = simular(empezarVigilancia('media', 'alta'), 40, 20);
    expect(estado.nivel).toBe('media');
  });

  it('sube solo tras 5 s seguidos por encima de 55 FPS', () => {
    const inicio = empezarVigilancia('baja', 'alta');
    expect(simular(inicio, 60, 4.1).nivel).toBe('baja');
    expect(simular(inicio, 60, 6.1).nivel).toBe('media');
  });

  it('un bache reinicia la cuenta para subir', () => {
    let estado = simular(empezarVigilancia('baja', 'alta'), 60, 4.1);
    estado = simular(estado, 40, 2.1);
    estado = simular(estado, 60, 4.1);
    expect(estado.nivel).toBe('baja');
  });

  it('no pasa del máximo (un móvil se queda en media)', () => {
    const estado = simular(empezarVigilancia('media', 'media'), 60, 30);
    expect(estado.nivel).toBe('media');
  });

  it('ignora los fotogramas de pausa (pestaña en segundo plano)', () => {
    const inicio = empezarVigilancia('alta', 'alta');
    expect(vigilar(inicio, 5)).toBe(inicio);
    expect(vigilar(inicio, 0)).toBe(inicio);
  });
});
