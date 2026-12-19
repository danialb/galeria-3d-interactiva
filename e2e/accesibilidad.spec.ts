import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

/** Fallos graves o críticos de axe (WCAG 2.1 A y AA). */
async function fallosGraves(pagina: import('@playwright/test').Page) {
  const resultado = await new AxeBuilder({ page: pagina })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  return resultado.violations
    .filter(
      (fallo) => fallo.impact === 'serious' || fallo.impact === 'critical',
    )
    .map(
      (fallo) =>
        `${fallo.id}: ${fallo.nodes.map((n) => n.target.join(' ')).join(', ')}`,
    );
}

for (const idioma of ['es', 'en'] as const) {
  test(`lista de obras (${idioma}): axe sin fallos graves`, async ({
    page,
  }) => {
    await page.goto(`/?lang=${idioma}#obras`);
    await expect(page.locator('h2')).toHaveCount(8);
    expect(await fallosGraves(page)).toEqual([]);
  });
}

test('portada: axe sin fallos graves', async ({ page }) => {
  await page.goto('/');
  expect(await fallosGraves(page)).toEqual([]);
});

test('la lista se recorre con el tabulador, en orden', async ({ page }) => {
  await page.goto('/#obras');
  const enfocados: string[] = [];
  for (let i = 0; i < 10; i++) {
    await page.keyboard.press('Tab');
    enfocados.push(
      await page.evaluate(
        () => document.activeElement?.textContent.trim() ?? '',
      ),
    );
  }
  // Volver, cambiar de idioma y los «Ver en el Met» de las obras.
  expect(enfocados[0]).toContain('Volver a la portada');
  expect(enfocados[1]).toMatch(/^English/);
  expect(
    enfocados.slice(2).every((texto) => texto.startsWith('Ver en el Met')),
  ).toBe(true);
});
