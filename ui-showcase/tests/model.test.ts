import { test } from "node:test";
import assert from "node:assert/strict";
import {
  seed,
  cents,
  allocate,
  perform,
  resolveTransaction,
  groupTotals,
  refundRemaining,
  settleRefund,
  approveRefund,
  refundItemQuote,
  type Outcome,
} from "../src/model.ts";
const purchase = (status: Outcome = "completed") => ({
  user: "a",
  kind: "payment" as const,
  merchant: "Siam Café",
  source: "Siam Wallet",
  amount: 6500,
  status,
  sale: "POS-102",
});
const repay = (status: Outcome = "completed") => ({
  user: "a",
  kind: "repayment" as const,
  source: "บัตรจำลอง •••• 1234",
  amount: 12000,
  status,
  expense: "exp1",
  recipient: "b",
});
test("decimal amounts accept cents and reject invalid, zero and exponent input", () => {
  assert.equal(cents("65.25"), 6525);
  for (const x of ["0", "-1", "1.001", "1e2", "NaN", ""])
    assert.throws(() => cents(x));
});
test("equal and per-item shares conserve every cent deterministically", () => {
  const items = [
    {
      id: "i",
      name: "เอกสาร",
      quantity: 1,
      price: 10000,
      participants: ["c", "b", "a"],
    },
  ];
  assert.deepEqual(
    allocate(items, ["c", "b", "a"], "equal", "b").map((s) => s.amount),
    [3334, 3333, 3333],
  );
  const shares = allocate(
    [
      ...items,
      {
        id: "j",
        name: "ชา",
        quantity: 2,
        price: 1251,
        participants: ["a", "b"],
      },
    ],
    [],
    "items",
    "b",
  );
  assert.equal(
    shares.reduce((n, s) => n + s.amount, 0),
    12502,
  );
  assert.throws(() => allocate(items, [], "equal", "b"));
});
test("completed payment debits once and consumes dynamic QR", () => {
  const s = seed();
  const id = perform(s, purchase());
  assert.equal(s.balances.a, 118500);
  assert.equal(s.transactions.find((t) => t.id === id)?.after, 118500);
  assert.equal(s.sales[0].qr, "consumed");
  assert.throws(() => perform(s, purchase()));
  assert.throws(() => resolveTransaction(s, id, "completed"));
  assert.equal(s.balances.a, 118500);
});
test("pending creates no ledger movement, blocks duplicate, resolves same reference", () => {
  const s = seed();
  const ledger = s.ledger.length;
  const id = perform(s, purchase("pending"));
  assert.equal(s.balances.a, 125000);
  assert.equal(s.ledger.length, ledger);
  assert.throws(() => perform(s, purchase()));
  resolveTransaction(s, id, "completed");
  assert.equal(s.balances.a, 118500);
  assert.equal(s.transactions.filter((t) => t.sale === "POS-102").length, 1);
});
test("paid and reversal states keep debit, settlement and wallet credit distinct", () => {
  const s = seed();
  const id = perform(s, purchase("paid"));
  assert.equal(s.balances.a, 118500);
  assert.throws(() => resolveTransaction(s, id, "failed"));
  resolveTransaction(s, id, "reversed");
  assert.equal(s.balances.a, 125000);
  assert.equal(s.sales[0].qr, "consumed");
  assert.throws(() => resolveTransaction(s, id, "reversed"));
  const f = seed();
  perform(f, purchase("failed"));
  assert.equal(f.balances.a, 125000);
  assert.equal(f.sales[0].qr, "active");
});
test("insufficient and suspended wallets cannot start payment", () => {
  const s = seed();
  s.balances.a = 10;
  assert.throws(() => perform(s, purchase()));
  s.balances.a = 125000;
  s.users[0].status = "suspended";
  assert.throws(() => perform(s, purchase()));
});
test("repayment credits payer and never debits debtor wallet", () => {
  const s = seed();
  perform(s, repay());
  assert.equal(s.balances.a, 125000);
  assert.equal(s.balances.b, 92000);
  assert.equal(groupTotals(s, "a").due, 0);
  assert.equal(s.expenses[0].attempted, true);
  assert.throws(() => perform(s, repay()));
});
test("failed first repayment locks expense; dispute blocks new but pending can settle", () => {
  const s = seed();
  perform(s, repay("failed"));
  assert.equal(s.expenses[0].status, "locked");
  assert.equal(s.balances.b, 80000);
  const id = perform(s, repay("pending"));
  s.expenses[0].dispute = true;
  assert.throws(() => perform(s, { ...repay(), user: "c" }));
  resolveTransaction(s, id, "completed");
  assert.equal(s.balances.b, 92000);
  assert.equal(s.expenses[0].dispute, true);
});
test("pending topup has no credit and cannot be duplicated", () => {
  const s = seed();
  const input = {
    user: "a",
    kind: "topup" as const,
    source: "บัตรจำลอง",
    amount: 50000,
    status: "pending" as const,
  };
  const id = perform(s, input);
  assert.equal(s.balances.a, 125000);
  assert.throws(() => perform(s, input));
  resolveTransaction(s, id, "completed");
  assert.equal(s.balances.a, 175000);
});
test("refund approval reserves, confirmed success credits once, original stays unchanged", () => {
  const s = seed();
  const tx = s.transactions[0];
  s.refunds.push({
    id: "r",
    tx: tx.id,
    user: "a",
    amount: 2500,
    itemQty: 0,
    reason: "ทดสอบ",
    status: "pending",
    note: "",
    dispute: false,
  });
  approveRefund(s, "r", "ตรวจแล้ว");
  assert.equal(s.balances.a, 125000);
  assert.equal(refundRemaining(s, tx.id), 4000);
  settleRefund(s, "r", "failed");
  assert.equal(refundRemaining(s, tx.id), 4000);
  s.refunds[0].status = "processing";
  settleRefund(s, "r", "succeeded");
  assert.equal(s.balances.a, 127500);
  assert.equal(tx.amount, 6500);
  assert.equal(tx.status, "completed");
  assert.throws(() => settleRefund(s, "r", "succeeded"));
});
test("item refund values discounted units in cents and reserves quantities", () => {
  const s = seed();
  const tx = s.transactions[0];
  tx.sale = "discounted";
  tx.amount = 10000;
  s.sales.push({
    id: "discounted",
    items: [
      { id: "i", name: "สินค้า", price: 4000, quantity: 3, participants: [] },
    ],
    discount: 2000,
    amount: 10000,
    status: "completed",
    qr: "consumed",
    mode: "dynamic",
  });
  assert.equal(refundItemQuote(s, tx.id, "i", 1).amount, 3334);
  s.refunds.push({
    id: "r",
    tx: tx.id,
    user: "a",
    amount: 3334,
    itemQty: 1,
    itemId: "i",
    reason: "คืนสินค้า",
    status: "pending",
    note: "",
    dispute: false,
  });
  approveRefund(s, "r", "ตรวจสินค้าแล้ว");
  assert.equal(refundItemQuote(s, tx.id, "i", 1).amount, 3333);
  assert.throws(() => refundItemQuote(s, tx.id, "i", 3));
  settleRefund(s, "r", "succeeded");
  assert.equal(refundItemQuote(s, tx.id, "i", 2).amount, 6666);
});
test("one unresolved refund approval blocks another, failed termination releases reserve", () => {
  const s = seed();
  const tx = s.transactions[0].id;
  s.refunds = [
    {
      id: "r1",
      tx,
      user: "a",
      amount: 2500,
      itemQty: 0,
      reason: "แรก",
      status: "pending",
      note: "",
      dispute: false,
    },
    {
      id: "r2",
      tx,
      user: "a",
      amount: 1000,
      itemQty: 0,
      reason: "สอง",
      status: "pending",
      note: "",
      dispute: false,
    },
  ];
  approveRefund(s, "r1", "อนุมัติ");
  assert.throws(() => approveRefund(s, "r2", "อนุมัติ"));
  settleRefund(s, "r1", "failed");
  settleRefund(s, "r1", "terminated", "ยืนยันไม่มีรายการรอผลและยุติตามเหตุผล");
  assert.equal(refundRemaining(s, tx), 6500);
  approveRefund(s, "r2", "อนุมัติ");
});
