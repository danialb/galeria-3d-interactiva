/** Resumen de fotogramas para el modo `?medir` (docs/OBJETIVOS.md §3). */
export interface ResumenFotogramas {
  /** Fotogramas por segundo de media. */
  readonly media: number;
  /** FPS del peor 5 % de los fotogramas (percentil 5). */
  readonly p5: number;
  /** Fotogramas de más de 100 ms. */
  readonly tirones: number;
  readonly segundos: number;
}

/** Fotogramas guardados: 60 s en una pantalla de 240 Hz. */
export const MAXIMO_FOTOGRAMAS = 60 * 240;

/**
 * Añade la duración de un fotograma. El primero tras volver a la pestaña no
 * cuenta: el navegador no dibuja lo que no se ve, y esa espera no es lentitud.
 */
export function anotarFotograma(
  duraciones: number[],
  delta: number,
  trasPausa: boolean,
): void {
  if (trasPausa) {
    return;
  }
  duraciones.push(delta);
  if (duraciones.length > MAXIMO_FOTOGRAMAS) {
    duraciones.shift();
  }
}

/** `duraciones`: segundos que tardó cada fotograma. */
export function resumirFotogramas(
  duraciones: readonly number[],
): ResumenFotogramas {
  const validas = duraciones.filter((d) => d > 0);
  if (validas.length === 0) {
    return { media: 0, p5: 0, tirones: 0, segundos: 0 };
  }
  const segundos = validas.reduce((suma, d) => suma + d, 0);
  const ordenadas = [...validas].sort((a, b) => b - a);
  // El fotograma en el puesto del 5 % más lento.
  const lento =
    ordenadas[Math.max(0, Math.ceil(ordenadas.length * 0.05) - 1)] ?? 0;
  return {
    media: validas.length / segundos,
    p5: lento > 0 ? 1 / lento : 0,
    tirones: validas.filter((d) => d > TIRON_S).length,
    segundos,
  };
}

/** Un fotograma que tarda más que esto (segundos) se nota como un tirón. */
export const TIRON_S = 0.1;

/** Los últimos tirones, para que la línea del panel no crezca sin fin. */
const TIRONES_EN_PANEL = 12;

/**
 * «1 s, 14 s»: en qué segundo de la visita hubo cada tirón. Los del principio
 * son de la carga; los demás, de andar por la sala.
 */
export function textoTirones(instantes: readonly number[]): string {
  return instantes
    .slice(-TIRONES_EN_PANEL)
    .map((instante) => `${instante.toFixed(0)} s`)
    .join(', ');
}

/** Bytes por píxel en la tarjeta gráfica según el formato (estimado). */
export function memoriaTextura(
  ancho: number,
  alto: number,
  bytesPorPixel: number,
  conMipmaps: boolean,
): number {
  return ancho * alto * bytesPorPixel * (conMipmaps ? 4 / 3 : 1);
}
