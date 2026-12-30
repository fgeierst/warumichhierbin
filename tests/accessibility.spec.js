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
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    });
  }
}

for (const [path, label] of [["/", "Offiziellen Trailer abspielen"], ["/en/", "Play the official trailer"]]) {
  test(`${path} trailer can be opened with the keyboard`, async ({ page }) => {
    // Exercise our integration without depending on YouTube or auditing its controls.
    await page.route("https://www.youtube-nocookie.com/**", route => route.fulfill({
      contentType: "text/html",
      body: '<!doctype html><html lang="en"><title>Test player</title><main>Test player</main></html>',
    }));
    await page.goto(path);
    const play = page.getByRole("button", { name: label });
    await page.keyboard.press("Tab");
    await expect(play).toBeFocused();
    await page.keyboard.press("Enter");
    const frame = page.locator("lite-youtube iframe");
    await expect(frame).toBeFocused();
    await expect(frame).toHaveAttribute("title", label);
    await expect(frame).toHaveAttribute("src", /cc_load_policy=1/);
    await page.addScriptTag({ content: axe.source });
    await checkPage(page);
    await page.locator(".trailer-description summary").click();
    await expect(page.locator(".trailer-description")).toHaveAttribute("open", "");
    await checkPage(page);
  });
}

test("German reading versions are reachable from the English film page", async ({ page }) => {
  await page.goto("/en/");
  await page.getByRole("link", { name: "Interview mit den Regisseurinnen" }).click();
  await expect(page.locator("#dok-leipzig h2")).toBeVisible();
  await expect(page.locator("details.reading-material")).toHaveAttribute("open", "");
  await page.addScriptTag({ content: axe.source });
  await checkPage(page);
});
