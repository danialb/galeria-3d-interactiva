import { describe, expect, it } from 'vitest';
import { OBSTACULOS, RADIO_VISITANTE, SALIDA } from '../datos/sala.ts';
import { chocaConRectangulo, moverConColisiones } from './colisiones.ts';
import { distancia, type Punto } from './geometria.ts';
import { calcularDesplazamiento } from './movimiento.ts';

/**
 * «Da una vuelta completa a la sala sin atravesar paredes» (paso 11b): un
 * piloto automático recorre la U de la sala, de la mitad sur a la norte
 * rodeando el tabique, y vuelve, con la misma lógica que usa la escena.
 */

/** Guiñada para mirar desde `desde` hacia `hacia` (0 = norte, -z). */
function guinadaHacia(desde: Punto, hacia: Punto): number {
  return Math.atan2(-(hacia.x - desde.x), -(hacia.z - desde.z));
}

function andarHasta(inicio: Punto, destino: Punto, recorrido: Punto[]): Punto {
  let p = inicio;
  for (let i = 0; i < 2000 && distancia(p, destino) > 0.15; i++) {
    const d = calcularDesplazamiento(
      { avance: 1, lateral: 0, giro: 0 },
      guinadaHacia(p, destino),
      1 / 30,
    );
    p = moverConColisiones(p, d, RADIO_VISITANTE, OBSTACULOS);
    recorrido.push(p);
  }
  return p;
}

const PUNTOS_DE_PASO: readonly Punto[] = [
  { x: 0, z: 4.3 }, // mitad sur, hacia el este
  { x: 4, z: 0 }, // zona abierta del este, rodeando el tabique
  { x: 0, z: -4.3 },
  { x: -8.5, z: -4.3 }, // mitad norte, al fondo
  { x: 0, z: -4.3 }, // y de vuelta
  { x: 4, z: 0 },
  { x: 0, z: 4.3 },
  SALIDA.posicion,
];

describe('vuelta completa a la sala', () => {
  it('llega a cada punto de paso sin meterse nunca en paredes ni muebles', () => {
    const recorrido: Punto[] = [];
    let p = SALIDA.posicion;
    for (const destino of PUNTOS_DE_PASO) {
      p = andarHasta(p, destino, recorrido);
      expect(distancia(p, destino)).toBeLessThanOrEqual(0.15);
    }
    expect(recorrido.length).toBeGreaterThan(100);
    for (const punto of recorrido) {
      for (const obstaculo of OBSTACULOS) {
        expect(
          chocaConRectangulo(punto, RADIO_VISITANTE - 1e-6, obstaculo),
        ).toBe(false);
      }
    }
  });

  it('el atajo a través del tabique no existe: se queda en la mitad sur', () => {
    const recorrido: Punto[] = [];
    const fin = andarHasta(SALIDA.posicion, { x: -8.5, z: -4.3 }, recorrido);
    expect(fin.z).toBeGreaterThan(0);
  });
});
