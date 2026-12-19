import type { Diccionario } from './es.ts';

/** Textos de la interfaz en inglés (mismas claves que `es.ts`). */
export const en: Diccionario = {
  idioma: {
    nombre: 'English',
    cambiar: 'Español',
    cambiarEtiqueta: 'View the gallery in Spanish',
  },
  portada: {
    titulo: 'Interactive 3D gallery',
    entradilla:
      'A virtual museum you explore in first person: walk around the room, get close to the paintings and discover their story.',
    entrar: 'Enter the gallery',
    verLista: 'See the list of artworks',
    nota: 'Works with keyboard and mouse, or with your finger on a phone. The room is only downloaded when you enter.',
  },
  carga: {
    motor: 'Downloading the 3D engine…',
    sala: 'Preparing the room…',
  },
  visita: {
    titulo: 'Interactive 3D gallery: visit',
    salir: 'Exit',
    activarSonido: 'Turn sound on',
    silenciar: 'Mute',
    controles: 'Controls',
    ayudaEscritorio:
      'WASD or arrow keys to walk · click the room and use the mouse to look · Esc releases the mouse',
    ayudaTactil: 'Joystick on the left to walk · drag on the right to look',
  },
  ficha: {
    cerrar: 'Close the label',
    verEnElMet: 'View at the Met',
  },
  lista: {
    volver: '← Back to the home page',
    titulo: 'Artworks in the gallery',
    alternativa: (titulo: string, autor: string) => `${titulo}, by ${autor}`,
    nuevaVentana: '(opens in a new tab)',
  },
  sinWebGL: {
    tituloSinWebGL: 'Your browser cannot show the gallery in 3D',
    tituloPerdido: 'The connection to the graphics card was lost',
    textoSinWebGL:
      'The gallery needs WebGL 2, the technology browsers use to draw 3D with the graphics card. It may be turned off, or your device may not support it. Try the latest Chrome, Firefox, Edge or Safari, or turn on “hardware acceleration” in your browser settings.',
    textoPerdido:
      'The browser released the graphics card (this often happens with many open tabs or when the device runs out of memory). Reload the page to enter again.',
    mientras: 'Meanwhile, you can see the same artworks in a list.',
    verLista: 'See the list of artworks',
    volver: 'Back to the home page',
  },
};
