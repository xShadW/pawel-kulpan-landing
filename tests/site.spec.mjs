import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "/Users/pawelkulpan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs";

const projectRoot = normalize(fileURLToPath(new URL("../", import.meta.url)));
const tallyUrl = "https://tally.so/r/obv7zX";
const psychotherapyBoundary =
  "Ta współpraca nie jest psychoterapią i nie zastępuje pomocy psychologa, psychoterapeuty ani lekarza.";
const privacyTodoItems = [
  "TODO: ustalić i opisać podstawę prawną przetwarzania;",
  "TODO: ustalić okres przechowywania danych lub kryteria jego ustalania;",
  "TODO: wskazać dostawcę hostingu i dane techniczne przetwarzane przez hosting;",
  "TODO: wskazać odbiorców lub kategorie odbiorców danych;",
  "TODO: ustalić, czy występują transfery danych poza EOG, i opisać odpowiednie zabezpieczenia;",
  "TODO: w pełni opisać prawa użytkownika oraz warunki korzystania z tych praw;",
  "TODO: dodać informację o prawie wniesienia skargi do Prezesa UODO;",
  "TODO: opisać dobrowolność podania danych i konsekwencje ich niepodania;",
  "TODO: potwierdzić, czy występuje zautomatyzowane podejmowanie decyzji lub profilowanie.",
];
const privacySourceUrls = [
  "https://tally.so/help/gdpr",
  "https://tally.so/help/privacy-policy",
  "https://tally.so/help/data-processing-agreement",
  "https://developers.google.com/fonts/faq/privacy",
  "https://eur-lex.europa.eu/eli/reg/2016/679/art_13/oj",
  "https://uodo.gov.pl/pl/138/155",
];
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

function normalizeText(value) {
  return value.replace(/\s+/gu, " ").trim();
}

async function textOf(selector) {
  return normalizeText(await page.locator(selector).innerText());
}

