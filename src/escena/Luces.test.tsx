// @vitest-environment node
import ReactThreeTestRenderer from '@react-three/test-renderer';
import { SpotLight } from 'three';
import { describe, expect, it } from 'vitest';
import { LAMPARAS } from '../datos/sala.ts';
import { FOCOS_CON_SOMBRA, Luces, TAMANO_SOMBRAS } from './Luces.tsx';

describe('arranque de las luces', () => {
  it('pone un foco por lámpara y solo los permitidos proyectan sombra', async () => {
    const renderer = await ReactThreeTestRenderer.create(
      <Luces conEntorno={false} />,
    );
    const focos = renderer.scene
      .findAll((nodo) => nodo.type === 'SpotLight')
      .map((nodo) => nodo.instance)
      .filter((luz): luz is SpotLight => luz instanceof SpotLight);
    expect(focos).toHaveLength(LAMPARAS.length);

    const conSombra = focos.filter((foco) => foco.castShadow);
    expect(conSombra).toHaveLength(FOCOS_CON_SOMBRA);
    for (const foco of conSombra) {
      expect(foco.shadow.mapSize.x).toBe(TAMANO_SOMBRAS);
      // Apunta hacia abajo, al suelo bajo su lámpara.
      expect(foco.target.position.y).toBe(0);
      expect(foco.position.y).toBeGreaterThan(3);
    }
    expect(
      renderer.scene.findAll((nodo) => nodo.type === 'HemisphereLight'),
    ).toHaveLength(1);
    await renderer.unmount();
  });
});
