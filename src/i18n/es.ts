/**
 * Textos de la interfaz en español. **Este manda**: `en.ts` tiene que tener
 * las mismas claves (lo obliga el tipo `Diccionario` y lo comprueba una
 * prueba).
 */
export const es = {
  idioma: {
    nombre: 'Español',
    cambiar: 'English',
    cambiarEtiqueta: 'Ver la galería en inglés',
  },
  portada: {
    titulo: 'Galería 3D interactiva',
    entradilla:
      'Un museo virtual que se recorre en primera persona: anda por la sala, acércate a los cuadros y descubre su historia.',
    entrar: 'Entrar en la galería',
    verLista: 'Ver la lista de obras',
    nota: 'Funciona con teclado y ratón o con el dedo en el móvil. La sala solo se descarga al entrar.',
  },
  carga: {
    motor: 'Descargando el motor 3D…',
    sala: 'Preparando la sala…',
  },
  visita: {
    titulo: 'Galería 3D interactiva: visita',
    salir: 'Salir',
    activarSonido: 'Activar sonido',
    silenciar: 'Silenciar',
    controles: 'Controles',
    ayudaEscritorio:
      'WASD o flechas para andar · clic en la sala y ratón para mirar · Esc suelta el ratón',
    ayudaTactil:
      'Joystick a la izquierda para andar · arrastra a la derecha para mirar',
  },
  ficha: {
    cerrar: 'Cerrar la ficha',
    verEnElMet: 'Ver en el Met',
  },
  lista: {
    volver: '← Volver a la portada',
    titulo: 'Obras de la galería',
    alternativa: (titulo: string, autor: string) => `${titulo}, de ${autor}`,
    nuevaVentana: '(se abre en otra pestaña)',
  },
  sinWebGL: {
    tituloSinWebGL: 'Tu navegador no puede mostrar la galería en 3D',
    tituloPerdido: 'Se ha perdido la conexión con la tarjeta gráfica',
    textoSinWebGL:
      'La galería necesita WebGL 2, la tecnología con la que el navegador dibuja en 3D usando la tarjeta gráfica. Puede que esté desactivada o que tu dispositivo no la admita. Prueba con la última versión de Chrome, Firefox, Edge o Safari, o activa la «aceleración por hardware» en los ajustes del navegador.',
    textoPerdido:
      'El navegador ha liberado la tarjeta gráfica (suele pasar si hay muchas pestañas abiertas o el dispositivo se queda sin memoria). Recarga la página para volver a entrar.',
    mientras: 'Mientras tanto, puedes ver las mismas obras en una lista.',
    verLista: 'Ver la lista de obras',
    volver: 'Volver a la portada',
  },
};

/** La forma de todos los diccionarios: la de `es`. */
export type Diccionario = typeof es;