async function payoutCounterTexts() {
  return page
    .locator("[data-payout-counter]")
    .allInnerTexts()
    .then((values) => values.map(normalizeText));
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

test("publishes the approved copy in each owning component without inflating claims", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });

  assert.equal(
    await textOf("#hero-title"),
    "Masz strategię, ale w kluczowym momencie przestajesz się jej trzymać?",
  );
  assert.equal(
    await textOf(".hero-lead"),
    "Pomogę Ci rozpoznać moment, w którym emocje zaczynają przejmować decyzję. Zanim przesuniesz stop loss, zamkniesz poprawną pozycję za wcześnie, zwiększysz ryzyko albo wejdziesz w kolejną transakcję, żeby odrobić stratę.",
  );
  assert.deepEqual(
    (await page.locator(".service-boundary p").allInnerTexts()).map(normalizeText),
    [
      "Od planu możesz odejść nie tylko po stracie. Czasami wystarczy seria wygranych, żebyś zaczął ryzykować więcej, łamać zasady, bo „teraz możesz”, albo oddawać wcześniej wypracowany wynik.",
      "Nie uczę strategii i nie daję sygnałów. Pracuję z Tobą nad tym, żebyś wcześniej rozpoznawał moment odejścia od planu i częściej wykonywał proces, który sam ustaliłeś.",
    ],
  );
  assert.equal(
    await textOf(".hero .cta-microcopy"),
    "Ankieta zajmuje około 3 minut. Podczas rozmowy najpierw sprawdzimy, czy problem rzeczywiście dotyczy egzekucji.",
  );

  const historyParagraphs = page.locator(".history-prose p");
  assert.equal(
    normalizeText(await historyParagraphs.first().innerText()),
    "Sam uczyłem się tradingu i w wyniku własnych decyzji straciłem około 40 000 USD.",
  );
  assert.equal(
    normalizeText(await historyParagraphs.last().innerText()),
    "Od siedmiu lat konsekwentnie zgłębiam działanie umysłu, tożsamości i automatycznych schematów zachowania. Od osiemnastu miesięcy prowadzę indywidualne sesje, wykorzystując między innymi hipnozę. Mam za sobą ponad 80 spotkań z klientami.",
  );
  assert.equal(
    await textOf(".honesty-panel h3"),
    "Otwieram pilotaż pracy 1:1 z jasno określonym celem.",
  );
  assert.equal(
    normalizeText(await page.locator(".honesty-panel > p").nth(1).innerText()),
    "Do tej pory pracowałem bezpośrednio z jednym traderem. To jedyny udokumentowany przypadek, który dziś pokazuję na tej stronie.",
  );
  assert.match(
    await textOf(".honesty-panel"),
    /Stały pozostaje cel: rozpoznanie powtarzającego się schematu, obserwacja zachowania i coraz częstsze wykonywanie wcześniej ustalonych zasad\./,
  );

  assert.deepEqual(
    (await page.locator(".pilot-intro p").allInnerTexts()).map(normalizeText),
    [
      "Każdy przypadek może wymagać innego sposobu pracy. Stałe pozostają jasne ramy, regularna obserwacja i uczciwa ocena tego, czy współpraca pomaga.",
      "Pierwszy etap służy poznaniu Twojego schematu, ustaleniu sposobu obserwacji i dobraniu narzędzi do konkretnej sytuacji.",
      "Częstotliwość spotkań, sposób raportowania oraz zakres kontaktu pomiędzy sesjami ustalimy indywidualnie.",
      "Hipnoza może być jednym z wykorzystywanych narzędzi, ale nie jest obowiązkowa. Jeżeli uznamy, że może być pomocna, wcześniej omówimy jej cel i przebieg.",
    ],
  );
  assert.equal(
    await textOf(".pilot-parameters > div:nth-child(2) strong"),
    "od 8 do 12 tygodni",
  );
  assert.equal(
    await textOf(".next-step h3"),
    "Najpierw sprawdzamy, czy problem rzeczywiście dotyczy egzekucji.",
  );
  assert.equal(
    await textOf(".process-list li:nth-child(3) p"),
    "Jeżeli obie strony widzą dopasowanie, omawiamy ramy, cenę i organizację współpracy.",
  );

  assert.equal(
    await textOf(".final-cta h3"),
    "Chcesz częściej wykonywać własny plan, także pod presją?",
  );
  assert.deepEqual(
    (await page.locator(".final-cta-copy p").allInnerTexts()).map(normalizeText),
    [
      "Jeżeli masz strategię, ale po stracie, serii wygranych albo pod wpływem napięcia odchodzisz od własnych zasad, opisz swoją sytuację w krótkiej ankiecie.",
      "Podczas rozmowy sprawdzimy, czy problem rzeczywiście dotyczy egzekucji, jaki wzorzec najczęściej się powtarza i czy pilotaż jest właściwym kolejnym krokiem.",
      "Jeżeli uznamy, że ta forma pracy ma sens, omówimy zakres, cenę i organizację współpracy.",
      "Jeżeli nie jestem odpowiednią osobą do pomocy, powiem Ci o tym wprost.",
    ],
  );
  assert.equal(
    await textOf(".final-cta .cta-microcopy"),
    "Wypełnienie ankiety i rozmowa nie zobowiązują do rozpoczęcia współpracy.",
  );

  const body = await page.locator("body").innerText();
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
  assert.equal(
    normalizeText(await mechanism.locator(".loop-intro").innerText()),
    "Złamanie zasady jest często ostatnim etapem procesu, a nie jego początkiem.",
  );
  assert.equal(
    normalizeText(await mechanism.locator('.loop-card[data-step="2"] p').innerText()),
    "Może wzrosnąć napięcie w ciele, myśli przyspieszają, a potrzeba natychmiastowej decyzji staje się silniejsza.",
  );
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
  assert.equal(
    await page.locator(".final-cta h3").innerText(),
    "Chcesz częściej wykonywać własny plan, także pod presją?",
  );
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

