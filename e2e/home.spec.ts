import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('the home opens with its title and no accessibility violation', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('RadixView');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});
