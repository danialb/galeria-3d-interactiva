import { useTexture } from '@react-three/drei';
import { Suspense } from 'react';
import { SRGBColorSpace } from 'three';
import type { ObraColocada } from '../datos/colocacion.ts';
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

function Lienzo({
  imagen,
  ancho,
  alto,
}: {
  readonly imagen: string;
  readonly ancho: number;
  readonly alto: number;
}) {
  const textura = useTexture(`${import.meta.env.BASE_URL}${imagen}`, (t) => {
    t.colorSpace = SRGBColorSpace;
  });
  return (
    <mesh position-z={FONDO_MARCO / 2 + 0.002} receiveShadow>
      <planeGeometry args={[ancho, alto]} />
      <meshStandardMaterial map={textura} roughness={0.75} />
    </mesh>
  );
}

/** Un cuadro con su marco, colgado en su hueco. */
export function Obra({ obra, hueco }: ObraColocada) {
  const { ancho, alto } = medidasCuadro(obra.anchoPx, obra.altoPx);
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
      {/* Mientras baja la imagen se ve el marco vacío. */}
      <Suspense fallback={null}>
        <Lienzo imagen={obra.imagen} ancho={ancho} alto={alto} />
      </Suspense>
    </group>
  );
}
