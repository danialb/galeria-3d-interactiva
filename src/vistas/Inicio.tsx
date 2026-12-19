interface PropiedadesInicio {
  readonly onEntrar: () => void;
}

/** Portada ligera, sin Three.js: se descarga en un momento. */
export function Inicio({ onEntrar }: PropiedadesInicio) {
  return (
    <main className='portada'>
      <h1>Galería 3D interactiva</h1>
      <p className='portada-entradilla'>
        Un museo virtual que se recorre en primera persona: anda por la sala,
        acércate a los cuadros y descubre su historia.
      </p>
      <div className='portada-botones'>
        <button type='button' className='boton-principal' onClick={onEntrar}>
          Entrar en la galería
        </button>
        <a className='boton-secundario' href='#obras'>
          Ver la lista de obras
        </a>
      </div>
      <p className='portada-nota'>
        Funciona con teclado y ratón o con el dedo en el móvil. La sala solo se
        descarga al entrar.
      </p>
    </main>
  );
}