test("publishes the approved Kamil facts, testimonial and consent", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const caseStudy = page.locator("#dowod");

  assert.equal(
    await textOf('.desktop-nav a[href="#dowod"]'),
    "Historia Kamila",
  );
  assert.equal(
    await textOf("#case-title"),
    "Po 15 spalonych kontach fundowanych Kamil zlecił swoje pierwsze trzy wypłaty.",
  );
  assert.equal(
    await textOf(".case-subtitle"),
    "W ciągu trzech miesięcy Kamil zlecił wypłaty na łączną kwotę 6 813 USD.",
  );
  assert.equal(
    normalizeText(await caseStudy.locator(".route-item").first().locator(".route-column").first().innerText()),
    "Kamil łączy trading z pracą na etacie. Miał własną strategię i potrafił czytać rynek, ale pod wpływem FOMO i presji regularnie odchodził od wcześniej ustalonych zasad.",
  );
  assert.equal(
    normalizeText(await caseStudy.locator(".route-item").first().locator(".route-column").nth(1).innerText()),
    "Przed rozpoczęciem naszej pracy spalił 15 kont fundowanych pod rząd. Problem nie sprowadzał się wyłącznie do braku wiedzy o rynku. Pojawiał się wtedy, gdy emocje zaczynały wpływać na wykonanie planu.",
  );
  assert.match(await caseStudy.innerText(), /dwóch kont fundowanych 50k/);
  assert.doesNotMatch(await caseStudy.innerText(), /jednego konta fundowanego 50k/);
  assert.match(await caseStudy.innerText(), /Łączna kwota wypłat wyniosła 6 813 USD\./);
  assert.match(
    await textOf(".result-copy"),
    /Ten przypadek nie dowodzi, że praca nad egzekucją gwarantuje zysk\. Pokazuje jednak/,
  );

  const testimonial = caseStudy.locator(".case-testimonial");
  assert.equal(await testimonial.count(), 1);
  assert.match(
    normalizeText(await testimonial.innerText()),
    /Stary, powiem Ci, że praca stricte z tymi technikami robi grubą robotę\./,
  );
  assert.match(
    normalizeText(await testimonial.innerText()),
    /Wielkie pozdro, Pablito\.” Kamil Trader, łączy trading z pracą na etacie Opinia opublikowana za zgodą Kamila\./,
  );
});

test("owns each five-person limit in its intended component", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  assert.equal(
    await textOf(".pilot-parameters > div:first-child strong"),
    "5 osób",
  );
  assert.equal(
    await textOf(".final-cta .cta-pill"),
    "PIERWSZY PILOTAŻ · MAKSYMALNIE 5 OSÓB",
  );
});

test("publishes the psychotherapy boundary once under confidentiality and once in the footer", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  assert.equal(
    await page.locator(".confidentiality p").filter({ hasText: psychotherapyBoundary }).count(),
    1,
  );
  assert.equal(
    await page.locator(".site-footer p").filter({ hasText: psychotherapyBoundary }).count(),
    1,
  );
});

test("serves the working privacy notice with nine explicit publication blockers", async (t) => {
  t.after(() => context.close());
  const response = await page.goto(`${baseUrl}/privacy.html`, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200, "privacy.html should be served");
  assert.equal(await page.locator("h1").innerText(), "Robocza informacja o prywatności");
  assert.equal(
    await textOf(".privacy-status"),
    "Status: dokument roboczy. Nie realizuje jeszcze pełnego obowiązku informacyjnego z art. 13 RODO i nie może być podstawą uznania strony za gotową do publicznego uruchomienia.",
  );
  assert.deepEqual(
    (await page.locator(".privacy-todo-list li").allInnerTexts()).map(normalizeText),
    privacyTodoItems,
  );
  for (const href of privacySourceUrls) {
    assert.equal(await page.locator(`a[href="${href}"]`).count(), 1);
  }
  const backLink = page.getByRole("link", { name: "Wróć do strony głównej" });
  assert.equal(await backLink.count(), 1);
  assert.equal(await backLink.getAttribute("href"), "index.html");
  assert.equal(
    await page.locator('meta[name="robots"]').getAttribute("content"),
    "noindex, nofollow",
  );
  assert.equal(/[—–]/u.test(await page.locator("html").innerText()), false);
  assert.deepEqual(consoleErrors, []);
});

