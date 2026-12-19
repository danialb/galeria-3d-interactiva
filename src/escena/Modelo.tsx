import { useMemo } from 'react';
import { Box3, LOD, Mesh, Vector3, type Object3D } from 'three';
import { buscarModelo, rutaModelo, type IdModelo } from '../datos/modelos.ts';
import { useVisita } from '../estado/visita.ts';
import { AJUSTES } from '../logica/calidad.ts';
import { encajar, type Medidas } from '../logica/encaje.ts';
import { useModelo } from './cargadores.ts';

interface PropiedadesModelo {
  readonly id: IdModelo;
  /** Caja donde tiene que caber (ancho, alto y fondo en metros). */
  readonly caja: Medidas;
  /** Centro de la base (o de la parte de arriba si `colgado`). */
  readonly posicion: readonly [number, number, number];
  /** Cuelga del techo: `posicion` marca su parte de arriba. */
  readonly colgado?: boolean;
  readonly sombras?: boolean;
}

/**
 * Un modelo de Poly Haven con sus niveles de detalle (`lod0`, `lod1`…,
 * generados por `scripts/optimizar-recursos.ts`). Cada copia comparte
 * geometrías y texturas con las demás: se descargan y suben una vez.
 */
export function Modelo({
  id,
  caja,
  posicion,
  colgado = false,
  sombras = true,
}: PropiedadesModelo) {
  const modelo = buscarModelo(id);
  const { scene } = useModelo(rutaModelo(modelo));
  const factor = useVisita((estado) => AJUSTES[estado.calidad].factorDetalle);

  const { lod, ajuste } = useMemo(() => {
    const niveles = new LOD();
    modelo.distancias.forEach((distancia, indice) => {
      const nivel: Object3D | undefined = scene.getObjectByName(
        `lod${String(indice)}`,
      );
      if (nivel) {
        const copia = nivel.clone();
        copia.traverse((hijo) => {
          if (hijo instanceof Mesh) {
            hijo.castShadow = sombras;
            hijo.receiveShadow = true;
          }
        });
        niveles.addLevel(copia, distancia * factor);
      }
    });
    scene.updateMatrixWorld(true);
    const limites = new Box3().setFromObject(
      scene.getObjectByName('lod0') ?? scene,
    );
    const tamano = limites.getSize(new Vector3());
    const centro = limites.getCenter(new Vector3());
    const { escala, girar } = encajar(tamano, {
      x: caja.x,
      y: caja.y,
      z: caja.z,
    });
    // Desplazamiento para que la base (o la parte de arriba) quede en `posicion`.
    const alturaApoyo = colgado ? limites.max.y : limites.min.y;
    return {
      lod: niveles,
      ajuste: {
        escala,
        giro: girar ? Math.PI / 2 : 0,
        desplazamiento: new Vector3(-centro.x, -alturaApoyo, -centro.z),
      },
    };
  }, [scene, modelo, factor, caja.x, caja.y, caja.z, colgado, sombras]);

  return (
    <group name={`modelo-${id}`} position={[...posicion]}>
      <group rotation-y={ajuste.giro} scale={ajuste.escala}>
        <primitive object={lod} position={ajuste.desplazamiento} />
      </group>
    </group>
  );
}
