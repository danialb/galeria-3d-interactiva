/**
 * Vistas de la aplicación según el ancla de la dirección (decisión G11):
 * `#inicio` (o nada), `#visita` y `#obras`.
 */
export type Vista = 'inicio' | 'visita' | 'obras';

export function vistaDesdeAncla(ancla: string): Vista {
  switch (ancla.replace(/^#/, '')) {
    case 'visita':
      return 'visita';
    case 'obras':
      return 'obras';
    default:
      return 'inicio';
  }
}

/** Porcentaje de carga entero entre 0 y 100. */
export function porcentajeCarga(progreso: number): number {
  if (!Number.isFinite(progreso)) {
    return 0;
  }
  return Math.round(Math.min(100, Math.max(0, progreso)));
}
