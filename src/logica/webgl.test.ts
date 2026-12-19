import { describe, expect, it } from 'vitest';
import { comprobarWebGL } from './webgl.ts';

describe('comprobar WebGL', () => {
  it('con contexto WebGL 2, admitido', () => {
    expect(comprobarWebGL(() => ({ getContext: () => ({}) }))).toBe('webgl2');
  });

  it('sin WebGL 2 (getContext devuelve null), no admitido', () => {
    expect(comprobarWebGL(() => ({ getContext: () => null }))).toBe(
      'sin-webgl',
    );
  });

  it('si crear el contexto lanza un error, no admitido', () => {
    expect(
      comprobarWebGL(() => ({
        getContext: () => {
          throw new Error('bloqueado');
        },
      })),
    ).toBe('sin-webgl');
  });

  it('sin lienzo, no admitido', () => {
    expect(comprobarWebGL(() => null)).toBe('sin-webgl');
  });
});
