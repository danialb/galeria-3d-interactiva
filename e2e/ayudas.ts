import { expect, type Page } from '@playwright/test';

/** Lo que deja `window.galeria` en modo `?pruebas`. */
export interface EstadoExpuesto {
  readonly posicion: { readonly x: number; readonly z: number };
  readonly orientacion: { readonly guinada: number; readonly cabeceo: number };
  readonly obraCercana: string | null;
}

export async function leerEstado(pagina: Page): Promise<EstadoExpuesto> {
  return pagina.evaluate(() => {
    const galeria = window.galeria;
    if (!galeria) {
      throw new Error('Falta window.galeria: ¿se abrió con ?pruebas?');
    }
    const { posicion, orientacion, obraCercana } = galeria.estado();
    return { posicion, orientacion, obraCercana };
  });
}

/**
 * Abre la visita en modo pruebas y espera a que la escena dibuje. Por
 * defecto en calidad baja: el WebGL por software va lento y estas pruebas
 * miran el movimiento, no la imagen.
 */
export async function abrirVisita(
  pagina: Page,
  ruta = '/?pruebas&calidad=baja#visita',
): Promise<void> {
  await pagina.goto(ruta);
  await pagina.waitForFunction(
    () => window.galeria?.estado().escenaLista === true,
  );
  // Que termine la carga de modelos y texturas (también su transcodificación,
  // después de la red): mientras, la barra de progreso tapa los toques.
  await expect(pagina.getByRole('progressbar')).toHaveCount(0, {
    timeout: 45_000,
  });
}

/** Mantiene pulsada una tecla durante `ms` milisegundos. */
export async function mantenerTecla(
  pagina: Page,
  tecla: string,
  ms: number,
): Promise<void> {
  await pagina.keyboard.down(tecla);
  await pagina.waitForTimeout(ms);
  await pagina.keyboard.up(tecla);
}

/** Recoge los errores de la consola y de la página. */
export function vigilarErrores(pagina: Page): string[] {
  const errores: string[] = [];
  pagina.on('console', (mensaje) => {
    if (mensaje.type() === 'error') {
      errores.push(mensaje.text());
    }
  });
  pagina.on('pageerror', (error) => errores.push(error.message));
  return errores;
}
