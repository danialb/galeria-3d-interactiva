import {
  rectanguloDesdeCentro,
  type Punto,
  type Rectangulo,
} from '../logica/geometria.ts';

/**
 * Plano de la sala (docs/ARQUITECTURA.md, «La sala»): la escena 3D y las
 * colisiones salen de estos mismos datos.
 *
 * Interior de 20 × 12 m y 4 m de alto, con el centro en el origen: `x` de -10
 * (oeste) a 10 (este) y `z` de -6 (norte) a 6 (sur). Un tabique de 8 m sale de
 * la pared oeste por el centro y crea un recorrido en U.
 */

export const ANCHO_SALA = 20;
export const FONDO_SALA = 12;
export const ALTO_SALA = 4;
export const GROSOR_PARED = 0.2;

/** Altura de los ojos del visitante y radio de su «cuerpo» para chocar. */
export const ALTURA_OJOS = 1.6;
export const RADIO_VISITANTE = 0.3;

export interface Pared {
  readonly id: string;
  readonly rect: Rectangulo;
}

/** Hueco de la pared donde cuelga una obra. */
export interface Hueco {
  readonly id: string;
  /** Centro del cuadro en el suelo, pegado a la cara de la pared. */
  readonly centro: Punto;
  /** Hacia dónde mira el cuadro (vector unitario hacia el interior). */
  readonly normal: Punto;
  /** Altura del centro del cuadro. */
  readonly altura: number;
}

export type TipoMueble = 'banco' | 'peana' | 'planta';

export interface Mueble {
  readonly id: string;
  readonly tipo: TipoMueble;
  readonly centro: Punto;
  readonly ancho: number;
  readonly fondo: number;
  readonly alto: number;
}

export interface Lampara {
  readonly id: string;
  readonly centro: Punto;
}

const MEDIO_ANCHO = ANCHO_SALA / 2;
const MEDIO_FONDO = FONDO_SALA / 2;
const G = GROSOR_PARED;

/** Paredes exteriores (por fuera del interior) y el tabique. */
export const PAREDES: readonly Pared[] = [
  {
    id: 'norte',
    rect: {
      minX: -MEDIO_ANCHO - G,
      maxX: MEDIO_ANCHO + G,
      minZ: -MEDIO_FONDO - G,
      maxZ: -MEDIO_FONDO,
    },
  },
  {
    id: 'sur',
    rect: {
      minX: -MEDIO_ANCHO - G,
      maxX: MEDIO_ANCHO + G,
      minZ: MEDIO_FONDO,
      maxZ: MEDIO_FONDO + G,
    },
  },
  {
    id: 'oeste',
    rect: {
      minX: -MEDIO_ANCHO - G,
      maxX: -MEDIO_ANCHO,
      minZ: -MEDIO_FONDO,
      maxZ: MEDIO_FONDO,
    },
  },
  {
    id: 'este',
    rect: {
      minX: MEDIO_ANCHO,
      maxX: MEDIO_ANCHO + G,
      minZ: -MEDIO_FONDO,
      maxZ: MEDIO_FONDO,
    },
  },
  {
    id: 'tabique',
    rect: { minX: -MEDIO_ANCHO, maxX: -2, minZ: -G / 2, maxZ: G / 2 },
  },
];

const ALTURA_CUADROS = 1.6;

