import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import { TECLAS_DE_MOVIMIENTO } from '../logica/teclado.ts';
import { entradaBruta, soltarEntrada } from './entrada.ts';

/**
 * Teclado (WASD o flechas) y ratón. Al hacer clic en el lienzo se bloquea el
 * puntero (Pointer Lock: el ratón deja de verse y cada movimiento gira la
 * mirada); con Escape se suelta.
 */
export function TecladoRaton() {
  const lienzo = useThree((estado) => estado.gl.domElement);

  useEffect(() => {
    const alPulsar = (evento: KeyboardEvent) => {
      if (!TECLAS_DE_MOVIMIENTO.has(evento.code)) {
        return;
      }
      // No mover si se escribe en un campo o hay una tecla modificadora.
      if (evento.altKey || evento.ctrlKey || evento.metaKey) {
        return;
      }
      evento.preventDefault();
      entradaBruta.teclas.add(evento.code);
    };
    const alSoltar = (evento: KeyboardEvent) => {
      entradaBruta.teclas.delete(evento.code);
    };
    const alMoverRaton = (evento: MouseEvent) => {
      if (document.pointerLockElement === lienzo) {
        entradaBruta.mirarX += evento.movementX;
        entradaBruta.mirarY += evento.movementY;
      }
    };
    const alHacerClic = () => {
      if (document.pointerLockElement !== lienzo) {
        // Puede fallar (iframe sin permiso, navegador sin soporte): se ignora
        // y se puede seguir girando con las flechas.
        lienzo.requestPointerLock().catch(() => undefined);
      }
    };

    window.addEventListener('keydown', alPulsar);
    window.addEventListener('keyup', alSoltar);
    window.addEventListener('blur', soltarEntrada);
    document.addEventListener('mousemove', alMoverRaton);
    lienzo.addEventListener('click', alHacerClic);
    return () => {
      window.removeEventListener('keydown', alPulsar);
      window.removeEventListener('keyup', alSoltar);
      window.removeEventListener('blur', soltarEntrada);
      document.removeEventListener('mousemove', alMoverRaton);
      lienzo.removeEventListener('click', alHacerClic);
      if (document.pointerLockElement === lienzo) {
        document.exitPointerLock();
      }
      soltarEntrada();
    };
  }, [lienzo]);

  return null;
}
