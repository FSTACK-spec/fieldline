import { chromium } from "playwright";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile, unlink } from "node:fs/promises";

const executablePath =
  process.env.CHROME_PATH ||
  (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);
const browser = await chromium.launch({ executablePath });
const page = await browser.newPage({ reducedMotion: "reduce" });
page.setDefaultTimeout(6000);
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const base = "http://127.0.0.1:" + (process.env.PORT || "3000");
try {
  await page.goto(base, { waitUntil: "networkidle" });
  for (const [width, height] of [
    [1584, 900],
    [1440, 900],
    [1024, 768],
    [820, 1180],
    [390, 844],
    [320, 568],
    [568, 320],
    [667, 375],
    [528, 300],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => document.fonts.ready);
    const metrics = await page.evaluate(() => {
      const rect = (selector) =>
        document.querySelector(selector).getBoundingClientRect();
      const title = rect(".hero-title");
      const card = rect(".trek-card");
      return {
        over: document.documentElement.scrollWidth > innerWidth,
        inView:
          card.bottom <= innerHeight && rect(".intro").bottom <= innerHeight,
        spaced:
          title.top > rect("nav").bottom && title.bottom < rect(".intro").top,
        wordmark: [title.x, title.y, title.width, title.height],
      };
    });
    assert(
      !metrics.over && metrics.inView && metrics.spaced,
      width + " layout " + JSON.stringify(metrics),
    );
    if (width === 1584) {
      [109, 79, 318, 69].forEach((value, i) =>
        assert(Math.abs(value - metrics.wordmark[i] / 3) < 2),
      );
    }
  }
  console.log("Nine responsive layouts passed.");
  await page.setViewportSize({ width: 390, height: 844 });
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  await click("Open menu");
  await click("Gear list");
  await page.getByRole("checkbox").first().check();
  await page.keyboard.press("Escape");
  await page.reload({ waitUntil: "networkidle" });
  await click("Open menu");
  await click("Gear list");
  assert(await page.getByRole("checkbox").first().isChecked());
  await click("Reset list");
  assert(!(await page.getByRole("checkbox").first().isChecked()));
  await click("Close");
  await page.getByText("How a day works").click();
  await page.waitForURL("**/#itinerary");
  await page.locator("summary").nth(1).click();
  assert(await page.locator("details p").nth(1).isVisible());
  console.log("Navigation, packing list and itinerary passed.");
  await page.getByText("See summer dates").click();
  await page.waitForURL("**/#departures");
  await page.locator(".departure").nth(1).click();
  assert.equal(
    await page.getByRole("combobox", { name: "Departure" }).inputValue(),
    "2027-08-09",
  );
  await page.getByLabel("Number of trekkers").selectOption("2");
  assert(await page.getByText("CHF 4,700").isVisible());
  await page.getByLabel("Full name").fill("Fieldline Test");
  await page.getByLabel("Email address").fill("fieldline-test@example.invalid");
  const response = page.waitForResponse((r) =>
    r.url().endsWith("/api/enquiries"),
  );
  await click("Submit enquiry");
  const saved = await response;
  assert.equal(saved.status(), 201);
  const { id } = await saved.json();
  assert.match(id, /^[0-9a-f-]{36}$/);
  const path = ".data/enquiries/" + id + ".json";
  const savedData = JSON.parse(await readFile(path, "utf8"));
  assert.equal(savedData.email, "fieldline-test@example.invalid");
  assert.equal(savedData.people, 2);
  await unlink(path);
  await click("Done");
  const bad = await page.request.post(base + "/api/enquiries", {
    data: { people: 20, date: "bad" },
  });
  assert.equal(bad.status(), 400);
  console.log(
    "Price, validation, enquiry persistence and confirmation passed.",
  );
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const id of ["trek", "guide", "journal", "departures", "top"]) {
    await page.locator('nav a[href="#' + id + '"]').click();
    await page.waitForURL("**/#" + id);
    await page.waitForFunction(
      (id) =>
        document.getElementById(id).getBoundingClientRect().top < innerHeight,
      id,
    );
  }
  assert.deepEqual(errors, []);
  console.log("All desktop anchors passed. No browser errors.");
} finally {
  await browser.close();
}
