import type { ObraEnPared } from '../logica/proximidad.ts';
import { OBRAS, type Obra } from './obras.ts';
import { HUECOS, type Hueco } from './sala.ts';

/** Cada obra junto al hueco de la pared donde cuelga. */
export interface ObraColocada {
  readonly obra: Obra;
  readonly hueco: Hueco;
}

export const OBRAS_COLOCADAS: readonly ObraColocada[] = OBRAS.map((obra) => {
  const hueco = HUECOS.find((h) => h.id === obra.hueco);
  if (!hueco) {
    throw new Error(`La obra ${obra.id} apunta a un hueco que no existe`);
  }
  return { obra, hueco };
});

/** Lo que necesita `logica/proximidad.ts` de cada obra. */
export const OBRAS_EN_PARED: readonly ObraEnPared[] = OBRAS_COLOCADAS.map(
  ({ obra, hueco }) => ({
    id: obra.id,
    centro: hueco.centro,
    normal: hueco.normal,
  }),
);

export function buscarObra(id: string | null): Obra | undefined {
  return OBRAS.find((obra) => obra.id === id);
}
