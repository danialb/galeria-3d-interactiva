import { useEffect, useState } from 'react';
import { buscarObra } from '../datos/colocacion.ts';
import { useVisita } from '../estado/visita.ts';

/**
 * Ficha de la obra que el visitante tiene delante, en HTML encima del lienzo
 * (decisión G10). La zona `aria-live` la anuncia a los lectores de pantalla.
 * Escape o el botón la cierran hasta que se acerque a otra obra.
 */
export function FichaObra() {
  const obraCercana = useVisita((estado) => estado.obraCercana);
  const [cerrada, setCerrada] = useState<string | null>(null);
  const obra = obraCercana === cerrada ? undefined : buscarObra(obraCercana);

  useEffect(() => {
    if (!obra) {
      return;
    }
    const alPulsar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') {
        setCerrada(obra.id);
      }
    };
    window.addEventListener('keydown', alPulsar);
    return () => {
      window.removeEventListener('keydown', alPulsar);
    };
  }, [obra]);

  return (
    <div className='ficha-zona' aria-live='polite'>
      {obra && (
        <article className='ficha' aria-labelledby='ficha-titulo'>
          <h2 id='ficha-titulo'>{obra.titulo.es}</h2>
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
          <button
            type='button'
            className='ficha-cerrar'
            aria-label='Cerrar la ficha'
            onClick={() => {
              setCerrada(obra.id);
            }}
          >
            ×
          </button>
        </article>
      )}
    </div>
  );
}
