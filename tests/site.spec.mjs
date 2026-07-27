import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "/Users/pawelkulpan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs";

const projectRoot = normalize(fileURLToPath(new URL("../", import.meta.url)));
const tallyUrl = "https://tally.so/r/obv7zX";
const typographyWidths = [320, 375, 390, 430, 768, 1024, 1280, 1440];
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mp4": "video/mp4",
  ".svg": "image/svg+xml",
  ".ttf": "font/ttf",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

let server;
let browser;
let context;
let page;
let baseUrl;
let consoleErrors;

async function computedType(selector) {
  return page.locator(selector).first().evaluate((node) => {
    const style = getComputedStyle(node);
    const fontSize = Number.parseFloat(style.fontSize);
    const lineHeight = Number.parseFloat(style.lineHeight);
    const letterSpacing = Number.parseFloat(style.letterSpacing);
    return {
      family: style.fontFamily,
      size: fontSize,
      weight: Number.parseInt(style.fontWeight, 10),
      lineHeightRatio: lineHeight / fontSize,
      trackingRatio: Number.isFinite(letterSpacing) ? letterSpacing / fontSize : 0,
    };
  });
}

function assertClose(actual, expected, tolerance, label) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `${label}: expected ${expected} ± ${tolerance}, received ${actual}`,
  );
}

before(async () => {
  server = createServer(async (request, response) => {
    const requestPath = new URL(request.url, "http://localhost").pathname;
    const relativePath = requestPath === "/" ? "index.html" : requestPath.slice(1);
    const absolutePath = normalize(join(projectRoot, relativePath));

    if (!absolutePath.startsWith(projectRoot)) {
      response.writeHead(403).end("Forbidden");
      return;
    }

    try {
      const metadata = await stat(absolutePath);
      if (!metadata.isFile()) throw new Error("Not a file");
      const body = await readFile(absolutePath);
      response.writeHead(200, {
        "Content-Type": contentTypes[extname(absolutePath)] ?? "application/octet-stream",
        "Cache-Control": "no-store",
      });
      response.end(body);
    } catch {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
    }
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
  });
});

beforeEach(async () => {
  context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  page = await context.newPage();
  consoleErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => consoleErrors.push(error.message));
});

after(async () => {
  await context?.close();
  await browser?.close();
  await new Promise((resolve) => server?.close(resolve));
});

test("renders the five-section Decision Dossier with one primary heading", async (t) => {
  t.after(() => context.close());
  const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200, "index.html should be served");
  assert.equal(await page.locator("main > section").count(), 5);
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator("footer").count(), 1);
});

test("routes every visible call to action to Tally and never links Calendly", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const ctaLinks = page.locator("a.cta-link:visible");
  assert.ok((await ctaLinks.count()) >= 3, "at least three visible CTA links are expected");
  for (const href of await ctaLinks.evaluateAll((links) => links.map((link) => link.href))) {
    assert.equal(href, tallyUrl);
  }
  assert.equal(await page.locator('a[href*="calendly.com"]').count(), 0);
});

test("publishes the approved transparent copy without inflating the claims", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const body = await page.locator("body").innerText();
  assert.match(body, /emocje zaczynają przejmować decyzję/i);
  assert.match(body, /serii wygranych/i);
  assert.match(body, /nie traktuję (?:jednak )?własnych strat jako dowodu kompetencji/i);
  assert.match(body, /jedyny przypadek, którym obecnie mogę się uczciwie posługiwać/i);
  assert.match(body, /częstotliwość spotkań, sposób raportowania oraz narzędzia/i);
  assert.match(body, /transakcje otwarte bez setupu/i);
  assert.match(body, /treść rozmów traktuję jako poufną/i);
  assert.doesNotMatch(body, /gwarantuję|gwarancja zysku|sprawdzony na setkach/i);
});

test("keeps the source Sedno geometry, data contract and six-step loop", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const mechanism = page.locator("section.block.mechanism");
  assert.equal(await mechanism.count(), 1);
  assert.equal(await mechanism.locator("h2#petla").count(), 1);
  assert.equal(await mechanism.locator(".loop-card[data-step]").count(), 6);
  assert.equal(await mechanism.locator(".loop-node-dot[data-node]").count(), 6);
  assert.equal(await mechanism.locator(".loop-connectors .conn-line").count(), 6);
  assert.equal(await mechanism.locator(".loop-flow").count(), 1);
  assert.equal(await mechanism.locator(".loop-goldarrow .loop-return-arc").count(), 1);
  assert.equal(
    await mechanism.locator(".loop-brain-vid").getAttribute("src"),
    "assets/obracajacy-sie-mozg.mp4",
  );
  const connectorPaths = await mechanism
    .locator(".loop-connectors .conn-line")
    .evaluateAll((paths) => paths.map((path) => path.getAttribute("d")));
  assert.ok(connectorPaths.every(Boolean), "all six card-to-node connectors should be drawn");
});

