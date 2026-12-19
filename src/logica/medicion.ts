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
    tirones: validas.filter((d) => d > 0.1).length,
    segundos,
  };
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
