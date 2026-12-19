import { ENTRADA_QUIETA, type Entrada } from '../logica/movimiento.ts';

/**
 * Entrada en bruto que dejan los manejadores de eventos (teclado, ratón y
 * táctil) y que la escena lee en cada fotograma. Es un objeto mutable a
 * propósito: cambia muchas veces por segundo y no debe repintar React.
 */
export interface EntradaBruta {
  /** Códigos físicos de las teclas pulsadas (`KeyboardEvent.code`). */
  readonly teclas: Set<string>;
  /** Lo que marca el joystick táctil. */
  tactil: Entrada;
  /** Píxeles que se ha movido la mirada desde el último fotograma. */
  mirarX: number;
  mirarY: number;
}

export const entradaBruta: EntradaBruta = {
  teclas: new Set(),
  tactil: ENTRADA_QUIETA,
  mirarX: 0,
  mirarY: 0,
};

/** Suelta todo (al perder el foco o salir de la visita). */
export function soltarEntrada(): void {
  entradaBruta.teclas.clear();
  entradaBruta.tactil = ENTRADA_QUIETA;
  entradaBruta.mirarX = 0;
  entradaBruta.mirarY = 0;
}
