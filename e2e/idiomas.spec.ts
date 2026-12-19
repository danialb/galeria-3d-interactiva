import { expect, test } from '@playwright/test';
import { vigilarErrores } from './ayudas.ts';

test('en inglés: portada, visita, ficha de una obra y lista', async ({
  page,
}) => {
  const errores = vigilarErrores(page);
  await page.goto('/?pruebas&calidad=baja&lang=en');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(
    page.getByRole('heading', { name: 'Interactive 3D gallery' }),
  ).toBeVisible();

  await page.getByRole('button', { name: 'Enter the gallery' }).click();
  await page.waitForFunction(
    () => window.galeria?.estado().escenaLista === true,
  );
  await expect(
    page.getByRole('button', { name: 'Turn sound on' }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'Exit' })).toBeVisible();

  await page.getByRole('link', { name: 'Exit' }).click();
  await page.getByRole('link', { name: 'See the list of artworks' }).click();
  await expect(
    page.getByRole('heading', { name: 'Artworks in the gallery' }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'View of Toledo' }),
  ).toBeVisible();
  await expect(
    page.getByRole('img', { name: 'View of Toledo, by El Greco' }),
  ).toBeVisible();

  // El idioma elegido se recuerda al volver sin ?lang.
  await page
    .getByRole('button', { name: 'View the gallery in Spanish' })
    .click();
  await page.goto('/#obras');
  await expect(
    page.getByRole('heading', { name: 'Obras de la galería' }),
  ).toBeVisible();
  expect(errores).toEqual([]);
});
