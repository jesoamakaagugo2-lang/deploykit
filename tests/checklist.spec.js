const { test, expect } = require("@playwright/test");
const boxes = (p) => p.getByRole("checkbox");
const button = (p, name) => p.getByRole("button", { name });
async function score(p, n) {
  await expect(p.locator("#score")).toHaveText(n + "%");
  await expect(
    p.getByRole("progressbar", { name: "Deployment readiness" }),
  ).toHaveAttribute("value", String(n));
}
test.beforeEach(async ({ page }) => {
  await page.goto("/");
});
test("six tasks, every score, persistence and reset", async ({ page: p }) => {
  await expect(boxes(p)).toHaveCount(6);
  await score(p, 0);
  for (const [i, n] of [17, 33, 50, 67, 83, 100].entries()) {
    await boxes(p).nth(i).check();
    await score(p, n);
    if (i === 0 || i === 5) {
      await p.reload();
      await score(p, n);
      await expect(p.locator(":checked")).toHaveCount(i + 1);
    }
  }
  await button(p, "Reset checklist").click();
  await p.reload();
  await score(p, 0);
  await expect(p.locator(":checked")).toHaveCount(0);
});
test("keyboard and persistent undo", async ({ page: p }) => {
  await p.keyboard.press("Tab");
  await expect(boxes(p).first()).toBeFocused();
  await p.keyboard.press("Space");
  await score(p, 17);
  await button(p, "Reset checklist").press("Enter");
  await score(p, 0);
  await button(p, "Undo reset").click();
  await p.reload();
  await score(p, 17);
  await button(p, "Reset checklist").click();
  await boxes(p).last().check();
  await expect(button(p, "Undo reset")).toBeHidden();
});
test("export filename and all six markers", async ({ page: p }) => {
  await boxes(p).first().check();
  const [file] = await Promise.all([
    p.waitForEvent("download"),
    button(p, "Export summary").click(),
  ]);
  expect(file.suggestedFilename()).toBe("deploykit-summary.txt");
  const titles = await p.locator("label strong").allTextContents();
  expect(
    require("node:fs")
      .readFileSync(await file.path(), "utf8")
      .split("\n"),
  ).toEqual([
    "DeployKit readiness summary",
    ...titles.map((t, i) => (i ? "[ ] " : "[x] ") + t),
  ]);
});
test("guides and developer links", async ({ page: p }) => {
  await expect(p.locator("details")).toHaveCount(3);
  for (const d of await p.locator("details").all()) {
    await d.locator("summary").click();
    await expect(d.locator("p")).toBeVisible();
    await d.locator("summary").click();
    await expect(d.locator("p")).toBeHidden();
  }
  expect(
    await p.locator("nav a").evaluateAll((a) => a.map((x) => x.href)),
  ).toEqual(
    ["", "/blob/main/TUTORIAL.md", "/blob/main/DEVELOPER-EXPERIENCE.md"].map(
      (x) => "https://github.com/jesoamakaagugo2-lang/deploykit" + x,
    ),
  );
});
test("blocked storage preserves session functionality", async ({ page: p }) => {
  await p.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw Error("blocked");
      },
    }),
  );
  await p.reload();
  await boxes(p).first().check();
  await score(p, 17);
  await expect(p.getByRole("status")).toContainText("lost on refresh");
});
test("invalid saved data recovers", async ({ page: p }) => {
  await p.evaluate(() => localStorage.setItem("deploykit-v1", "{"));
  await p.reload();
  await score(p, 0);
  await boxes(p).first().check();
  await p.reload();
  await score(p, 17);
});
for (const width of [320, 390, 768, 1280])
  test("layout " + width, async ({ page: p }) => {
    await p.setViewportSize({ width, height: 844 });
    await boxes(p).first().click();
    await score(p, 17);
    await button(p, "Reset checklist").click();
    await score(p, 0);
    await p.locator("summary").last().click();
    expect(
      await p.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  });
test("console stays clear through core flows", async ({ page: p }) => {
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.reload();
  await boxes(p).last().check();
  await p.reload();
  await button(p, "Reset checklist").click();
  expect(errors).toEqual([]);
});
test("mobile touch on target HTML", async ({ browser }) => {
  if (process.env.LIVE_URL && process.env.REPLAY_HTML)
    throw Error("Choose either live or replay mode");
  const url = new URL(process.env.LIVE_URL || "http://127.0.0.1:8139/");
  if (process.env.LIVE_URL) expect(url.protocol).toBe("https:");
  for (const width of [320, 390]) {
    const p = await browser.newPage({
      isMobile: true,
      hasTouch: true,
      viewport: { width, height: 844 },
    });
    if (process.env.REPLAY_HTML)
      await p.route(url.href, (route) =>
        route.fulfill({
          path: process.env.REPLAY_HTML,
          contentType: "text/html",
        }),
      );
    const r = await p.goto(url.href);
    expect(r.ok()).toBeTruthy();
    await expect(boxes(p)).toHaveCount(6);
    await boxes(p).first().tap();
    await p.reload();
    await expect(p.locator("#score")).toHaveText("17%");
    await button(p, "Reset checklist").tap();
    await expect(p.locator("#score")).toHaveText("0%");
    await p.locator("summary").last().tap();
    await expect(p.locator("details p").last()).toBeVisible();
    expect(
      await p.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await p.close();
  }
});
