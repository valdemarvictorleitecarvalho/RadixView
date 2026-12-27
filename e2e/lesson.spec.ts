import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { settled } from './settled';

for (const [address, locale, title] of [
  ['/', 'en', "Mona Lisa's smile"],
  ['/pt-br/', 'pt-br', 'Olhos de Capitu'],
  ['/es/', 'es', 'La sonrisa de la Gioconda'],
] as const) {
  test(`${address} tells the lesson in its own language`, async ({ page }) => {
    await page.addInitScript((saved) => localStorage.setItem('locale', saved), locale);
    await page.goto(address);
    await expect(page.getByRole('heading', { name: title })).toBeVisible();
  });
}

test('the demonstrations answer', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('locale', 'pt-br'));
  await page.goto('/pt-br/');
  await expect(page.locator('.chip')).toHaveCount(8);

  await page.getByRole('button', { name: 'centenas', exact: true }).click();
  await expect(page.getByText('(4827 / 100) % 10 = 8')).toBeVisible();

  await expect(page.getByText('Resultado: 11, 12, 21, 22')).toBeVisible();
  await page.getByRole('button', { name: 'Dezenas, sem estabilidade' }).click();
  await expect(page.getByText('Resultado: 12, 11, 22, 21')).toBeVisible();
  await settled(page);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});
