import ReactThreeTestRenderer from '@react-three/test-renderer';
import { Texture } from 'three';
import { describe, expect, it, vi } from 'vitest';
import { OBRAS } from '../datos/obras.ts';
import { ContenidoEscena } from './Escena.tsx';

// Sin navegador no se pueden bajar imágenes: cada cuadro recibe una textura vacía.
vi.mock('@react-three/drei', () => ({
  useTexture: () => new Texture(),
}));

describe('arranque de la escena completa', () => {
  it('cuelga las 8 obras, cada una con su lienzo, y enciende las luces', async () => {
    const renderer = await ReactThreeTestRenderer.create(
      <ContenidoEscena conEntorno={false} />,
    );
    for (const obra of OBRAS) {
      const grupo = renderer.scene.findByProps({ name: `obra-${obra.id}` });
      // Marco y lienzo.
      expect(grupo.children).toHaveLength(2);
    }
    expect(
      renderer.scene.findAll((nodo) => nodo.type === 'SpotLight').length,
    ).toBeGreaterThan(0);
    await renderer.unmount();
  });
});
