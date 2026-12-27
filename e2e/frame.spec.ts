import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { settled } from './settled';

for (const [address, lang] of [
  ['/', 'en'],
  ['/pt-br/', 'pt-BR'],
  ['/es/', 'es'],
] as const) {
  test(`${address} is written in ${lang} and has no accessibility violation in either theme`, async ({
    page,
  }) => {
    await page.addInitScript((locale) => localStorage.setItem('locale', locale), lang.toLowerCase());
    await page.goto(address);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await settled(page);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.getByRole('button', { name: /theme|tema/ }).click();
    await settled(page);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}

test('the chosen language and theme are kept after a reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /^Language/ }).click();
  await page.getByRole('link', { name: 'Español' }).click();
  await expect(page).toHaveURL(/\/es\/$/);
  await page.getByRole('button', { name: /theme|tema/ }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await page.goto('/');

  await expect(page).toHaveURL(/\/es\/$/);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test.describe('a browser in Portuguese', () => {
  test.use({ locale: 'pt-BR' });

  test('is sent from the root to the Portuguese page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/pt-br\/$/);
  });
});

test('the page loads without errors, under the security policy of the host', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text().slice(0, 200)));
  await page.goto('/pt-br/');
  await page.evaluate(() => document.fonts.ready);
  await page.getByRole('slider').fill('8');
  expect(errors).toEqual([]);
});
