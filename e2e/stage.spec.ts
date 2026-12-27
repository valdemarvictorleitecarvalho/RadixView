import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';
import { settled } from './settled';

test.use({ locale: 'pt-BR' });

/** Opens the page and waits for the chips, which only the browser draws: from then on the controls answer. */
const open = async (page: Page) => {
  await page.goto('/pt-br/');
  await expect(page.locator('.chip')).not.toHaveCount(0);
};
const next = (page: Page) => page.getByRole('button', { name: 'Próximo passo' });
const zones = (page: Page) =>
  page.locator('.chip').evaluateAll((chips) => chips.map((chip) => chip.getAttribute('data-zone')));

test('one step moves only one number, to the bucket of its digit', async ({ page }) => {
  await open(page);
  await next(page).click();

  await expect(page.locator('.say')).toHaveText('170: o dígito das unidades é 0, então vai para o balde 0.');
  expect((await zones(page)).filter((zone) => zone === 'bucket')).toHaveLength(1);
  await expect(page.locator('.chip.hot')).toHaveAttribute('data-n', '170');
  await expect(page.locator('.bin.on')).toHaveAttribute('data-bucket', '0');
});

test('going back and forward shows the same screen', async ({ page }) => {
  await open(page);
  const timeline = page.getByRole('slider', { name: 'Linha do tempo' });
  await timeline.fill('12');
  const sentence = await page.locator('.say').textContent();
  const places = await zones(page);

  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Passo anterior' }).click();
  await next(page).click();

  expect(await page.locator('.say').textContent()).toBe(sentence);
  expect(await zones(page)).toEqual(places);
});

test('the keyboard steps, jumps passes and plays', async ({ page }) => {
  await open(page);
  await expect(page.locator('.chip')).toHaveCount(8);
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.say')).toContainText('170');
  await page.keyboard.press('Shift+ArrowRight');
  await expect(page.locator('.say')).toHaveText('Passada 2: olhar só a casa das dezenas.');
  await page.keyboard.press(' ');
  await expect(page.getByRole('button', { name: 'Pausar' })).toBeVisible();
});

test('playing reaches the sorted array', async ({ page }) => {
  await open(page);
  await page.getByLabel('Números, separados por vírgula').fill('3 1 2');
  await page.getByRole('button', { name: 'Ordenar' }).click();

  await expect(page.locator('.say')).toHaveText('Pronto. Ordenado em 1 passada: 1, 2, 3.', {
    timeout: 15_000,
  });
});

test('a refused list is explained', async ({ page }) => {
  await open(page);
  await page.getByLabel('Números, separados por vírgula').fill('170, 45, -3');
  await page.getByRole('button', { name: 'Ordenar' }).click();

  await expect(page.getByRole('alert')).toContainText('-3');
  await expect(page.locator('.chip')).toHaveCount(8);
});

for (const [width, mode] of [320, 390, 768, 1440].flatMap(
  (w) =>
    [
      [w, 'Baldes'],
      [w, 'Contagem'],
    ] as const,
)) {
  test(`twelve numbers of six digits are not cut at ${width}px in ${mode}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await open(page);
    await page.getByRole('button', { name: mode }).click();
    const numbers = Array.from({ length: 12 }, (_, i) => 999_999 - i * 80_808).join(', ');
    await page.getByLabel('Números, separados por vírgula').fill(numbers);
    await page.getByRole('button', { name: 'Ordenar' }).click();
    const timeline = page.getByRole('slider', { name: 'Linha do tempo' });

    for (const at of ['0', '12', '18']) {
      await timeline.fill(at);
      const outside = await page.evaluate(() => {
        const limit = document.documentElement.clientWidth;
        const boxes = [...document.querySelectorAll('.chip .val, .bin, .dock, .query')].map((node) =>
          node.getBoundingClientRect(),
        );
        return boxes.filter((box) => box.left < -0.5 || box.right > limit + 0.5).length;
      });
      expect(outside).toBe(0);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

test('the stage has no accessibility violation in the middle of a sort', async ({ page }) => {
  await open(page);
  await page.getByRole('slider', { name: 'Linha do tempo' }).fill('6');
  await settled(page);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('typing another list while it plays goes back to the start', async ({ page }) => {
  await open(page);
  await page.getByRole('slider').fill('5');
  await page.getByRole('button', { name: 'Tocar' }).click();
  await page.getByLabel('Números, separados por vírgula').fill('1');

  await expect(page.locator('.say')).toHaveText('Passada 1: olhar só a casa das unidades.');
  await expect(page.getByRole('button', { name: 'Tocar' })).toBeVisible();
});

test('a list already sorted stays sorted', async ({ page }) => {
  await open(page);
  await page.getByLabel('Números, separados por vírgula').fill('1 2 3');
  await page.getByRole('button', { name: 'Ordenar' }).click();
  await expect(page.locator('.chip')).toHaveCount(3);
  const timeline = page.getByRole('slider');
  await timeline.fill((await timeline.getAttribute('max')) as string);
  await expect(page.locator('.say')).toHaveText('Pronto. Ordenado em 1 passada: 1, 2, 3.');
});

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('nothing flies and a new list does not play by itself', async ({ page }) => {
    await open(page);
    await page.getByRole('button', { name: 'Sortear números' }).click();

    await expect(page.getByRole('button', { name: 'Tocar' })).toBeVisible();
    await expect(page.locator('.mx').first()).toHaveCSS('transition-duration', '0s');
  });
});

test('the pass names jump to their pass, and the timeline keeps the shortcuts', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: 'Ir para a passada: dezenas' }).click();
  await expect(page.locator('.say')).toHaveText('Passada 2: olhar só a casa das dezenas.');

  await page.getByRole('slider').focus();
  await page.keyboard.press('Shift+ArrowRight');
  await expect(page.locator('.say')).toHaveText('Passada 3: olhar só a casa das centenas.');
});

test('an example is chosen from the list', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: 'Exemplos prontos' }).click();
  await page.getByRole('button', { name: 'Seis dígitos' }).click();
  await expect(page.locator('.chip[data-n="918273"]')).toBeAttached();
});
