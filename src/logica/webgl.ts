/**
 * Comprueba si el navegador puede dibujar la galería (WebGL 2) **antes** de
 * descargar el código 3D. Recibe una función que crea un lienzo, para poder
 * probarla sin navegador.
 */
export interface LienzoDePrueba {
  getContext(tipo: 'webgl2'): unknown;
}

export type SoporteWebGL = 'webgl2' | 'sin-webgl';

export function comprobarWebGL(
  crearLienzo: () => LienzoDePrueba | null,
): SoporteWebGL {
  try {
    const lienzo = crearLienzo();
    const contexto = lienzo?.getContext('webgl2');
    return contexto ? 'webgl2' : 'sin-webgl';
  } catch {
    // Algunos navegadores lanzan un error en vez de devolver null.
    return 'sin-webgl';
  }
}

/** La comprobación real, con un lienzo del documento. */
export function comprobarWebGLDelNavegador(): SoporteWebGL {
  return comprobarWebGL(() => document.createElement('canvas'));
}
