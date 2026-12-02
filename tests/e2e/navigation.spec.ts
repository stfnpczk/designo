import { expect, test, type Page } from "@playwright/test";

const header = (page: Page) => page.getByRole("banner").getByRole("navigation", { name: "Main" });

test("header links open their pages", async ({ page }) => {
  await page.goto("/");

  for (const [label, path, heading, title] of [
    ["Our company", "/about", "About Us", "About | Designo"],
    ["Locations", "/locations", "Our locations", "Locations | Designo"],
    ["Contact", "/contact", "Contact Us", "Contact | Designo"],
  ]) {
    await header(page).getByRole("link", { name: label }).click();
    await expect(page).toHaveURL(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    await expect(page).toHaveTitle(title);
  }

  await page.getByRole("banner").getByRole("link", { name: "Designo home" }).click();
  await expect(page).toHaveURL("/");
});

test("home category cards open their pages", async ({ page }) => {
  for (const [name, path] of [
    ["Web Design", "/web-design"],
    ["App Design", "/app-design"],
    ["Graphic Design", "/graphic-design"],
  ]) {
    await page.goto("/");
    await page
      .getByRole("main")
      .getByRole("link", { name: new RegExp(`^${name}`) })
      .click();
    await expect(page).toHaveURL(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
  }
});

test("Get in touch opens the contact page", async ({ page }) => {
  await page.goto("/about");
  await page.getByRole("link", { name: "Get in touch" }).click();
  await expect(page).toHaveURL("/contact");
});

test("See location lands on the right office", async ({ page }) => {
  await page.goto("/about");
  await page.getByRole("link", { name: "See location in Australia" }).click();
  await expect(page).toHaveURL("/locations#australia");
  await expect(page.locator("#australia")).toBeInViewport();
});

test("footer links work", async ({ page }) => {
  await page.goto("/");
  const footerNav = page.getByRole("contentinfo").getByRole("navigation", { name: "Footer" });
  await footerNav.getByRole("link", { name: "Locations" }).click();
  await expect(page).toHaveURL("/locations");
});

test("header marks the current page", async ({ page }) => {
  await page.goto("/locations");
  await expect(header(page).getByRole("link", { name: "Locations" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(header(page).getByRole("link", { name: "Contact" })).not.toHaveAttribute(
    "aria-current",
  );
});
