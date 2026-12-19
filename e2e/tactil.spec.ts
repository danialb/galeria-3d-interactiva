import { expect, test, type Page } from '@playwright/test';
import { abrirVisita, leerEstado } from './ayudas.ts';

/**
 * Toques de verdad con el protocolo de Chrome (CDP): Playwright no tiene
 * una orden para arrastrar el dedo.
 */
async function arrastrarDedo(
  pagina: Page,
  desde: { x: number; y: number },
  hasta: { x: number; y: number },
  mantenerMs: number,
): Promise<void> {
  const cdp = await pagina.context().newCDPSession(pagina);
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ ...desde, id: 1 }],
  });
  const pasos = 8;
  for (let i = 1; i <= pasos; i++) {
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [
        {
          x: desde.x + ((hasta.x - desde.x) * i) / pasos,
          y: desde.y + ((hasta.y - desde.y) * i) / pasos,
          id: 1,
        },
      ],
    });
  }
  await pagina.waitForTimeout(mantenerMs);
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchEnd',
    touchPoints: [],
  });
}

test('el joystick de la izquierda mueve al visitante', async ({ page }) => {
  await abrirVisita(page);
  const tamano = page.viewportSize() ?? { width: 412, height: 839 };
  const antes = await leerEstado(page);
  const origen = { x: tamano.width * 0.25, y: tamano.height * 0.7 };
  await arrastrarDedo(page, origen, { x: origen.x, y: origen.y - 80 }, 1500);
  const despues = await leerEstado(page);
  // Mira al este: avanzar sube la x.
  expect(despues.posicion.x).toBeGreaterThan(antes.posicion.x + 0.3);
  await expect(page.getByText('Joystick a la izquierda')).toBeVisible();
});

test('arrastrar a la derecha gira la mirada', async ({ page }) => {
  await abrirVisita(page);
  const tamano = page.viewportSize() ?? { width: 412, height: 839 };
  const antes = await leerEstado(page);
  const origen = { x: tamano.width * 0.75, y: tamano.height * 0.5 };
  await arrastrarDedo(page, origen, { x: origen.x - 100, y: origen.y }, 300);
  // El dedo hacia la izquierda gira la vista a la izquierda (guiñada mayor).
  // Se espera al siguiente fotograma: con el WebGL por software y varias
  // pruebas a la vez, el giro puede aplicarse un poco después del gesto.
  await expect
    .poll(async () => (await leerEstado(page)).orientacion.guinada, {
      timeout: 10_000,
    })
    .toBeGreaterThan(antes.orientacion.guinada + 0.1);
  const despues = await leerEstado(page);
  expect(despues.posicion).toEqual(antes.posicion);
});
