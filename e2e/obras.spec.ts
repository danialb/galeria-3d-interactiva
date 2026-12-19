import { expect, test } from '@playwright/test';
import { abrirVisita, vigilarErrores } from './ayudas.ts';

test('al mirar un cuadro de cerca aparece su ficha, y Escape la cierra', async ({
  page,
}) => {
  const errores = vigilarErrores(page);
  await abrirVisita(page);
  await expect(page.getByRole('article')).toHaveCount(0);

  // Desde la salida, girar a la derecha hasta tener delante el primer cuadro.
  await page.keyboard.down('ArrowRight');
  await page.waitForFunction(
    () => window.galeria?.estado().obraCercana !== null,
  );
  await page.keyboard.up('ArrowRight');

  await expect(
    page.getByRole('heading', { name: 'Manuel Osorio Manrique de Zúñiga' }),
  ).toBeVisible();
  await expect(page.getByText('Francisco de Goya')).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(page.getByRole('article')).toHaveCount(0);
  expect(errores).toEqual([]);
});
