import { expect, test } from '@playwright/test';
import {
  abrirVisita,
  leerEstado,
  mantenerTecla,
  vigilarErrores,
} from './ayudas.ts';

const MEDIO_ANCHO = 10;
const MEDIO_FONDO = 6;

test('andar con el teclado mueve al visitante sin salir de la sala', async ({
  page,
}) => {
  const errores = vigilarErrores(page);
  await abrirVisita(page);
  const inicio = await leerEstado(page);

  // Hacia el este, después contra la pared sur y contra el tabique.
  await mantenerTecla(page, 'KeyW', 2500);
  const tras = await leerEstado(page);
  expect(tras.posicion.x).toBeGreaterThan(inicio.posicion.x);

  for (const tecla of ['KeyD', 'KeyA', 'KeyS']) {
    await mantenerTecla(page, tecla, 4000);
    const { posicion } = await leerEstado(page);
    expect(Math.abs(posicion.x)).toBeLessThan(MEDIO_ANCHO);
    expect(Math.abs(posicion.z)).toBeLessThan(MEDIO_FONDO);
    // El tabique (z entre -0,1 y 0,1, x < -2) separa las dos mitades.
    if (posicion.x < -2.3) {
      expect(posicion.z).toBeGreaterThan(0);
    }
  }

  expect(errores).toEqual([]);
});

test('las flechas laterales giran la mirada', async ({ page }) => {
  await abrirVisita(page);
  const antes = await leerEstado(page);
  // 2 s: con el WebGL por software puede pasar casi 1 s entre fotogramas.
  await mantenerTecla(page, 'ArrowLeft', 2000);
  const despues = await leerEstado(page);
  expect(despues.orientacion.guinada).not.toBeCloseTo(
    antes.orientacion.guinada,
  );
});
