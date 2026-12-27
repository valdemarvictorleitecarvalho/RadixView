import type { Page } from '@playwright/test';

/** Waits for what is entering or moving to arrive, since contrast is only meaningful then. */
export const settled = (page: Page) =>
  page.evaluate(async () => {
    await Promise.all(document.getAnimations().map((animation) => animation.finished.catch(() => null)));
  });
