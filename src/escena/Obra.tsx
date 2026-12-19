import { Suspense, useState } from 'react';
import type { ObraColocada } from '../datos/colocacion.ts';
import { rutaCuadro, type LadoCuadro } from '../datos/obras.ts';
import { useVisita } from '../estado/visita.ts';
import { AJUSTES } from '../logica/calidad.ts';
import { distancia } from '../logica/geometria.ts';
import { useTexturaKtx2 } from './cargadores.ts';
import { giroDesdeNormal } from './Sala.tsx';

/** Lado largo del lienzo en metros (todas a escala parecida, para verlas bien). */
export const LADO_LARGO_CUADRO = 1.3;
const MARCO = 0.07;
const FONDO_MARCO = 0.05;

export function medidasCuadro(
  anchoPx: number,
  altoPx: number,
): { ancho: number; alto: number } {
  const escala = LADO_LARGO_CUADRO / Math.max(anchoPx, altoPx);
  return { ancho: anchoPx * escala, alto: altoPx * escala };
}

interface PropiedadesLienzo {
  readonly ruta: string;
  readonly ancho: number;
  readonly alto: number;
}

function Lienzo({ ruta, ancho, alto }: PropiedadesLienzo) {
  // KTX2 en sRGB: el fichero ya dice su espacio de color (toktx --assign_oetf).
  const textura = useTexturaKtx2(ruta);
  return (
    <mesh name='lienzo' position-z={FONDO_MARCO / 2 + 0.002} receiveShadow>
      <planeGeometry args={[ancho, alto]} />
      <meshStandardMaterial map={textura} roughness={0.75} />
    </mesh>
  );
}

/**
 * ¿Hay que pedir el cuadro a 1024 px? Según la calidad: nunca (baja), al
 * acercarse (media) o desde el principio (alta). Una vez pedido, se queda.
 */
function useLadoCuadro(obra: ObraColocada): LadoCuadro {
  const quiereBueno = useVisita((estado) => {
    const ajustes = AJUSTES[estado.calidad];
    return (
      ajustes.ladoCuadroCerca === 1024 &&
      distancia(estado.posicion, obra.hueco.centro) <=
        ajustes.distanciaCuadroBueno
    );
  });
  const [pedido, setPedido] = useState(false);
  if (quiereBueno && !pedido) {
    setPedido(true);
  }
  return pedido || quiereBueno ? 1024 : 512;
}

/** Un cuadro con su marco, colgado en su hueco. */
export function Obra(colocada: ObraColocada) {
  const { obra, hueco } = colocada;
  const { ancho, alto } = medidasCuadro(obra.anchoPx, obra.altoPx);
  const lado = useLadoCuadro(colocada);
  const basico = (
    <Lienzo ruta={rutaCuadro(obra, 512)} ancho={ancho} alto={alto} />
  );
  return (
    <group
      name={`obra-${obra.id}`}
      position={[
        hueco.centro.x + hueco.normal.x * (FONDO_MARCO / 2 + 0.01),
        hueco.altura,
        hueco.centro.z + hueco.normal.z * (FONDO_MARCO / 2 + 0.01),
      ]}
      rotation-y={giroDesdeNormal(hueco.normal)}
    >
      <mesh castShadow>
        <boxGeometry
          args={[ancho + 2 * MARCO, alto + 2 * MARCO, FONDO_MARCO]}
        />
        <meshStandardMaterial color='#4a3626' roughness={0.5} metalness={0.1} />
      </mesh>
      {/* Mientras baja la imagen se ve el marco vacío; mientras baja la de
          1024 px, la de 512. */}
      <Suspense fallback={null}>
        {lado === 512 ? (
          basico
        ) : (
          <Suspense fallback={basico}>
            <Lienzo ruta={rutaCuadro(obra, 1024)} ancho={ancho} alto={alto} />
          </Suspense>
        )}
      </Suspense>
    </group>
  );
}
