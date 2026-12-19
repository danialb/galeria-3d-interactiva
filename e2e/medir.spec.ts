import { expect, test, type Page } from '@playwright/test';

/**
 * Mide el peso transferido y el tiempo hasta poder andar con la red limitada
 * (docs/OBJETIVOS.md §1 y §2). Los fotogramas no se miden aquí: el WebGL por
 * software no es fiable (los mide el usuario con ?medir en su móvil).
 */
const REDES = {
  'Fast 4G': { bajada: 9e6, subida: 1.5e6, latencia: 60 },
  'Slow 4G': { bajada: 1.6e6, subida: 0.75e6, latencia: 150 },
} as const;

async function medir(pagina: Page, red: keyof typeof REDES, calidad: string) {
  const cdp = await pagina.context().newCDPSession(pagina);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  const { bajada, subida, latencia } = REDES[red];
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: latencia,
    downloadThroughput: bajada / 8,
    uploadThroughput: subida / 8,
  });
  let bytes = 0;
  cdp.on('Network.loadingFinished', (e) => {
    bytes += e.encodedDataLength;
  });

  await pagina.goto(`/?pruebas&medir&calidad=${calidad}`);
  await pagina.waitForLoadState('networkidle');
  const portada = bytes;
  const inicio = Date.now();
  await pagina.getByRole('button', { name: 'Entrar en la galería' }).click();
  await expect(pagina.getByRole('progressbar')).toHaveCount(0, {
    timeout: 90_000,
  });
  const segundos = (Date.now() - inicio) / 1000;
  await pagina.waitForLoadState('networkidle');
  const paraAndar = bytes - portada;
  await expect(pagina.getByTestId('panel-medida')).toBeVisible({
    timeout: 10_000,
  });
  const panel = await pagina.getByTestId('panel-medida').textContent();
  const resultado = {
    red,
    calidad,
    portadaKB: Math.round(portada / 1024),
    paraAndarKB: Math.round(paraAndar / 1024),
    segundosHastaAndar: Number(segundos.toFixed(1)),
    panel,
  };
  console.log(JSON.stringify(resultado));
  return resultado;
}

test.describe('medición (solo con MEDIR=1)', () => {
  test.skip(
    !process.env.MEDIR,
    'Se lanza a mano: MEDIR=1 yarn test:e2e:rapido medir',
  );
  test.setTimeout(240_000);

  test('peso y tiempo en móvil (media) y escritorio (alta)', async ({
    page,
  }) => {
    const media = await medir(page, 'Fast 4G', 'media');
    expect(media.portadaKB).toBeLessThanOrEqual(120);
    expect(media.paraAndarKB).toBeLessThanOrEqual(2560);
    await medir(page, 'Slow 4G', 'media');
    const alta = await medir(page, 'Fast 4G', 'alta');
    expect(alta.paraAndarKB).toBeLessThanOrEqual(4096);
  });
});
