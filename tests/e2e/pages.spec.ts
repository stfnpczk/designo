import { expect, test } from "@playwright/test";

import { expectNoAxeViolations } from "./helpers";

const routes = [
  "/",
  "/web-design",
  "/app-design",
  "/graphic-design",
  "/about",
  "/locations",
  "/contact",
];

for (const route of routes) {
  test(`${route} renders cleanly`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);

    await expectNoAxeViolations(page);

    expect(errors).toEqual([]);
  });
}
