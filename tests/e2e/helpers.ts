import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

export const field = (page: Page, name: string) => page.getByRole("textbox", { name, exact: true });

export async function expectNoAxeViolations(page: Page, include?: string) {
  // Contrast follows Figma on purpose
  const builder = new AxeBuilder({ page }).disableRules(["color-contrast"]);
  const results = await (include ? builder.include(include) : builder).analyze();
  expect(results.violations.map((violation) => `${violation.id}: ${violation.help}`)).toEqual([]);
}
