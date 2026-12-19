import { create } from 'zustand';
import { SALIDA } from '../datos/sala.ts';
import type { NivelCalidad } from '../logica/calidad.ts';
import type { Punto } from '../logica/geometria.ts';
import type { Orientacion } from '../logica/movimiento.ts';

/**
 * Estado compartido entre la escena 3D y la interfaz HTML (decisión G4).
 * La escena lo escribe desde `useFrame` solo cuando algo cambia; la interfaz
 * se suscribe a lo que necesita.
 */
export interface EstadoVisita {
  readonly posicion: Punto;
  readonly orientacion: Orientacion;
  /** Id. de la obra que el visitante tiene delante y cerca, o `null`. */
  readonly obraCercana: string | null;
  /** La escena ya ha dibujado su primer fotograma y escucha los controles. */
  readonly escenaLista: boolean;
  /** Nivel de calidad actual (`logica/calidad.ts`). */
  readonly calidad: NivelCalidad;
  colocar: (posicion: Punto, orientacion: Orientacion) => void;
  elegirObraCercana: (id: string | null) => void;
  marcarEscenaLista: () => void;
  fijarCalidad: (calidad: NivelCalidad) => void;
  reiniciar: () => void;
}

const INICIAL = {
  posicion: SALIDA.posicion,
  orientacion: { guinada: SALIDA.guinada, cabeceo: 0 },
  obraCercana: null,
  escenaLista: false,
  calidad: 'media' as NivelCalidad, // se ajusta al entrar (`escena/Calidad.tsx`)
};

export const useVisita = create<EstadoVisita>()((set) => ({
  ...INICIAL,
  colocar: (posicion, orientacion) => {
    set({ posicion, orientacion });
  },
  elegirObraCercana: (obraCercana) => {
    set({ obraCercana });
  },
  marcarEscenaLista: () => {
    set({ escenaLista: true });
  },
  fijarCalidad: (calidad) => {
    set({ calidad });
  },
  reiniciar: () => {
    set(INICIAL);
  },
}));
