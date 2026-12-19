import { useIdioma, useTextos } from '../i18n/idioma.ts';
import { SelectorIdioma } from '../interfaz/SelectorIdioma.tsx';
import { OBRAS } from '../datos/obras.ts';

/**
 * Las obras en HTML, para quien no puede o no quiere usar el 3D. Versión
 * sencilla del paso 11b; la revisión de accesibilidad con axe es el hito H8.
 */
export function ListaObras() {
  const idioma = useIdioma((estado) => estado.idioma);
  const textos = useTextos();
  return (
    <main className='lista'>
      <p>
        <a href='#inicio'>{textos.lista.volver}</a>
      </p>
      <SelectorIdioma />
      <h1>{textos.lista.titulo}</h1>
      <ol className='lista-obras'>
        {OBRAS.map((obra) => (
          <li key={obra.id}>
            <article aria-labelledby={`obra-${obra.id}`}>
              <img
                src={`${import.meta.env.BASE_URL}${obra.imagen}`}
                alt={textos.lista.alternativa(obra.titulo[idioma], obra.autor)}
                width={obra.anchoPx}
                height={obra.altoPx}
                loading='lazy'
              />
              <div>
                <h2 id={`obra-${obra.id}`}>{obra.titulo[idioma]}</h2>
                <p className='ficha-autor'>
                  {obra.autor} · {obra.fecha[idioma]}
                </p>
                <p>{obra.texto[idioma]}</p>
                <p className='ficha-licencia'>
                  {obra.licencia}.{' '}
                  <a href={obra.enlace} target='_blank' rel='noreferrer'>
                    {textos.ficha.verEnElMet}{' '}
                    <span className='solo-lectores'>
                      {textos.lista.nuevaVentana}
                    </span>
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
