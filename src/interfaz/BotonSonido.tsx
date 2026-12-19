import { useVisita } from '../estado/visita.ts';

/**
 * Botón para activar o silenciar el sonido. Empieza apagado (G6):
 * `aria-pressed` dice a los lectores de pantalla si está activado.
 */
export function BotonSonido() {
  const activado = useVisita((estado) => estado.sonidoActivado);
  return (
    <button
      type='button'
      className='boton-salir boton-sonido'
      aria-pressed={activado}
      onClick={() => {
        useVisita.getState().alternarSonido();
      }}
    >
      {activado ? 'Silenciar' : 'Activar sonido'}
    </button>
  );
}
