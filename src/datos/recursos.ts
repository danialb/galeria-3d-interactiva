import { MODELOS, rutaModelo, rutaTextura, TEXTURAS } from './modelos.ts';
import { OBRAS, rutaCuadro } from './obras.ts';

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
  ...OBRAS.flatMap((obra): Recurso[] => {
    const comun = {
      titulo: obra.titulo.es,
      autor: obra.autor,
      enlace: obra.enlace,
      licencia: obra.licencia,
    };
    return [
      { fichero: obra.imagen, ...comun },
      { fichero: rutaCuadro(obra, 512), ...comun },
      { fichero: rutaCuadro(obra, 1024), ...comun },
    ];
  }),
  ...MODELOS.map((modelo): Recurso => ({
    fichero: rutaModelo(modelo),
    titulo: modelo.titulo,
    autor: modelo.autor,
    enlace: modelo.enlace,
    licencia: modelo.licencia,
  })),
  ...TEXTURAS.flatMap((textura) =>
    textura.mapas.map((mapa): Recurso => ({
      fichero: rutaTextura(textura, mapa),
      titulo: textura.titulo,
      autor: textura.autor,
      enlace: textura.enlace,
      licencia: textura.licencia,
    })),
  ),
];