/** Los 8 huecos, en el orden de la visita (de la salida hacia el este y vuelta). */
export const HUECOS: readonly Hueco[] = [
  {
    id: 'sur-1',
    centro: { x: -7, z: MEDIO_FONDO },
    normal: { x: 0, z: -1 },
    altura: ALTURA_CUADROS,
  },
  {
    id: 'sur-2',
    centro: { x: -3, z: MEDIO_FONDO },
    normal: { x: 0, z: -1 },
    altura: ALTURA_CUADROS,
  },
  {
    id: 'sur-3',
    centro: { x: 2, z: MEDIO_FONDO },
    normal: { x: 0, z: -1 },
    altura: ALTURA_CUADROS,
  },
  {
    id: 'este-1',
    centro: { x: MEDIO_ANCHO, z: 3 },
    normal: { x: -1, z: 0 },
    altura: ALTURA_CUADROS,
  },
  {
    id: 'este-2',
    centro: { x: MEDIO_ANCHO, z: -3 },
    normal: { x: -1, z: 0 },
    altura: ALTURA_CUADROS,
  },
  {
    id: 'norte-1',
    centro: { x: 2, z: -MEDIO_FONDO },
    normal: { x: 0, z: 1 },
    altura: ALTURA_CUADROS,
  },
  {
    id: 'norte-2',
    centro: { x: -3, z: -MEDIO_FONDO },
    normal: { x: 0, z: 1 },
    altura: ALTURA_CUADROS,
  },
  {
    id: 'norte-3',
    centro: { x: -7, z: -MEDIO_FONDO },
    normal: { x: 0, z: 1 },
    altura: ALTURA_CUADROS,
  },
];

/** Muebles: bancos en el centro de cada mitad, peanas y plantas en las esquinas. */
export const MUEBLES: readonly Mueble[] = [
  {
    id: 'banco-sur',
    tipo: 'banco',
    centro: { x: -5, z: 3 },
    ancho: 1.8,
    fondo: 0.5,
    alto: 0.45,
  },
  {
    id: 'banco-norte',
    tipo: 'banco',
    centro: { x: -5, z: -3 },
    ancho: 1.8,
    fondo: 0.5,
    alto: 0.45,
  },
  {
    id: 'peana-sur',
    tipo: 'peana',
    centro: { x: 6.5, z: 4.6 },
    ancho: 0.5,
    fondo: 0.5,
    alto: 1.1,
  },
  {
    id: 'peana-norte',
    tipo: 'peana',
    centro: { x: 6.5, z: -4.6 },
    ancho: 0.5,
    fondo: 0.5,
    alto: 1.1,
  },
  ...[
    { id: 'planta-sureste', x: 9.4, z: 5.4 },
    { id: 'planta-noreste', x: 9.4, z: -5.4 },
    { id: 'planta-suroeste', x: -9.4, z: 5.4 },
    { id: 'planta-noroeste', x: -9.4, z: -5.4 },
  ].map(({ id, x, z }): Mueble => ({
    id,
    tipo: 'planta',
    centro: { x, z },
    ancho: 0.6,
    fondo: 0.6,
    alto: 1.2,
  })),
];

/** Lámparas de techo (sin colisión: están a 4 m). */
export const LAMPARAS: readonly Lampara[] = [
  { id: 'lampara-1', centro: { x: -5, z: 3 } },
  { id: 'lampara-2', centro: { x: -5, z: -3 } },
  { id: 'lampara-3', centro: { x: 5, z: 3 } },
  { id: 'lampara-4', centro: { x: 5, z: -3 } },
];

/** Punto de salida: esquina suroeste, mirando al este. */
export const SALIDA: { readonly posicion: Punto; readonly guinada: number } = {
  posicion: { x: -8.5, z: 4.3 },
  /** Giro alrededor del eje vertical; -π/2 mira hacia +x (el este). */
  guinada: -Math.PI / 2,
};

/** Todo lo que el visitante no puede atravesar. */
export const OBSTACULOS: readonly Rectangulo[] = [
  ...PAREDES.map((pared) => pared.rect),
  ...MUEBLES.map((mueble) =>
    rectanguloDesdeCentro(mueble.centro, mueble.ancho, mueble.fondo),
  ),
];

/**
 * Fuente de la música posicional: el fondo este de la sala, donde termina la
 * U. Se oye más fuerte al acercarse y del lado en que está.
 */
export const FUENTE_MUSICA: {
  readonly centro: Punto;
  readonly altura: number;
} = { centro: { x: 8.5, z: 0 }, altura: 1.6 };
