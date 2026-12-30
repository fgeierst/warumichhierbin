import { expect, test } from "@playwright/test";
import axe from "axe-core";

async function checkPage(page) {
  const violations = await page.evaluate(async () => (await window.axe.run()).violations);
  const details = violations.map(({ id, nodes }) =>
    `${id}:\n${nodes.map(({ target, failureSummary }) => `  ${target.join(" → ")}\n  ${failureSummary}`).join("\n")}`,
  );
  expect(details).toEqual([]);
}

for (const width of [320, 390, 1440]) {
  for (const path of ["/", "/en/", "/impressum/", "/datenschutz/"]) {
    test(`${path} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const response = await page.goto(path);
      expect(response.ok()).toBe(true);
      await page.evaluate(() => document.fonts.ready);
      await page.addScriptTag({ content: axe.source });

      await checkPage(page);
    });
  }
}
