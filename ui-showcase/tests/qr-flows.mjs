import assert from "node:assert/strict";
import { chromium, webkit, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { openFixture } from "./layout-fixtures.mjs";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:5175";
const phase = process.env.QA_PHASE || "after";
const before = phase === "before";
const out = `delivery/qr-review/${phase}`;
await mkdir(out, { recursive: true });
const results = [];
for (const [engine, type] of Object.entries({ chromium, webkit })) {
  const browser = await type.launch();
  try {
    for (const width of [320, 390, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 844 }, isMobile: width < 600, hasTouch: width < 600 });
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", e => errors.push(e.message));
      const click = name => page.getByRole("button", { name, exact: true }).click();
      const state = () => page.evaluate(() => JSON.parse(localStorage.getItem("siam-ewallet-showcase-v1")));
      const shot = async name => {
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: `${out}/${engine}-${width}-${name}.png`, fullPage: true });
        if (!before) {
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, name + " overflow");
          if (width === 390) {
            const a = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
            assert.deepEqual(a.violations.map(v => v.id), [], name + " accessibility");
          }
        }
      };

      await openFixture(page, base, "M03");
      await shot("merchant-start");
      if (!before) {
        await expect(page.locator(".mock-qr")).toHaveCount(0);
        await click("เลือกเมนูและคำนวณยอด");
        await expect(page.locator("main")).toHaveAttribute("data-screen", "M02");
        await page.getByLabel("ส่วนลดที่ร้านระบุ (บาท)").fill("5");
        await click("ตรวจสอบและสร้าง QR");
        const confirm = page.getByRole("dialog");
        await confirm.getByRole("button", { name: /^ยืนยัน · สร้าง QR/ }).click();
        await expect(page.locator("main")).toHaveAttribute("data-screen", "M03");
        const sale = (await state()).sales[0];
        assert.equal(sale.amount, sale.items.reduce((n, i) => n + i.quantity * i.price, 0) - 500);
        await expect(page.getByText("รายการขายที่ใช้สร้าง QR", { exact: true })).toBeVisible();
        await expect(page.locator(".mock-qr")).toHaveCount(1);
        await shot("merchant-sale");
      }
      await openFixture(page, base, "M03", f => { f.route += "?mode=static"; });
      if (!before) {
        await expect(page.getByRole("button", { name: "ลูกค้ากรอกยอด", exact: true })).toHaveAttribute("aria-pressed", "true");
        await expect(page.getByText("ลูกค้ากรอกยอดหลังสแกน", { exact: true })).toBeVisible();
        await expect(page.locator("main input")).toHaveCount(0);
        await expect(page.locator(".mock-qr")).toHaveCount(1);
      }
      await shot("merchant-static");
      if (!before) {
        await click("จากรายการขาย");
        await expect(page.locator(".mock-qr")).toHaveCount(0);
        // Customer owns the amount field for Static QR, but cannot edit Dynamic QR.
        await openFixture(page, base, "W04", f => { f.route += "?mode=static"; });
        await page.getByLabel("จำนวนเงินที่ต้องชำระ (บาท)").fill("80");
        await expect(page.getByRole("button", { name: "ยืนยันชำระ ฿80.00", exact: true })).toBeEnabled();
        await openFixture(page, base, "W04", f => { f.route += "?id=POS-102&mode=dynamic"; });
        await expect(page.getByLabel("จำนวนเงินที่ต้องชำระ (บาท)")).toHaveCount(0);
      }

      await openFixture(page, base, "W02");
      const initial = await state();
      await page.getByRole("radio", { name: /QR ชำระเงิน/ }).check();
      await page.getByLabel("จำนวนเงิน (บาท)", { exact: true }).fill("300");
      await click("ตรวจสอบและเติมเงิน");
      await page.getByRole("dialog").getByRole("button", { name: "ยืนยัน", exact: true }).click();
      await expect(page.locator("main")).toHaveAttribute("data-screen", "W05");
      await shot("topup-qr");
      if (!before) {
        let s = await state();
        const tx = s.transactions[0];
        assert.equal(tx.status, "pending");
        assert.equal(tx.amount, 30000);
        assert.equal(s.balances.a, initial.balances.a);
        assert.equal(s.ledger.length, initial.ledger.length);
        await expect(page.locator(".mock-qr")).toHaveCount(1);
        await page.reload({ waitUntil: "networkidle" });
        await expect(page.locator(".mock-qr")).toHaveCount(1);
        await click("กลับหน้าหลัก");
        await click("เติมเงิน");
        await expect(page.getByRole("button", { name: "ตรวจสอบและเติมเงิน", exact: true })).toBeDisabled();
        await click("ตรวจสอบรายการเดิม");
        assert.equal((await state()).transactions[0].id, tx.id);
        await click("ตรวจสอบผลรายการเดิม");
        await click("ยังไม่ทราบผล · รอต่อ");
        assert.equal((await state()).balances.a, initial.balances.a);
        await click("ตรวจสอบผลรายการเดิม");
        await click("จำลอง: ได้รับผลสำเร็จ");
        await expect(page.getByRole("heading", { name: "เติมเงินสำเร็จ", exact: true })).toBeVisible();
        await expect(page.locator(".mock-qr")).toHaveCount(0);
        await page.reload({ waitUntil: "networkidle" });
        s = await state();
        assert.equal(s.transactions.filter(t => t.id === tx.id).length, 1);
        assert.equal(s.balances.a, initial.balances.a + 30000);
        assert.equal(s.ledger.length, initial.ledger.length + 1);
        await shot("topup-success");

        await openFixture(page, base, "W02");
        await page.getByRole("radio", { name: /QR ชำระเงิน/ }).check();
        await click("ตรวจสอบและเติมเงิน");
        await page.getByRole("dialog").getByRole("button", { name: "กลับ", exact: true }).click();
        assert.equal((await state()).transactions.length, initial.transactions.length);
        await click("ตรวจสอบและเติมเงิน");
        await page.getByRole("dialog").getByRole("button", { name: "ยืนยัน", exact: true }).click();
        await click("ตรวจสอบผลรายการเดิม");
        await click("จำลอง: ยืนยันล้มเหลว ไม่มีการหักเงิน");
        await expect(page.getByRole("heading", { name: "เติมเงินไม่สำเร็จ", exact: true })).toBeVisible();
        assert.equal((await state()).balances.a, initial.balances.a);
        await expect(page.locator(".mock-qr")).toHaveCount(0);

        for (const method of [/บัตรที่ผูกไว้/, /โอนผ่านบัญชีธนาคาร/]) {
          await openFixture(page, base, "W02");
          await page.getByRole("radio", { name: method }).check();
          await click("ตรวจสอบและเติมเงิน");
          await page.getByRole("dialog").getByRole("button", { name: "ยืนยัน", exact: true }).click();
          await expect(page.getByRole("heading", { name: "เติมเงินสำเร็จ", exact: true })).toBeVisible();
          assert.equal((await state()).balances.a, initial.balances.a + 50000);
          await expect(page.locator(".mock-qr")).toHaveCount(0);
        }
      }
      assert.deepEqual(errors, []);
      results.push({ engine, width, phase, passed: !before, screenshotsOnly: before });
      console.log(before ? "CAPTURE" : "PASS", engine, width);
      await context.close();
    }
  } finally { await browser.close(); }
}
await writeFile(`${out}/results.json`, JSON.stringify(results, null, 2));
