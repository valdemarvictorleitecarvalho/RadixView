import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { settled } from './settled';

test.use({ locale: 'pt-BR' });

test.beforeEach(async ({ page }) => {
  await page.goto('/pt-br/');
  await expect(page.locator('.chip')).toHaveCount(8);
  await page.getByRole('button', { name: 'Contagem' }).click();
});

test('counts, adds up and places, and ends sorted', async ({ page }) => {
  const next = page.getByRole('button', { name: 'Próximo passo' });
  await next.click();
  await expect(page.locator('.say')).toHaveText(
    '170: o dígito das unidades é 0, então o contador 0 ganha mais um.',
  );
  await expect(page.locator('[data-bucket="0"] .counter')).toHaveText('1');

  const timeline = page.getByRole('slider');
  await timeline.fill((await timeline.getAttribute('max')) as string);
  await expect(page.locator('.say')).toHaveText(
    'Pronto. Ordenado em 3 passadas: 2, 24, 45, 66, 75, 90, 170, 802.',
  );
});

test('has no accessibility violation and does not widen a small screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.getByRole('slider').fill('20');
  await settled(page);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
