// @vitest-environment node
import ReactThreeTestRenderer from '@react-three/test-renderer';
import { SpotLight } from 'three';
import { describe, expect, it } from 'vitest';
import { LAMPARAS } from '../datos/sala.ts';
import { useVisita } from '../estado/visita.ts';
import { AJUSTES, NIVELES } from '../logica/calidad.ts';
import { Luces } from './Luces.tsx';

describe('arranque de las luces', () => {
  it.each(NIVELES)(
    'calidad %s: un foco por lámpara y solo los permitidos con sombra',
    async (nivel) => {
      useVisita.getState().fijarCalidad(nivel);
      const { focosConSombra, tamanoSombras } = AJUSTES[nivel];
      const renderer = await ReactThreeTestRenderer.create(
        <Luces conEntorno={false} />,
      );
      const focos = renderer.scene
        .findAll((nodo) => nodo.type === 'SpotLight')
        .map((nodo) => nodo.instance)
        .filter((luz): luz is SpotLight => luz instanceof SpotLight);
      expect(focos).toHaveLength(LAMPARAS.length);

      const conSombra = focos.filter((foco) => foco.castShadow);
      expect(conSombra).toHaveLength(focosConSombra);
      for (const foco of conSombra) {
        expect(foco.shadow.mapSize.x).toBe(tamanoSombras);
        // Apunta hacia abajo, al suelo bajo su lámpara.
        expect(foco.target.position.y).toBe(0);
        expect(foco.position.y).toBeGreaterThan(3);
      }
      expect(
        renderer.scene.findAll((nodo) => nodo.type === 'HemisphereLight'),
      ).toHaveLength(1);
      await renderer.unmount();
    },
  );
});
