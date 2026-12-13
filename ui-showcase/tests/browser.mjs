// Run against `npm run dev`; no screenshots or gallery are produced.
import assert from "node:assert/strict";
import { chromium, webkit, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { seed } from "../src/model.ts";
const base = process.env.QA_BASE_URL || "http://127.0.0.1:5173";
const engine = process.env.QA_BROWSER || "chromium";
assert.ok(["chromium", "webkit"].includes(engine), "QA_BROWSER must be chromium or webkit");
const browser = await ({ chromium, webkit })[engine].launch({
  headless: true,
  ...(engine === "chromium" && process.env.QA_CHROMIUM
    ? { executablePath: process.env.QA_CHROMIUM }
    : {}),
  ...(engine === "chromium" ? { args: ["--no-sandbox"] } : {}),
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
});
const page = await context.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const state = () =>
  page.evaluate(() =>
    JSON.parse(localStorage.getItem("siam-ewallet-showcase-v1")),
  );
const screen = (id) =>
  expect(page.locator("main")).toHaveAttribute("data-screen", id);
const click = (name) => page.getByRole("button", { name, exact: true }).click();
async function reset(s = seed(), route = "H01") {
  await page.goto(base, { waitUntil: "networkidle" });
  await page.evaluate(
    (s) => localStorage.setItem("siam-ewallet-showcase-v1", JSON.stringify(s)),
    s,
  );
  await page.goto(base + "/#/" + route);
  await page.reload();
  await screen(route.split("?")[0]);
}
async function login(id) {
  await page.goto(base + "/#/A04");
  await click("ออกจากระบบ");
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "ยืนยัน", exact: true })
    .click();
  await screen("A01");
  await page.getByLabel("เลือกบัญชีจำลอง", { exact: true }).selectOption(id);
  await click("เข้าสู่ระบบ");
  await expect(page.locator("main")).not.toHaveAttribute("data-screen", "A01");
}
async function test(name, fn) {
  if (
    process.env.QA_TEST_FILTER &&
    !new RegExp(process.env.QA_TEST_FILTER).test(name)
  )
    return;
  try {
    await fn();
    console.log("PASS", name);
  } catch (e) {
    console.error("FAIL", name, e.message);
    throw e;
  }
}
try {
  await test("wallet purchase → refund approval → confirmed credit across member and owner sessions", async () => {
    await reset();
    await click("สแกนจ่าย");
    await page.getByRole("button", { name: /Siam Café · QR ระบุยอดเงิน/ }).click();
    await screen("W04");
    await click("ยืนยันชำระ ฿65.00");
    await screen("W05");
    assert.equal((await state()).balances.a, 118500);
    await click("ดูรายละเอียดธุรกรรม");
    await click("ขอคืนเงินสำหรับรายการนี้");
    await screen("W09");
    await page.getByLabel(/จำนวนเงินที่ขอคืน/).fill("25");
    await page.locator('input[name="evidence"]').setInputFiles({ name: "receipt-demo.pdf", mimeType: "application/pdf", buffer: Buffer.from("demo only") });
    await expect(page.locator(".file-name")).toHaveText("receipt-demo.pdf");
    await click("ยืนยันส่งคำขอคืนเงิน");
    assert.equal((await state()).refunds[0].evidence, "receipt-demo.pdf");
    await screen("W07");
    const r = (await state()).refunds[0].id;
    await login("owner");
    await page.getByRole("button", { name: /คำขอคืนเงิน/ }).click();
    await page.getByRole("button", { name: new RegExp(r) }).click();
    await click("อนุมัติ");
    await page
      .getByLabel("เหตุผล / บันทึกการพิจารณา")
      .fill("ตรวจสอบยอดและเหตุผลแล้ว");
    await click("ยืนยันผลพิจารณา");
    assert.equal((await state()).balances.a, 118500);
    await page.getByText("ตรวจสอบผลคืนเงินจำลอง", { exact: true }).click();
    await click("จำลอง: คืนเงินสำเร็จ");
    assert.equal((await state()).balances.a, 121000);
    await login("a");
    await expect(page.locator(".balance")).toHaveText("฿1,210.00");
  });
  await test("unknown payment blocks retry and resolves original reference only", async () => {
    await reset();
    await click("สแกนจ่าย");
    await page.getByRole("button", { name: /Siam Café · QR ระบุยอดเงิน/ }).click();
    await page.getByText("กำหนดผลจำลองของรายการนี้", { exact: true }).click();
    await page.getByLabel("ผลจำลอง", { exact: true }).selectOption("pending");
    await click("ยืนยันชำระ ฿65.00");
    await screen("W05");
    const tx = (await state()).transactions[0].id;
    assert.equal((await state()).balances.a, 125000);
    await click("ตรวจสอบผลรายการเดิม");
    await click("จำลอง: ได้รับผลสำเร็จ");
    await expect(
      page.getByRole("heading", { name: "ชำระเงินสำเร็จ", exact: true }),
    ).toBeVisible();
    assert.equal((await state()).transactions[0].id, tx);
    assert.equal((await state()).balances.a, 118500);
  });
  await test("group repayment credits payer only and payer ledger links to expense", async () => {
    await reset();
    await click("กลุ่ม");
    await page.getByRole("button", { name: /กลุ่มทำรายงาน/ }).click();
    await page.getByRole("button", { name: /ค่าเอกสารและเครื่องดื่ม/ }).click();
    await click("ชำระคืนส่วนของฉัน ฿120.00");
    await screen("G06");
    await click("ยืนยันชำระคืน ฿120.00");
    await screen("W05");
    const s = await state();
    assert.equal(s.balances.a, 125000);
    assert.equal(s.balances.b, 92000);
    await login("b");
    await page.getByRole("button", { name: /รับชำระคืนค่าใช้จ่ายกลุ่ม/ }).click();
    await screen("G05");
  });
  await test("create expense → per-item split → exact total → confirmed detail", async () => {
    await reset();
    await click("กลุ่ม");
    await page.getByRole("button", { name: /กลุ่มทำรายงาน/ }).click();
    await click("เพิ่มรายจ่าย");
    await screen("G03");
    await page.getByLabel("ชื่อรายจ่าย", { exact: true }).fill("รายจ่ายทดสอบ");
    await page.getByLabel("ราคา / หน่วย (บาท)").fill("100");
    await click("ถัดไป · แบ่งค่าใช้จ่าย");
    await screen("G04");
    await click("แบ่งตามรายการ");
    await page.getByLabel("สมาชิก ค", { exact: true }).uncheck();
    await click("ยืนยันแบ่งค่าใช้จ่าย");
    await screen("G05");
    const e = (await state()).expenses[0];
    assert.equal(e.payer, "a");
    assert.deepEqual(
      e.shares.map((s) => s.amount),
      [5000, 5000],
    );
    assert.equal(e.status, "confirmed");
  });
  await test("queue cancellation, new ticket, FIFO capacity, called member notification", async () => {
    await reset();
    await click("คิว");
    await page.getByRole("button", { name: /คิว 012 · Siam Café/ }).click();
    await click("ยกเลิกคิวนี้");
    await page
      .getByRole("dialog")
      .getByRole("button", { name: "ยืนยัน", exact: true })
      .click();
    await click("รับคิวใหม่");
    await page.getByLabel("รายละเอียดบริการที่ต้องการ (ไม่บังคับ)").fill("รับเครื่องดื่ม");
    await click("ยืนยันรับคิว");
    await screen("Q03");
    assert.equal((await state()).tickets.at(-1).number, 13);
    await login("owner");
    await page.getByRole("button", { name: /จัดการคิววันนี้/ }).click();
    await click("เรียกคิวถัดไป · 011");
    await expect(
      page.getByRole("button", { name: "เรียกคิวถัดไป · 013", exact: true }),
    ).toBeDisabled();
    await click("บริการเสร็จแล้ว");
    await click("เรียกคิวถัดไป · 013");
    await login("a");
    await click("คิว");
    await page.getByRole("button", { name: /คิว 013 · Siam Café/ }).click();
    await expect(page.getByText(/ถึงคิวของคุณแล้ว/)).toBeVisible();
  });
  await test("POS reviewed snapshot creates a payable dynamic QR; staff refund access denied", async () => {
    const s = seed();
    s.user = "owner";
    await reset(s, "M01");
    await page
      .locator("main")
      .getByRole("button", { name: "ขายสินค้า", exact: true })
      .click();
    await page
      .getByRole("button", { name: "เพิ่ม ชาไทยเย็น", exact: true })
      .click();
    await page.getByLabel("ส่วนลดที่ร้านระบุ (บาท)").fill("10");
    await click("ตรวจสอบและสร้าง QR");
    await click("ยืนยัน · สร้าง QR ฿100.00");
    await screen("M03");
    assert.equal((await state()).sales[0].amount, 10000);
    await login("staff");
    await page.goto(base + "/#/M06");
    await expect(
      page.getByRole("heading", { name: "ไม่สามารถเข้าถึงหน้านี้" }),
    ).toBeVisible();
  });
  await test("simplified navigation: home, stores, legacy routes and group return", async () => {
    await reset();
    await expect(page.getByRole("navigation", { name: "เมนูสมาชิก" }).getByRole("button", { name: "กระเป๋าเงิน" })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "บัตรที่ผูกไว้", exact: false })).toBeVisible();
    await click("ร้านค้า");
    await screen("T01");
    await expect(page.getByRole("button", { name: "ข่าวสาร", exact: true })).toHaveCount(0);
    await expect(page.getByRole("button", { name: /Siam Café/ })).toBeVisible();
    await click("กลุ่ม");
    await click("สร้างกลุ่ม");
    await page.getByLabel("ชื่อกลุ่ม", { exact: true }).fill("กลุ่มทดสอบ UX");
    await page.getByRole("dialog").getByRole("button", { name: "สร้างกลุ่ม", exact: true }).click();
    await screen("G02");
    await expect(page.getByRole("heading", { name: "กลุ่มทดสอบ UX" })).toBeVisible();
    await click("หน้าหลัก");
    await screen("H01");
    await page.goto(base + "/#/W01");
    await screen("H01");
    await page.goto(base + "/#/T02");
    await screen("T01");
    await page.goto(base + "/#/N02");
    await screen("A04");
  });
  await test("merchant application approval grants only own store workspace", async () => {
    const s = seed();
    s.user = "admin";
    await reset(s, "D01");
    await page.getByRole("button", { name: /พิจารณาคำขอร้านค้า/ }).click();
    await page.getByRole("button", { name: /ร้านขนมวันใหม่/ }).click();
    await click("อนุมัติคำขอ");
    await page
      .getByLabel("เหตุผล / บันทึกการพิจารณา")
      .fill("ผ่านการตรวจสอบข้อมูลจำลอง");
    await click("ยืนยันผลพิจารณา");
    assert.equal(
      (await state()).users.find((u) => u.id === "applicant").role,
      "owner",
    );
    await login("applicant");
    await expect(
      page.getByRole("heading", { name: "ร้านขนมวันใหม่" }),
    ).toBeVisible();
    await expect(page.getByText("TXN-20261203-002")).toHaveCount(0);
  });
  await test("registration → email and member verification → own zero wallet", async () => {
    await reset(seed(), "A01");
    await click("สมัครสมาชิก");
    await page.getByLabel("ชื่อ–นามสกุล (จำลอง)").fill("สมาชิก ง");
    await page.getByLabel("รหัสนักศึกษา / บุคลากร (จำลอง)").fill("66000104");
    await page.getByLabel("อีเมลมหาวิทยาลัย", { exact: true }).fill("d@siam.demo");
    await click("สมัครและดำเนินการต่อ");
    await screen("A03");
    await click("ยืนยันอีเมลจำลอง");
    await click("ส่งตรวจสอบข้อมูลจำลอง");
    await click("จำลอง: ยืนยันสมาชิกสำเร็จ");
    await screen("H01");
    await expect(page.locator(".balance")).toHaveText("฿0.00");
  });
  await test("active group members only in new expense allocations", async () => {
    const s = seed();
    s.users.find((u) => u.id === "c").status = "suspended";
    s.expenses[0].payer = "a";
    s.expenses[0].status = "draft";
    await reset(s, "G04?id=exp1");
    await expect(page.getByLabel("สมาชิก ค", { exact: true })).toHaveCount(0);
    await click("แบ่งตามรายการ");
    await expect(page.getByLabel("สมาชิก ค", { exact: true })).toHaveCount(0);
    await click("ยืนยันแบ่งค่าใช้จ่าย");
    const e = (await state()).expenses[0];
    assert.ok(e.shares.every((sh) => sh.user !== "c"));
    assert.equal(
      e.shares.reduce((n, sh) => n + sh.amount, 0),
      36000,
    );
  });
  await test("V5 home, payment result and executive presentation safeguards", async () => {
    await reset();
    const home = page.locator("main");
    await expect(home.locator(".balance-card")).toHaveCSS("background-color", "rgb(26, 43, 76)");
    const bell = page.getByRole("button", { name: "การแจ้งเตือน" });
    const profile = page.getByRole("button", { name: "บัญชีของฉัน" });
    const a = await bell.boundingBox();
    const b = await profile.boundingBox();
    assert.ok(a && b && Math.abs(a.y - b.y) < 1 && a.width >= 48 && b.width >= 48);
    await click("ซ่อนยอดเงิน");
    await expect(home.locator(".balance")).toHaveText("••••••");
    await click("แสดงยอดเงิน");
    await click("สแกนจ่าย");
    await page.getByRole("button", { name: /Siam Café · QR ระบุยอดเงิน/ }).click();
    await screen("W04");
    await expect(profile).toHaveCount(0);
    await click("ยืนยันชำระ ฿65.00");
    await screen("W05");
    await expect(page.getByRole("button", { name: "ย้อนกลับ", exact: true })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "กลับหน้าหลัก", exact: true })).toHaveClass(/primary/);
    assert.equal((await state()).balances.a, 118500);
    await click("กลับหน้าหลัก");
    await screen("H01");
    const s = seed();
    s.user = "executive";
    await reset(s, "E01");
    await expect(page.getByText(/ปกปิดตัวชี้วัดที่เกี่ยวกับบุคคลเมื่อมีน้อยกว่า 5 คน/)).toBeVisible();
    assert.equal(await page.locator(".metric-unavailable").count(), 7);
  });
  await test("V5 fixed navigation does not cover the last action when scrolled", async () => {
    await reset(seed(), "T03");
    const action = page.getByRole("button", { name: "รับคิว / ดูคิวของฉัน", exact: true });
    await action.scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const nav = await page.getByRole("navigation", { name: "เมนูสมาชิก" }).boundingBox();
    const target = await action.boundingBox();
    assert.ok(nav && target && target.y + target.height <= nav.y + 1);
  });
  await test("V5.1 exception worklist limits records and requires a lookup reason", async () => {
    const s = seed();
    s.user = "admin";
    const normal = s.transactions.find(t => t.status === "completed");
    assert.ok(normal);
    s.transactions.push(...Array.from({ length: 25 }, (_, i) => ({ ...normal, id: "QA-EX-" + i, status: "pending" })));
    const balances = structuredClone(s.balances);
    await reset(s, "D01");
    await page.getByRole("button", { name: /ตรวจสอบธุรกรรมผิดปกติ/ }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.locator(".list .row")).toHaveCount(10);
    await expect(dialog.getByText(normal.id, { exact: true })).toHaveCount(0);
    await expect(dialog.getByText("QA-EX-24", { exact: true })).toHaveCount(0);
    await click("ถัดไป");
    await expect(dialog.locator(".list .row")).toHaveCount(10);
    await click("ถัดไป");
    assert.ok(await dialog.locator(".list .row").count() <= 10);
    await expect(dialog.getByText("QA-EX-24", { exact: true })).toBeVisible();
    await dialog.getByLabel("หมายเลขอ้างอิง", { exact: true }).fill(normal.id);
    await click("ตรวจสอบรายการ");
    await expect(dialog.getByText(normal.id, { exact: true })).toHaveCount(0);
    await dialog.getByLabel("เหตุผลการตรวจสอบ", { exact: true }).fill("ตรวจสอบรายการอ้างอิงจากคำร้อง");
    await click("ตรวจสอบรายการ");
    await expect(dialog.getByText(normal.id, { exact: true })).toBeVisible();
    assert.ok((await state()).audit.some(a => a.includes(normal.id) && a.includes("ตรวจสอบรายการอ้างอิงจากคำร้อง")));
    assert.deepEqual((await state()).balances, balances);
    await reset(s, "D01");
    await click("บัญชีผู้ใช้งาน");
    await expect(dialog.locator(".list .row")).toHaveCount(0);
    await dialog.getByLabel("ค้นหาบัญชีด้วยชื่อ รหัส หรืออีเมล").fill("a@siam.demo");
    await expect(dialog.locator(".list .row")).toHaveCount(1);
    await expect(dialog.getByText("a@siam.demo", { exact: true })).toHaveCount(0);
    await reset(s, "D01");
    await page.getByRole("button", { name: /คิวกรณีพิเศษ/ }).click();
    await expect(dialog.getByText("ไม่มีคิวที่ต้องช่วยเหลือ", { exact: true })).toBeVisible();
    s.merchantActive = false;
    s.users.filter(u => ["owner", "staff"].includes(u.role)).forEach(u => u.status = "suspended");
    await reset(s, "D01");
    await page.getByRole("button", { name: /คิวกรณีพิเศษ/ }).click();
    assert.ok(await dialog.locator(".list .row").count() > 0);
    await reset(seed(), "D01");
    await expect(page.getByText("ไม่สามารถเข้าถึงหน้านี้", { exact: true })).toBeVisible();
  });
  await test("V5.1 Thai QR labels and retired news demo account", async () => {
    const s = seed();
    assert.ok(!s.users.some(u => u.role === "news"));
    await reset(s, "A01");
    await expect(page.getByRole("option", { name: /ทีมข่าว/ })).toHaveCount(0);
    await expect(page.getByRole("option", { name: /ผู้สมัครเปิดร้านค้า/ })).toHaveCount(1);
    s.user = "owner";
    await reset(s, "M03?mode=static");
    await expect(page.getByRole("button", { name: "จากรายการขาย", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "ลูกค้ากรอกยอด", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByText(/QR ให้ผู้จ่ายกรอกยอด · ร้านแสดง QR/)).toBeVisible();
  });
  await test("all 34 active primary routes: mobile layout, fonts, touch targets and WCAG automated checks", async () => {
    const ids = [
      "H01",
      "W04",
      "T01",
      "Q03",
      "G02",
      "A01",
      "A02",
      "A03",
      "A04",
      "A05",
      "A06",
      "W02",
      "W03",
      "W05",
      "W06",
      "W07",
      "W09",
      "T03",
      "Q01",
      "Q02",
      "G01",
      "G03",
      "G04",
      "G05",
      "G06",
      "M01",
      "M02",
      "M03",
      "M04",
      "M06",
      "D01",
      "D03",
      "D05",
      "E01",
    ];
    for (const id of ids.filter(
      (id) =>
        !process.env.QA_SCREEN_IDS ||
        process.env.QA_SCREEN_IDS.split(",").includes(id),
    )) {
      const s = seed();
      s.user = id.startsWith("M")
        ? "owner"
        : id.startsWith("D")
          ? "admin"
          : id === "E01"
            ? "executive"
            : "a";
      let route = id;
      if (id === "A03") {
        s.users[0].verified = false;
        s.users[0].emailVerified = false;
      }
      if (id === "G04") {
        s.expenses[0].payer = "a";
        s.expenses[0].status = "draft";
        route += "?id=exp1";
      }
      if (id === "Q02") s.tickets = s.tickets.filter((t) => t.user !== "a");
      if (id === "M06" || id === "D05") {
        s.refunds = [
          {
            id: "REF-QA",
            tx: s.transactions[0].id,
            user: "a",
            amount: 2500,
            reason: "ตรวจสอบ",
            itemQty: 0,
            status: id === "D05" ? "exception" : "pending",
            note: "",
            dispute: id === "D05",
          },
        ];
        route += "?id=REF-QA";
      }
      if (id === "D03") route += "?id=APP-01";
      await reset(s, route);
      await page.evaluate(() => document.fonts.ready);
      for (const width of process.env.QA_SKIP_LAYOUT
        ? []
        : [320, 390, 768, 1440]) {
        await page.setViewportSize({ width, height: 844 });
        const layout = await page.evaluate(() => ({
          overflow: document.documentElement.scrollWidth > innerWidth,
          denied: document
            .querySelector("main")
            .innerText.includes("ไม่สามารถเข้าถึงหน้านี้"),
          small: [...document.querySelectorAll("button")]
            .filter((e) => {
              const r = e.getBoundingClientRect();
              return r.height > 0 && (r.height < 47 || r.width < 47);
            })
            .map((e) => e.innerText),
          font: document.fonts.check('400 16px "IBM Plex Sans Thai"'),
        }));
        assert.deepEqual(
          layout,
          { overflow: false, denied: false, small: [], font: true },
          id + " @ " + width,
        );
      }
      await page.setViewportSize({ width: 390, height: 844 });
      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      assert.deepEqual(
        axe.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
        [],
        id + " accessibility",
      );
      console.log("PASS accessibility", id);
    }
  });
  assert.deepEqual(errors, []);
  console.log("Selected browser checks passed without runtime errors.");
} finally {
  await browser.close();
}
