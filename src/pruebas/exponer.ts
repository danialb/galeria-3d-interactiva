import { useVisita, type EstadoVisita } from '../estado/visita.ts';

/**
 * Modo `?pruebas`: deja el estado de la visita en `window.galeria` para que
 * Playwright compruebe, por ejemplo, que el visitante no sale de la sala.
 * Sin `?pruebas` no se expone nada.
 */
declare global {
  interface Window {
    galeria?: { readonly estado: () => EstadoVisita };
  }
}

export function exponerSiHayPruebas(busqueda: string): void {
  if (new URLSearchParams(busqueda).has('pruebas')) {
    window.galeria = { estado: () => useVisita.getState() };
  }
}
