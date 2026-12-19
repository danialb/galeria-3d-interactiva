import { OBRAS } from '../datos/obras.ts';

/**
 * Las obras en HTML, para quien no puede o no quiere usar el 3D. Versión
 * sencilla del paso 11b; la revisión de accesibilidad con axe es el hito H8.
 */
export function ListaObras() {
  return (
    <main className='lista'>
      <p>
        <a href='#inicio'>← Volver a la portada</a>
      </p>
      <h1>Obras de la galería</h1>
      <ol className='lista-obras'>
        {OBRAS.map((obra) => (
          <li key={obra.id}>
            <article aria-labelledby={`obra-${obra.id}`}>
              <img
                src={`${import.meta.env.BASE_URL}${obra.imagen}`}
                alt={`${obra.titulo.es}, de ${obra.autor}`}
                width={obra.anchoPx}
                height={obra.altoPx}
                loading='lazy'
              />
              <div>
                <h2 id={`obra-${obra.id}`}>{obra.titulo.es}</h2>
                <p className='ficha-autor'>
                  {obra.autor} · {obra.fecha.es}
                </p>
                <p>{obra.texto.es}</p>
                <p className='ficha-licencia'>
                  {obra.licencia}.{' '}
                  <a href={obra.enlace} target='_blank' rel='noreferrer'>
                    Ver en el Met
                  </a>
                </p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </main>
  );
}
