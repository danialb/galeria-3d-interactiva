import { expect, test } from '@playwright/test';
import { abrirVisita, mantenerTecla, vigilarErrores } from './ayudas.ts';

test('el sonido empieza apagado y se oye al pulsar el botón', async ({
  page,
}) => {
  const errores = vigilarErrores(page);
  await abrirVisita(page);
  const activar = page.getByRole('button', { name: /activar sonido/i });
  await expect(activar).toHaveAttribute('aria-pressed', 'false');
  expect(await page.evaluate(() => window.galeria?.estado().sonando)).toBe(
    false,
  );

  await activar.click();
  await page.waitForFunction(() => window.galeria?.estado().sonando === true);
  const silenciar = page.getByRole('button', { name: /silenciar/i });
  await expect(silenciar).toHaveAttribute('aria-pressed', 'true');

  // Andar con el sonido puesto no da errores (suenan los pasos).
  await mantenerTecla(page, 'KeyW', 800);

  await silenciar.click();
  await page.waitForFunction(() => window.galeria?.estado().sonando === false);
  expect(errores).toEqual([]);
});
