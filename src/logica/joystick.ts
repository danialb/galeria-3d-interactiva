import type { Entrada } from './movimiento.ts';

/**
 * Joystick táctil: convierte cuánto se ha alejado el dedo del punto donde
 * empezó (en píxeles de pantalla) en una entrada de movimiento.
 */

/** Por debajo de esta fracción del radio no se anda (dedo tembloroso). */
export const ZONA_MUERTA = 0.15;

export interface DesplazamientoDedo {
  /** Píxeles a la derecha (positivo) desde donde empezó el toque. */
  readonly dx: number;
  /** Píxeles hacia abajo (positivo) desde donde empezó el toque. */
  readonly dy: number;
}

/** Recorta el desplazamiento para que el mando no salga de su círculo. */
export function recortarAlRadio(
  d: DesplazamientoDedo,
  radio: number,
): DesplazamientoDedo {
  const largo = Math.hypot(d.dx, d.dy);
  if (largo <= radio || largo === 0) {
    return d;
  }
  return { dx: (d.dx / largo) * radio, dy: (d.dy / largo) * radio };
}

/**
 * Entrada de movimiento del joystick: arriba es avanzar y a la derecha,
 * paso lateral. La intensidad crece con la distancia (andar despacio o
 * deprisa) y la zona muerta se descuenta para que empiece suave.
 */
export function entradaJoystick(d: DesplazamientoDedo, radio: number): Entrada {
  const { dx, dy } = recortarAlRadio(d, radio);
  const fraccion = Math.hypot(dx, dy) / radio;
  if (fraccion <= ZONA_MUERTA) {
    return { avance: 0, lateral: 0, giro: 0 };
  }
  const escala = (fraccion - ZONA_MUERTA) / (1 - ZONA_MUERTA) / fraccion;
  return {
    avance: (-dy / radio) * escala,
    lateral: (dx / radio) * escala,
    giro: 0,
  };
}
