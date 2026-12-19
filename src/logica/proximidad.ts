import { distancia, type Punto } from './geometria.ts';
import { direccionMirada } from './movimiento.ts';

/**
 * Decide qué obra tiene el visitante delante y cerca, para enseñar su
 * ficha. Una obra cuenta si está a menos de `DISTANCIA` metros, el visitante
 * está delante del cuadro (no detrás de la pared) y la mira de frente (dentro
 * de un cono de `ANGULO` grados). Para que la ficha no parpadee en el
 * límite, la obra que ya se enseña aguanta con un margen algo mayor.
 */

export interface ObraEnPared {
  readonly id: string;
  readonly centro: Punto;
  /** Hacia dónde mira el cuadro (unitario, hacia el interior de la sala). */
  readonly normal: Punto;
}

export const DISTANCIA = 2.5;
export const ANGULO = 50;
export const MARGEN_DISTANCIA = 0.5;
export const MARGEN_ANGULO = 15;

function cosenoGrados(grados: number): number {
  return Math.cos((grados * Math.PI) / 180);
}

function cumple(
  obra: ObraEnPared,
  posicion: Punto,
  mirada: Punto,
  distanciaMaxima: number,
  anguloMaximo: number,
): number | null {
  const d = distancia(posicion, obra.centro);
  if (d > distanciaMaxima || d === 0) {
    return null;
  }
  const haciaObra = {
    x: (obra.centro.x - posicion.x) / d,
    z: (obra.centro.z - posicion.z) / d,
  };
  // Delante del cuadro: la obra «ve» al visitante.
  const delante = -(haciaObra.x * obra.normal.x + haciaObra.z * obra.normal.z);
  if (delante <= 0.2) {
    return null;
  }
  const deFrente = haciaObra.x * mirada.x + haciaObra.z * mirada.z;
  if (deFrente < cosenoGrados(anguloMaximo)) {
    return null;
  }
  return d;
}

export function elegirObraCercana(
  posicion: Punto,
  guinada: number,
  obras: readonly ObraEnPared[],
  actual: string | null,
): string | null {
  const mirada = direccionMirada(guinada);

  const obraActual = obras.find((obra) => obra.id === actual);
  if (
    obraActual &&
    cumple(
      obraActual,
      posicion,
      mirada,
      DISTANCIA + MARGEN_DISTANCIA,
      ANGULO + MARGEN_ANGULO,
    ) !== null
  ) {
    return obraActual.id;
  }

  let mejor: string | null = null;
  let menor = Number.POSITIVE_INFINITY;
  for (const obra of obras) {
    const d = cumple(obra, posicion, mirada, DISTANCIA, ANGULO);
    if (d !== null && d < menor) {
      menor = d;
      mejor = obra.id;
    }
  }
  return mejor;
}
