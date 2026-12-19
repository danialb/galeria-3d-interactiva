import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { entradaBruta } from '../controles/entrada.ts';
import {
  ALTURA_OJOS,
  OBSTACULOS,
  RADIO_VISITANTE,
  SALIDA,
} from '../datos/sala.ts';
import { useVisita } from '../estado/visita.ts';
import { OBRAS_EN_PARED } from '../datos/colocacion.ts';
import { moverConColisiones } from '../logica/colisiones.ts';
import type { Punto } from '../logica/geometria.ts';
import {
  calcularDesplazamiento,
  girarConTeclado,
  girarMirada,
  type Orientacion,
} from '../logica/movimiento.ts';
import { elegirObraCercana } from '../logica/proximidad.ts';
import { combinarEntradas, entradaDesdeTeclas } from '../logica/teclado.ts';

/** Radianes por píxel de ratón o dedo. */
const SENSIBILIDAD = 0.0025;
/** Un fotograma muy lento (pestaña en segundo plano) no da un salto enorme. */
const SEGUNDOS_MAXIMOS = 0.1;

/**
 * El visitante: mueve la cámara en cada fotograma con la lógica pura de
 * `logica/` (movimiento y colisiones).
 */
export function Visitante() {
  const posicion = useRef<Punto>(SALIDA.posicion);
  const orientacion = useRef<Orientacion>({
    guinada: SALIDA.guinada,
    cabeceo: 0,
  });

  useFrame((estado, delta) => {
    const camara = estado.camera;
    const segundos = Math.min(delta, SEGUNDOS_MAXIMOS);
    const entrada = combinarEntradas(
      entradaDesdeTeclas(entradaBruta.teclas),
      entradaBruta.tactil,
    );

    let nuevaOrientacion = orientacion.current;
    if (entradaBruta.mirarX !== 0 || entradaBruta.mirarY !== 0) {
      nuevaOrientacion = girarMirada(
        nuevaOrientacion,
        entradaBruta.mirarX,
        entradaBruta.mirarY,
        SENSIBILIDAD,
      );
      entradaBruta.mirarX = 0;
      entradaBruta.mirarY = 0;
    }
    if (entrada.giro !== 0) {
      nuevaOrientacion = girarConTeclado(
        nuevaOrientacion,
        entrada.giro,
        segundos,
      );
    }

    const desplazamiento = calcularDesplazamiento(
      entrada,
      nuevaOrientacion.guinada,
      segundos,
    );
    let nuevaPosicion = posicion.current;
    if (desplazamiento.x !== 0 || desplazamiento.z !== 0) {
      nuevaPosicion = moverConColisiones(
        nuevaPosicion,
        desplazamiento,
        RADIO_VISITANTE,
        OBSTACULOS,
      );
    }

    // Girar primero a los lados y después arriba y abajo.
    camara.rotation.order = 'YXZ';
    camara.position.set(nuevaPosicion.x, ALTURA_OJOS, nuevaPosicion.z);
    camara.rotation.set(nuevaOrientacion.cabeceo, nuevaOrientacion.guinada, 0);

    if (!useVisita.getState().escenaLista) {
      useVisita.getState().marcarEscenaLista();
    }
    if (
      nuevaPosicion !== posicion.current ||
      nuevaOrientacion !== orientacion.current
    ) {
      posicion.current = nuevaPosicion;
      orientacion.current = nuevaOrientacion;
      const estadoVisita = useVisita.getState();
      estadoVisita.colocar(nuevaPosicion, nuevaOrientacion);
      const cercana = elegirObraCercana(
        nuevaPosicion,
        nuevaOrientacion.guinada,
        OBRAS_EN_PARED,
        estadoVisita.obraCercana,
      );
      if (cercana !== estadoVisita.obraCercana) {
        estadoVisita.elegirObraCercana(cercana);
      }
    }
  });

  return null;
}
