/**
 * Modelos y texturas de Poly Haven (CC0) que usa la sala (docs/RECURSOS.md).
 * `scripts/optimizar-recursos.ts` los deja en `public/` con estas rutas.
 */

const LICENCIA_POLY_HAVEN = 'CC0 (Poly Haven)';

export type IdModelo = 'banco' | 'planta' | 'jarron' | 'lampara';

export interface Modelo {
  readonly id: IdModelo;
  readonly idPolyHaven: string;
  readonly titulo: string;
  readonly autor: string;
  readonly enlace: string;
  readonly licencia: string;
  /**
   * Proporción de vértices de cada nivel de detalle (LOD): `lod0` es el
   * original y los demás, versiones simplificadas para verlas de lejos.
   */
  readonly proporciones: readonly number[];
  /** A partir de qué distancia (m) se usa cada nivel; mismo número que `proporciones`. */
  readonly distancias: readonly number[];
  /** Lado máximo de sus texturas, en píxeles. */
  readonly ladoTextura: number;
}

export const MODELOS: readonly Modelo[] = [
  {
    id: 'banco',
    idPolyHaven: 'painted_wooden_bench',
    titulo: 'Painted Wooden Bench',
    autor: 'Kirill Sannikov',
    enlace: 'https://polyhaven.com/a/painted_wooden_bench',
    licencia: LICENCIA_POLY_HAVEN,
    proporciones: [1, 0.5],
    distancias: [0, 8],
    ladoTextura: 512,
  },
  {
    id: 'planta',
    idPolyHaven: 'potted_plant_04',
    titulo: 'Potted Plant 04',
    autor: 'James Ray Cock',
    enlace: 'https://polyhaven.com/a/potted_plant_04',
    licencia: LICENCIA_POLY_HAVEN,
    proporciones: [1, 0.4, 0.12],
    distancias: [0, 5, 11],
    ladoTextura: 512,
  },
  {
    id: 'jarron',
    idPolyHaven: 'ceramic_vase_01',
    titulo: 'Ceramic Vase 01',
    autor: 'James Ray Cock',
    enlace: 'https://polyhaven.com/a/ceramic_vase_01',
    licencia: LICENCIA_POLY_HAVEN,
    proporciones: [1, 0.3, 0.08],
    distancias: [0, 4, 9],
    ladoTextura: 256,
  },
  {
    id: 'lampara',
    idPolyHaven: 'modern_ceiling_lamp_01',
    titulo: 'Modern Ceiling Lamp 01',
    autor: 'James Ray Cock',
    enlace: 'https://polyhaven.com/a/modern_ceiling_lamp_01',
    licencia: LICENCIA_POLY_HAVEN,
    proporciones: [1, 0.25],
    distancias: [0, 7],
    ladoTextura: 256,
  },
];

export function rutaModelo(modelo: Pick<Modelo, 'id'>): string {
  return `modelos/${modelo.id}.glb`;
}

export function buscarModelo(id: IdModelo): Modelo {
  const modelo = MODELOS.find((m) => m.id === id);
  if (!modelo) {
    throw new Error(`No hay modelo ${id}`);
  }
  return modelo;
}

export type MapaTextura = 'color' | 'relieve' | 'arm';
export const MAPAS_TEXTURA: readonly MapaTextura[] = [
  'color',
  'relieve',
  'arm',
];

export interface Textura {
  readonly id: 'suelo' | 'pared';
  readonly idPolyHaven: string;
  readonly titulo: string;
  readonly autor: string;
  readonly enlace: string;
  readonly licencia: string;
  readonly lado: number;
  /** Mapas que se publican (la pared va sin color: lisa, como en un museo). */
  readonly mapas: readonly MapaTextura[];
  /** Metros que cubre una copia de la textura (se repite). */
  readonly metrosPorCopia: number;
}

export const TEXTURAS: readonly Textura[] = [
  {
    id: 'suelo',
    idPolyHaven: 'wood_floor',
    titulo: 'Wood Floor',
    autor: 'Dimitrios Savva',
    enlace: 'https://polyhaven.com/a/wood_floor',
    licencia: LICENCIA_POLY_HAVEN,
    lado: 512,
    mapas: MAPAS_TEXTURA,
    metrosPorCopia: 2,
  },
  {
    id: 'pared',
    idPolyHaven: 'white_plaster_02',
    titulo: 'White Plaster 02',
    autor: 'Rob Tuytel',
    enlace: 'https://polyhaven.com/a/white_plaster_02',
    licencia: LICENCIA_POLY_HAVEN,
    lado: 512,
    mapas: ['relieve', 'arm'],
    metrosPorCopia: 2.5,
  },
];

export function rutaTextura(
  textura: Pick<Textura, 'id'>,
  mapa: MapaTextura,
): string {
  return `texturas/${textura.id}-${mapa}.ktx2`;
}
