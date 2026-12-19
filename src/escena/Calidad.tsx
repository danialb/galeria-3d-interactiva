import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import { useVisita } from '../estado/visita.ts';
import {
  AJUSTES,
  empezarVigilancia,
  nivelDesdeBusqueda,
  nivelInicial,
  nivelMaximo,
  vigilar,
  type Dispositivo,
  type Vigilancia,
} from '../logica/calidad.ts';

/** Lo que el navegador cuenta del dispositivo. */
export function leerDispositivo(): Dispositivo {
  // `deviceMemory` solo existe en Chrome y no está en los tipos de TypeScript.
  const memoria: unknown = Reflect.get(navigator, 'deviceMemory');
  const nucleos = navigator.hardwareConcurrency;
  return {
    tactil: window.matchMedia('(pointer: coarse)').matches,
    ...(nucleos > 0 ? { nucleos } : {}),
    ...(typeof memoria === 'number' ? { memoriaGB: memoria } : {}),
  };
}

interface Inicio {
  readonly vigilancia: Vigilancia;
  /** Con `?calidad=` el nivel queda fijo y no se adapta. */
  readonly fijo: boolean;
}

/** Elige el nivel con el que se entra y lo deja en el estado compartido. */
export function prepararCalidad(): Inicio {
  const dispositivo = leerDispositivo();
  const elegido = nivelDesdeBusqueda(window.location.search);
  const inicial = elegido ?? nivelInicial(dispositivo);
  useVisita.getState().fijarCalidad(inicial);
  return {
    vigilancia: empezarVigilancia(inicial, nivelMaximo(dispositivo)),
    fijo: elegido !== null,
  };
}

/**
 * Elige el nivel de calidad al entrar y lo ajusta según los fotogramas
 * (`logica/calidad.ts`). Va el primero en la escena: el nivel se fija antes
 * de que los cuadros decidan qué imagen piden.
 */
export function Calidad() {
  const setDpr = useThree((estado) => estado.setDpr);
  const [inicio] = useState(prepararCalidad);
  const vigilancia = useRef(inicio.vigilancia);
  const calidad = useVisita((estado) => estado.calidad);

  useEffect(() => {
    setDpr(Math.min(window.devicePixelRatio, AJUSTES[calidad].dprMaximo));
  }, [calidad, setDpr]);

  useFrame((_, delta) => {
    if (inicio.fijo) {
      return;
    }
    const siguiente = vigilar(vigilancia.current, delta);
    vigilancia.current = siguiente;
    if (siguiente.nivel !== useVisita.getState().calidad) {
      useVisita.getState().fijarCalidad(siguiente.nivel);
    }
  });

  return null;
}
