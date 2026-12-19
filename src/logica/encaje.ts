/**
 * Encajar un modelo 3D en el hueco que le reserva el plano de la sala
 * (`datos/sala.ts`): misma proporción, sin salirse de la caja y, si hace
 * falta, girado un cuarto de vuelta para que el lado largo coincida.
 */

export interface Medidas {
  /** Ancho (eje x), alto (eje y) y fondo (eje z), en metros. */
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export interface Encaje {
  readonly escala: number;
  /** Girar 90° alrededor del eje vertical. */
  readonly girar: boolean;
}

export function encajar(modelo: Medidas, caja: Medidas): Encaje {
  const girar =
    modelo.x > modelo.z !== caja.x > caja.z && modelo.x !== modelo.z;
  const anchoModelo = girar ? modelo.z : modelo.x;
  const fondoModelo = girar ? modelo.x : modelo.z;
  const escalas = [
    caja.x / anchoModelo,
    caja.y / modelo.y,
    caja.z / fondoModelo,
  ].filter((escala) => Number.isFinite(escala) && escala > 0);
  return { escala: escalas.length > 0 ? Math.min(...escalas) : 1, girar };
}
