import { describe, expect, it } from 'vitest';
import { idiomaInicial, otroIdioma } from './idioma.ts';

describe('idioma inicial', () => {
  it('?lang= manda sobre todo lo demás', () => {
    expect(
      idiomaInicial({
        busqueda: '?lang=en',
        guardado: 'es',
        navegador: ['es'],
      }),
    ).toBe('en');
  });

  it('después, el guardado; después, el del navegador', () => {
    expect(
      idiomaInicial({ busqueda: '', guardado: 'en', navegador: ['es-ES'] }),
    ).toBe('en');
    expect(
      idiomaInicial({
        busqueda: '',
        guardado: null,
        navegador: ['fr', 'en-GB'],
      }),
    ).toBe('en');
  });

  it('sin pistas o con idiomas que no hay, español', () => {
    expect(
      idiomaInicial({
        busqueda: '?lang=de',
        guardado: 'xx',
        navegador: ['fr'],
      }),
    ).toBe('es');
    expect(idiomaInicial({ busqueda: '', guardado: null, navegador: [] })).toBe(
      'es',
    );
  });

  it('el otro idioma', () => {
    expect(otroIdioma('es')).toBe('en');
    expect(otroIdioma('en')).toBe('es');
  });
});
