// QA_PHASE=before records failures without accepting them; default is a strict regression run.
import { chromium, webkit, expect } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { screenIds, openFixture } from "./layout-fixtures.mjs";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:5173";
const phase = process.env.QA_PHASE || "after";
const out = `delivery/layout/${phase}`;
await mkdir(out, { recursive: true });
const results = [];
const engines = { chromium, webkit };
const widths = process.env.QA_WIDTHS?.split(",").map(Number) || [320, 390, 768, 1440];
const ids = process.env.QA_SCREEN_IDS?.split(",") || screenIds;
for (const [engine, type] of Object.entries(engines)) {
  if (process.env.QA_BROWSER && process.env.QA_BROWSER !== engine) continue;
  const browser = await type.launch();
  try {
    for (const width of widths) {
      const context = await browser.newContext({ viewport: { width, height: 844 }, isMobile: width < 600, hasTouch: width < 600, deviceScaleFactor: 1 });
      const page = await context.newPage();
      const runtime = [];
      page.on("pageerror", e => runtime.push(e.message));
      for (const id of ids) {
        await openFixture(page, base, id);
        await page.screenshot({ path: `${out}/${engine}-${width}-${id}.png`, fullPage: true });
        const issues = await page.evaluate(() => {
          const issues = [];
          const main = document.querySelector("main");
          if (main.textContent.includes("ไม่สามารถเข้าถึงหน้านี้")) issues.push("permission fixture denied");
          if (document.documentElement.scrollWidth > innerWidth) issues.push("document horizontal overflow");
          const app = document.querySelector(".app").getBoundingClientRect();
          for (const e of main.querySelectorAll(".row, .radio-row, .card-row, .badge, .field, .panel, .button, .info, .details, .product-row")) {
            const r = e.getBoundingClientRect();
            if (!r.height || e.closest("dialog:not([open]), details:not([open])")) continue;
            if (r.left < app.left - 1 || r.right > app.right + 1) issues.push(`outside app: ${e.className}`);
          }
          for (const e of main.querySelectorAll(".list > .row, .list > .radio-row, .list > .card-row, .list > .check-row, .list > .queue-operation")) {
            if (parseFloat(getComputedStyle(e).paddingLeft) < 8) issues.push(`missing list inset: ${e.className}`);
          }
          for (const e of main.querySelectorAll('input:not([type="radio"]):not([type="checkbox"]):not([type="file"]), select, textarea')) {
            if (e.getBoundingClientRect().height && parseFloat(getComputedStyle(e).fontSize) < 16) issues.push("iOS input zoom risk");
          }
          return issues;
        });
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        const bottom = await page.evaluate(() => {
          const header = document.querySelector(".topbar").getBoundingClientRect();
          const nav = document.querySelector(".nav")?.getBoundingClientRect();
          const main = document.querySelector("main");
          const last = [...main.children].filter(e => e.getBoundingClientRect().height && e.tagName !== "DIALOG").at(-1)?.getBoundingClientRect();
          return { headerTop: header.top, headerBottom: header.bottom, navTop: nav?.top, navBottom: nav?.bottom, lastBottom: last?.bottom, height: innerHeight };
        });
        if (Math.abs(bottom.headerTop) > 1) issues.push("sticky header moved offscreen");
        if (bottom.navBottom && Math.abs(bottom.navBottom - bottom.height) > 1) issues.push("navigation not at viewport bottom");
        if (bottom.navTop && bottom.lastBottom > bottom.navTop - 8) issues.push("last content covered by navigation");
        if (width === 390) await page.screenshot({ path: `${out}/${engine}-${width}-${id}-bottom.png` });
        results.push({ engine, width, id, issues, bottom });
      }
      results.push({ engine, width, id: "runtime", issues: runtime });
      await context.close();
      console.log(`Captured ${engine} @ ${width}: ${ids.length} screens`);
    }
  } finally { await browser.close(); }
}
await writeFile(`${out}/results${process.env.QA_BROWSER ? "-" + process.env.QA_BROWSER : ""}.json`, JSON.stringify(results, null, 2));
const failures = results.filter(r => r.issues.length);
console.log(JSON.stringify(failures.map(({ engine, width, id, issues }) => ({ engine, width, id, issues })), null, 2));
console.log(`${results.length} checks; ${failures.length} failed cases (${phase}).`);
if (phase !== "before") expect(failures).toEqual([]);
