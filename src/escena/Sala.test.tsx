// @vitest-environment node
import ReactThreeTestRenderer from '@react-three/test-renderer';
import { describe, expect, it } from 'vitest';
import { HUECOS, MUEBLES, PAREDES } from '../datos/sala.ts';
import { Sala } from './Sala.tsx';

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
    await renderer.unmount();
  });
});
