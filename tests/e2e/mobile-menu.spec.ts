import { expect, test, type Page } from "@playwright/test";

import { expectNoAxeViolations } from "./helpers";

const menuButton = (page: Page) => page.getByRole("button", { name: "Menu", exact: true });
const menu = (page: Page) => page.getByRole("banner").getByRole("navigation", { name: "Main" });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("opens and closes with the button and Escape", async ({ page }) => {
  await menuButton(page).click();

  await expect(menuButton(page)).toHaveAttribute("aria-expanded", "true");
  await expect(menu(page).getByRole("link")).toHaveCount(3);
  await expect(menu(page).getByRole("link", { name: "Contact" })).toBeVisible();
  await expect(page.locator("#main-content")).toHaveAttribute("inert", "");
  await expect(page.locator("#skip-link")).toHaveAttribute("inert", "");
  await expectNoAxeViolations(page, "header");

  await page.keyboard.press("Escape");
  await expect(menuButton(page)).toBeFocused();
  await expect(menuButton(page)).toHaveAttribute("aria-expanded", "false");
  await expect(menu(page).getByRole("link", { name: "Contact" })).toBeHidden();
  await expect(page.locator("#main-content")).not.toHaveAttribute("inert");
  await expect(page.locator("#skip-link")).not.toHaveAttribute("inert");
});

test("choosing a link navigates and closes the menu", async ({ page }) => {
  await menuButton(page).click();
  await menu(page).getByRole("link", { name: "Locations" }).click();

  await expect(page).toHaveURL("/locations");
  await expect(menuButton(page)).toHaveAttribute("aria-expanded", "false");
});

test("navigating another way also closes the menu", async ({ page }) => {
  await page.goto("/about");
  await menuButton(page).click();
  await page.getByRole("banner").getByRole("link", { name: "Designo home" }).click();

  await expect(page).toHaveURL("/");
  await expect(menuButton(page)).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#main-content")).not.toHaveAttribute("inert");
});
