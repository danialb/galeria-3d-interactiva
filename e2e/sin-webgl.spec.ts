import { expect, test } from '@playwright/test';

test('sin WebGL, mensaje claro y lista de obras, sin descargar la escena', async ({
  page,
}) => {
  // Simula un navegador sin WebGL: getContext devuelve null para WebGL.
  await page.addInitScript(() => {
    const prototipo = HTMLCanvasElement.prototype;
    const original: unknown = Object.getOwnPropertyDescriptor(
      prototipo,
      'getContext',
    )?.value;
    if (typeof original !== 'function') {
      throw new Error('El navegador no tiene getContext');
    }
    Object.defineProperty(prototipo, 'getContext', {
      value: function (
        this: HTMLCanvasElement,
        tipo: string,
        ...resto: unknown[]
      ): unknown {
        if (tipo.startsWith('webgl')) {
          return null;
        }
        return Reflect.apply(original, this, [tipo, ...resto]);
      },
    });
  });
  const pedidas: string[] = [];
  page.on('request', (peticion) => pedidas.push(peticion.url()));

  await page.goto('/');
  await page.getByRole('button', { name: 'Entrar en la galería' }).click();

  await expect(page.getByRole('alert')).toContainText(
    'Tu navegador no puede mostrar la galería en 3D',
  );
  expect(pedidas.some((url) => url.includes('Visita'))).toBe(false);

  await page.getByRole('link', { name: 'Ver la lista de obras' }).click();
  await expect(page.getByRole('heading', { level: 2 })).toHaveCount(8);
});
