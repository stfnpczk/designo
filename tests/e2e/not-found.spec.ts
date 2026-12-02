import { expect, test } from "@playwright/test";

import { expectNoAxeViolations } from "./helpers";

for (const path of ["/nope", "/web-design/nope"]) {
  test(`${path} answers 404 with a way home`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    await expectNoAxeViolations(page);

    await page.getByRole("link", { name: "Back to home" }).click();
    await expect(page).toHaveURL("/");
  });
}
