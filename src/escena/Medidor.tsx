import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { useVisita } from '../estado/visita.ts';
import {
  anotarFotograma,
  resumirFotogramas,
  TIRON_S,
} from '../logica/medicion.ts';

/** Datos que enseña el modo `?medir`. */
export interface Medida {
  readonly media: number;
  readonly p5: number;
  readonly tirones: number;
  /** Segundo de la visita en que ocurrió cada tirón. */
  readonly instantesTirones: readonly number[];
  readonly segundos: number;
  readonly llamadas: number;
  readonly triangulos: number;
  readonly texturas: number;
  readonly memoriaJsMB: number | null;
}

export function hayQueMedir(busqueda: string): boolean {
  return new URLSearchParams(busqueda).has('medir');
}

/**
 * Modo `?medir`: guarda la duración de cada fotograma durante 60 s y, cada
 * segundo, deja en el estado el resumen y lo que cuenta `renderer.info`.
 */
export function Medidor() {
  const gl = useThree((estado) => estado.gl);
  const duraciones = useRef<number[]>([]);
  const ultimo = useRef(0);
  const trasPausa = useRef(false);
  const instantesTirones = useRef<number[]>([]);

  useEffect(() => {
    const alCambiar = () => {
      if (document.hidden) {
        trasPausa.current = true;
      }
    };
    document.addEventListener('visibilitychange', alCambiar);
    return () => {
      document.removeEventListener('visibilitychange', alCambiar);
    };
  }, []);

  useFrame((estado, delta) => {
    anotarFotograma(duraciones.current, delta, trasPausa.current);
    const ahora = estado.clock.elapsedTime;
    if (delta > TIRON_S && !trasPausa.current) {
      instantesTirones.current.push(ahora);
    }
    trasPausa.current = false;
    if (ahora - ultimo.current < 1) {
      return;
    }
    ultimo.current = ahora;
    // Solo los últimos 60 s.
    let suma = 0;
    let desde = duraciones.current.length;
    while (desde > 0 && suma < 60) {
      desde -= 1;
      suma += duraciones.current[desde] ?? 0;
    }
    const memoria: unknown = Reflect.get(performance, 'memory');
    const usada: unknown =
      typeof memoria === 'object' && memoria !== null
        ? Reflect.get(memoria, 'usedJSHeapSize')
        : null;
    useVisita.getState().fijarMedida({
      ...resumirFotogramas(duraciones.current.slice(desde)),
      // Los mismos 60 s que el resumen.
      instantesTirones: instantesTirones.current.filter((t) => ahora - t <= 60),
      llamadas: gl.info.render.calls,
      triangulos: gl.info.render.triangles,
      texturas: gl.info.memory.textures,
      memoriaJsMB: typeof usada === 'number' ? usada / 1048576 : null,
    });
  });

  return null;
}
