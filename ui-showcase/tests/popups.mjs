import { chromium, webkit, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { openFixture } from "./layout-fixtures.mjs";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:5173";
const phase = process.env.QA_PHASE || "after";
const out = `delivery/layout/${phase}`;
await mkdir(out, { recursive: true });
const cases = [
  ["recovery", "A01", "กู้คืนการเข้าถึงบัญชี"],
  ["profile", "A04", "แก้ไขข้อมูลส่วนตัว"],
  ["password", "A04", "เปลี่ยนรหัสผ่าน"],
  ["logout", "A04", "ออกจากระบบ"],
  ["cards", "W02", "จัดการบัตร"],
  ["nested-confirm", "W02", "จัดการบัตร", async p => p.getByRole("button", { name: /ยกเลิกผูกบัตร/ }).first().click()],
  ["queue-edit", "Q03", "แก้ไขรายละเอียดบริการ"],
  ["queue-cancel", "Q03", "ยกเลิกคิวนี้"],
  ["group-create", "G01", "สร้างกลุ่ม"],
  ["group-members", "G02", /สมาชิก · ดูรายละเอียดกลุ่ม/],
  ["expense-issue", "G05", "แจ้งปัญหารายจ่าย"],
  ...["สินค้า", "โปรโมชัน", "รายงานร้านค้า", "บัญชีรับเงิน", "พนักงานและสิทธิ์", "ตั้งค่าคิว"].map((label, i) => [`merchant-${i}`, "M01", label, null, f => { f.route += "?mode=manage"; }]),
  ["product-edit", "M01", "สินค้า", async p => p.getByRole("button", { name: "เพิ่มสินค้า", exact: true }).click(), f => { f.route += "?mode=manage"; }],
  ...["บัญชีผู้ใช้งาน", "สถานะร้านค้า", /ตรวจสอบธุรกรรมผิดปกติ/, /คิวกรณีพิเศษ/, "ประวัติการดูแลระบบ"].map((label, i) => [`admin-${i}`, "D01", label]),
  ["refund-approve", "M06", "อนุมัติ"],
  ["refund-reject", "M06", "ไม่อนุมัติ"],
  ["topup-confirm", "W02", "ตรวจสอบและเติมเงิน"],
  ["promotion", "T01", "โปรโมชัน", async p => p.locator("main > .row").click()],
  ["pos-review", "M02", "ตรวจสอบและสร้าง QR"],
  ["merchant-cancel", "M04", "ยกเลิกคิว · กรณีพิเศษ"],
  ["application-approve", "D03", "อนุมัติคำขอ"],
  ["application-reject", "D03", "ไม่อนุมัติ"],
  ["dispute-decision", "D05", "อนุมัติคืนเงิน"],
];
const results = [];
for (const [engine, type] of Object.entries({ chromium, webkit })) {
  if (process.env.QA_BROWSER && process.env.QA_BROWSER !== engine) continue;
  const browser = await type.launch();
  try {
    for (const width of (process.env.QA_WIDTHS?.split(",").map(Number) || [320, 390, 1440])) {
      const context = await browser.newContext({ viewport: { width, height: 844 }, isMobile: width < 600, hasTouch: width < 600 });
      const page = await context.newPage();
      page.setDefaultTimeout(8000);
      for (const [name, id, trigger, extra, customize] of cases) {
        if (process.env.QA_CASES && !process.env.QA_CASES.split(",").includes(name)) continue;
        const issues = [];
        try {
          await openFixture(page, base, id, customize);
          await page.getByRole("button", { name: trigger, exact: typeof trigger === "string" }).click();
          await extra?.(page);
          const dialog = page.locator("dialog[open]").last();
          await expect(dialog).toBeVisible();
          await page.screenshot({ path: `${out}/${engine}-${width}-popup-${name}.png` });
          const before = await page.locator(".app").evaluate(e => e.getBoundingClientRect().top);
          await page.mouse.move(2, 2);
          if (engine === "webkit" && width < 600) await page.evaluate(() => window.scrollBy(0, 450));
          else await page.mouse.wheel(0, 450);
          await page.waitForTimeout(150);
          const after = await page.locator(".app").evaluate(e => e.getBoundingClientRect().top);
          if (Math.abs(before - after) > 1) issues.push("background scrolls behind modal");
          const geometry = await dialog.evaluate(e => {
            e.scrollTop = e.scrollHeight;
            const r = e.getBoundingClientRect();
            const header = e.querySelector(".sheet-header").getBoundingClientRect();
            const close = e.querySelector(".sheet-header button").getBoundingClientRect();
            return { overflow: e.scrollWidth > e.clientWidth, headerVisible: header.top >= r.top - 1, closeWidth: close.width, withinViewport: r.top >= 0 && r.bottom <= innerHeight + 1 };
          });
          if (geometry.overflow) issues.push("dialog horizontal overflow");
          if (!geometry.headerVisible) issues.push("close header scrolls out of dialog");
          if (geometry.closeWidth < 47) issues.push("dialog close touch target shrinks");
          if (!geometry.withinViewport) issues.push("dialog exceeds viewport");
          await page.screenshot({ path: `${out}/${engine}-${width}-popup-${name}-bottom.png` });
          if (phase !== "before" && width === 390) {
            const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
            issues.push(...axe.violations.map(v => `axe: ${v.id} ${v.nodes.map(n => n.target).join()}`));
          }
          const count = await page.locator("dialog[open]").count();
          await page.keyboard.press("Escape");
          await expect(page.locator("dialog[open]")).toHaveCount(count - 1);
          if (name === "nested-confirm") {
            await expect(page.locator("dialog[open]")).toHaveCount(1);
            const top = await page.locator(".app").evaluate(e => e.getBoundingClientRect().top);
            await page.mouse.move(2, 2);
            if (engine === "webkit" && width < 600) await page.evaluate(() => window.scrollBy(0, 450));
            else await page.mouse.wheel(0, 450);
            await page.waitForTimeout(150);
            if (Math.abs(top - await page.locator(".app").evaluate(e => e.getBoundingClientRect().top)) > 1) issues.push("nested close unlocks parent background");
          }
        } catch (e) { issues.push(e.message); }
        results.push({ engine, width, name, issues });
        console.log(`${issues.length ? "FAIL" : "PASS"} ${engine} ${width} ${name}: ${issues.join("; ").slice(0,180)}`);
      }
      await context.close();
    }
  } finally { await browser.close(); }
}
await writeFile(`${out}/popup-results${process.env.QA_BROWSER ? "-" + process.env.QA_BROWSER : ""}.json`, JSON.stringify(results, null, 2));
if (phase !== "before") expect(results.filter(r => r.issues.length)).toEqual([]);
