/** Deterministic UI fixtures and small state transitions. No real financial processing. */
export const NOW = Date.parse("2026-12-03T12:40:00+07:00");
export const money = (cents: number) =>
  "฿" +
  (cents / 100).toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
export const date = (at: number) =>
  new Intl.DateTimeFormat("th-TH", {
    timeZone: "Asia/Bangkok",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(at);
export const time = (at: number) =>
  new Intl.DateTimeFormat("th-TH", {
    timeZone: "Asia/Bangkok",
    hour: "2-digit",
    minute: "2-digit",
  }).format(at);
export function cents(value: string) {
  if (!/^\d+(\.\d{1,2})?$/.test(value.trim()))
    throw Error("กรอกจำนวนเงินเป็นตัวเลขไม่เกิน 2 ตำแหน่งทศนิยม");
  const n = Math.round(Number(value) * 100);
  if (!Number.isSafeInteger(n) || n <= 0 || n > 99999999999999)
    throw Error("กรอกจำนวนเงินที่มากกว่า 0 และไม่เกินวงเงินที่รองรับ");
  return n;
}
export type Role =
  "member" | "owner" | "staff" | "admin" | "executive" | "news" | "applicant";
export type Outcome =
  "completed" | "pending" | "paid" | "failed" | "reversing" | "reversed";
export const labels: Record<string, string> = {
  completed: "สำเร็จ",
  pending: "รอตรวจสอบ",
  paid: "หักเงินแล้ว รอโอนให้ร้าน",
  failed: "ไม่สำเร็จ",
  reversing: "กำลังคืนยอดเงิน",
  reversed: "คืนยอดเงินแล้ว",
  active: "ใช้งานปกติ",
  suspended: "ถูกระงับ",
  waiting: "รอคิว",
  called: "เรียกคิวแล้ว",
  serving: "กำลังให้บริการ",
  cancelled: "ยกเลิกแล้ว",
  no_show: "ไม่มาตามคิว",
  unpaid: "รอชำระ",
  settled: "ชำระคืนแล้ว",
  self: "ส่วนของผู้สำรองจ่าย",
  waived: "ยกเว้นหนี้แล้ว",
  draft: "ฉบับร่าง",
  confirmed: "ยืนยันแล้ว",
  locked: "ล็อกยอดแล้ว",
  approved: "อนุมัติแล้ว",
  rejected: "ไม่อนุมัติ",
  processing: "อนุมัติ · รอคืนเงิน",
  succeeded: "คืนเงินสำเร็จ",
  open: "เปิดรับคิว",
  closed: "ปิดรับคิว",
  published: "เผยแพร่แล้ว",
  unpublished: "ยกเลิกเผยแพร่",
  pending_review: "รอตรวจฉบับแก้ไข",
  resolved: "ยุติแล้ว",
  exception: "รอ Admin พิจารณา",
  verified: "ยืนยันสมาชิกแล้ว",
  not_verified: "ยังไม่ยืนยันสมาชิก",
  terminated: "ยุติการคืนเงิน",
};
export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: "active" | "suspended";
  verified: boolean;
  emailVerified: boolean;
  memberType: string;
  memberId: string;
}
export interface Card {
  id: string;
  user: string;
  last4: string;
  bank: string;
  default: boolean;
  active: boolean;
}
export interface Transaction {
  id: string;
  user: string;
  kind: "payment" | "topup" | "repayment";
  amount: number;
  status: Outcome;
  at: number;
  completedAt?: number;
  merchant?: string;
  source: string;
  expense?: string;
  sale?: string;
  recipient?: string;
  after: number;
  bankSnapshot?: string;
}
export interface Ledger {
  id: string;
  user: string;
  tx: string;
  amount: number;
  title: string;
  at: number;
}
export interface Refund {
  id: string;
  tx: string;
  user: string;
  amount: number;
  reason: string;
  evidence?: string;
  itemQty: number;
  itemId?: string;
  history?: string[];
  finalDecision?: boolean;
  reviewedBy?: "merchant" | "admin";
  disputeReason?: string;
  status:
    | "pending"
    | "exception"
    | "processing"
    | "succeeded"
    | "failed"
    | "rejected"
    | "terminated";
  note: string;
  dispute: boolean;
  decision?: "approved" | "rejected";
}
export interface Ticket {
  id: string;
  user: string;
  merchant: string;
  number: number;
  request: string;
  status:
    "waiting" | "called" | "serving" | "completed" | "cancelled" | "no_show";
  at: number;
  startedAt?: number;
  endedAt?: number;
  reason?: string;
}
export interface Group {
  id: string;
  name: string;
  owner: string;
  members: string[];
  closed: boolean;
  invitation?: { user: string; status: "pending" | "accepted" | "rejected" };
  transfer?: { to: string; status: "pending" | "accepted" | "rejected" };
}
export interface Item {
  id: string;
  name: string;
  quantity: number;
  price: number;
  participants: string[];
}
export interface Share {
  user: string;
  amount: number;
  status: "unpaid" | "pending" | "settled" | "self" | "waived";
  payerConsent?: boolean;
  debtorConsent?: boolean;
}
export interface Expense {
  id: string;
  group: string;
  title: string;
  payer: string;
  source: string;
  merchant?: string;
  items: Item[];
  amount: number;
  split: "equal" | "items";
  participants: string[];
  shares: Share[];
  status: "draft" | "confirmed" | "locked" | "completed" | "cancelled";
  dispute: boolean;
  reporter?: string;
  disputeReason?: string;
  resolution?: string;
  evidence?: string;
  attempted: boolean;
}
export interface Product {
  id: string;
  name: string;
  price: number;
  available: boolean;
}
export interface Sale {
  id: string;
  items: Item[];
  discount: number;
  amount: number;
  status: "draft" | "awaiting" | "completed" | "cancelled";
  qr: "active" | "expired" | "consumed";
  mode: "dynamic" | "static";
  payment?: string;
}
export interface Application {
  id: string;
  user: string;
  name: string;
  contact: string;
  category: string;
  details: string;
  status: "pending" | "approved" | "rejected";
  reason: string;
}
export interface News {
  id: string;
  title: string;
  body: string;
  category: string;
  status:
    | "draft"
    | "published"
    | "unpublished"
    | "suspended"
    | "pending_review"
    | "rejected";
  at: number;
  reason?: string;
  imageName?: string;
}
export interface Notice {
  id: string;
  user: string;
  title: string;
  detail: string;
  screen: string;
  entity?: string;
  read: boolean;
  at: number;
}
export interface State {
  version: 1;
  sequence: number;
  user: string;
  users: User[];
  balances: Record<string, number>;
  cards: Card[];
  transactions: Transaction[];
  ledger: Ledger[];
  refunds: Refund[];
  tickets: Ticket[];
  queueOpen: boolean;
  capacity: number;
  nextCapacity: number;
  groups: Group[];
  expenses: Expense[];
  products: Product[];
  sales: Sale[];
  applications: Application[];
  news: News[];
  notices: Notice[];
  merchantActive: boolean;
  bank: string;
  promotionActive: boolean;
  promotionTitle: string;
  staffRefund: boolean;
  audit: string[];
}
export function seed(): State {
  const users: User[] = [
    ["a", "สมาชิก ก", "member"],
    ["b", "สมาชิก ข", "member"],
    ["c", "สมาชิก ค", "member"],
    ["owner", "เจ้าของ Siam Café", "owner"],
    ["staff", "พนักงาน Siam Café", "staff"],
    ["admin", "ผู้ดูแลระบบ", "admin"],
    ["executive", "ผู้บริหารมหาวิทยาลัย", "executive"],
    ["news", "ทีมข่าวมหาวิทยาลัย", "news"],
    ["applicant", "ผู้สมัครร้านค้าจำลอง", "applicant"],
  ].map(([id, name, role]) => ({
    id,
    name,
    email: id + "@siam.demo",
    role: role as Role,
    status: "active",
    verified: role === "member",
    emailVerified: true,
    memberType: "นักศึกษา",
    memberId:
      role === "member" ? "6600010" + ({ a: 1, b: 2, c: 3 }[id] || 1) : "",
  }));
  const tx: Transaction[] = [
    {
      id: "TXN-20261203-002",
      user: "a",
      kind: "payment",
      amount: 6500,
      status: "completed",
      at: NOW - 600000,
      completedAt: NOW - 600000,
      merchant: "Siam Café",
      source: "Siam Wallet",
      after: 125000,
    },
    {
      id: "TOP-20261203-001",
      user: "a",
      kind: "topup",
      amount: 50000,
      status: "completed",
      at: NOW - 12300000,
      completedAt: NOW - 12300000,
      source: "บัตรจำลอง •••• 1234",
      after: 131500,
    },
  ];
  return {
    version: 1,
    sequence: 100,
    user: "a",
    users,
    balances: { a: 125000, b: 80000, c: 50000 },
    cards: [
      {
        id: "card-a1",
        user: "a",
        last4: "1234",
        bank: "ธนาคารจำลอง",
        default: true,
        active: true,
      },
      {
        id: "card-a2",
        user: "a",
        last4: "5678",
        bank: "ธนาคารจำลอง",
        default: false,
        active: true,
      },
      {
        id: "card-b",
        user: "b",
        last4: "2048",
        bank: "ธนาคารจำลอง",
        default: true,
        active: true,
      },
      {
        id: "card-c",
        user: "c",
        last4: "9012",
        bank: "ธนาคารจำลอง",
        default: true,
        active: true,
      },
    ],
    transactions: tx,
    ledger: [
      {
        id: "l2",
        user: "a",
        tx: tx[0].id,
        amount: -6500,
        title: "Siam Café",
        at: tx[0].at,
      },
      {
        id: "l1",
        user: "a",
        tx: tx[1].id,
        amount: 50000,
        title: "เติมเงินเข้ากระเป๋า",
        at: tx[1].at,
      },
    ],
    refunds: [],
    tickets: [
      {
        id: "q010",
        user: "b",
        merchant: "Siam Café",
        number: 10,
        request: "อเมริกาโน่เย็น 1 แก้ว",
        status: "serving",
        at: NOW - 1200000,
        startedAt: NOW - 420000,
      },
      {
        id: "q011",
        user: "c",
        merchant: "Siam Café",
        number: 11,
        request: "มัทฉะลาเต้ 1 แก้ว",
        status: "waiting",
        at: NOW - 600000,
      },
      {
        id: "q012",
        user: "a",
        merchant: "Siam Café",
        number: 12,
        request: "ชาไทยเย็น 1 แก้ว",
        status: "waiting",
        at: NOW - 300000,
      },
    ],
    queueOpen: true,
    capacity: 2,
    nextCapacity: 2,
    groups: [
      {
        id: "g1",
        name: "กลุ่มทำรายงาน",
        owner: "b",
        members: ["a", "b", "c"],
        closed: false,
      },
      {
        id: "g2",
        name: "โครงงานฐานข้อมูล",
        owner: "c",
        members: ["c"],
        closed: false,
        invitation: { user: "a", status: "pending" },
      },
    ],
    expenses: [
      {
        id: "exp1",
        group: "g1",
        title: "ค่าเอกสารและเครื่องดื่ม",
        payer: "b",
        source: "ร้านถ่ายเอกสาร",
        merchant: "ร้านถ่ายเอกสาร",
        items: [
          {
            id: "i1",
            name: "ถ่ายเอกสารและเข้าเล่ม",
            quantity: 3,
            price: 8000,
            participants: ["a", "b", "c"],
          },
          {
            id: "i2",
            name: "ชาไทยเย็น",
            quantity: 2,
            price: 6000,
            participants: ["a", "b"],
          },
        ],
        amount: 36000,
        split: "equal",
        participants: ["a", "b", "c"],
        shares: [
          { user: "a", amount: 12000, status: "unpaid" },
          { user: "b", amount: 12000, status: "self" },
          { user: "c", amount: 12000, status: "unpaid" },
        ],
        status: "confirmed",
        dispute: false,
        attempted: false,
      },
      {
        id: "exp2",
        group: "g1",
        title: "ค่าพิมพ์เล่มรายงาน",
        payer: "b",
        source: "ร้านถ่ายเอกสาร",
        items: [
          {
            id: "i3",
            name: "พิมพ์รายงาน",
            quantity: 3,
            price: 8000,
            participants: ["a", "b", "c"],
          },
        ],
        amount: 24000,
        split: "equal",
        participants: ["a", "b", "c"],
        shares: [
          { user: "a", amount: 8000, status: "settled" },
          { user: "b", amount: 8000, status: "self" },
          { user: "c", amount: 8000, status: "settled" },
        ],
        status: "completed",
        dispute: false,
        attempted: true,
      },
    ],
    products: [
      { id: "tea", name: "ชาไทยเย็น", price: 4500, available: true },
      { id: "toast", name: "ขนมปังปิ้งเนยนม", price: 2500, available: true },
      { id: "coffee", name: "อเมริกาโน่เย็น", price: 6500, available: true },
      { id: "water", name: "น้ำดื่ม", price: 1000, available: false },
    ],
    sales: [
      {
        id: "POS-102",
        items: [
          {
            id: "coffee",
            name: "อเมริกาโน่เย็น",
            quantity: 1,
            price: 6500,
            participants: [],
          },
        ],
        discount: 0,
        amount: 6500,
        status: "awaiting",
        qr: "active",
        mode: "dynamic",
      },
    ],
    applications: [
      {
        id: "APP-01",
        user: "applicant",
        name: "ร้านขนมวันใหม่",
        contact: "02-000-0102",
        category: "อาหารและเครื่องดื่ม",
        details: "ขนมอบและเครื่องดื่มสำหรับสมาชิกมหาวิทยาลัย (ข้อมูลจำลอง)",
        status: "pending",
        reason: "",
      },
    ],
    news: [
      {
        id: "news1",
        title: "กิจกรรมนักศึกษาประจำเดือน",
        body: "พื้นที่เล็ก ๆ สำหรับไอเดียใหม่ของชาวสยาม\n\nเชิญชวนนักศึกษาและบุคลากรร่วมกิจกรรมแลกเปลี่ยนความรู้และจัดแสดงผลงานนักศึกษา ณ ลานกิจกรรมมหาวิทยาลัย ตั้งแต่เวลา 09:00–16:00 น.\n\nพบกับนิทรรศการโครงงานและกิจกรรมจากชมรม พร้อมพื้นที่พูดคุยและเรียนรู้ร่วมกัน\n\nเนื้อหานี้เป็นข้อมูลสมมติสำหรับต้นแบบทางการศึกษา ไม่ใช่ประกาศจริงของมหาวิทยาลัย",
        category: "กิจกรรมนักศึกษา",
        status: "published",
        at: NOW - 3600000,
      },
      {
        id: "news2",
        title: "เวลาให้บริการร้านค้าในพื้นที่มหาวิทยาลัย",
        body: "ตรวจสอบข้อมูลร้านและเวลาเปิดให้บริการได้ในแท็บร้านค้า ข้อมูลทั้งหมดในต้นแบบเป็นข้อมูลจำลอง",
        category: "ประกาศ",
        status: "published",
        at: NOW - 86400000,
      },
      {
        id: "news3",
        title: "แนวทางการใช้บริการคิวออนไลน์หน้าร้าน",
        body: "รับคิวโดยไม่ต้องชำระเงินล่วงหน้า และแสดงบัตรคิวเมื่อถูกเรียก หมายเลขที่เห็นเป็นข้อมูลจำลอง",
        category: "คู่มือ",
        status: "published",
        at: NOW - 172800000,
      },
    ],
    notices: [
      {
        id: "n1",
        user: "a",
        title: "คิว 012 ใกล้ถึงแล้ว",
        detail: "Siam Café · เหลือ 1 คิวก่อนหน้า",
        screen: "Q03",
        entity: "q012",
        read: false,
        at: NOW - 120000,
      },
      {
        id: "n2",
        user: "a",
        title: "ชำระเงินสำเร็จ " + money(6500),
        detail: "Siam Café · " + tx[0].id,
        screen: "W07",
        entity: tx[0].id,
        read: false,
        at: tx[0].at,
      },
      {
        id: "n3",
        user: "a",
        title: "คำเชิญเข้าร่วมกลุ่ม",
        detail: "สมาชิก ค เชิญคุณเข้า “โครงงานฐานข้อมูล”",
        screen: "G01",
        read: true,
        at: NOW - 86400000,
      },
    ],
    merchantActive: true,
    bank: "ธนาคารจำลอง •••• 3456",
    promotionActive: true,
    promotionTitle: "เมนูชาไทยเย็นราคาพิเศษ",
    staffRefund: false,
    audit: [],
  };
}
export const nameOf = (s: State, id: string) =>
  s.users.find((u) => u.id === id)?.name || "สมาชิกจำลอง";
export const nextId = (s: State, prefix: string) =>
  `${prefix}-20261203-${++s.sequence}`;
export const activeTicket = (t: Ticket) =>
  ["waiting", "called", "serving"].includes(t.status);
export function groupTotals(s: State, user: string, group?: string) {
  let due = 0,
    receive = 0;
  for (const e of s.expenses.filter(
    (e) =>
      (!group || e.group === group) &&
      !["draft", "cancelled"].includes(e.status),
  )) {
    for (const sh of e.shares.filter((x) =>
      ["unpaid", "pending"].includes(x.status),
    )) {
      if (sh.user === user) due += sh.amount;
      if (e.payer === user) receive += sh.amount;
    }
  }
  return { due, receive };
}
export function allocate(
  items: Item[],
  participants: string[],
  mode: "equal" | "items",
  payer: string,
): Share[] {
  const totals: Record<string, number> = {};
  const split = (total: number, people: string[]) => {
    const ids = [...new Set(people)].sort();
    if (!ids.length) throw Error("เลือกรายชื่อผู้รับผิดชอบให้ครบ");
    ids.forEach(
      (id, i) =>
        (totals[id] =
          (totals[id] || 0) +
          Math.floor(total / ids.length) +
          (i < total % ids.length ? 1 : 0)),
    );
  };
  if (mode === "equal")
    split(
      items.reduce((t, i) => t + i.quantity * i.price, 0),
      participants,
    );
  else items.forEach((i) => split(i.quantity * i.price, i.participants));
  return Object.entries(totals).map(([user, amount]) => ({
    user,
    amount,
    status: user === payer || amount === 0 ? "self" : "unpaid",
  }));
}
export function notify(
  s: State,
  user: string,
  title: string,
  screen: string,
  entity?: string,
) {
  s.notices.unshift({
    id: nextId(s, "N"),
    user,
    title,
    detail: "ข้อมูลจำลอง · " + time(NOW) + " น.",
    screen,
    entity,
    read: false,
    at: NOW,
  });
}
const debitStates: Outcome[] = ["paid", "completed", "reversing", "reversed"];
function post(
  s: State,
  t: Transaction,
  amount: number,
  title: string,
  user = t.user,
) {
  s.balances[user] = (s.balances[user] || 0) + amount;
  s.ledger.unshift({
    id: nextId(s, "L"),
    user,
    tx: t.id,
    amount,
    title,
    at: NOW,
  });
}
export function perform(
  s: State,
  input: Omit<Transaction, "id" | "at" | "after" | "completedAt">,
): string {
  const u = s.users.find((u) => u.id === input.user);
  if (!u || u.status !== "active" || !u.verified || !u.emailVerified)
    throw Error("บัญชีนี้ไม่สามารถเริ่มรายการทางการเงินใหม่ได้");
  if (!Number.isSafeInteger(input.amount) || input.amount <= 0)
    throw Error("จำนวนเงินต้องมากกว่า 0");
  if (
    input.kind !== "payment" &&
    !["completed", "pending", "failed"].includes(input.status)
  )
    throw Error("สถานะนี้ใช้ได้เฉพาะการชำระร้านค้า");
  if (
    input.kind === "topup" &&
    s.transactions.some(
      (t) =>
        t.user === input.user && t.kind === "topup" && t.status === "pending",
    )
  )
    throw Error("มีรายการเติมเงินรอตรวจสอบอยู่");
  if (
    input.kind === "payment" &&
    !input.sale &&
    s.transactions.some(
      (t) =>
        t.user === input.user &&
        t.kind === "payment" &&
        !t.sale &&
        ["pending", "paid", "reversing"].includes(t.status),
    )
  )
    throw Error("ตรวจสอบผลรายการเดิมก่อน");
  if (input.kind === "payment" && (!s.merchantActive || !s.bank))
    throw Error("ร้านค้ายังไม่พร้อมรับชำระ");
  if (input.kind === "payment" && (s.balances[input.user] || 0) < input.amount)
    throw Error("ยอดเงินในกระเป๋าไม่เพียงพอ");
  if (input.sale) {
    const sale = s.sales.find((x) => x.id === input.sale);
    if (
      !sale ||
      sale.qr !== "active" ||
      sale.status !== "awaiting" ||
      s.transactions.some(
        (t) =>
          t.sale === sale.id &&
          ["pending", "paid", "reversing", "completed"].includes(t.status),
      )
    )
      throw Error("QR นี้ไม่พร้อมรับชำระ กรุณาตรวจสอบรายการเดิม");
    if (sale.mode === "dynamic" && input.amount !== sale.amount)
      throw Error("ยอดไม่ตรงกับ Dynamic QR");
  }
  if (input.kind === "repayment") {
    const e = s.expenses.find((x) => x.id === input.expense);
    const sh = e?.shares.find((x) => x.user === input.user);
    if (
      !e ||
      e.dispute ||
      !["confirmed", "locked"].includes(e.status) ||
      !sh ||
      sh.status !== "unpaid" ||
      sh.amount !== input.amount ||
      input.recipient !== e.payer
    )
      throw Error("รายการนี้ยังไม่สามารถชำระคืนได้");
    e.status = "locked";
    e.attempted = true;
    sh.status =
      input.status === "completed"
        ? "settled"
        : input.status === "pending"
          ? "pending"
          : "unpaid";
  }
  const t: Transaction = {
    ...input,
    id: nextId(
      s,
      input.kind === "payment" ? "TXN" : input.kind === "topup" ? "TOP" : "REP",
    ),
    at: NOW,
    after: s.balances[input.user] || 0,
  };
  s.transactions.unshift(t);
  if (input.kind === "payment" && debitStates.includes(input.status)) {
    t.bankSnapshot = s.bank;
    post(s, t, -t.amount, t.merchant || "ชำระร้านค้า");
    if (input.sale) {
      const sale = s.sales.find((x) => x.id === input.sale)!;
      if (sale.mode === "dynamic") sale.qr = "consumed";
      sale.payment = t.id;
      if (input.status === "completed") sale.status = "completed";
    }
    if (input.status === "reversed")
      post(s, t, t.amount, "คืนยอดจากการโอนล้มเหลว");
  }
  if (input.status === "completed") {
    t.completedAt = NOW;
    if (t.kind === "topup") post(s, t, t.amount, "เติมเงินเข้ากระเป๋า");
    if (t.kind === "repayment") {
      post(s, t, t.amount, "รับชำระคืนค่าใช้จ่ายกลุ่ม", t.recipient);
      finishExpense(s, t.expense!);
      notify(s, t.recipient!, "ได้รับเงินคืน " + money(t.amount), "G05", t.expense);
    }
  }
  t.after = s.balances[t.user] || 0;
  notify(
    s,
    t.user,
    t.kind === "repayment"
      ? "ผลการชำระคืนค่าใช้จ่ายกลุ่ม"
      : "ผลธุรกรรม " + money(t.amount),
    "W07",
    t.id,
  );
  return t.id;
}
function finishExpense(s: State, id: string) {
  const e = s.expenses.find((e) => e.id === id);
  if (
    e &&
    !e.dispute &&
    e.shares.every((sh) => ["settled", "self", "waived"].includes(sh.status))
  )
    e.status = "completed";
}
export function resolveTransaction(
  s: State,
  id: string,
  outcome: "completed" | "failed" | "reversed",
) {
  const t = s.transactions.find((t) => t.id === id);
  if (!t || !["pending", "paid", "reversing"].includes(t.status))
    throw Error("รายการนี้สิ้นสุดแล้ว");
  const prior = t.status;
  if (t.kind !== "payment" && outcome === "reversed")
    throw Error("รายการนี้ไม่มีขั้นตอนคืนยอด");
  if (prior === "reversing" && outcome !== "reversed")
    throw Error("รอคืนยอดจากการโอนล้มเหลว");
  if (t.kind === "payment") {
    if (prior === "pending") {
      if (outcome === "reversed") throw Error("ยังไม่มีการหักเงิน");
      if (outcome === "completed") {
        if ((s.balances[t.user] || 0) < t.amount) throw Error("ยอดไม่พอ");
        t.bankSnapshot = s.bank;
        post(s, t, -t.amount, t.merchant!);
        if (t.sale) {
          const sale = s.sales.find((x) => x.id === t.sale)!;
          if (sale.mode === "dynamic") sale.qr = "consumed";
        }
      }
    } else if (outcome === "failed")
      throw Error("รายการหักเงินแล้ว ต้องดำเนินการคืนยอด");
    else if (outcome === "reversed")
      post(s, t, t.amount, "คืนยอดจากการโอนล้มเหลว");
    if (t.sale) {
      const sale = s.sales.find((x) => x.id === t.sale)!;
      sale.payment = t.id;
      if (outcome === "completed") sale.status = "completed";
    }
  }
  if (t.kind === "topup" && outcome === "completed")
    post(s, t, t.amount, "เติมเงินเข้ากระเป๋า");
  if (t.kind === "repayment") {
    const e = s.expenses.find((e) => e.id === t.expense)!;
    const sh = e.shares.find((sh) => sh.user === t.user)!;
    sh.status = outcome === "completed" ? "settled" : "unpaid";
    if (outcome === "completed") {
      post(s, t, t.amount, "รับชำระคืนค่าใช้จ่ายกลุ่ม", t.recipient);
      finishExpense(s, e.id);
    }
  }
  t.status = outcome;
  t.after = s.balances[t.user];
  if (outcome === "completed") t.completedAt = NOW;
  notify(s, t.user, "อัปเดตผลธุรกรรม " + money(t.amount), "W07", t.id);
}
export function refundRemaining(s: State, tx: string) {
  const t = s.transactions.find((t) => t.id === tx);
  return (
    (t?.amount || 0) -
    s.refunds
      .filter(
        (r) =>
          r.tx === tx &&
          ["processing", "succeeded", "failed"].includes(r.status),
      )
      .reduce((n, r) => n + r.amount, 0)
  );
}
export function settleRefund(
  s: State,
  id: string,
  result: "succeeded" | "failed" | "terminated",
  reason?: string,
) {
  const r = s.refunds.find((r) => r.id === id);
  if (!r || !["processing", "failed"].includes(r.status))
    throw Error("ยังไม่มีคำอนุมัติคืนเงินที่ดำเนินการได้");
  if (result === "terminated") {
    if (r.status !== "failed" || !reason?.trim())
      throw Error("ยุติได้เฉพาะผลล้มเหลวที่ยืนยันแล้วและต้องระบุเหตุผล");
    r.history = [...(r.history || []), "ยุติการคืนเงิน · " + reason];
    r.note = reason;
    s.audit.unshift("ยุติ " + r.id + " · " + reason);
  }
  if (result === "succeeded") {
    const t = s.transactions.find((t) => t.id === r.tx)!;
    post(s, { ...t, id: r.id }, r.amount, "คืนเงินจาก " + t.merchant);
    notify(s, r.user, "คืนเงินสำเร็จ " + money(r.amount), "W07", r.tx);
  }
  r.status = result;
}
export const paymentLabels: Record<Outcome, string> = {
  completed: "ชำระเงินสำเร็จ",
  pending: "ยังรอตรวจสอบการหักยอด",
  paid: "หักเงินแล้ว รอโอนให้ร้าน",
  failed: "ชำระเงินไม่สำเร็จ",
  reversing: "กำลังคืนยอดเงิน",
  reversed: "คืนยอดเงินแล้ว",
};

/** SR-09: allocate the manual discount in cents, then value returned units. */
export function refundItemQuote(
  s: State,
  txId: string,
  itemId: string,
  quantity: number,
) {
  const tx = s.transactions.find((t) => t.id === txId);
  const sale = s.sales.find((x) => x.id === tx?.sale);
  if (!sale) throw Error("รายการนี้ไม่มีรายละเอียดสินค้าที่เชื่อมไว้");
  const total = sale.items.reduce((n, i) => n + i.price * i.quantity, 0);
  const lines = sale.items.map((i) => ({
    item: i,
    discount: Math.floor((sale.discount * i.price * i.quantity) / total),
    remainder: (sale.discount * i.price * i.quantity) % total,
  }));
  const rest = sale.discount - lines.reduce((n, i) => n + i.discount, 0);
  [...lines]
    .sort(
      (a, b) => b.remainder - a.remainder || a.item.id.localeCompare(b.item.id),
    )
    .slice(0, rest)
    .forEach((i) => i.discount++);
  const line = lines.find((i) => i.item.id === itemId);
  if (!line) throw Error("ไม่พบสินค้าในรายการขายเดิม");
  const reserved = s.refunds
    .filter(
      (r) =>
        r.tx === txId &&
        r.itemId === itemId &&
        ["processing", "failed", "succeeded"].includes(r.status),
    )
    .reduce((n, r) => n + r.itemQty, 0);
  const available = line.item.quantity - reserved;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > available)
    throw Error("จำนวนสินค้าที่ขอคืนเกินจำนวนคงเหลือ");
  const net = line.item.price * line.item.quantity - line.discount;
  const base = Math.floor(net / line.item.quantity),
    extra = net % line.item.quantity;
  const amount =
    quantity * base + Math.max(0, Math.min(quantity, extra - reserved));
  return { amount, available };
}
export function approveRefund(
  s: State,
  id: string,
  reason: string,
  admin = false,
) {
  const r = s.refunds.find((r) => r.id === id);
  if (
    !r ||
    !["pending", "exception", "rejected"].includes(r.status) ||
    r.finalDecision
  )
    throw Error("คำขอนี้ไม่สามารถอนุมัติใหม่ได้");
  const tx = s.transactions.find((t) => t.id === r.tx);
  if (
    tx?.status !== "completed" ||
    tx.kind !== "payment" ||
    r.amount <= 0 ||
    r.amount > refundRemaining(s, r.tx)
  )
    throw Error("ยอดคำขอเกินสิทธิ์คืนเงิน");
  if (
    s.refunds.some(
      (x) =>
        x.id !== r.id &&
        x.tx === r.tx &&
        ["processing", "failed"].includes(x.status),
    )
  )
    throw Error("มีคำอนุมัติเดิมที่ยังไม่สิ้นสุด");
  if (
    r.itemId &&
    refundItemQuote(s, r.tx, r.itemId, r.itemQty).amount !== r.amount
  )
    throw Error("ยอดคืนสินค้าต้องตรงกับมูลค่าหน่วยจากรายการขายเดิม");
  r.history = [
    ...(r.history || []),
    ...(r.note ? [r.note] : []),
    (admin ? "Admin" : "ร้านค้า") + " อนุมัติ · " + reason,
  ];
  r.note = reason;
  r.decision = "approved";
  r.status = "processing";
  r.reviewedBy = admin ? "admin" : "merchant";
}
