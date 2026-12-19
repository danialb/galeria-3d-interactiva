import type { Punto } from './geometria.ts';

/**
 * Movimiento del visitante en primera persona, sin Three.js ni React.
 *
 * La orientación se guarda como dos ángulos en radianes:
 * - `guinada` (giro a izquierda y derecha, eje vertical). Con 0 mira hacia
 *   -z (el norte), como la cámara de Three.js.
 * - `cabeceo` (mirar arriba y abajo). Positivo, hacia arriba.
 */

export interface Orientacion {
  readonly guinada: number;
  readonly cabeceo: number;
}

/**
 * Lo que pide el visitante en este fotograma, ya combinado de teclado y
 * táctil: `avance` y `lateral` entre -1 y 1 (1 = adelante / derecha) y
 * `giro` entre -1 y 1 (1 = girar a la derecha).
 */
export interface Entrada {
  readonly avance: number;
  readonly lateral: number;
  readonly giro: number;
}

export const ENTRADA_QUIETA: Entrada = { avance: 0, lateral: 0, giro: 0 };

/** Metros por segundo andando. */
export const VELOCIDAD = 2.2;
/** Radianes por segundo al girar con las flechas. */
export const VELOCIDAD_GIRO = 1.8;
/** Límite de la mirada arriba y abajo (85°), para no dar la vuelta. */
export const CABECEO_MAXIMO = (85 * Math.PI) / 180;

/** Vector unitario hacia donde mira el visitante, en el suelo. */
export function direccionMirada(guinada: number): Punto {
  return { x: -Math.sin(guinada), z: -Math.cos(guinada) };
}

/**
 * Desplazamiento en el suelo para este fotograma. Depende del tiempo
 * transcurrido (`segundos`), no de los fotogramas, y en diagonal no se va
 * más rápido.
 */
export function calcularDesplazamiento(
  entrada: Entrada,
  guinada: number,
  segundos: number,
  velocidad = VELOCIDAD,
): Punto {
  let { avance, lateral } = entrada;
  const largo = Math.hypot(avance, lateral);
  if (largo === 0) {
    return { x: 0, z: 0 };
  }
  if (largo > 1) {
    avance /= largo;
    lateral /= largo;
  }
  const delante = direccionMirada(guinada);
  // La derecha es la mirada girada 90° en el sentido de las agujas del reloj.
  const derecha = { x: -delante.z, z: delante.x };
  const paso = velocidad * segundos;
  return {
    x: (delante.x * avance + derecha.x * lateral) * paso,
    z: (delante.z * avance + derecha.z * lateral) * paso,
  };
}

function limitar(valor: number, minimo: number, maximo: number): number {
  return Math.min(maximo, Math.max(minimo, valor));
}

/** Normaliza un ángulo a (-π, π] para que no crezca sin fin. */
export function normalizarAngulo(angulo: number): number {
  const vuelta = 2 * Math.PI;
  const resto = (((angulo + Math.PI) % vuelta) + vuelta) % vuelta;
  return resto === 0 ? Math.PI : resto - Math.PI;
}

/**
 * Gira la mirada. `dx` y `dy` son píxeles movidos (ratón o dedo): a la derecha
 * y hacia abajo, positivos. `sensibilidad` en radianes por píxel.
 */
export function girarMirada(
  orientacion: Orientacion,
  dx: number,
  dy: number,
  sensibilidad: number,
): Orientacion {
  return {
    guinada: normalizarAngulo(orientacion.guinada - dx * sensibilidad),
    cabeceo: limitar(
      orientacion.cabeceo - dy * sensibilidad,
      -CABECEO_MAXIMO,
      CABECEO_MAXIMO,
    ),
  };
}

/** Giro con teclado (flechas o Q y E) durante `segundos`. */
export function girarConTeclado(
  orientacion: Orientacion,
  giro: number,
  segundos: number,
): Orientacion {
  return {
    guinada: normalizarAngulo(
      orientacion.guinada - limitar(giro, -1, 1) * VELOCIDAD_GIRO * segundos,
    ),
    cabeceo: orientacion.cabeceo,
  };
}
