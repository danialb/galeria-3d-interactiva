import {
  ALTO_SALA,
  ANCHO_SALA,
  FONDO_SALA,
  GROSOR_PARED,
  HUECOS,
  LAMPARAS,
  MUEBLES,
  PAREDES,
  type Hueco,
  type Mueble,
} from '../datos/sala.ts';
import type { ReactNode } from 'react';

const COLOR_PARED = '#e9e4da';
const COLOR_SUELO = '#7a5a3c';
const COLOR_TECHO = '#f4f1ea';

/** Ángulo de giro (eje vertical) para que un plano mire hacia `normal`. */
export function giroDesdeNormal(normal: Hueco['normal']): number {
  return Math.atan2(normal.x, normal.z);
}

function ParedesYTabique() {
  return (
    <group name='paredes'>
      {PAREDES.map(({ id, rect }) => {
        const ancho = rect.maxX - rect.minX;
        const fondo = rect.maxZ - rect.minZ;
        return (
          <mesh
            key={id}
            name={`pared-${id}`}
            position={[
              (rect.minX + rect.maxX) / 2,
              ALTO_SALA / 2,
              (rect.minZ + rect.maxZ) / 2,
            ]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[ancho, ALTO_SALA, fondo]} />
            <meshStandardMaterial color={COLOR_PARED} roughness={0.9} />
          </mesh>
        );
      })}
    </group>
  );
}

function SueloYTecho() {
  const ancho = ANCHO_SALA + 2 * GROSOR_PARED;
  const fondo = FONDO_SALA + 2 * GROSOR_PARED;
  return (
    <>
      <mesh name='suelo' rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[ancho, fondo]} />
        <meshStandardMaterial color={COLOR_SUELO} roughness={0.6} />
      </mesh>
      <mesh name='techo' position-y={ALTO_SALA} rotation-x={Math.PI / 2}>
        <planeGeometry args={[ancho, fondo]} />
        <meshStandardMaterial color={COLOR_TECHO} roughness={1} />
      </mesh>
    </>
  );
}

const COLORES_MUEBLE: Record<Mueble['tipo'], string> = {
  banco: '#5b4330',
  peana: '#d8d2c6',
  planta: '#3f6b3a',
};

/** Muebles como formas sencillas (los modelos reales llegan en el hito H9). */
function Muebles() {
  return (
    <group name='muebles'>
      {MUEBLES.map((mueble) => (
        <mesh
          key={mueble.id}
          name={mueble.id}
          position={[mueble.centro.x, mueble.alto / 2, mueble.centro.z]}
          castShadow
          receiveShadow
        >
          {mueble.tipo === 'planta' ? (
            <cylinderGeometry
              args={[mueble.ancho / 2, mueble.ancho / 3, mueble.alto, 12]}
            />
          ) : (
            <boxGeometry args={[mueble.ancho, mueble.alto, mueble.fondo]} />
          )}
          <meshStandardMaterial
            color={COLORES_MUEBLE[mueble.tipo]}
            roughness={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

function Lamparas() {
  return (
    <group name='lamparas'>
      {LAMPARAS.map(({ id, centro }) => (
        <mesh
          key={id}
          name={id}
          position={[centro.x, ALTO_SALA - 0.15, centro.z]}
        >
          <cylinderGeometry args={[0.35, 0.25, 0.3, 16]} />
          <meshStandardMaterial
            color='#fff6e0'
            emissive='#ffe9b8'
            emissiveIntensity={1.5}
          />
        </mesh>
      ))}
    </group>
  );
}

interface PropiedadesSala {
  /** Qué colgar en cada hueco; sin él, un marco vacío. */
  readonly renderHueco?: (hueco: Hueco) => ReactNode;
}

/** Marco vacío para los huecos sin obra. */
function HuecoVacio({ hueco }: { readonly hueco: Hueco }) {
  return (
    <mesh
      name={`hueco-${hueco.id}`}
      position={[
        hueco.centro.x + hueco.normal.x * 0.03,
        hueco.altura,
        hueco.centro.z + hueco.normal.z * 0.03,
      ]}
      rotation-y={giroDesdeNormal(hueco.normal)}
    >
      <boxGeometry args={[1.2, 1.2, 0.05]} />
      <meshStandardMaterial color='#3b2f24' />
    </mesh>
  );
}

/** La sala entera, construida desde `datos/sala.ts`. */
export function Sala({ renderHueco }: PropiedadesSala) {
  return (
    <group name='sala'>
      <SueloYTecho />
      <ParedesYTabique />
      <Muebles />
      <Lamparas />
      <group name='huecos'>
        {HUECOS.map((hueco) =>
          renderHueco ? (
            <group key={hueco.id}>{renderHueco(hueco)}</group>
          ) : (
            <HuecoVacio key={hueco.id} hueco={hueco} />
          ),
        )}
      </group>
    </group>
  );
}
