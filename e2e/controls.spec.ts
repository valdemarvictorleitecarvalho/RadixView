import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';
import { settled } from './settled';

test.use({ locale: 'pt-BR' });

test.beforeEach(async ({ page }) => {
  await page.goto('/pt-br/');
  await expect(page.locator('.chip')).not.toHaveCount(0);
});

const examples = (page: Page) => page.getByRole('button', { name: 'Exemplos prontos' });
const box = async (page: Page, selector: string) => {
  const found = await page.locator(selector).boundingBox();
  if (!found) throw new Error(`${selector} is not on screen`);
  return found;
};

test('the menu grows out of its button, and marks what was chosen', async ({ page }) => {
  await examples(page).click();
  await expect(examples(page)).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('button', { name: 'Seis dígitos' })).toBeVisible();

  // One shape: the panel starts where the button starts, and is at least as wide.
  await expect(async () => {
    const [button, panel] = [
      await box(page, '.examples .drop-button'),
      await box(page, '.examples .drop-panel'),
    ];
    expect(Math.abs(panel.x - button.x)).toBeLessThan(1);
    expect(Math.abs(panel.y - button.y)).toBeLessThan(1);
    expect(panel.width).toBeGreaterThanOrEqual(button.width - 1);
    expect(panel.height).toBeGreaterThan(button.height * 3);
  }).toPass();
  await settled(page);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  await page.getByRole('button', { name: 'Seis dígitos' }).click();
  await expect(page.getByRole('textbox')).toHaveValue(/^918273/);
  await expect(examples(page)).toHaveAttribute('aria-expanded', 'false');

  await examples(page).click();
  await expect(page.getByRole('button', { name: 'Seis dígitos' })).toHaveAttribute('aria-current', 'true');
});

test('the menu works by keyboard, without stepping the player, and closes outside', async ({ page }) => {
  const slider = page.getByRole('slider');
  await examples(page).press('Enter');
  const before = await slider.inputValue();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('button', { name: 'Clássico' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('button', { name: 'Repetidos' })).toBeFocused();
  await expect(slider).toHaveValue(before);

  await page.keyboard.press('Escape');
  await expect(examples(page)).toBeFocused();
  await expect(page.getByRole('button', { name: 'Repetidos' })).toBeHidden();

  await examples(page).click();
  await page.mouse.click(5, 400);
  await expect(examples(page)).toHaveAttribute('aria-expanded', 'false');
});

test('an open menu does not widen a small screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const button of [examples(page), page.getByRole('button', { name: /^Idioma/ })]) {
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await page.waitForTimeout(400);
    const panel = await box(page, '.drop.open .drop-panel');
    expect(panel.x).toBeGreaterThanOrEqual(0);
    expect(panel.x + panel.width).toBeLessThanOrEqual(320);
    await page.keyboard.press('Escape');
  }
});

test('the thumb slides to the chosen mode', async ({ page }) => {
  const start = (await box(page, '.modes .thumb')).x;
  await page.getByRole('button', { name: 'Contagem' }).click();
  const chosen = await box(page, '.modes button[aria-pressed="true"]');
  await expect(async () => {
    const thumb = await box(page, '.modes .thumb');
    expect(thumb.x).toBeGreaterThan(start);
    expect(Math.abs(thumb.x - chosen.x)).toBeLessThan(1);
  }).toPass();
});

test('the theme changes at once, with no colour left behind halfway', async ({ page }) => {
  const running = await page.getByRole('button', { name: /tema/ }).evaluate((toggle: HTMLButtonElement) => {
    toggle.click();
    getComputedStyle(document.body).getPropertyValue('color');
    // Only the transitions: the numbers of the stage may still be entering.
    return document.getAnimations().filter((animation) => animation instanceof CSSTransition).length;
  });
  expect(running).toBe(0);
});

// A list that scrolls moves under the pointer while the menu is still opening, and the click is lost.
test('bringing an entry into view never scrolls the menu', async ({ page }) => {
  await examples(page).click();
  const scrolled = await page.locator('.examples ul').evaluate((list: HTMLUListElement) => {
    list.style.height = '100px';
    list.lastElementChild?.scrollIntoView({ block: 'nearest' });
    return list.scrollTop;
  });
  expect(scrolled).toBe(0);
});
