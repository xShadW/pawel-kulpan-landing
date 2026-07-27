import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "/Users/pawelkulpan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs";

const outputDirectory = new URL("../reports/screenshots/", import.meta.url);
const targets = [
  { width: 360, height: 800, name: "mobile-360.png" },
  { width: 390, height: 844, name: "mobile-390.png" },
  { width: 768, height: 900, name: "tablet-768.png" },
  { width: 1024, height: 900, name: "desktop-1024.png" },
  { width: 1440, height: 1000, name: "desktop-1440.png" },
];
const privacyTargets = [
  { width: 390, height: 844, name: "privacy-390.png" },
  { width: 1280, height: 900, name: "privacy-1280.png" },
];

await mkdir(outputDirectory, { recursive: true });

const browser = await chromium.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});

for (const target of targets) {
  const context = await browser.newContext({
    viewport: { width: target.width, height: target.height },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:8000/", { waitUntil: "networkidle" });
  await page.screenshot({
    fullPage: true,
    path: fileURLToPath(new URL(target.name, outputDirectory)),
  });
  await context.close();
}

for (const target of privacyTargets) {
  const context = await browser.newContext({
    viewport: { width: target.width, height: target.height },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:8000/privacy.html", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    fullPage: true,
    path: fileURLToPath(new URL(target.name, outputDirectory)),
  });
  await context.close();
}

const caseStudyContext = await browser.newContext({
  viewport: { width: 1055, height: 1000 },
  reducedMotion: "reduce",
});
const caseStudyPage = await caseStudyContext.newPage();
await caseStudyPage.goto("http://127.0.0.1:8000/", { waitUntil: "networkidle" });
await caseStudyPage.evaluate(() => document.fonts.ready);
await caseStudyPage.locator(".site-header, .skip-link").evaluateAll((nodes) => {
  for (const node of nodes) {
    node.hidden = true;
  }
});
await caseStudyPage.locator("#dowod").screenshot({
  path: fileURLToPath(new URL("case-study-1055.png", outputDirectory)),
});
await caseStudyContext.close();

await browser.close();
