import { expect, type Page, test } from '@playwright/test';

test.use({ locale: 'pt-BR', contextOptions: { reducedMotion: 'reduce' } });

const EXAMPLES = ['Clássico', 'Repetidos', 'Com zeros', 'Seis dígitos'];

/** Where the blocks of the visualizer are, and how far apart two slots of the array are. */
const geometry = (page: Page) =>
  page.evaluate(() => {
    const box = (selector: string) => (document.querySelector(selector) as Element).getBoundingClientRect();
    const [first, second] = [...document.querySelectorAll('.slot')].map((slot) =>
      slot.getBoundingClientRect(),
    );
    return {
      stageTop: Math.round(box('.stage-area').top + scrollY),
      stageHeight: Math.round(box('.stage-area').height),
      buckets: Math.round(box('.bin').top - box('.stage').top),
      pitch: Math.round((second?.x ?? 0) - (first?.x ?? 0)),
    };
  });

const choose = async (page: Page, name: string) => {
  await page.getByRole('button', { name: 'Exemplos prontos' }).click();
  await page.getByRole('button', { name }).click();
  // The menu settles before closing: opening it again too soon would only close it.
  await expect(page.getByRole('button', { name })).toBeHidden();
};

/** Every geometry seen along every step of every example. */
const walk = async (page: Page) => {
  const seen = new Set<string>();
  for (const name of EXAMPLES) {
    await choose(page, name);
    const slider = page.getByRole('slider');
    const last = Number(await slider.getAttribute('max'));
    for (let at = 0; at <= last; at += 1) {
      await slider.fill(String(at));
      seen.add(JSON.stringify(await geometry(page)));
    }
  }
  return [...seen];
};

// The widths at which the sentence or the running line wraps the most.
for (const width of [320, 390, 768, 1024, 1280]) {
  test(`nothing moves from one example or step to another at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/pt-br/');
    await expect(page.locator('.chip')).not.toHaveCount(0);
    expect(await walk(page)).toHaveLength(1);
  });
}

test('both modes keep the stage where it is and as tall as it is', async ({ page }) => {
  await page.goto('/pt-br/');
  await expect(page.locator('.chip')).not.toHaveCount(0);
  const at = async () => {
    const { stageTop, stageHeight, pitch } = await geometry(page);
    return { stageTop, stageHeight, pitch };
  };
  const buckets = await at();
  await page.getByRole('button', { name: 'Contagem' }).click();
  expect(await at()).toEqual(buckets);
});

for (const [width, height] of [
  [1280, 800],
  [1440, 900],
]) {
  test(`the player stays whole on the first screen of ${width} by ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height } as { width: number; height: number });
    await page.goto('/pt-br/');
    await expect(page.locator('.chip')).not.toHaveCount(0);
    for (const name of EXAMPLES) {
      await choose(page, name);
      await expect(page.locator('.dock')).toBeInViewport({ ratio: 1 });
    }
  });
}

for (const width of [390, 1280]) {
  test(`with the challenge on, answering moves nothing at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/pt-br/');
    await expect(page.locator('.chip')).not.toHaveCount(0);
    await page.getByRole('button', { name: 'Desafio' }).click();
    const seen = new Set<string>();
    for (const name of EXAMPLES) {
      await choose(page, name);
      // A new list already asks where its first number goes.
      await expect(page.locator('.challenge .question')).not.toBeEmpty();
      for (const digit of ['1', '2', '3', '4']) {
        seen.add(JSON.stringify(await geometry(page)));
        await page.keyboard.press(digit);
        seen.add(JSON.stringify(await geometry(page)));
      }
    }
    expect([...seen]).toHaveLength(1);
  });
}
