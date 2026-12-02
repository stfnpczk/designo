import { expect, test } from "@playwright/test";

test("sitemap lists every page and robots.txt points to it", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const urls = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(
    ([, url]) => new URL(url).pathname,
  );
  expect(urls).toEqual([
    "/",
    "/web-design",
    "/app-design",
    "/graphic-design",
    "/about",
    "/locations",
    "/contact",
  ]);

  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap: ");
});
