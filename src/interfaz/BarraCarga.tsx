import { porcentajeCarga } from '../logica/vistas.ts';

interface PropiedadesBarra {
  /** Porcentaje (0 a 100) o `null` si aún no se sabe (barra indeterminada). */
  readonly progreso: number | null;
  readonly texto: string;
}

/** Barra de progreso accesible, centrada encima de todo. */
export function BarraCarga({ progreso, texto }: PropiedadesBarra) {
  const valor = progreso === null ? null : porcentajeCarga(progreso);
  return (
    <div className='carga'>
      <p id='carga-texto'>{texto}</p>
      <div
        className='carga-barra'
        role='progressbar'
        aria-labelledby='carga-texto'
        aria-valuemin={0}
        aria-valuemax={100}
        {...(valor === null ? {} : { 'aria-valuenow': valor })}
      >
        <div
          className={
            valor === null ? 'carga-relleno indeterminada' : 'carga-relleno'
          }
          style={valor === null ? undefined : { width: `${valor}%` }}
        />
      </div>
      {valor !== null && <p className='carga-numero'>{valor} %</p>}
    </div>
  );
}
