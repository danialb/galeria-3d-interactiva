import { describe, expect, it } from 'vitest';
import { en } from './en.ts';
import { es } from './es.ts';

/** Todas las rutas de claves (`portada.titulo`…) de un diccionario. */
function claves(objeto: object, prefijo = ''): string[] {
  return Object.entries(objeto).flatMap(([clave, valor]: [string, unknown]) =>
    typeof valor === 'object' && valor !== null
      ? claves(valor, `${prefijo}${clave}.`)
      : [`${prefijo}${clave}`],
  );
}

describe('diccionarios', () => {
  it('en.ts tiene las mismas claves que es.ts', () => {
    expect(claves(en).sort()).toEqual(claves(es).sort());
  });

  it('ningún texto está vacío ni sin traducir', () => {
    const textos = (d: object) =>
      claves(d).map((ruta) =>
        ruta
          .split('.')
          .reduce<unknown>(
            (actual, parte) =>
              typeof actual === 'object' && actual !== null
                ? Reflect.get(actual, parte)
                : undefined,
            d,
          ),
      );
    const enEs = textos(es);
    const enEn = textos(en);
    enEn.forEach((texto, i) => {
      if (typeof texto === 'string') {
        expect(texto.length).toBeGreaterThan(0);
        expect(texto).not.toBe(enEs[i]);
      }
    });
    expect(en.lista.alternativa('Vista', 'El Greco')).toBe(
      'Vista, by El Greco',
    );
  });
});
