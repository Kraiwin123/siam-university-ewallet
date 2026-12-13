// Generate public-safe screenshots of the current mock UI for the overview build.
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { preview } from "vite";
import { chromium, expect } from "@playwright/test";
import { openFixture } from "./layout-fixtures.mjs";
const root = fileURLToPath(new URL("../", import.meta.url));
const output = process.env.OVERVIEW_SCREEN_DIR;
if (!output) throw new Error("OVERVIEW_SCREEN_DIR is required");
await mkdir(output, { recursive: true });
const server = await preview({ root, preview: { host: "127.0.0.1", port: 4191, strictPort: true } });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const [name, id] of Object.entries({ home:"H01", access:"A04", wallet:"W02", today:"T01", queue:"Q01", groups:"G01", merchant:"M01", admin:"D01" })) {
    await openFixture(page, "http://127.0.0.1:4191", id);
    await expect(page.locator("main")).not.toContainText("ไม่สามารถเข้าถึงหน้านี้");
    await page.screenshot({ path: resolve(output, name + ".png"), animations:"disabled", scale:"css" });
    console.log("Overview screenshot", name, id);
  }
  if (errors.length) throw new Error(errors.join("\n"));
} finally {
  await browser.close();
  await new Promise((resolve, reject) => server.httpServer.close(error => error ? reject(error) : resolve()));
}
