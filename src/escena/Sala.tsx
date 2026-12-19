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
import { Suspense, useMemo, type ReactNode } from 'react';
import { RepeatWrapping, type Texture } from 'three';
import { rutaTextura, TEXTURAS, type Textura } from '../datos/modelos.ts';
import { useTexturasKtx2 } from './cargadores.ts';
import { Modelo } from './Modelo.tsx';

const COLOR_PARED = '#e9e4da';
const COLOR_SUELO = '#7a5a3c';
const COLOR_TECHO = '#f4f1ea';

/** Ángulo de giro (eje vertical) para que un plano mire hacia `normal`. */
export function giroDesdeNormal(normal: Hueco['normal']): number {
  return Math.atan2(normal.x, normal.z);
}

function buscarTextura(id: Textura['id']): Textura {
  const textura = TEXTURAS.find((t) => t.id === id);
  if (!textura) {
    throw new Error(`No hay textura ${id}`);
  }
  return textura;
}

interface Mapas {
  map?: Texture;
  normalMap?: Texture;
  roughnessMap?: Texture;
  aoMap?: Texture;
}

/**
 * Los mapas de la textura en KTX2 (color, relieve y «arm»: oclusión,
 * rugosidad y metal), repetidos para cubrir `ancho` × `alto` metros. Las
 * copias comparten la imagen en la tarjeta gráfica; solo cambia cuántas
 * veces se repite.
 */
function useMapas(id: Textura['id'], ancho: number, alto: number): Mapas {
  const textura = buscarTextura(id);
  const originales = useTexturasKtx2(
    textura.mapas.map((mapa) => rutaTextura(textura, mapa)),
  );
  return useMemo(() => {
    const mapas: Mapas = {};
    textura.mapas.forEach((mapa, indice) => {
      const original = originales[indice];
      if (!original) {
        return;
      }
      const copia = original.clone();
      copia.wrapS = RepeatWrapping;
      copia.wrapT = RepeatWrapping;
      copia.repeat.set(
        ancho / textura.metrosPorCopia,
        alto / textura.metrosPorCopia,
      );
      if (mapa === 'color') {
        mapas.map = copia;
      } else if (mapa === 'relieve') {
        mapas.normalMap = copia;
      } else {
        mapas.roughnessMap = copia;
        mapas.aoMap = copia;
      }
    });
    return mapas;
  }, [originales, ancho, alto, textura]);
}

interface PropiedadesPared {
  readonly id: string;
  readonly ancho: number;
  readonly fondo: number;
  readonly posicion: readonly [number, number, number];
}

function MaterialPared({
  ancho,
  fondo,
}: Pick<PropiedadesPared, 'ancho' | 'fondo'>) {
  const mapas = useMapas('pared', Math.max(ancho, fondo), ALTO_SALA);
  return <meshStandardMaterial {...mapas} color={COLOR_PARED} />;
}

function Pared({ id, ancho, fondo, posicion }: PropiedadesPared) {
  return (
    <mesh
      name={`pared-${id}`}
      position={[...posicion]}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[ancho, ALTO_SALA, fondo]} />
      <Suspense
        fallback={<meshStandardMaterial color={COLOR_PARED} roughness={0.9} />}
      >
        <MaterialPared ancho={ancho} fondo={fondo} />
      </Suspense>
    </mesh>
  );
}

function ParedesYTabique() {
  return (
    <group name='paredes'>
      {PAREDES.map(({ id, rect }) => (
        <Pared
          key={id}
          id={id}
          ancho={rect.maxX - rect.minX}
          fondo={rect.maxZ - rect.minZ}
          posicion={[
            (rect.minX + rect.maxX) / 2,
            ALTO_SALA / 2,
            (rect.minZ + rect.maxZ) / 2,
          ]}
        />
      ))}
    </group>
  );
}

function MaterialSuelo({
  ancho,
  fondo,
}: {
  readonly ancho: number;
  readonly fondo: number;
}) {
  const mapas = useMapas('suelo', ancho, fondo);
  return <meshStandardMaterial {...mapas} />;
}

function SueloYTecho() {
  const ancho = ANCHO_SALA + 2 * GROSOR_PARED;
  const fondo = FONDO_SALA + 2 * GROSOR_PARED;
  return (
    <>
      <mesh name='suelo' rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[ancho, fondo]} />
        <Suspense
          fallback={
            <meshStandardMaterial color={COLOR_SUELO} roughness={0.6} />
          }
        >
          <MaterialSuelo ancho={ancho} fondo={fondo} />
        </Suspense>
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

/** Forma sencilla: la peana siempre, y el banco y la planta mientras bajan. */
function FormaMueble({ mueble }: { readonly mueble: Mueble }) {
  return (
    <mesh position-y={mueble.alto / 2} castShadow receiveShadow>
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
  );
}

/** Tamaño del jarrón que va encima de cada peana. */
const JARRON = { x: 0.35, y: 0.5, z: 0.35 };

function ModeloMueble({ mueble }: { readonly mueble: Mueble }) {
  if (mueble.tipo === 'peana') {
    return (
      <>
        <FormaMueble mueble={mueble} />
        <Suspense fallback={null}>
          <Modelo id='jarron' caja={JARRON} posicion={[0, mueble.alto, 0]} />
        </Suspense>
      </>
    );
  }
  return (
    <Suspense fallback={<FormaMueble mueble={mueble} />}>
      <Modelo
        id={mueble.tipo}
        caja={{ x: mueble.ancho, y: mueble.alto, z: mueble.fondo }}
        posicion={[0, 0, 0]}
      />
    </Suspense>
  );
}

/** Bancos, plantas y peanas con jarrón, desde `datos/sala.ts`. */
function Muebles() {
  return (
    <group name='muebles'>
      {MUEBLES.map((mueble) => (
        <group
          key={mueble.id}
          name={mueble.id}
          position={[mueble.centro.x, 0, mueble.centro.z]}
        >
          <ModeloMueble mueble={mueble} />
        </group>
      ))}
    </group>
  );
}

/** Lo que ocupa cada lámpara colgada del techo. */
const LAMPARA = { x: 0.7, y: 0.6, z: 0.7 };

function Lamparas() {
  return (
    <group name='lamparas'>
      {LAMPARAS.map(({ id, centro }) => (
        <group key={id} name={id} position={[centro.x, ALTO_SALA, centro.z]}>
          <Suspense
            fallback={
              <mesh position-y={-0.15}>
                <cylinderGeometry args={[0.35, 0.25, 0.3, 16]} />
                <meshStandardMaterial
                  color='#fff6e0'
                  emissive='#ffe9b8'
                  emissiveIntensity={1.5}
                />
              </mesh>
            }
          >
            {/* Sin sombra propia: la proyectaría sobre el foco que tiene debajo. */}
            <Modelo
              id='lampara'
              caja={LAMPARA}
              posicion={[0, 0, 0]}
              colgado
              sombras={false}
            />
          </Suspense>
        </group>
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