test("removes FAQ markup instead of leaving a hidden accordion", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  assert.equal(
    await page.locator(".faq-block, .faq-list, .faq-question, .faq-answer").count(),
    0,
  );
});

test("uses Inter Tight and the quiet final CTA without long dashes", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const visibleContent = await page.locator("html").innerText();
  assert.equal(/[—–]/u.test(visibleContent), false);
  assert.match(
    await page.locator("h1").evaluate((node) => getComputedStyle(node).fontFamily),
    /Inter Tight/i,
  );
  assert.equal(
    await page.locator(".final-cta").evaluate((node) => getComputedStyle(node).backgroundColor),
    "rgba(0, 0, 0, 0)",
  );
  assert.equal(await page.locator(".final-cta h3").innerText(), "Chcesz przegadać swój temat?");
});

test("preserves the independent SVG typography contract", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const svgTextGroup = page.locator(".loop-nodes");
  assert.equal(await svgTextGroup.getAttribute("font-size"), "24");
  assert.equal(
    await svgTextGroup.getAttribute("font-family"),
    "'Space Grotesk', Manrope, sans-serif",
  );
  assert.equal(await svgTextGroup.locator("text").count(), 6);
});

test("never synthesizes an unloaded Inter weight above 600", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const syntheticWeights = await page.locator("body *").evaluateAll((nodes) =>
    nodes
      .map((node) => {
        const style = getComputedStyle(node);
        return {
          family: style.fontFamily,
          weight: Number.parseInt(style.fontWeight, 10),
          text: (node.textContent ?? "").trim().slice(0, 80),
        };
      })
      .filter(
        ({ family, weight }) =>
          /Inter/i.test(family) && !/Inter Tight/i.test(family) && weight > 600,
      ),
  );
  assert.deepEqual(syntheticWeights, []);
});

test("publishes the updated Kamil facts and exactly two five-person limits", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const body = await page.locator("body").innerText();
  assert.match(body, /spalił 15 kont fundowanych pod rząd/i);
  assert.match(body, /pierwsze wypłaty z rynku/i);
  assert.match(body, /łączy trading z pracą na etacie/i);
  assert.equal((body.match(/5 osób/gi) ?? []).length, 2);
});

test("renders the semantic case study architecture and one certificate trigger", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });

  const caseStudy = page.locator("#dowod");
  const grid = caseStudy.locator(".case-grid");
  assert.equal(await grid.locator(":scope > .case-copy").count(), 1);
  assert.equal(await grid.locator(":scope > .evidence-stack").count(), 1);
  assert.equal(await grid.locator(":scope > .risk-note").count(), 1);

  const routes = caseStudy.locator("article.route-item");
  assert.equal(await routes.count(), 3);
  for (let index = 0; index < 3; index += 1) {
    const route = routes.nth(index);
    assert.equal(await route.locator(":scope > .route-label").count(), 1);
    assert.equal(await route.locator(":scope > .route-column").count(), 2);
  }

  assert.deepEqual(
    await caseStudy.locator(".payout-amount").allInnerTexts(),
    ["$620", "$1,917", "$4,276"],
  );
  assert.equal(await caseStudy.locator(".payout-card").count(), 3);

  const artCard = caseStudy.locator(".case-art-card");
  assert.equal(await artCard.locator("button").count(), 0);
  assert.equal(await artCard.locator("[data-modal-open]").count(), 0);
  assert.equal(
    await artCard.locator("img").getAttribute("src"),
    "assets/kamil-case-study.webp",
  );

  const modalOpeners = caseStudy.locator("[data-modal-open]");
  assert.equal(await modalOpeners.count(), 1);
  assert.equal(
    await caseStudy.locator(".certificate-zoom[data-modal-open]").count(),
    1,
  );
  assert.equal(
    await modalOpeners.first().getAttribute("data-image"),
    "assets/kamil-certyfikaty.webp",
  );
  assert.match(
    await modalOpeners.first().getAttribute("aria-label"),
    /certyfikat/i,
  );

  const certificateImage = modalOpeners.locator("img");
  assert.equal(await certificateImage.getAttribute("width"), "902");
  assert.equal(await certificateImage.getAttribute("height"), "666");
  assert.equal(await artCard.locator("img").getAttribute("width"), "1010");
  assert.equal(await artCard.locator("img").getAttribute("height"), "1252");
});

