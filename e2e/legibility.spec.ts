import { expect, type Page, test } from '@playwright/test';

test.use({ locale: 'pt-BR' });

const open = async (page: Page, width: number) => {
  await page.setViewportSize({ width, height: 900 });
  await page.goto('/pt-br/');
  await expect(page.locator('.chip')).not.toHaveCount(0);
};

/** Texts that are wider than the box that shows them, so part of them is hidden. */
const cut = (page: Page, selector: string) =>
  page
    .locator(selector)
    .evaluateAll((nodes) => nodes.filter((n) => n.scrollWidth > n.clientWidth).map((n) => n.textContent));

for (const width of [320, 390, 768, 1440]) {
  test(`no pass name is cut with six digits at ${width}px`, async ({ page }) => {
    await open(page, width);
    await page.getByRole('button', { name: 'Exemplos prontos' }).click();
    await page.getByRole('button', { name: 'Seis dígitos' }).click();
    await expect(page.locator('.seg')).toHaveCount(6);
    expect(await cut(page, '.seg button')).toEqual([]);
  });

  test(`the running line is whole beside the narration at ${width}px`, async ({ page }) => {
    await open(page, width);
    for (const at of ['1', '2', '11']) {
      await page.getByRole('slider').fill(at);
      expect(await cut(page, '.peek .ln.on code')).toEqual([]);
    }
  });

  test(`max, exp and digit are on the first screen at ${width}px`, async ({ page }) => {
    await open(page, width);
    await page.getByRole('slider').fill('1');
    const now = page.locator('.now');
    await expect(now).toHaveText(/maior\s*802\s*exp\s*1\s*dígito\s*0/);
    await expect(now).toBeInViewport();
  });
}

test('a short number shows its zero at the place in play', async ({ page }) => {
  await open(page, 1280);
  await page.getByRole('button', { name: 'Ir para a passada: dezenas' }).click();
  await expect(page.locator('.chip[data-n="2"] .dg:not(.gone)')).toHaveText(['0', '2']);
});
