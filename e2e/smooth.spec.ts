import { expect, type Page, test } from '@playwright/test';

test.use({ locale: 'pt-BR' });

type Frame = { height: number; chips: number; inBucket: number };

test.beforeEach(async ({ page }) => {
  await page.goto('/pt-br/');
  await expect(page.locator('.chip')).not.toHaveCount(0);
});

/** What each frame painted shows, from just before `act` until the screen has settled. */
const filmed = async (page: Page, act: () => Promise<void>) => {
  await page.evaluate(() => {
    const frames: Frame[] = [];
    Object.assign(window, { frames });
    const shoot = () => {
      frames.push({
        height: Math.round((document.querySelector('.stage-area') as Element).getBoundingClientRect().height),
        chips: document.querySelectorAll('.chip').length,
        inBucket: document.querySelectorAll('.chip[data-zone="bucket"]').length,
      });
      requestAnimationFrame(shoot);
    };
    shoot();
  });
  const before = await page.evaluate(() => (window as unknown as { frames: Frame[] }).frames.length);
  await act();
  // Settled: enough frames after the change, and the last half second of them at one height.
  await page.waitForFunction((start) => {
    const { frames } = window as unknown as { frames: Frame[] };
    const last = frames.slice(-30);
    return frames.length > start + 45 && last.every((frame) => frame.height === last[0]?.height);
  }, before);
  return page.evaluate(() => (window as unknown as { frames: Frame[] }).frames);
};

const sort = (page: Page, list: string) => async () => {
  await page.getByRole('textbox').fill(list);
  await page.getByRole('button', { name: 'Ordenar' }).click();
};

/** Ten equal numbers share one bucket, which makes the stage grow. */
const TALL = '1,1,1,1,1,1,1,1,1,1';

test('a new list never blanks the stage, and its height glides', async ({ page }) => {
  await page.getByRole('slider').fill('6');
  const grown = await filmed(page, sort(page, TALL));
  const shrunk = await filmed(page, sort(page, '5,3,8,1'));

  for (const frames of [grown, shrunk]) {
    expect(frames.filter((frame) => frame.chips === 0)).toEqual([]);
    const heights = frames.map((frame) => frame.height);
    // Many heights between the first and the last one, and never a step back.
    expect(new Set(heights).size).toBeGreaterThan(6);
    const growing = (heights.at(-1) as number) > (heights[0] as number);
    expect(heights).toEqual([...heights].sort((a, b) => (growing ? a - b : b - a)));
  }
});

test('the numbers of a new list never show up in the buckets of the old step', async ({ page }) => {
  await page.getByRole('slider').fill('6');
  const frames = await filmed(page, sort(page, '5,3,8,1'));
  const fromTheNewList = frames.slice(frames.findIndex((frame) => frame.chips === 4));
  // The new list starts to play by itself: at most its first number has left the array.
  expect(Math.max(...fromTheNewList.slice(0, 20).map((frame) => frame.inBucket))).toBeLessThanOrEqual(1);
});

test('changing the mode never blanks the stage', async ({ page }) => {
  const frames = await filmed(page, () => page.getByRole('button', { name: 'Contagem' }).click());
  expect(frames.filter((frame) => frame.chips === 0)).toEqual([]);
});
