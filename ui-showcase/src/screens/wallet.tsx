import { useState } from "react";
import {
  ScanLine,
  Plus,
  Eye,
  EyeOff,
  CreditCard,
  Ticket,
  Users,
  ArrowUpRight,
  ArrowDownLeft,
  ReceiptText,
  ShieldCheck,
  Clock3,
} from "lucide-react";
import { useApp } from "../app";
import {
  money,
  time,
  date,
  NOW,
  cents,
  nameOf,
  groupTotals,
  activeTicket,
  perform,
  resolveTransaction,
  paymentLabels,
  refundRemaining,
  refundItemQuote,
  nextId,
  notify,
  type Outcome,
  type Transaction,
} from "../model";
import {
  Button,
  IconButton,
  Section,
  Row,
  Info,
  Badge,
  Empty,
  Field,
  Form,
  value,
  Tabs,
  Details,
  Footer,
  Sheet,
  TextLink,
  LedgerList,
  StatusIcon,
  CardsSheet,
  CardOptions,
  Panel,
  Denied,
  Confirm,
} from "../ui";
export function Balance() {
  const { state, user } = useApp();
  const [visible, setVisible] = useState(true);
  return (
    <div className="balance-card">
      <div className="balance-top">
        <span>ยอดเงินคงเหลือ</span>
        <IconButton
          label={visible ? "ซ่อนยอดเงิน" : "แสดงยอดเงิน"}
          onClick={() => setVisible(!visible)}
        >
          {visible ? <Eye size={20} /> : <EyeOff size={20} />}
        </IconButton>
      </div>
      <p className="balance">
        {visible ? money(state.balances[user.id] || 0) : "••••••"}
      </p>
      <div className="balance-bottom">
        <ShieldCheck size={16} />
        <span>กระเป๋าเงินจำลอง · THB</span>
      </div>
    </div>
  );
}
export function WalletActions() {
  const { user, go } = useApp();
  return user.status === "suspended" ? (
    <Info tone="warning">
      บัญชีถูกระงับ ดูยอดและประวัติเดิมได้ แต่เริ่มชำระเงินหรือเติมเงินใหม่ไม่ได้
    </Info>
  ) : (
    <div className="button-row nowrap">
      <Button onClick={() => go("W03")}>
        <ScanLine size={20} />
        สแกนจ่าย
      </Button>
      <Button variant="secondary" onClick={() => go("W02")}>
        <Plus size={20} />
        เติมเงิน
      </Button>
    </div>
  );
}
export function Home() {
  const { state, user, go } = useApp();
  const ticket = state.tickets.find(
    (t) => t.user === user.id && activeTicket(t),
  );
  const totals = groupTotals(state, user.id);
  const news = state.news.find((n) => n.status === "published");
  return (
    <>
      <div className="stack">
        <Balance />
        <WalletActions />
      </div>
      {(ticket || totals.due > 0) && (
        <Section title="รายการที่ต้องติดตาม">
          <div className="list">
            {ticket && (
              <Row
                icon={<Ticket size={22} />}
                title={`คิว ${String(ticket.number).padStart(3, "0")} · ${ticket.merchant}`}
                detail={
                  ticket.status === "waiting"
                    ? `รออีก ${state.tickets.filter((t) => t.merchant === ticket.merchant && t.status === "waiting" && t.number < ticket.number).length} คิว`
                    : "ตรวจสอบสถานะบัตรคิว"
                }
                end={<Badge status={ticket.status} />}
                onClick={() => go("Q03", ticket.id)}
              />
            )}{" "}
            {totals.due > 0 && (
              <Row
                icon={<Users size={22} />}
                title="ค่าใช้จ่ายกลุ่ม"
                detail="ส่วนของคุณที่ค้างชำระ"
                end={
                  <span className="amount negative">{money(totals.due)}</span>
                }
                onClick={() => go("G01")}
              />
            )}
          </div>
        </Section>
      )}
      <Section
        title="รายการล่าสุด"
        action={<TextLink onClick={() => go("W06")}>ดูทั้งหมด</TextLink>}
      >
        <LedgerList limit={2} />
      </Section>
      {news && (
        <Section
          title="Siam Today"
          action={<TextLink onClick={() => go("T01")}>อ่านทั้งหมด</TextLink>}
        >
          <Row
            title={news.title}
            detail={`${news.category} · ข้อมูลสมมติ`}
            onClick={() => go("T02", news.id)}
          />
        </Section>
      )}
    </>
  );
}
function Overview() {
  const { state, user, go } = useApp();
  const [cards, setCards] = useState(false);
  return (
    <>
      <div className="stack">
        <Balance />
        <WalletActions />
      </div>
      <Section title="จัดการกระเป๋าเงิน">
        <div className="list">
          <Row
            title="บัตรที่ผูกไว้"
            detail={`${state.cards.filter((c) => c.user === user.id && c.active).length} ใบ · ข้อมูลบัตรจำลอง`}
            icon={<CreditCard size={22} />}
            onClick={() => setCards(true)}
          />
          <Row
            title="การชำระเงินและคืนเงิน"
            detail="ติดตามผลรายการและคำขอคืนเงิน"
            icon={<ReceiptText size={22} />}
            onClick={() => go("W06", undefined, "payments")}
          />
        </div>
      </Section>
      <Section
        title="รายการเคลื่อนไหวล่าสุด"
        action={<TextLink onClick={() => go("W06")}>ดูทั้งหมด</TextLink>}
      >
        <LedgerList limit={4} />
      </Section>
      {cards && <CardsSheet onClose={() => setCards(false)} />}
    </>
  );
}
const outcomeOptions = [
  ["completed", "สำเร็จ"],
  ["pending", "รอตรวจสอบ"],
  ["failed", "ล้มเหลวที่ยืนยันแล้ว"],
] as const;
export function OutcomeSelect({
  outcome,
  onChange,
  payment = false,
}: {
  outcome: Outcome;
  onChange: (v: Outcome) => void;
  payment?: boolean;
}) {
  return (
    <details className="demo-control">
      <summary>กำหนดผลจำลองของรายการนี้</summary>
      <Field label="ผลจำลอง">
        <select
          value={outcome}
          onChange={(e) => onChange(e.target.value as Outcome)}
        >
          {outcomeOptions.map(([id, text]) => (
            <option key={id} value={id}>
              {text}
            </option>
          ))}
          {payment && (
            <>
              <option value="paid">หักเงินแล้ว รอโอนให้ร้าน</option>
              <option value="reversing">โอนล้มเหลว กำลังคืนยอด</option>
              <option value="reversed">คืนยอดเงินแล้ว</option>
            </>
          )}
        </select>
      </Field>
      <p className="file-note">ใช้เพื่อทดลอง UI เท่านั้น ไม่มีการเคลื่อนไหวของเงินจริง</p>
    </details>
  );
}
function Topup() {
  const { state, user, update, go } = useApp();
  const [method, setMethod] = useState("card"),
    [amount, setAmount] = useState("500.00"),
    [card, setCard] = useState(
      state.cards.find((c) => c.user === user.id && c.active && c.default)
        ?.id || "",
    ),
    [sheet, setSheet] = useState(false),
    [outcome, setOutcome] = useState<Outcome>("completed"),
    [review, setReview] = useState(false),
    [error, setError] = useState("");
  const parsed = /^\d+(\.\d{1,2})?$/.test(amount)
    ? Math.round(Number(amount) * 100)
    : 0;
  const pending = state.transactions.find(
    (t) => t.user === user.id && t.kind === "topup" && t.status === "pending",
  );
  if (user.status === "suspended") return <Denied />;
  const submit = () => {
    let id = "";
    if (
      update((s) => {
        const n = cents(amount);
        const selected = s.cards.find(
          (c) => c.id === card && c.active && c.user === user.id,
        );
        if (method === "card" && !selected) throw Error("เลือกบัตรที่ใช้งานได้");
        id = perform(s, {
          user: user.id,
          kind: "topup",
          amount: n,
          status: outcome,
          source:
            method === "card"
              ? "บัตรจำลอง •••• " + selected!.last4
              : method === "qr"
                ? "QR เติมเงินจำลอง"
                : "โอนผ่านธนาคารจำลอง",
        });
      })
    )
      go("W05", id);
  };
  return (
    <>
      <Section title="เลือกช่องทางเติมเงิน">
        <div className="list">
          {[
            ["card", "บัตรที่ผูกไว้", "เติมผ่านบัตรจำลอง"],
            ["qr", "QR ชำระเงิน", "ใช้ QR เติมเงินจำลอง"],
            ["bank", "โอนผ่านบัญชีธนาคาร", "ใช้บัญชีอ้างอิงจำลอง"],
          ].map(([id, title, desc]) => (
            <label className="radio-row" key={id}>
              <span>
                <strong>{title}</strong>
                <small>{desc}</small>
              </span>
              <input
                type="radio"
                name="method"
                checked={method === id}
                onChange={() => setMethod(id)}
              />
            </label>
          ))}
        </div>
      </Section>
      {method === "card" && (
        <Section
          title="บัตรสำหรับเติมเงิน"
          action={<TextLink onClick={() => setSheet(true)}>จัดการบัตร</TextLink>}
        >
          <CardOptions selected={card} onSelect={setCard} />
        </Section>
      )}
      <Field label="จำนวนเงิน (บาท)">
        <input
          className="money-input"
          inputMode="decimal"
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
            setError("");
          }}
        />
      </Field>
      <div className="chips">
        {[100, 300, 500].map((n) => (
          <button
            key={n}
            aria-pressed={Number(amount) === n}
            onClick={() => setAmount(n + ".00")}
          >
            {money(n * 100)}
          </button>
        ))}
      </div>
      <Details
        rows={[
          ["ยอดเงินปัจจุบัน", money(state.balances[user.id])],
          ["ยอดหลังเติม (ประมาณการ)", money(state.balances[user.id] + parsed)],
        ]}
      />
      {error && <Info tone="error">{error}</Info>}
      {pending ? (
        <Info tone="warning">
          มีรายการเติมเงินรอตรวจสอบอยู่
          <TextLink onClick={() => go("W05", pending.id)}>
            ตรวจสอบรายการเดิม
          </TextLink>
        </Info>
      ) : (
        <OutcomeSelect outcome={outcome} onChange={setOutcome} />
      )}
      <Footer>
        <Button
          disabled={!!pending}
          onClick={() => {
            try {
              cents(amount);
              if (
                method === "card" &&
                !state.cards.some((c) => c.id === card && c.active)
              )
                throw Error("กรุณาเลือกบัตรที่ผูกไว้");
              setReview(true);
            } catch (e) {
              setError((e as Error).message);
            }
          }}
        >
          ตรวจสอบและเติมเงิน
        </Button>
      </Footer>
      {review && (
        <Confirm
          title="ยืนยันเติมเงิน"
          onClose={() => setReview(false)}
          onConfirm={submit}
        >
          เติมเงินจำลอง {money(parsed)} เข้ากระเป๋าเงินของคุณ
        </Confirm>
      )}
      {sheet && <CardsSheet onClose={() => setSheet(false)} />}
    </>
  );
}
function Scanner() {
  const { state, user, go } = useApp();
  const [error, setError] = useState(false);
  if (user.status === "suspended") return <Denied />;
  return (
    <>
      <div className="scanner">
        <div className="scan-frame">
          <ScanLine size={64} strokeWidth={1.5} />
        </div>
        <small>เครื่องสแกนจำลอง · ไม่เปิดกล้องจริง</small>
      </div>
      <p className="muted">
        เลือก QR ตัวอย่างด้านล่าง แล้วตรวจสอบร้านค้าและยอดเงินก่อนยืนยัน
      </p>
      <Section title="QR สำหรับทดลอง">
        <div className="list">
          {state.merchantActive &&
            state.sales
              .filter((s) => s.qr === "active" && s.status === "awaiting")
              .map((s) => (
                <Row
                  key={s.id}
                  title="Siam Café · Dynamic QR"
                  detail={`${money(s.amount)} · ${s.id}`}
                  end={<Badge status="active">สแกน</Badge>}
                  onClick={() => go("W04", s.id, "dynamic")}
                />
              ))}
          <Row
            title="Siam Café · Static QR"
            detail="ระบุจำนวนเงินเองก่อนยืนยัน"
            onClick={() => go("W04", undefined, "static")}
          />
          <Row
            title="QR หมดอายุ / ไม่ถูกต้อง"
            detail="ทดลองสถานะที่ไม่สามารถชำระได้"
            onClick={() => setError(true)}
          />
        </div>
      </Section>
      {error && (
        <Info tone="error">QR นี้หมดอายุหรือไม่ถูกต้อง กรุณาขอ QR ใหม่จากร้านค้า</Info>
      )}
    </>
  );
}
function Payment() {
  const { state, user, route, go, update } = useApp();
  const sale = state.sales.find((s) => s.id === (route.id || "POS-102"));
  const isStatic = route.mode === "static";
  const [amount, setAmount] = useState(String((sale?.amount || 6500) / 100)),
    [outcome, setOutcome] = useState<Outcome>("completed"),
    [error, setError] = useState("");
  const n = /^\d+(\.\d{1,2})?$/.test(amount)
    ? Math.round(Number(amount) * 100)
    : 0;
  const balance = state.balances[user.id] || 0;
  const unknown = state.transactions.find(
    (t) =>
      t.user === user.id &&
      t.kind === "payment" &&
      ((sale && t.sale === sale.id) || (!sale && !t.sale)) &&
      ["pending", "paid", "reversing"].includes(t.status),
  );
  if (user.status === "suspended") return <Denied />;
  const valid =
    n > 0 &&
    n <= balance &&
    state.merchantActive &&
    (isStatic || sale?.qr === "active");
  return (
    <>
      <div className="stack">
        <p className="eyebrow">ชำระเงินให้ร้านค้า</p>
        <h1>Siam Café</h1>
        <Badge status="active">
          {isStatic ? "Static QR · ระบุยอดเอง" : "Dynamic QR · ยอดคงที่"}
        </Badge>
      </div>
      {isStatic ? (
        <Field label="จำนวนเงินที่ต้องชำระ (บาท)">
          <input
            inputMode="decimal"
            className="money-input"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </Field>
      ) : (
        <div>
          <p className="muted">จำนวนเงินที่ต้องชำระ</p>
          <p className="result-amount">{money(n)}</p>
        </div>
      )}
      <Details
        rows={[
          ["ช่องทางชำระเงิน", "Siam Wallet"],
          ["ยอดเงินปัจจุบัน", money(balance)],
          ["ยอดคงเหลือหลังชำระ", n <= balance ? money(balance - n) : "ไม่เพียงพอ"],
        ]}
      />
      {n > balance && (
        <Info tone="error">
          ยอดเงินไม่เพียงพอ กรุณาเติมอย่างน้อย {money(n - balance)}
          <TextLink onClick={() => go("W02")}>เติมเงิน</TextLink>
        </Info>
      )}
      {!state.merchantActive && (
        <Info tone="error">ร้านค้าถูกระงับ ไม่สามารถรับชำระได้</Info>
      )}
      {unknown ? (
        <Info tone="warning">
          รายการก่อนหน้ายังไม่สิ้นสุด ห้ามชำระซ้ำ
          <TextLink onClick={() => go("W05", unknown.id)}>
            ตรวจสอบรายการเดิม
          </TextLink>
        </Info>
      ) : (
        <OutcomeSelect outcome={outcome} onChange={setOutcome} payment />
      )}
      {error && <Info tone="error">{error}</Info>}
      <Footer>
        <Button
          disabled={!valid || !!unknown}
          onClick={() => {
            let id = "";
            try {
              cents(amount);
            } catch (e) {
              setError((e as Error).message);
              return;
            }
            if (
              update((s) => {
                id = perform(s, {
                  kind: "payment",
                  user: user.id,
                  merchant: "Siam Café",
                  source: "Siam Wallet",
                  amount: n,
                  status: outcome,
                  sale: isStatic ? undefined : sale?.id,
                });
              })
            )
              go("W05", id);
          }}
        >
          ยืนยันชำระ {money(n)}
        </Button>
        <Button variant="secondary" onClick={() => go("W03")}>
          ยกเลิก
        </Button>
        <p className="demo-note">ธุรกรรมจำลอง ไม่มีการชำระเงินจริง</p>
      </Footer>
    </>
  );
}
function Result() {
  const { state, user, route, go, update } = useApp();
  const t =
    state.transactions.find((t) => t.id === route.id) ||
    state.transactions.find((t) => t.user === user.id);
  const [resolve, setResolve] = useState(false);
  if (!t || t.user !== user.id) return <Denied />;
  const isPay = t.kind === "payment";
  const title = isPay
    ? paymentLabels[t.status]
    : t.kind === "topup"
      ? (
          {
            completed: "เติมเงินสำเร็จ",
            pending: "กำลังตรวจสอบการเติมเงิน",
            failed: "เติมเงินไม่สำเร็จ",
          } as Record<string, string>
        )[t.status]
      : (
          {
            completed: "ชำระคืนสำเร็จ",
            pending: "กำลังตรวจสอบการชำระคืน",
            failed: "ชำระคืนไม่สำเร็จ",
          } as Record<string, string>
        )[t.status];
  const unknown = ["pending", "paid", "reversing"].includes(t.status);
  return (
    <>
      <div className="result-hero">
        <StatusIcon status={t.status} />
        <h1>{title}</h1>
        <p className="result-amount">{money(t.amount)}</p>
        <p className="muted">
          {unknown
            ? "โปรดตรวจสอบรายการอ้างอิงเดิม ไม่ทำรายการใหม่ระหว่างรอผล"
            : t.status === "failed"
              ? "ยืนยันว่าไม่มีการหักเงินสำเร็จจากรายการนี้"
              : t.kind === "repayment"
                ? `ชำระผ่านบัตรจำลองและเพิ่มยอดเข้า Wallet ของ${nameOf(state, t.recipient!)}`
                : t.status === "reversed"
                  ? "คืนยอดเข้า Wallet แล้ว การคืนยอดนี้ไม่ใช่ Refund"
                  : isPay
                    ? "หักยอดจาก Wallet และโอนให้ร้านค้าสำเร็จแล้ว"
                    : "เพิ่มยอดเข้ากระเป๋าเงินเรียบร้อยแล้ว"}
        </p>
      </div>
      <Details
        rows={[
          [
            t.kind === "repayment" ? "ผู้รับเงิน" : "รายการ",
            t.kind === "repayment"
              ? nameOf(state, t.recipient!)
              : t.merchant || "เติมเงินเข้ากระเป๋า",
          ],
          ["ช่องทาง", t.source],
          ["วัน–เวลา", date(t.at) + " " + time(t.at) + " น."],
          ["หมายเลขอ้างอิง", t.id],
          ["ยอด Wallet หลังรายการ", money(t.after)],
        ]}
      />
      <Footer>
        {unknown && (
          <Button onClick={() => setResolve(true)}>ตรวจสอบผลรายการเดิม</Button>
        )}
        <Button
          variant={unknown ? "secondary" : "primary"}
          onClick={() => go("W07", t.id)}
        >
          ดูรายละเอียดธุรกรรม
        </Button>
        <Button
          variant="secondary"
          onClick={() => go(t.kind === "repayment" ? "G05" : "H01", t.expense)}
        >
          กลับ{t.kind === "repayment" ? "รายละเอียดรายจ่าย" : "หน้าหลัก"}
        </Button>
      </Footer>
      {resolve && (
        <Sheet title="ตรวจสอบผลจำลอง" onClose={() => setResolve(false)}>
          <p className="muted">ใช้หมายเลขอ้างอิงเดิม ไม่มีการสร้างคำสั่งชำระใหม่</p>
          {t.status !== "reversing" && (
            <Button
              onClick={() => {
                if (
                  update(
                    (s) => resolveTransaction(s, t.id, "completed"),
                    "ยืนยันผลสำเร็จแล้ว",
                  )
                )
                  setResolve(false);
              }}
            >
              จำลอง: ได้รับผลสำเร็จ
            </Button>
          )}
          <Button
            variant="secondary"
            onClick={() => {
              if (
                update(
                  (s) =>
                    resolveTransaction(
                      s,
                      t.id,
                      t.status === "pending" ? "failed" : "reversed",
                    ),
                  "ตรวจสอบผลแล้ว",
                )
              )
                setResolve(false);
            }}
          >
            {t.status === "pending"
              ? "จำลอง: ยืนยันล้มเหลว ไม่มีการหักเงิน"
              : "จำลอง: โอนล้มเหลว และคืนยอดสำเร็จ"}
          </Button>
          <Button variant="quiet" onClick={() => setResolve(false)}>
            ยังไม่ทราบผล · รอต่อ
          </Button>
        </Sheet>
      )}
    </>
  );
}
function History() {
  const { state, user, route, go } = useApp();
  const [tab, setTab] = useState(
      route.mode === "payments" ? "payments" : "ledger",
    ),
    [type, setType] = useState("all"),
    [status, setStatus] = useState("all"),
    [day, setDay] = useState("all");
  const rows = state.transactions.filter(
    (t) =>
      (t.user === user.id || (tab === "ledger" && t.recipient === user.id)) &&
      (type === "all" || t.kind === type) &&
      (status === "all" || t.status === status) &&
      (day === "all" || date(t.at) === date(NOW)),
  );
  return (
    <>
      <Tabs
        items={[
          { id: "ledger", label: "รายการเดินบัญชี" },
          { id: "payments", label: "การชำระ / คืนเงิน" },
        ]}
        current={tab}
        onChange={setTab}
      />
      <div className="two-col">
        <Field label="ประเภทรายการ">
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="all">ทั้งหมด</option>
            <option value="payment">ชำระร้านค้า</option>
            <option value="topup">เติมเงิน</option>
            <option value="repayment">ชำระคืนกลุ่ม</option>
          </select>
        </Field>
        <Field label="ช่วงวันที่">
          <select value={day} onChange={(e) => setDay(e.target.value)}>
            <option value="all">ทุกวัน</option>
            <option value="today">วันนี้ (จำลอง)</option>
          </select>
        </Field>
      </div>
      {tab === "payments" && (
        <Field label="สถานะ">
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">ทุกสถานะ</option>
            {Object.entries(paymentLabels).map(([id, l]) => (
              <option key={id} value={id}>
                {l}
              </option>
            ))}
          </select>
        </Field>
      )}
      {tab === "ledger" ? (
        <div className="list">
          {state.ledger
            .filter(
              (l) =>
                l.user === user.id &&
                rows.some(
                  (t) =>
                    t.id === l.tx ||
                    state.refunds.some((r) => r.id === l.tx && r.tx === t.id),
                ),
            )
            .map((l) => (
              <Row
                key={l.id}
                title={l.title}
                detail={date(l.at) + " · " + time(l.at) + " น."}
                icon={
                  l.amount > 0 ? (
                    <ArrowDownLeft size={20} />
                  ) : (
                    <ArrowUpRight size={20} />
                  )
                }
                end={
                  <span
                    className={"amount " + (l.amount > 0 ? "positive" : "")}
                  >
                    {l.amount > 0 ? "+" : "−"}
                    {money(Math.abs(l.amount))}
                  </span>
                }
                onClick={() =>
                  state.transactions.find((t) => t.id === l.tx)?.recipient ===
                  user.id
                    ? go(
                        "G05",
                        state.transactions.find((t) => t.id === l.tx)?.expense,
                      )
                    : go(
                        "W07",
                        state.refunds.find((r) => r.id === l.tx)?.tx || l.tx,
                      )
                }
              />
            ))}
        </div>
      ) : (
        <div className="list">
          {rows.map((t) => (
            <Row
              key={t.id}
              title={
                t.kind === "payment"
                  ? t.merchant
                  : t.kind === "topup"
                    ? "เติมเงิน"
                    : "ชำระคืนค่าใช้จ่ายกลุ่ม"
              }
              detail={
                <>
                  {t.id}
                  <br />
                  {time(t.at)} น. ·{" "}
                  <Badge status={t.status}>
                    {t.kind === "payment" ? paymentLabels[t.status] : undefined}
                  </Badge>
                </>
              }
              end={<span className="amount">{money(t.amount)}</span>}
              onClick={() => go("W07", t.id)}
            />
          ))}
        </div>
      )}
      {!rows.length && (
        <Empty title="ไม่พบรายการตามเงื่อนไข">ลองเปลี่ยนประเภท วันที่ หรือสถานะ</Empty>
      )}
    </>
  );
}
function TransactionDetails() {
  const { state, user, route, go, update } = useApp();
  const [dispute, setDispute] = useState<string | null>(null);
  const t =
    state.transactions.find((t) => t.id === route.id) ||
    state.transactions.find((t) => t.user === user.id);
  if (!t || t.user !== user.id) return <Denied />;
  const refs = state.refunds.filter((r) => r.tx === t.id);
  const unknown = ["pending", "paid", "reversing"].includes(t.status);
  return (
    <>
      <div className="stack">
        <div className="inline">
          <Badge status={t.status}>
            {t.kind === "payment" ? paymentLabels[t.status] : undefined}
          </Badge>
        </div>
        <h1>
          {t.merchant ||
            (t.kind === "topup" ? "เติมเงินเข้ากระเป๋า" : "ชำระคืนค่าใช้จ่ายกลุ่ม")}
        </h1>
        <p className="result-amount">{money(t.amount)}</p>
      </div>
      <Details
        rows={[
          ["หมายเลขอ้างอิง", t.id],
          ["เวลาเริ่มรายการ", date(t.at) + " " + time(t.at) + " น."],
          ["ช่องทาง", t.source],
          ...(t.kind === "payment"
            ? [
                [
                  "การโอนให้ร้านค้า",
                  t.status === "completed"
                    ? "โอนสำเร็จแล้ว"
                    : ["paid"].includes(t.status)
                      ? "รอโอนให้ร้าน"
                      : ["reversing", "reversed"].includes(t.status)
                        ? "โอนล้มเหลว"
                        : "ยังไม่เริ่ม",
                ] as [string, string],
              ]
            : []),
          ...(t.recipient
            ? [["ผู้รับ", nameOf(state, t.recipient)] as [string, string]]
            : []),
        ]}
      />
      <Section title="ลำดับสถานะ">
        <ol className="timeline">
          <li>
            เริ่มรายการจำลอง<small>{time(t.at)} น.</small>
          </li>
          <li>
            {t.kind === "payment"
              ? paymentLabels[t.status]
              : t.status === "completed"
                ? "ยืนยันผลสำเร็จ"
                : t.status === "failed"
                  ? "ยืนยันไม่สำเร็จ"
                  : "รอตรวจสอบผล"}
            <small>
              {t.completedAt ? time(t.completedAt) + " น." : "อ้างอิงรายการเดิม"}
            </small>
          </li>
        </ol>
      </Section>
      {t.kind === "payment" && (
        <Section title="คำขอคืนเงิน">
          {refs.length ? (
            <div className="list">
              {refs.map((r) => (
                <div className="stack panel" key={r.id}>
                  <div className="review-heading">
                    <strong>{r.id}</strong>
                    <Badge status={r.status} />
                  </div>
                  <p>
                    {money(r.amount)} · {r.reason}
                  </p>
                  {r.note && <p className="muted">ผลพิจารณา: {r.note}</p>}
                  {r.history?.map((text, i) => (
                    <p className="file-note" key={i}>
                      {text}
                    </p>
                  ))}
                  {r.finalDecision && (
                    <Info>ผลพิจารณาสุดท้าย ไม่สามารถยื่นคำขอซ้ำเพื่อเปลี่ยนผลเดิม</Info>
                  )}
                  {r.status === "processing" && (
                    <Info>อนุมัติแล้ว แต่ยังไม่มีการคืนเงินสำเร็จ</Info>
                  )}
                  {r.status === "rejected" &&
                    !r.dispute &&
                    !r.finalDecision && (
                      <Button
                        variant="secondary"
                        onClick={() => setDispute(r.id)}
                      >
                        แจ้งข้อพิพาทต่อผู้ดูแลระบบ
                      </Button>
                    )}
                  {r.dispute && (
                    <Info>
                      ข้อพิพาท:{" "}
                      {r.reviewedBy === "admin" && r.decision === "rejected"
                        ? "Admin ไม่อนุมัติ"
                        : r.reviewedBy === "admin" && r.decision === "approved"
                          ? "Admin อนุมัติ"
                          : "รอผู้ดูแลระบบพิจารณา"}
                    </Info>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">ยังไม่มีคำขอคืนเงินสำหรับรายการนี้</p>
          )}
        </Section>
      )}
      <Footer>
        {unknown && (
          <Button onClick={() => go("W05", t.id)}>ตรวจสอบสถานะรายการเดิม</Button>
        )}
        {t.kind === "payment" &&
          t.status === "completed" &&
          refundRemaining(state, t.id) > 0 &&
          !refs.some((r) =>
            [
              "pending",
              "exception",
              "processing",
              "failed",
              "rejected",
            ].includes(r.status),
          ) && (
            <Button onClick={() => go("W09", t.id)}>ขอคืนเงินสำหรับรายการนี้</Button>
          )}
        {t.expense && (
          <Button variant="secondary" onClick={() => go("G05", t.expense)}>
            ดูรายจ่ายกลุ่ม
          </Button>
        )}
      </Footer>
      {dispute && (
        <Sheet title="แจ้งข้อพิพาทคืนเงิน" onClose={() => setDispute(null)}>
          <Form
            onSubmit={(f) => {
              if (
                update((s) => {
                  const r = s.refunds.find((r) => r.id === dispute)!;
                  r.dispute = true;
                  r.disputeReason = value(f, "reason");
                  notify(s, "admin", "มีข้อพิพาทคืนเงิน", "D05", r.id);
                }, "ส่งข้อพิพาทแล้ว")
              )
                setDispute(null);
            }}
          >
            <Field label="เหตุผลที่ขอให้พิจารณาใหม่">
              <textarea name="reason" required />
            </Field>
            <Button type="submit">ส่งให้ผู้ดูแลระบบ</Button>
          </Form>
        </Sheet>
      )}
    </>
  );
}
function RefundRequest() {
  const { state, user, route, update, go } = useApp();
  const t =
    state.transactions.find((t) => t.id === route.id) ||
    state.transactions.find(
      (t) =>
        t.user === user.id && t.kind === "payment" && t.status === "completed",
    );
  const [amount, setAmount] = useState(
      String((t ? refundRemaining(state, t.id) : 0) / 100),
    ),
    [itemId, setItemId] = useState(""),
    [quantity, setQuantity] = useState(1),
    [late, setLate] = useState(false),
    [error, setError] = useState("");
  if (
    !t ||
    t.user !== user.id ||
    t.status !== "completed" ||
    t.kind !== "payment"
  )
    return <Denied />;
  const sale = state.sales.find((s) => s.id === t.sale);
  const isLate = late || NOW - (t.completedAt || t.at) > 600000;
  const remaining = refundRemaining(state, t.id);
  let itemAmount = 0,
    itemError = "";
  if (itemId) {
    try {
      itemAmount = refundItemQuote(state, t.id, itemId, quantity).amount;
    } catch (e) {
      itemError = (e as Error).message;
    }
  }
  return (
    <>
      <Panel>
        <Row
          title={t.merchant}
          detail={t.id}
          end={<span className="amount">{money(t.amount)}</span>}
        />
        <Badge status={isLate ? "exception" : "pending"}>
          {isLate ? "ส่ง Admin · กรณีพิเศษ" : "ส่งคำขอให้ร้านค้า"}
        </Badge>
      </Panel>
      <Info>
        ยื่นภายใน 10 นาทีจากเวลาชำระและโอนสำเร็จ ร้านค้าจะพิจารณา เกินเวลาส่ง Admin
        เป็นกรณีพิเศษ การอนุมัติไม่ใช่การคืนเงินสำเร็จ
      </Info>
      <Form
        onSubmit={(f) => {
          setError("");
          try {
            const n = itemId
              ? refundItemQuote(state, t.id, itemId, quantity).amount
              : cents(amount);
            if (n <= 0) throw Error("ยอดคำขอต้องมากกว่า 0");
            if (n > remaining) throw Error("จำนวนเงินเกินยอดที่ขอคืนได้");
            if (!value(f, "reason")) throw Error("กรุณาระบุเหตุผล");
            if (
              state.refunds.some(
                (r) =>
                  r.tx === t.id &&
                  [
                    "pending",
                    "exception",
                    "processing",
                    "failed",
                    "rejected",
                  ].includes(r.status),
              )
            )
              throw Error("มีคำขอเดิมที่ยังไม่สิ้นสุด");
            if (
              update((s) => {
                const id = nextId(s, "REF");
                s.refunds.unshift({
                  id,
                  tx: t.id,
                  user: user.id,
                  amount: n,
                  reason: value(f, "reason"),
                  evidence: (f.get("evidence") as File)?.name || undefined,
                  itemQty: itemId ? quantity : 0,
                  itemId: itemId || undefined,
                  status: isLate ? "exception" : "pending",
                  note: "",
                  dispute: isLate,
                });
                notify(
                  s,
                  isLate ? "admin" : "owner",
                  "มีคำขอคืนเงินใหม่",
                  isLate ? "D05" : "M06",
                  id,
                );
              }, "ส่งคำขอคืนเงินแล้ว")
            )
              go("W07", t.id);
          } catch (e) {
            setError((e as Error).message);
          }
        }}
      >
        {sale && (
          <Field label="รูปแบบการคืนเงิน">
            <select
              value={itemId}
              onChange={(e) => {
                setItemId(e.target.value);
                setQuantity(1);
              }}
            >
              <option value="">คืนเฉพาะเงิน · ระบุจำนวนเงิน</option>
              {sale.items.map((i) => (
                <option key={i.id} value={i.id}>
                  คืนสินค้า · {i.name}
                </option>
              ))}
            </select>
          </Field>
        )}
        {itemId ? (
          <>
            <Field label="จำนวนสินค้าที่ขอคืน">
              <input
                type="number"
                min="1"
                step="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
            </Field>
            <Details
              rows={[
                ["ยอดคืนตามรายการขาย", money(itemAmount)],
                ["ยอดยังขอคืนได้", money(remaining)],
              ]}
            />
            <p className="muted">
              คำนวณจากราคาขายหลังส่วนลดและหน่วยที่ยังไม่คืน ไม่เปลี่ยนยอดขายเดิม
            </p>
            {itemError && <Info tone="error">{itemError}</Info>}
          </>
        ) : (
          <Field label={`จำนวนเงินที่ขอคืน (สูงสุด ${money(remaining)})`}>
            <input
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </Field>
        )}
        <Field label="เหตุผลการขอคืนเงิน">
          <textarea
            name="reason"
            required
            defaultValue="ได้รับเครื่องดื่มไม่ตรงตามรายการที่ตกลง"
          />
        </Field>
        <Field
          label="หลักฐานประกอบ (ไม่บังคับ · 1 ไฟล์)"
          hint="ใช้เพียงชื่อไฟล์สำหรับต้นแบบ ไม่มีการอัปโหลด"
        >
          <input type="file" name="evidence" accept="image/*,.pdf" />
        </Field>
        <details className="demo-control">
          <summary>กรณีตัวอย่าง</summary>
          <label className="check-row">
            <input
              type="checkbox"
              checked={late}
              onChange={(e) => setLate(e.target.checked)}
            />
            จำลองการยื่นเกิน 10 นาที
          </label>
        </details>
        {error && <Info tone="error">{error}</Info>}
        <Button type="submit">ยืนยันส่งคำขอคืนเงิน</Button>
      </Form>
    </>
  );
}
export function WalletScreens() {
  const { route } = useApp();
  switch (route.screen) {
    case "W01":
      return <Overview />;
    case "W02":
      return <Topup />;
    case "W03":
      return <Scanner />;
    case "W04":
      return <Payment />;
    case "W05":
      return <Result />;
    case "W06":
      return <History />;
    case "W07":
      return <TransactionDetails />;
    case "W09":
      return <RefundRequest />;
    default:
      return <Denied />;
  }
}
