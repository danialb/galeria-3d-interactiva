/**
 * Tipos geométricos básicos del plano del suelo. La sala se mira desde
 * arriba: `x` va de oeste a este y `z` de norte a sur (como en Three.js, con
 * `y` hacia arriba).
 */

/** Un punto del suelo. */
export interface Punto {
  readonly x: number;
  readonly z: number;
}

/** Un rectángulo alineado con los ejes, visto desde arriba. */
export interface Rectangulo {
  readonly minX: number;
  readonly maxX: number;
  readonly minZ: number;
  readonly maxZ: number;
}

/** Crea un rectángulo a partir de su centro y su tamaño. */
export function rectanguloDesdeCentro(
  centro: Punto,
  ancho: number,
  fondo: number,
): Rectangulo {
  return {
    minX: centro.x - ancho / 2,
    maxX: centro.x + ancho / 2,
    minZ: centro.z - fondo / 2,
    maxZ: centro.z + fondo / 2,
  };
}

/** Distancia entre dos puntos del suelo. */
export function distancia(a: Punto, b: Punto): number {
  return Math.hypot(a.x - b.x, a.z - b.z);
}