test("links the landing to the working privacy notice and keeps the preview unindexed", async (t) => {
  t.after(() => context.close());
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  assert.equal(
    await page.locator('.footer-contact a[href="privacy.html"]').innerText(),
    "Polityka prywatności",
  );
  assert.equal(
    await page.locator('meta[name="robots"]').getAttribute("content"),
    "noindex, nofollow",
  );
});

test("renders the semantic case study architecture and one certificate trigger", async (t) => {
  t.after(() => context.close());
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(baseUrl, { waitUntil: "networkidle" });

  const caseStudy = page.locator("#dowod");
  const grid = caseStudy.locator(".case-grid");
  const directChildRoles = await grid.evaluate((node) =>
    [...node.children].map((child) =>
      ["case-art-card", "case-copy", "case-testimonial", "evidence-panel", "risk-note"]
        .find((className) => child.classList.contains(className)),
    ),
  );
  assert.deepEqual(directChildRoles, [
    "case-art-card",
    "case-copy",
    "case-testimonial",
    "evidence-panel",
    "risk-note",
  ]);
  assert.equal(await grid.locator(":scope > .case-art-card").count(), 1);
  assert.equal(await grid.locator(":scope > .case-copy").count(), 1);
  assert.equal(await grid.locator(":scope > .case-testimonial").count(), 1);
  assert.equal(await grid.locator(":scope > .evidence-panel").count(), 1);
  assert.equal(await grid.locator(":scope > .risk-note").count(), 1);
  assert.equal(await caseStudy.locator(".evidence-stack").count(), 0);

  const routes = caseStudy.locator("article.route-item");
  assert.equal(await routes.count(), 3);
  for (let index = 0; index < 3; index += 1) {
    const route = routes.nth(index);
    assert.equal(await route.locator(":scope > .route-label").count(), 1);
    assert.equal(await route.locator(":scope > .route-column").count(), 2);
  }

  assert.equal(await caseStudy.locator(".payout-card").count(), 3);
  assert.deepEqual(
    await caseStudy
      .locator("[data-payout-counter]")
      .evaluateAll((nodes) => nodes.map((node) => ({
        target: node.getAttribute("data-target"),
        hidden: node.getAttribute("aria-hidden"),
        text: node.textContent.replace(/\s+/gu, " ").trim(),
      }))),
    [
      { target: "620", hidden: "true", text: "620 USD" },
      { target: "1917", hidden: "true", text: "1 917 USD" },
      { target: "4276", hidden: "true", text: "4 276 USD" },
    ],
  );
  assert.deepEqual(
    (await caseStudy.locator(".payout-amount .sr-only").allInnerTexts()).map(normalizeText),
    ["620 USD", "1 917 USD", "4 276 USD"],
  );
  assert.equal(await caseStudy.locator(".payout-card [aria-live]").count(), 0);

  const artCard = caseStudy.locator(".case-art-card");
  assert.equal(await artCard.locator("button").count(), 0);
  assert.equal(await artCard.locator("[data-modal-open]").count(), 0);
  assert.equal(
    await artCard.evaluate((node) => ["pointer", "zoom-in"].includes(getComputedStyle(node).cursor)),
    false,
  );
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
  assert.equal(
    await modalOpeners.first().evaluate((node) => getComputedStyle(node).cursor),
    "zoom-in",
  );

  const evidenceOrder = await caseStudy.locator(".evidence-panel").evaluate((panel) => {
    const children = [...panel.children];
    return {
      payouts: children.indexOf(panel.querySelector(".payout-grid")),
      summary: children.indexOf(panel.querySelector(".evidence-summary")),
      certificates: children.indexOf(panel.querySelector(".certificate-zoom")),
      caption: children.indexOf(panel.querySelector(".evidence-caption")),
    };
  });
  assert.ok(evidenceOrder.payouts < evidenceOrder.summary);
  assert.ok(evidenceOrder.summary < evidenceOrder.certificates);
  assert.ok(evidenceOrder.certificates < evidenceOrder.caption);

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
  await page.emulateMedia({ reducedMotion: "reduce" });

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
        art: rect(".case-art-card"),
        copy: rect(".case-copy"),
        testimonial: rect(".case-testimonial"),
        evidence: rect(".evidence-panel"),
        risk: rect(".risk-note"),
        routeColumns: columns(".route-item"),
        payoutColumns: columns(".payout-grid"),
        overflow:
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      };
    });

    if (width >= 1024) {
      assert.ok(layout.copy.right < layout.art.left);
      assert.ok(layout.testimonial.right < layout.art.left);
      assert.ok(layout.risk.right < layout.evidence.left);
      assert.ok(Math.abs(layout.copy.top - layout.art.top) <= 2);
      assert.ok(layout.testimonial.top >= layout.copy.bottom);
      assert.ok(layout.testimonial.bottom <= layout.risk.top);
      assert.ok(Math.abs(layout.risk.top - layout.evidence.top) <= 2);
      assert.ok(layout.evidence.top >= layout.art.bottom);
      assert.equal(layout.routeColumns, 3);
    } else {
      assert.ok(layout.art.bottom <= layout.copy.top);
      assert.ok(layout.copy.bottom <= layout.testimonial.top);
      assert.ok(layout.testimonial.bottom <= layout.evidence.top);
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

test("replays payout counters after every real evidence-panel re-entry", async (t) => {
  t.after(() => context.close());
  await page.setViewportSize({ width: 390, height: 600 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(baseUrl, { waitUntil: "networkidle" });

  const panel = page.locator("#dowod .evidence-panel");
  const zeroValues = ["0 USD", "0 USD", "0 USD"];
  const finalValues = ["620 USD", "1 917 USD", "4 276 USD"];

  await page.waitForFunction(
    () =>
      [...document.querySelectorAll("[data-payout-counter]")]
        .every((node) => node.textContent.replace(/\s+/gu, " ").trim() === "0 USD"),
    undefined,
    { timeout: 2500 },
  );
  assert.deepEqual(await payoutCounterTexts(), zeroValues);

  await panel.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => {
    const text = document.querySelector("[data-payout-counter]")?.textContent ?? "";
    const value = Number.parseInt(text.replace(/\D/gu, ""), 10);
    return value > 0 && value < 620;
  });
  await page.waitForFunction(
    () => {
      const values = [...document.querySelectorAll("[data-payout-counter]")]
        .map((node) => node.textContent.replace(/\s+/gu, " ").trim());
      return JSON.stringify(values) === JSON.stringify(["620 USD", "1 917 USD", "4 276 USD"]);
    },
    undefined,
    { timeout: 3000 },
  );
  assert.deepEqual(await payoutCounterTexts(), finalValues);

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForFunction(() =>
    [...document.querySelectorAll("[data-payout-counter]")]
      .every((node) => node.textContent.replace(/\s+/gu, " ").trim() === "0 USD"),
  );
  assert.deepEqual(await payoutCounterTexts(), zeroValues);

  await panel.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => {
    const text = document.querySelector("[data-payout-counter]")?.textContent ?? "";
    const value = Number.parseInt(text.replace(/\D/gu, ""), 10);
    return value > 0 && value < 620;
  });
  await page.waitForFunction(
    () => {
      const values = [...document.querySelectorAll("[data-payout-counter]")]
        .map((node) => node.textContent.replace(/\s+/gu, " ").trim());
      return JSON.stringify(values) === JSON.stringify(["620 USD", "1 917 USD", "4 276 USD"]);
    },
    undefined,
    { timeout: 3000 },
  );
  assert.deepEqual(await payoutCounterTexts(), finalValues);
  assert.deepEqual(consoleErrors, []);
});

test("keeps payout counters final and static with reduced motion", async (t) => {
  t.after(() => context.close());
  await page.setViewportSize({ width: 390, height: 600 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(baseUrl, { waitUntil: "networkidle" });

  const finalValues = ["620 USD", "1 917 USD", "4 276 USD"];
  assert.deepEqual(await payoutCounterTexts(), finalValues);
  await page.locator("#dowod .evidence-panel").scrollIntoViewIfNeeded();
  assert.deepEqual(await payoutCounterTexts(), finalValues);
  await page.evaluate(() => window.scrollTo(0, 0));
  assert.deepEqual(await payoutCounterTexts(), finalValues);
  assert.deepEqual(consoleErrors, []);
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
