import { create } from 'zustand';
import { idiomaInicial, type Idioma } from '../logica/idioma.ts';
import { en } from './en.ts';
import { es, type Diccionario } from './es.ts';

export const DICCIONARIOS: Readonly<Record<Idioma, Diccionario>> = { es, en };

/** Se guarda en el navegador (no es una cookie: no sale del dispositivo). */
const CLAVE = 'galeria-idioma';

function leerGuardado(): string | null {
  try {
    return window.localStorage.getItem(CLAVE);
  } catch {
    return null;
  }
}

function aplicar(idioma: Idioma): void {
  document.documentElement.lang = idioma;
  document.title = `${DICCIONARIOS[idioma].portada.titulo} · Daniel Gallego`;
}

interface EstadoIdioma {
  readonly idioma: Idioma;
  cambiar: (idioma: Idioma) => void;
}

const inicial = idiomaInicial({
  busqueda: window.location.search,
  guardado: leerGuardado(),
  navegador: navigator.languages,
});
aplicar(inicial);

export const useIdioma = create<EstadoIdioma>()((set) => ({
  idioma: inicial,
  cambiar: (idioma) => {
    try {
      window.localStorage.setItem(CLAVE, idioma);
    } catch {
      // Navegación privada sin almacenamiento: se cambia igual.
    }
    aplicar(idioma);
    set({ idioma });
  },
}));

/** Los textos del idioma actual. */
export function useTextos(): Diccionario {
  return DICCIONARIOS[useIdioma((estado) => estado.idioma)];
}
