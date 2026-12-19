import { useVisita } from '../estado/visita.ts';
import { textoTirones } from '../logica/medicion.ts';

/** Panel del modo `?medir`: se copia a mano para anotarlo en OBJETIVOS.md. */
export function PanelMedida() {
  const medida = useVisita((estado) => estado.medida);
  const calidad = useVisita((estado) => estado.calidad);
  if (!medida) {
    return null;
  }
  const texto = [
    `FPS media ${medida.media.toFixed(1)} · p5 ${medida.p5.toFixed(1)} · tirones ${String(medida.tirones)} (${medida.segundos.toFixed(0)} s)`,
    medida.instantesTirones.length === 0
      ? ''
      : `tirones en: ${textoTirones(medida.instantesTirones)}`,
    `calidad ${calidad} · llamadas ${String(medida.llamadas)} · triángulos ${String(medida.triangulos)} · texturas ${String(medida.texturas)}`,
    medida.memoriaJsMB === null
      ? ''
      : `memoria JS ${medida.memoriaJsMB.toFixed(0)} MB`,
  ]
    .filter(Boolean)
    .join('\n');
  return (
    <pre className='panel-medida' data-testid='panel-medida'>
      {texto}
    </pre>
  );
}
