import { describe, expect, it } from 'vitest';
import { porcentajeCarga, vistaDesdeAncla } from './vistas.ts';

describe('vistas', () => {
  it('elige la vista por el ancla, y la portada si no la reconoce', () => {
    expect(vistaDesdeAncla('#visita')).toBe('visita');
    expect(vistaDesdeAncla('#obras')).toBe('obras');
    expect(vistaDesdeAncla('#inicio')).toBe('inicio');
    expect(vistaDesdeAncla('')).toBe('inicio');
    expect(vistaDesdeAncla('#otra')).toBe('inicio');
  });

  it('redondea el porcentaje de carga entre 0 y 100', () => {
    expect(porcentajeCarga(42.6)).toBe(43);
    expect(porcentajeCarga(-5)).toBe(0);
    expect(porcentajeCarga(180)).toBe(100);
    expect(porcentajeCarga(Number.NaN)).toBe(0);
  });
});
