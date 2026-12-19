import { expect, test, type Page } from '@playwright/test';
import { abrirVisita, leerEstado, vigilarErrores } from './ayudas.ts';

/**
 * Vuelta completa con el teclado, en bucle cerrado: se mantiene la tecla
 * pulsada hasta que el estado expuesto (`?pruebas`) dice que se ha llegado.
 * Así no depende de los fotogramas por segundo del WebGL por software.
 */
interface Punto {
  x: number;
  z: number;
}

/** Condición de llegada: posición y guiñada (g). */
type Condicion = (x: number, z: number, g: number) => boolean;

async function mantenerHasta(
  pagina: Page,
  tecla: string,
  descripcion: string,
  condicion: Condicion,
  recorrido: Punto[],
): Promise<void> {
  await pagina.keyboard.down(tecla);
  const limite = Date.now() + 80_000;
  try {
    for (;;) {
      const estado = await leerEstado(pagina);
      recorrido.push(estado.posicion);
      const { x, z } = estado.posicion;
      const g = estado.orientacion.guinada;
      if (condicion(x, z, g)) {
        return;
      }
      if (Date.now() > limite) {
        throw new Error(
          `No se cumplió «${descripcion}» (x=${x}, z=${z}, g=${g})`,
        );
      }
      await pagina.waitForTimeout(30);
    }
  } finally {
    await pagina.keyboard.up(tecla);
  }
}

test('vuelta completa por la U de la sala sin atravesar el tabique ni las paredes', async ({
  page,
}) => {
  // Suele tardar 2 minutos en GitHub, pero sus máquinas a veces van un 50 %
  // más lentas (G42).
  test.setTimeout(300_000);
  const errores = vigilarErrores(page);
  await abrirVisita(page);
  const recorrido: Punto[] = [];

  // Mitad sur hacia el este, rodear el tabique por la zona abierta,
  // mitad norte hacia el oeste y vuelta al principio: de espaldas hacia el
  // este, de lado hacia el sur y de frente hacia el oeste.
  await mantenerHasta(page, 'KeyW', 'x >= 0', (x) => x >= 0, recorrido);
  await mantenerHasta(
    page,
    'ArrowLeft',
    'g >= -0,05',
    (_x, _z, g) => g >= -0.05,
    recorrido,
  );
  await mantenerHasta(page, 'KeyW', 'z <= -4', (_x, z) => z <= -4, recorrido);
  await mantenerHasta(
    page,
    'ArrowLeft',
    'g >= π/2 - 0,05',
    (_x, _z, g) => g >= Math.PI / 2 - 0.05,
    recorrido,
  );
  await mantenerHasta(page, 'KeyW', 'x <= -8', (x) => x <= -8, recorrido);
  await mantenerHasta(page, 'KeyS', 'x >= 0', (x) => x >= 0, recorrido);
  await mantenerHasta(page, 'KeyA', 'z >= 4', (_x, z) => z >= 4, recorrido);
  await mantenerHasta(page, 'KeyW', 'x <= -8', (x) => x <= -8, recorrido);

  const fin = await leerEstado(page);
  expect(fin.posicion.x).toBeLessThanOrEqual(-8);
  expect(fin.posicion.z).toBeGreaterThan(0);

  for (const p of recorrido) {
    expect(Math.abs(p.x)).toBeLessThan(10);
    expect(Math.abs(p.z)).toBeLessThan(6);
  }
  // Al lado del tabique (x < -2,3) nunca se cambia de mitad.
  for (let i = 1; i < recorrido.length; i++) {
    const [a, b] = [recorrido[i - 1], recorrido[i]];
    if (a && b && a.x < -2.3 && b.x < -2.3) {
      expect(Math.sign(a.z)).toBe(Math.sign(b.z));
    }
  }
  expect(errores).toEqual([]);
});
