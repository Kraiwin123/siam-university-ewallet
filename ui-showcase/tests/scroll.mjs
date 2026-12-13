import { chromium, webkit, expect } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { openFixture } from "./layout-fixtures.mjs";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:5173";
const phase = process.env.QA_PHASE || "after";
const out = `delivery/layout/${phase}`;
await mkdir(out, { recursive: true });
const results = [];
for (const [engine, type] of Object.entries({ chromium, webkit })) {
  const browser = await type.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const check = async (name, fn) => {
    try { await fn(); results.push({ engine, name, passed: true }); }
    catch (e) { results.push({ engine, name, passed: false, error: e.message }); }
    console.log(`${results.at(-1).passed ? "PASS" : "FAIL"} ${engine}: ${name}`);
  };
  try {
    await check("route changes and history reset scroll after content commits", async () => {
      await openFixture(page, base, "H01");
      await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
      await page.getByRole("navigation").getByRole("button", { name: "ร้านค้า", exact: true }).click();
      await expect(page.locator("main")).toHaveAttribute("data-screen", "T01");
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      await expect(page.locator("#page-title")).toBeFocused();
      await page.goBack();
      await expect(page.locator("main")).toHaveAttribute("data-screen", "H01");
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    });
    await check("scrollIntoView keeps form controls below sticky header", async () => {
      await openFixture(page, base, "W02");
      await page.setViewportSize({ width: 390, height: 430 });
      const input = page.locator(".money-input");
      await input.evaluate(e => e.scrollIntoView({ block: "start" }));
      await page.screenshot({ path: `${out}/${engine}-scroll-control.png` });
      const a = await input.boundingBox(), b = await page.locator(".topbar").boundingBox();
      expect(a.y).toBeGreaterThanOrEqual(b.y + b.height);
    });
    await check("header and bottom reservation grow with enlarged text", async () => {
      await page.setViewportSize({ width: 320, height: 844 });
      await openFixture(page, base, "G05");
      await page.addStyleTag({ content: ".topbar h1 {font-size:36px;line-height:1.5} .nav button {font-size:24px;line-height:1.5}" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(100);
      await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
      await page.screenshot({ path: `${out}/${engine}-large-text.png` });
      const box = await page.evaluate(() => {
        const h = document.querySelector(".topbar").getBoundingClientRect();
        const t = document.querySelector(".topbar h1").getBoundingClientRect();
        const n = document.querySelector(".nav").getBoundingClientRect();
        const f = document.querySelector(".action-footer").getBoundingClientRect();
        return { titleFits: t.top >= h.top && t.bottom <= h.bottom, footerFits: f.bottom <= n.top - 8 };
      });
      expect(box).toEqual({ titleFits: true, footerFits: true });
    });
    await check("simulated notch and home indicator insets reach shell and footer", async () => {
      await page.setViewportSize({ width: 390, height: 844 });
      await openFixture(page, base, "H01");
      await page.addStyleTag({ content: ":root {--safe-top:47px;--safe-bottom:34px;--safe-left:0px;--safe-right:0px}" });
      await page.waitForTimeout(100);
      const header = await page.locator(".topbar").boundingBox();
      expect(header.height).toBeGreaterThanOrEqual(103);
      const nav = await page.locator(".nav").boundingBox();
      expect(nav.height).toBeGreaterThanOrEqual(98);
      await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
      await page.screenshot({ path: `${out}/${engine}-safe-area.png` });
      const last = await page.locator("main > section").last().boundingBox();
      expect(last.y + last.height).toBeLessThanOrEqual(nav.y - 8);
    });
    await check("landscape safe insets and short popup remain usable", async () => {
      await page.setViewportSize({ width: 844, height: 390 });
      await openFixture(page, base, "W02");
      await page.addStyleTag({ content: ":root {--safe-top:0px;--safe-bottom:21px;--safe-left:44px;--safe-right:44px}" });
      await page.getByRole("button", { name: "จัดการบัตร", exact: true }).click();
      const dialog = page.locator("dialog[open]");
      await dialog.evaluate(e => e.scrollTop = e.scrollHeight);
      await page.screenshot({ path: `${out}/${engine}-landscape-popup.png` });
      const d = await dialog.boundingBox(), h = await dialog.locator(".sheet-header").boundingBox();
      expect(d.x).toBeGreaterThanOrEqual(44);
      expect(d.x + d.width).toBeLessThanOrEqual(800);
      expect(h.y).toBeGreaterThanOrEqual(d.y);
      expect(d.y + d.height).toBeLessThanOrEqual(390);
    });
    await check("long radio labels wrap inside their card", async () => {
      await page.setViewportSize({ width: 320, height: 844 });
      await openFixture(page, base, "W02", f => { f.state.cards[0].bank = "ธนาคารจำลองสำหรับตรวจข้อความยาว" + "LongBankReference".repeat(8); });
      await page.screenshot({ path: `${out}/${engine}-long-label.png`, fullPage: true });
      expect(await page.locator(".radio-row").evaluateAll(rows => rows.every(e => e.scrollWidth <= e.clientWidth))).toBe(true);
    });
    await check("closing popup restores scroll and trigger focus", async () => {
      await page.setViewportSize({ width: 390, height: 430 });
      await openFixture(page, base, "W02");
      const trigger = page.getByRole("button", { name: "จัดการบัตร", exact: true });
      await trigger.scrollIntoViewIfNeeded();
      await trigger.focus();
      const y = await page.evaluate(() => scrollY);
      await trigger.click();
      await page.getByRole("button", { name: "ปิด", exact: true }).click();
      await expect(trigger).toBeFocused();
      expect(Math.abs(await page.evaluate(() => scrollY) - y)).toBeLessThanOrEqual(1);
    });
    await check("navigation from a popup releases the lock without restoring the old route scroll", async () => {
      await openFixture(page, base, "T01");
      await page.getByRole("button", { name: "โปรโมชัน", exact: true }).click();
      await page.locator("main > .row").click();
      await page.getByRole("button", { name: "ดูข้อมูลร้านค้า", exact: true }).click();
      await expect(page.locator("main")).toHaveAttribute("data-screen", "T03");
      await expect(page.locator("dialog[open]")).toHaveCount(0);
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      expect(await page.locator("body").getAttribute("data-scroll-locked")).toBeNull();
    });
  } finally { await browser.close(); }
}
await writeFile(`${out}/scroll-results.json`, JSON.stringify(results, null, 2));
if (phase !== "before") expect(results.filter(r => !r.passed)).toEqual([]);
