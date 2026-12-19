import { expect, test } from '@playwright/test';
import { vigilarErrores } from './ayudas.ts';

test('portada → «Entrar» → barra de progreso → sala, sin errores en la consola', async ({
  page,
}) => {
  const errores = vigilarErrores(page);
  const descargas: { url: string; bytes: number }[] = [];
  page.on('response', (respuesta) => {
    void respuesta.body().then(
      (cuerpo) =>
        descargas.push({ url: respuesta.url(), bytes: cuerpo.length }),
      () => undefined,
    );
  });

  await page.goto('/?pruebas');
  await expect(
    page.getByRole('heading', { name: 'Galería 3D interactiva' }),
  ).toBeVisible();
  await page.waitForLoadState('networkidle');

  // La portada no descarga la escena ni las imágenes de los cuadros.
  const antes = [...descargas];
  expect(antes.some((d) => d.url.includes('/obras/'))).toBe(false);
  expect(antes.some((d) => d.url.includes('Visita'))).toBe(false);

  await page.getByRole('button', { name: 'Entrar en la galería' }).click();
  await expect(page.getByRole('progressbar')).toBeVisible();
  await page.waitForFunction(
    () => window.galeria?.estado().escenaLista === true,
  );
  await expect(page.locator('canvas')).toBeVisible();
  await expect(page.getByRole('progressbar')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Salir' })).toBeVisible();

  // Se han bajado el trozo de la visita, los 8 cuadros a 512 px en KTX2,
  // los modelos y el transcodificador de KTX2, todo desde el propio sitio.
  await page.waitForLoadState('networkidle');
  expect(descargas.some((d) => d.url.includes('Visita'))).toBe(true);
  expect(
    descargas.filter((d) => /\/obras\/.*-512\.ktx2$/.test(d.url)),
  ).toHaveLength(8);
  expect(descargas.filter((d) => d.url.endsWith('.glb'))).toHaveLength(4);
  expect(descargas.some((d) => d.url.includes('basis_transcoder'))).toBe(true);
  expect(
    descargas
      // Los `blob:` y `data:` son del propio navegador (hilos de trabajo).
      .filter((d) => d.url.startsWith('http'))
      .every((d) => d.url.startsWith('http://localhost:4180/')),
  ).toBe(true);

  // «Salir» vuelve a la portada.
  await page.getByRole('link', { name: 'Salir' }).click();
  await expect(
    page.getByRole('button', { name: 'Entrar en la galería' }),
  ).toBeVisible();

  expect(errores).toEqual([]);
});

test('la lista de obras se ve sin 3D', async ({ page }) => {
  await page.goto('/#obras');
  await expect(
    page.getByRole('heading', { name: 'Obras de la galería', level: 1 }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { level: 2 })).toHaveCount(8);
});
