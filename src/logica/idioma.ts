/** Idiomas de la galería: español (manda) e inglés. */
export type Idioma = 'es' | 'en';

export const IDIOMAS: readonly Idioma[] = ['es', 'en'];

function comoIdioma(valor: string | null | undefined): Idioma | null {
  const corto = valor?.slice(0, 2).toLowerCase();
  return IDIOMAS.find((idioma) => idioma === corto) ?? null;
}

/**
 * Idioma con el que se abre: `?lang=en` manda; si no, el que eligió la
 * última vez; si no, el primero del navegador que sepamos; si no, español.
 */
export function idiomaInicial(datos: {
  readonly busqueda: string;
  readonly guardado: string | null;
  readonly navegador: readonly string[];
}): Idioma {
  const pedido = comoIdioma(new URLSearchParams(datos.busqueda).get('lang'));
  if (pedido) {
    return pedido;
  }
  const guardado = comoIdioma(datos.guardado);
  if (guardado) {
    return guardado;
  }
  for (const preferido of datos.navegador) {
    const idioma = comoIdioma(preferido);
    if (idioma) {
      return idioma;
    }
  }
  return 'es';
}

/** El otro idioma (para el botón de cambiar). */
export function otroIdioma(idioma: Idioma): Idioma {
  return idioma === 'es' ? 'en' : 'es';
}
