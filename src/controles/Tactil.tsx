import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { entradaJoystick, recortarAlRadio } from '../logica/joystick.ts';
import { ENTRADA_QUIETA } from '../logica/movimiento.ts';
import { entradaBruta } from './entrada.ts';

/** Radio del joystick en píxeles. */
const RADIO = 56;
/** Al mirar con el dedo, un poco más de giro que con el ratón. */
const FACTOR_MIRADA_TACTIL = 1.6;

interface EstadoJoystick {
  readonly id: number;
  readonly origenX: number;
  readonly origenY: number;
  readonly dx: number;
  readonly dy: number;
}

/**
 * Controles táctiles, en HTML encima del lienzo: la mitad izquierda es un
 * joystick que aparece donde se apoya el dedo; en la mitad derecha, arrastrar
 * gira la mirada. Solo reciben toques en pantallas táctiles (CSS
 * `pointer: coarse`), para no quitarle al ratón el clic en la sala.
 */
export function Tactil() {
  const [joystick, setJoystick] = useState<EstadoJoystick | null>(null);
  const mirando = useRef<{ id: number; x: number; y: number } | null>(null);

  useEffect(
    () => () => {
      entradaBruta.tactil = ENTRADA_QUIETA;
    },
    [],
  );

  const empezarJoystick = (evento: PointerEvent<HTMLDivElement>) => {
    evento.currentTarget.setPointerCapture(evento.pointerId);
    setJoystick({
      id: evento.pointerId,
      origenX: evento.clientX,
      origenY: evento.clientY,
      dx: 0,
      dy: 0,
    });
  };

  const moverJoystick = (evento: PointerEvent<HTMLDivElement>) => {
    if (joystick?.id !== evento.pointerId) {
      return;
    }
    const d = {
      dx: evento.clientX - joystick.origenX,
      dy: evento.clientY - joystick.origenY,
    };
    entradaBruta.tactil = entradaJoystick(d, RADIO);
    setJoystick({ ...joystick, ...recortarAlRadio(d, RADIO) });
  };

  const soltarJoystick = (evento: PointerEvent<HTMLDivElement>) => {
    if (joystick?.id === evento.pointerId) {
      entradaBruta.tactil = ENTRADA_QUIETA;
      setJoystick(null);
    }
  };

  const empezarMirada = (evento: PointerEvent<HTMLDivElement>) => {
    evento.currentTarget.setPointerCapture(evento.pointerId);
    mirando.current = {
      id: evento.pointerId,
      x: evento.clientX,
      y: evento.clientY,
    };
  };

  const moverMirada = (evento: PointerEvent<HTMLDivElement>) => {
    const actual = mirando.current;
    if (actual?.id !== evento.pointerId) {
      return;
    }
    entradaBruta.mirarX += (evento.clientX - actual.x) * FACTOR_MIRADA_TACTIL;
    entradaBruta.mirarY += (evento.clientY - actual.y) * FACTOR_MIRADA_TACTIL;
    mirando.current = { ...actual, x: evento.clientX, y: evento.clientY };
  };

  const soltarMirada = (evento: PointerEvent<HTMLDivElement>) => {
    if (mirando.current?.id === evento.pointerId) {
      mirando.current = null;
    }
  };

  return (
    <div className='tactil' aria-hidden='true'>
      <div
        className='tactil-joystick'
        data-testid='zona-joystick'
        onPointerDown={empezarJoystick}
        onPointerMove={moverJoystick}
        onPointerUp={soltarJoystick}
        onPointerCancel={soltarJoystick}
      >
        {joystick && (
          <div
            className='joystick-base'
            style={{
              left: joystick.origenX - RADIO,
              top: joystick.origenY - RADIO,
              width: RADIO * 2,
              height: RADIO * 2,
            }}
          >
            <div
              className='joystick-mando'
              style={{
                transform: `translate(${joystick.dx}px, ${joystick.dy}px)`,
              }}
            />
          </div>
        )}
      </div>
      <div
        className='tactil-mirada'
        data-testid='zona-mirada'
        onPointerDown={empezarMirada}
        onPointerMove={moverMirada}
        onPointerUp={soltarMirada}
        onPointerCancel={soltarMirada}
      />
    </div>
  );
}
