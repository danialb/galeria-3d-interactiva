// @vitest-environment node
import ReactThreeTestRenderer from '@react-three/test-renderer';
import { describe, expect, it, vi } from 'vitest';
import { HUECOS, MUEBLES, PAREDES } from '../datos/sala.ts';
import { Sala } from './Sala.tsx';

// Sin navegador no se puede bajar nada: cargadores falsos.
vi.mock('./cargadores.ts', () => import('../pruebas/cargadores-falsos.ts'));

describe('arranque de la sala', () => {
  it('crea suelo, techo, paredes, muebles y los 8 huecos', async () => {
    const renderer = await ReactThreeTestRenderer.create(<Sala />);
    const escena = renderer.scene;

    expect(escena.findByProps({ name: 'suelo' })).toBeDefined();
    expect(escena.findByProps({ name: 'techo' })).toBeDefined();
    expect(escena.findByProps({ name: 'paredes' }).children).toHaveLength(
      PAREDES.length,
    );
    expect(escena.findByProps({ name: 'muebles' }).children).toHaveLength(
      MUEBLES.length,
    );
    expect(escena.findByProps({ name: 'huecos' }).children).toHaveLength(
      HUECOS.length,
    );
    // Los modelos reales (con cargadores falsos): 2 bancos, 4 plantas, 2 jarrones y 4 lámparas.
    expect(
      escena.findAll((n) => n.instance.name.startsWith('modelo-')),
    ).toHaveLength(12);
    await renderer.unmount();
  });
});
