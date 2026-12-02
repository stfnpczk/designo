import { expect, test } from "@playwright/test";

import { field } from "./helpers";

test.use({ javaScriptEnabled: false });

test("server returns the errors and keeps the typed values", async ({ page }) => {
  await page.goto("/contact");
  await field(page, "Name").fill("Rose");
  await field(page, "Email Address").fill("rose@bad");
  await page.getByRole("button", { name: "Submit" }).click();

  await expect(page.getByText("Please use a valid email address")).toBeVisible();
  await expect(page.getByText("Can’t be empty")).toHaveCount(1);
  await expect(field(page, "Name")).toHaveValue("Rose");
  await expect(field(page, "Email Address")).toHaveValue("rose@bad");
});

test("valid submit shows the thank-you message", async ({ page }) => {
  await page.goto("/contact");
  await field(page, "Name").fill("Rose");
  await field(page, "Email Address").fill("rose@example.com");
  await field(page, "Your Message").fill("Hello");
  await page.getByRole("button", { name: "Submit" }).click();

  await expect(page.getByRole("status")).toContainText("Thanks, Rose.");
});
