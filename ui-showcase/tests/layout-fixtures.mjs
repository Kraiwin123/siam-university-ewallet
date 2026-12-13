import { seed } from "../src/model.ts";

export const screenIds = ["H01", "W04", "T01", "Q03", "G02", "A01", "A02", "A03", "A04", "A05", "A06", "W02", "W03", "W05", "W06", "W07", "W09", "T03", "Q01", "Q02", "G01", "G03", "G04", "G05", "G06", "M01", "M02", "M03", "M04", "M06", "D01", "D03", "D05", "E01"];

export function fixture(id) {
  const s = seed();
  s.user = id.startsWith("M") ? "owner" : id.startsWith("D") ? "admin" : id === "E01" ? "executive" : "a";
  let route = id;
  if (id === "A03") Object.assign(s.users[0], { verified: false, emailVerified: false });
  if (id === "G04") {
    Object.assign(s.expenses[0], { payer: "a", status: "draft" });
    route += "?id=exp1";
  }
  if (id === "Q02") s.tickets = s.tickets.filter(t => t.user !== "a");
  if (["M06", "D05"].includes(id)) {
    s.refunds = [{ id: "REF-QA", tx: s.transactions[0].id, user: "a", amount: 2500, reason: "ตรวจสอบ", itemQty: 0, status: id === "D05" ? "exception" : "pending", note: "", dispute: id === "D05" }];
    route += "?id=REF-QA";
  }
  if (id === "D03") route += "?id=APP-01";
  return { state: s, route };
}

export async function openFixture(page, base, id, customize) {
  const f = fixture(id);
  customize?.(f);
  // Let the previous app's initial persistence effect finish before replacing fixtures.
  await page.goto(base, { waitUntil: "networkidle" });
  await page.evaluate(s => localStorage.setItem("siam-ewallet-showcase-v1", JSON.stringify(s)), f.state);
  await page.goto(base + "/#/" + f.route);
  await page.reload();
  await page.locator(`main[data-screen="${id}"]`).waitFor();
  await page.evaluate(() => document.fonts.ready);
}
