import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.use({ locale: 'pt-BR' });

test.beforeEach(async ({ page }) => {
  await page.goto('/pt-br/');
  await expect(page.locator('.chip')).toHaveCount(8);
  await page.getByRole('button', { name: 'Desafio' }).click();
});

const chip = '.chip[data-n="170"]';

test('the number waits for the answer, and a wrong one is explained', async ({ page }) => {
  await expect(page.getByText('Para qual balde vai 170?')).toBeVisible();
  await page.getByRole('button', { name: 'Próximo passo' }).click();
  await expect(page.locator(chip)).toHaveAttribute('data-zone', 'array');
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  await page.locator('.challenge').getByRole('button', { name: '5', exact: true }).click();

  await expect(page.getByRole('status').filter({ hasText: 'Não' })).toHaveText(
    'Não: o dígito das unidades de 170 é 0, então é o 0.',
  );
  await expect(page.locator(chip)).toHaveAttribute('data-zone', 'bucket');
});

test('can be answered with the keyboard, and turned off', async ({ page }) => {
  await page.keyboard.press('0');
  await expect(page.getByText('Isso, é o 0.')).toBeVisible();
  await page.getByRole('button', { name: 'Desafio' }).click();
  await expect(page.locator('.challenge')).toHaveCount(0);
});
