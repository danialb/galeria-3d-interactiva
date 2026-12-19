import { OBRAS } from './obras.ts';

/**
 * Todo fichero de terceros que se publica en `public/`, con su autor,
 * enlace y licencia (docs/RECURSOS.md). Una prueba comprueba que cada
 * fichero de `public/` aparece aquí y al revés.
 */
export interface Recurso {
  /** Ruta dentro de `public/`. */
  readonly fichero: string;
  readonly titulo: string;
  readonly autor: string;
  readonly enlace: string;
  readonly licencia: string;
}

export const RECURSOS: readonly Recurso[] = [
  ...OBRAS.map((obra): Recurso => ({
    fichero: obra.imagen,
    titulo: obra.titulo.es,
    autor: obra.autor,
    enlace: obra.enlace,
    licencia: obra.licencia,
  })),
];
