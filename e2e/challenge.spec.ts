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
  await expect(page.getByRole('button', { name: 'Próximo passo' })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Tocar' })).toBeDisabled();
  await expect(page.locator(chip)).toHaveAttribute('data-zone', 'array');
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  await page.locator('.challenge').getByRole('button', { name: '5', exact: true }).click();

  await expect(page.getByText('Não: o dígito das unidades de 170 é 0, então é o 0.')).toBeVisible();
  await expect(page.locator(chip)).toHaveAttribute('data-zone', 'bucket');
});

test('can be answered with the keyboard, and turned off', async ({ page }) => {
  await page.keyboard.press('0');
  await expect(page.getByText('Isso, é o 0.')).toBeVisible();
  await page.getByRole('button', { name: 'Desafio' }).click();
  await expect(page.locator('.challenge')).toHaveCount(0);
});

test('asks about the counters too, and forgets the feedback when the mode changes', async ({ page }) => {
  await page.getByRole('button', { name: 'Contagem' }).click();
  await expect(page.getByText('Qual contador 170 aumenta?')).toBeVisible();
  await page.keyboard.press('Control+0');
  await expect(page.getByText('Qual contador 170 aumenta?')).toBeVisible();
  await page.keyboard.press('0');
  await expect(page.getByText('Isso, é o 0.')).toBeVisible();

  await page.getByRole('button', { name: 'Baldes' }).click();
  await page.getByRole('slider').fill('1');

  await expect(page.getByText('Isso, é o 0.')).toHaveCount(0);
});
