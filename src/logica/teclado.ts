import type { Entrada } from './movimiento.ts';

/**
 * Traduce las teclas pulsadas a una entrada de movimiento. Se usan los
 * códigos físicos (`KeyboardEvent.code`), así WASD funciona igual con
 * teclado español, francés (ZQSD en la misma posición) o inglés.
 */
const ADELANTE = new Set(['KeyW', 'ArrowUp']);
const ATRAS = new Set(['KeyS', 'ArrowDown']);
const IZQUIERDA = new Set(['KeyA']);
const DERECHA = new Set(['KeyD']);
const GIRO_IZQUIERDA = new Set(['ArrowLeft', 'KeyQ']);
const GIRO_DERECHA = new Set(['ArrowRight', 'KeyE']);

/** Teclas que mueven al visitante (para evitar que desplacen la página). */
export const TECLAS_DE_MOVIMIENTO: ReadonlySet<string> = new Set([
  ...ADELANTE,
  ...ATRAS,
  ...IZQUIERDA,
  ...DERECHA,
  ...GIRO_IZQUIERDA,
  ...GIRO_DERECHA,
]);

function alguna(pulsadas: ReadonlySet<string>, grupo: Set<string>): number {
  for (const tecla of grupo) {
    if (pulsadas.has(tecla)) {
      return 1;
    }
  }
  return 0;
}

export function entradaDesdeTeclas(pulsadas: ReadonlySet<string>): Entrada {
  return {
    avance: alguna(pulsadas, ADELANTE) - alguna(pulsadas, ATRAS),
    lateral: alguna(pulsadas, DERECHA) - alguna(pulsadas, IZQUIERDA),
    giro: alguna(pulsadas, GIRO_DERECHA) - alguna(pulsadas, GIRO_IZQUIERDA),
  };
}

/** Suma dos entradas (teclado y táctil) sin pasar de ±1 en cada eje. */
export function combinarEntradas(a: Entrada, b: Entrada): Entrada {
  const limitar = (v: number) => Math.min(1, Math.max(-1, v));
  return {
    avance: limitar(a.avance + b.avance),
    lateral: limitar(a.lateral + b.lateral),
    giro: limitar(a.giro + b.giro),
  };
}
