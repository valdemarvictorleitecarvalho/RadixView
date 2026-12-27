import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';
import { settled } from './settled';

test.use({ locale: 'pt-BR' });

/** A phone shows the code only when asked. */
const reveal = async (page: Page) => {
  const button = page.getByRole('button', { name: 'Ver o código' });
  if (await button.isVisible()) await button.click();
};

test.beforeEach(async ({ page }) => {
  await page.goto('/pt-br/');
  // The chips are drawn by the browser: once they are there, the buttons answer.
  await expect(page.locator('.chip')).toHaveCount(8);
  await reveal(page);
});

const running = '.code .ln.on';

test('changing the language keeps the equivalent line running, and is remembered', async ({ page }) => {
  await page.getByRole('slider').fill('1');
  await expect(page.locator(running)).toHaveCount(2);

  await page.getByRole('button', { name: 'Python' }).click();

  await expect(page.locator(running)).toHaveText([
    '6            digit = (n // exp) % 10',
    '7            buckets[digit].append(n)',
  ]);
  await page.reload();
  await expect(page.locator('.code[aria-label="Python"]')).toBeAttached();
});

test('by line, the number only moves on the line that moves it', async ({ page }) => {
  await page.getByRole('button', { name: 'por linha' }).click();
  const next = page.getByRole('button', { name: 'Próximo passo' });
  for (let line = 0; line < 2; line++) await next.click();

  await expect(page.locator(running)).toHaveAttribute('data-key', 'digit');
  await expect(page.locator('.chip.hot')).toHaveAttribute('data-zone', 'array');
  await next.click();
  await expect(page.locator(running)).toHaveAttribute('data-key', 'push');
  await expect(page.locator('.chip.hot')).toHaveAttribute('data-zone', 'bucket');
});

test('the code has no accessibility violation', async ({ page }) => {
  await page.getByRole('slider').fill('1');
  await settled(page);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

for (const width of [320, 390]) {
  test(`the open code does not widen the page at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await reveal(page);
    for (const language of ['Java', 'JavaScript', 'Python']) {
      await page.getByRole('button', { name: language, exact: true }).click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  });
}

test('changing the rhythm keeps the moment, and the arrows scroll the focused code', async ({ page }) => {
  await page.getByRole('slider').fill('12');
  const sentence = (await page.locator('.say').textContent()) as string;

  await page.getByRole('button', { name: 'por linha' }).click();
  await expect(page.locator('.say')).toHaveText(sentence);
  await page.getByRole('button', { name: 'por número' }).click();
  await expect(page.locator('.say')).toHaveText(sentence);

  await page.locator('.code').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.say')).toHaveText(sentence);
});
