import { create } from 'zustand';
import { SALIDA } from '../datos/sala.ts';
import type { Medida } from '../escena/Medidor.tsx';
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
  /** El visitante ha pulsado «Activar sonido» (empieza apagado, G6). */
  readonly sonidoActivado: boolean;
  /** Los sonidos ya están en marcha (lo comprueban las pruebas e2e). */
  readonly sonando: boolean;
  /** Modo `?medir`: última medida (cada segundo). */
  readonly medida: Medida | null;
  colocar: (posicion: Punto, orientacion: Orientacion) => void;
  elegirObraCercana: (id: string | null) => void;
  marcarEscenaLista: () => void;
  fijarCalidad: (calidad: NivelCalidad) => void;
  alternarSonido: () => void;
  marcarSonando: (sonando: boolean) => void;
  fijarMedida: (medida: Medida) => void;
  reiniciar: () => void;
}

const INICIAL = {
  posicion: SALIDA.posicion,
  orientacion: { guinada: SALIDA.guinada, cabeceo: 0 },
  obraCercana: null,
  escenaLista: false,
  sonidoActivado: false,
  sonando: false,
  medida: null as Medida | null, // solo con ?medir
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
  alternarSonido: () => {
    set((estado) => ({ sonidoActivado: !estado.sonidoActivado }));
  },
  fijarMedida: (medida) => {
    set({ medida });
  },
  marcarSonando: (sonando) => {
    set({ sonando });
  },
  reiniciar: () => {
    set(INICIAL);
  },
}));