test("opens proof modal and Escape closes it while restoring focus", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const opener = page.locator("#dowod .certificate-zoom");
  assert.equal(await page.locator("#dowod [data-modal-open]").count(), 1);
  await opener.focus();
  await opener.press("Enter");
  const modal = page.locator("#proof-modal");
  assert.equal(await modal.getAttribute("aria-hidden"), "false");
  await page.keyboard.press("Escape");
  assert.equal(await modal.getAttribute("aria-hidden"), "true");
  assert.equal(
    await page.evaluate(() => document.activeElement?.classList.contains("certificate-zoom")),
    true,
  );
});

test("case study follows the approved responsive grid contract", async (t) => {
  t.after(() => context.close());
  const widths = [1055, 1024, 980, 768, 430, 390, 320];

  for (const width of widths) {
    consoleErrors = [];
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    const layout = await page.locator("#dowod").evaluate((section) => {
      const rect = (selector) => {
        const box = section.querySelector(selector).getBoundingClientRect();
        return {
          top: box.top,
          right: box.right,
          bottom: box.bottom,
          left: box.left,
          width: box.width,
        };
      };
      const columns = (selector) =>
        getComputedStyle(section.querySelector(selector))
          .gridTemplateColumns.split(" ")
          .filter(Boolean).length;

      return {
        copy: rect(".case-copy"),
        evidence: rect(".evidence-stack"),
        risk: rect(".risk-note"),
        routeColumns: columns(".route-item"),
        payoutColumns: columns(".payout-grid"),
        overflow:
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      };
    });

    if (width >= 1024) {
      assert.ok(layout.copy.right < layout.evidence.left);
      assert.ok(Math.abs(layout.copy.top - layout.evidence.top) <= 2);
      assert.ok(layout.risk.top >= layout.copy.bottom);
      assert.equal(layout.routeColumns, 3);
    } else {
      assert.ok(layout.copy.bottom <= layout.evidence.top);
      assert.ok(layout.evidence.bottom <= layout.risk.top);
    }

    assert.equal(layout.routeColumns, width < 700 ? 1 : 3);
    assert.equal(layout.payoutColumns, width < 350 ? 1 : 3);
    assert.equal(layout.overflow, 0);
    assert.deepEqual(consoleErrors, []);

    if (width === 1055) {
      const headingLines = await page.locator("#case-title").evaluate((node) => {
        const range = document.createRange();
        range.selectNodeContents(node);
        return new Set(
          [...range.getClientRects()].map((box) => Math.round(box.top)),
        ).size;
      });
      assert.ok(
        headingLines >= 4 && headingLines <= 6,
        `case title should stay visually near 4-5 lines; received ${headingLines}`,
      );
    }
  }
});

test("respects reduced motion in both the orbit and mechanism video", async (t) => {
  t.after(() => context.close());
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  assert.equal(
    await page.locator(".loop-flow").evaluate((node) => getComputedStyle(node).animationName),
    "none",
  );
  assert.equal(await page.locator(".loop-brain-vid").evaluate((node) => node.paused), true);
});

