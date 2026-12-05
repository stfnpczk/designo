import { expect, test } from "@playwright/test";

import { expectNoAxeViolations, field } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/contact");
});

test("empty submit shows three errors and focuses Name", async ({ page }) => {
  await page.getByRole("button", { name: "Submit" }).click();

  await expect(page.getByText("Can’t be empty")).toHaveCount(3);
  await expect(field(page, "Name")).toBeFocused();
  for (const name of ["Name", "Email Address", "Your Message"]) {
    await expect(field(page, name)).toHaveAttribute("aria-invalid", "true");
    await expect(field(page, name)).toHaveAccessibleDescription("Can’t be empty");
  }
  await expect(field(page, "Phone")).toHaveAttribute("aria-invalid", "false");
  await expectNoAxeViolations(page);
});

test("bad email shows the format error, which clears while fixing it", async ({ page }) => {
  await field(page, "Name").fill("Rose");
  await field(page, "Email Address").fill("rose@example");
  await field(page, "Your Message").fill("Hello");
  await page.getByRole("button", { name: "Submit" }).click();

  const email = field(page, "Email Address");
  await expect(email).toHaveAccessibleDescription("Please use a valid email address");
  await expect(email).toBeFocused();

  await email.pressSequentially(".com");
  await expect(email).toHaveAttribute("aria-invalid", "false");
  await expect(page.getByText("Please use a valid email address")).toHaveCount(0);
});

test("typing never swaps in a new error; leaving the field re-checks it", async ({ page }) => {
  await page.getByRole("button", { name: "Submit" }).click();

  const email = field(page, "Email Address");
  await email.fill("rose");
  await expect(email).toHaveAttribute("aria-invalid", "false");
  await expect(page.getByText("Please use a valid email address")).toHaveCount(0);

  await email.blur();
  await expect(email).toHaveAccessibleDescription("Please use a valid email address");

  await email.pressSequentially("@example.com");
  await expect(email).toHaveAttribute("aria-invalid", "false");
  await email.blur();
  await expect(email).toHaveAttribute("aria-invalid", "false");
});

test("an error that appears on leaving a field is announced, and cleared once fixed", async ({
  page,
}) => {
  await expect(page.getByRole("form", { name: "Contact Us" })).toBeVisible();
  await page.getByRole("button", { name: "Submit" }).click();

  const email = field(page, "Email Address");
  const announcer = page.locator('[aria-live="polite"]');
  await email.fill("rose");
  await email.blur();
  await expect(announcer).toHaveText("Email Address: Please use a valid email address");

  await email.pressSequentially("@example.com");
  await expect(announcer).toHaveText("");
});

test("valid submit without phone shows the thank-you message", async ({ page }) => {
  await field(page, "Name").fill("Rose");
  await field(page, "Email Address").fill("rose@example.com");
  await field(page, "Your Message").fill("Hello");
  await page.getByRole("button", { name: "Submit" }).click();

  const status = page.getByRole("status");
  await expect(status).toContainText(
    "Thanks, Rose. This is a demo form, so your message wasn’t sent.",
  );
  await expect(status).toBeFocused();
  await expectNoAxeViolations(page);

  await page.getByRole("button", { name: "Back to the form" }).click();
  await expect(field(page, "Name")).toHaveValue("");
  await expect(field(page, "Name")).toBeFocused();
});
