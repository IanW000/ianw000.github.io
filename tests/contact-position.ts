import { expect, type Page } from '@playwright/test';

export async function expectContactPosition(page: Page) {
  await expect.poll(() => page.locator('#contact').evaluate((element) => {
    const preferred = innerWidth >= 1024 ? 199 : 16;
    const top = element.getBoundingClientRect().top;
    const maximum = document.documentElement.scrollHeight - innerHeight;
    const expected = Math.max(preferred, scrollY + top - maximum);
    return Math.round(top) - Math.round(expected);
  })).toBe(0);
}