for (const width of typographyWidths) {
  test(`computed typography follows the approved scale at ${width}px`, async (t) => {
    t.after(() => context.close());
    await page.setViewportSize({ width, height: 900 });
    await page.goto(baseUrl, { waitUntil: "networkidle" });

    const body = await computedType("body");
    const h1 = await computedType("#hero-title");
    const h2 = await computedType("#history-title");
    const mechanismH2 = await computedType("#petla");
    const h3 = await computedType(".honesty-panel h3");
    const loopH3 = await computedType(".loop-card h3");
    const h4 = await computedType(".process-list h4");
    const finalCta = await computedType(".final-cta h3");
    const lead = await computedType(".hero-lead");
    const label = await computedType(".section-label > span:last-child");
    const button = await computedType(".button-primary");
    const micro = await computedType(".cta-microcopy");
    const trustValue = await computedType(".trust-item strong");
    const pilotValue = await computedType(".pilot-parameters strong");

    assert.equal(body.size, width <= 767 ? 16 : 17);
    assert.ok(h1.size <= 68.01, `H1 exceeds 68px at ${width}px`);
    assert.ok(h2.size <= 44.01, `H2 exceeds 44px at ${width}px`);
    assert.ok(mechanismH2.size <= 44.01, `Sedno H2 exceeds 44px at ${width}px`);
    assert.ok(h3.size <= 24.01, `H3 exceeds 24px at ${width}px`);
    assert.ok(loopH3.size <= 21.01, `loop H3 exceeds 21px at ${width}px`);
    assert.ok(h4.size <= 19.01, `H4 exceeds 19px at ${width}px`);
    assert.ok(finalCta.size <= 48.01, `final CTA exceeds 48px at ${width}px`);
    assert.ok(lead.size >= 17 && lead.size <= 20.01);
    assert.ok(micro.size >= 12, `microcopy is below 12px at ${width}px`);
    assert.ok(trustValue.size >= 28 && trustValue.size <= 34.01);
    assert.ok(pilotValue.size >= 24 && pilotValue.size <= 32.01);

    if (width <= 359) {
      assert.equal(h1.size, 34);
      assert.equal(h2.size, 28);
    } else if (width <= 767) {
      assert.equal(h1.size, 38);
      assert.equal(h2.size, 30);
    }
    assert.equal(loopH3.size, width <= 767 ? 20 : 21);

    for (const [name, type] of [
      ["H1", h1],
      ["H2", h2],
      ["Sedno H2", mechanismH2],
      ["H3", h3],
      ["loop H3", loopH3],
      ["H4", h4],
      ["final CTA", finalCta],
      ["trust value", trustValue],
      ["pilot value", pilotValue],
    ]) {
      assert.match(type.family, /Inter Tight/i, `${name} should use Inter Tight`);
    }

    for (const [name, type] of [
      ["body", body],
      ["lead", lead],
      ["label", label],
      ["button", button],
      ["microcopy", micro],
    ]) {
      assert.match(type.family, /Inter/i, `${name} should use Inter`);
      assert.doesNotMatch(type.family, /Inter Tight/i, `${name} should not use Inter Tight`);
      assert.ok(type.weight <= 600, `${name} should not synthesize weight 700`);
    }

    assert.equal(h1.weight, 900);
    assert.equal(h2.weight, 800);
    assert.equal(mechanismH2.weight, 800);
    assert.equal(h3.weight, 800);
    assert.equal(loopH3.weight, 800);
    assert.equal(h4.weight, 700);
    assert.equal(finalCta.weight, 900);
    assert.equal(button.weight, 600);
    assert.equal(label.weight, 600);

    assertClose(body.lineHeightRatio, 1.65, 0.03, "body line-height");
    assertClose(h1.lineHeightRatio, width <= 767 ? 1.06 : width <= 920 ? 1.04 : 1.02, 0.03, "H1 line-height");
    assertClose(h2.lineHeightRatio, 1.08, 0.03, "H2 line-height");
    assertClose(mechanismH2.lineHeightRatio, 1.08, 0.03, "Sedno H2 line-height");
    assertClose(h3.lineHeightRatio, 1.2, 0.03, "H3 line-height");
    assertClose(h4.lineHeightRatio, 1.3, 0.03, "H4 line-height");
    assertClose(finalCta.lineHeightRatio, 1.05, 0.03, "final CTA line-height");
    assertClose(lead.lineHeightRatio, 1.55, 0.03, "lead line-height");

    assertClose(h1.trackingRatio, width <= 767 ? -0.035 : -0.045, 0.003, "H1 tracking");
    assertClose(h2.trackingRatio, -0.035, 0.003, "H2 tracking");
    assertClose(h3.trackingRatio, -0.02, 0.003, "H3 tracking");
    assertClose(finalCta.trackingRatio, -0.04, 0.003, "final CTA tracking");

    const textBlockWidths = await page
      .locator(".hero-lead, .history-prose, .loop-intro, .pilot-intro, .final-cta-copy")
      .evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().width));
    assert.ok(textBlockWidths.every((blockWidth) => blockWidth <= 1088));

    if (width <= 375) {
      const primaryButtonLines = await page
        .locator(".hero .button-primary span:first-child")
        .evaluate((node) => {
          const range = document.createRange();
          range.selectNodeContents(node);
          return new Set(
            [...range.getClientRects()].map((rect) => Math.round(rect.top)),
          ).size;
        });
      assert.ok(primaryButtonLines <= 2, "primary button should use at most two lines");
    }
  });
}

for (const width of typographyWidths) {
  test(`has no horizontal page overflow at ${width}px`, async (t) => {
    t.after(() => context.close());
    await page.setViewportSize({ width, height: 900 });
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    assert.equal(dimensions.scrollWidth, dimensions.clientWidth);
    assert.deepEqual(consoleErrors, []);
  });
}
