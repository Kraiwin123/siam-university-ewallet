import { useState } from "react";
import {
  ClipboardList,
  Scale,
  Users,
  Store,
  ReceiptText,
  Newspaper,
  Ticket,
  ShieldCheck,
  Eye,
  Plus,
} from "lucide-react";
import { useApp } from "../app";
import {
  money,
  date,
  time,
  NOW,
  nameOf,
  nextId,
  notify,
  refundRemaining,
  approveRefund,
  type News,
  activeTicket,
} from "../model";
import {
  Button,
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
  Sheet,
  TextLink,
  Denied,
  Panel,
} from "../ui";
import { RefundProcessing } from "./merchant";
function Dashboard() {
  const { state, user, go, update } = useApp();
  const [view, setView] = useState(""),
    [entity, setEntity] = useState(""),
    [reference, setReference] = useState(""),
    [lookup, setLookup] = useState(""),
    [reason, setReason] = useState(""),
    [page, setPage] = useState(0),
    [userQuery, setUserQuery] = useState("");
  const pageSize = 10;
  const query = userQuery.trim().toLowerCase();
  const matchingUsers = query ? state.users.filter(u => [u.id, u.name, u.email].some(v => v.toLowerCase().includes(query))) : [];
  const exceptions = state.transactions.filter(t => ["pending", "paid", "reversing", "failed"].includes(t.status));
  const queueCases = !state.merchantActive && !state.users.some(u => ["owner", "staff"].includes(u.role) && u.status === "active") ? state.tickets.filter(activeTicket) : [];
  const found = lookup ? state.transactions.find(t => t.id.toLowerCase() === lookup.toLowerCase()) : undefined;
  const transactionKinds = { payment: "ชำระเงิน", topup: "เติมเงิน", repayment: "ชำระคืนค่าใช้จ่ายกลุ่ม" };
  const open = (v: string) => { setView(v); setPage(0); setEntity(""); setReference(""); setLookup(""); setReason(""); setUserQuery(""); };
  const pending = state.applications.filter(
    (a) => a.status === "pending",
  ).length;
  const disputes =
    state.refunds.filter((r) => r.dispute && !r.decision).length +
    state.expenses.filter((e) => e.dispute).length;
  return (
    <>
      <div>
        <h1>ภาพรวมงานดูแล</h1>
        <p className="muted">
          ข้อมูลปัจจุบัน ณ {date(NOW)} {time(NOW)} น.
        </p>
      </div>
      <div className="two-col admin-worklist">
        <div className="metric">
          <small>คำขอร้านค้ารอพิจารณา</small>
          <strong>{pending}</strong>
        </div>
        <div className="metric">
          <small>ข้อพิพาทที่ต้องติดตาม</small>
          <strong>{disputes}</strong>
        </div>
      </div>
      <Section title="งานที่ต้องพิจารณา">
        <div className="list">
          <Row
            icon={<ClipboardList />}
            title="พิจารณาคำขอร้านค้า"
            detail={`${pending} คำขอรอพิจารณา`}
            onClick={() => go("D03")}
          />
          <Row
            icon={<Scale />}
            title="พิจารณาข้อพิพาท"
            detail="คืนเงิน / ค่าใช้จ่ายกลุ่ม"
            onClick={() => go("D05")}
          />
          <Row icon={<ReceiptText />} title="ตรวจสอบธุรกรรมผิดปกติ" detail={`${exceptions.length} รายการที่ตรวจสอบได้`} onClick={() => open("transactions")} />
          <Row icon={<Ticket />} title="คิวกรณีพิเศษ" detail={`${queueCases.length} รายการที่เข้าเงื่อนไขช่วยเหลือ`} onClick={() => open("queues")} />
        </div>
      </Section>
      <Section title="จัดการระบบ">
        <div className="list">
          {[
            ["users", "บัญชีผู้ใช้งาน", Users],
            ["merchants", "สถานะร้านค้า", Store],
            ["audit", "ประวัติการดูแลระบบ", ShieldCheck],
          ].map(([id, title, Icon]) => {
            const I = Icon as typeof Users;
            return (
              <Row
                key={id as string}
                icon={<I />}
                title={title as string}
                onClick={() => open(id as string)}
              />
            );
          })}
        </div>
      </Section>
      <Info>
        พื้นที่จำลองนี้แสดงเฉพาะหมวดงานที่ได้รับสิทธิ์ ไม่มีการแก้ยอดเงินหรือกำหนดผลธุรกรรมด้วยผู้ดูแล
      </Info>
      {view && (
        <Sheet
          title={
            {
              users: "บัญชีผู้ใช้งาน",
              merchants: "สถานะร้านค้า",
              transactions: "ตรวจสอบธุรกรรมผิดปกติ",
              content: "ตรวจสอบเนื้อหา",
              queues: "คิวกรณีพิเศษ",
              audit: "ประวัติการดูแลระบบ",
            }[view] || ""
          }
          onClose={() => {
            setView("");
            setEntity("");
          }}
        >
          {view === "users" && (
            <>
              <Field label="ค้นหาบัญชีด้วยชื่อ รหัส หรืออีเมล"><input type="search" value={userQuery} onChange={e => { setUserQuery(e.target.value); setEntity(""); setPage(0); }} /></Field>
              {!query ? <p className="muted">ระบุข้อมูลเพื่อค้นหาเฉพาะบัญชีที่ต้องจัดการ</p> : matchingUsers.length === 0 ? <Empty title="ไม่พบบัญชี" /> : <div className="list">
                {matchingUsers.slice(page * pageSize, (page + 1) * pageSize).map((u) => (
                  <Row
                    key={u.id}
                    title={u.name}
                    detail={"รหัสบัญชี " + u.id}
                    end={<Badge status={u.status} />}
                    onClick={() => setEntity(u.id)}
                  />
                ))}
              </div>}
              {matchingUsers.length > pageSize && <div className="admin-pager"><Button variant="secondary" disabled={page === 0} onClick={() => setPage(p => p - 1)}>ก่อนหน้า</Button><small>หน้า {page + 1} / {Math.ceil(matchingUsers.length / pageSize)}</small><Button variant="secondary" disabled={(page + 1) * pageSize >= matchingUsers.length} onClick={() => setPage(p => p + 1)}>ถัดไป</Button></div>}
              {entity && (
                <Form
                  key={entity}
                  onSubmit={(f) => {
                    update((s) => {
                      const u = s.users.find((u) => u.id === entity)!;
                      if (u.id === user.id)
                        throw Error("ไม่สามารถเปลี่ยนสถานะตนเอง");
                      u.status = u.status === "active" ? "suspended" : "active";
                      s.audit.unshift(
                        "ปรับสถานะ " + u.name + " · " + value(f, "reason"),
                      );
                    }, "บันทึกสถานะแล้ว");
                    setEntity("");
                  }}
                >
                  <h3>{nameOf(state, entity)}</h3>
                  <Field label="เหตุผลการปรับสถานะ">
                    <textarea name="reason" required />
                  </Field>
                  <Button type="submit" disabled={entity === user.id}>
                    {state.users.find((u) => u.id === entity)!.status ===
                    "active"
                      ? "ระงับบัญชี"
                      : "เปิดใช้งานบัญชี"}
                  </Button>
                </Form>
              )}
            </>
          )}
          {view === "merchants" && (
            <Form
              onSubmit={(f) => {
                update((s) => {
                  s.merchantActive = !s.merchantActive;
                  s.audit.unshift("ปรับสถานะ Siam Café · " + value(f, "reason"));
                }, "บันทึกสถานะร้านค้าแล้ว");
                setView("");
              }}
            >
              <h3>Siam Café</h3>
              <Badge status={state.merchantActive ? "active" : "suspended"} />
              <Field label="เหตุผลการปรับสถานะ">
                <textarea name="reason" required />
              </Field>
              <Button type="submit">
                {state.merchantActive ? "ระงับร้านค้า" : "เปิดใช้งานร้านค้า"}
              </Button>
            </Form>
          )}
          {view === "transactions" && (
            <>
              <Info>แสดงเฉพาะรายการที่ผลไม่สำเร็จหรือยังไม่สิ้นสุด ไม่เปิดยอดกระเป๋า ข้อมูลบัตร หรือประวัติส่วนบุคคลทั้งหมด</Info>
              {exceptions.length ? (
                <>
                  <div className="list">{exceptions.slice(page * pageSize, (page + 1) * pageSize).map(t => (
                    <Row key={t.id} title={t.id} detail={transactionKinds[t.kind]} end={<Badge status={t.status} />} onClick={() => { setReference(t.id); setLookup(""); }} />
                  ))}</div>
                  <div className="admin-pager">
                    <Button variant="secondary" disabled={page === 0} onClick={() => setPage(p => p - 1)}>ก่อนหน้า</Button>
                    <small>หน้า {page + 1} / {Math.ceil(exceptions.length / pageSize)}</small>
                    <Button variant="secondary" disabled={(page + 1) * pageSize >= exceptions.length} onClick={() => setPage(p => p + 1)}>ถัดไป</Button>
                  </div>
                </>
              ) : <Empty title="ไม่มีรายการผิดปกติ" />}
              <Section title="ค้นหาธุรกรรมตามหมายเลขอ้างอิง">
                <Form onSubmit={() => {
                  if (!reference.trim() || !reason.trim()) return;
                  if (update(s => { s.audit.unshift("ตรวจสอบ reference " + reference.trim() + " · เหตุผล: " + reason.trim()); })) setLookup(reference.trim());
                }}>
                  <Field label="หมายเลขอ้างอิง"><input required value={reference} onChange={e => { setReference(e.target.value); setLookup(""); }} /></Field>
                  <Field label="เหตุผลการตรวจสอบ"><textarea required value={reason} onChange={e => { setReason(e.target.value); setLookup(""); }} /></Field>
                  <Button type="submit">ตรวจสอบรายการ</Button>
                </Form>
                {lookup && (found ? <Panel><Details rows={[["หมายเลขอ้างอิง", found.id], ["ประเภท", transactionKinds[found.kind]], ["จำนวนเงิน", money(found.amount)], ["สถานะ", <Badge status={found.status} />], ["เวลารายการ", date(found.at) + " " + time(found.at)]]} /></Panel> : <Empty title="ไม่พบหมายเลขอ้างอิงนี้" />)}
                <p className="muted">ต้นแบบบันทึกเหตุผลในประวัติจำลองเท่านั้น ไม่สามารถกำหนดผลธุรกรรมหรือแก้ยอดเงินได้</p>
              </Section>
            </>
          )}
          {view === "queues" && (
            <>
              <Info>ร้านค้ารับผิดชอบคิวปกติ ผู้ดูแลเข้าถึงเฉพาะคิวเดิมของร้านที่ถูกระงับและไม่มีเจ้าของหรือพนักงานที่ใช้งานได้ในข้อมูลจำลอง</Info>
              {queueCases.length ? (
                <>
                  <div className="list">{queueCases.slice(page * pageSize, (page + 1) * pageSize).map(t => <Row key={t.id} title={t.merchant + " · คิว " + String(t.number).padStart(3, "0")} end={<Badge status={t.status} />} />)}</div>
                  <div className="admin-pager">
                    <Button variant="secondary" disabled={page === 0} onClick={() => setPage(p => p - 1)}>ก่อนหน้า</Button>
                    <small>หน้า {page + 1} / {Math.ceil(queueCases.length / pageSize)}</small>
                    <Button variant="secondary" disabled={(page + 1) * pageSize >= queueCases.length} onClick={() => setPage(p => p + 1)}>ถัดไป</Button>
                  </div>
                  <p className="muted">การยกเลิกคิวกรณีพิเศษพร้อมประวัติสถานะและการตรวจสิทธิ์จริงเป็นงาน Backend ตาม FR-04-30</p>
                </>
              ) : <Empty title="ไม่มีคิวที่ต้องช่วยเหลือ" />}
            </>
          )}
          {view === "audit" &&
            (state.audit.length ? (
              <>
              {state.audit.slice(page * pageSize, (page + 1) * pageSize).map((a, i) => (
                <Row
                  key={i}
                  title={a}
                  detail={date(NOW) + " · ประวัติจำลอง"}
                />
              ))}
              {state.audit.length > pageSize && <div className="admin-pager"><Button variant="secondary" disabled={page === 0} onClick={() => setPage(p => p - 1)}>ก่อนหน้า</Button><small>หน้า {page + 1} / {Math.ceil(state.audit.length / pageSize)}</small><Button variant="secondary" disabled={(page + 1) * pageSize >= state.audit.length} onClick={() => setPage(p => p + 1)}>ถัดไป</Button></div>}
              </>
            ) : (
              <Empty title="ยังไม่มีการดำเนินการของ Admin" />
            ))}
        </Sheet>
      )}
    </>
  );
}
function ApplicationReview() {
  const { state, user, route, update } = useApp();
  const [id, setId] = useState(route.id || ""),
    [decision, setDecision] = useState(""),
    [conflict, setConflict] = useState(false);
  const a = state.applications.find((a) => a.id === id);
  if (!a)
    return (
      <>
        <h1>คำขอเปิดร้านค้า</h1>
        <div className="list">
          {state.applications.map((a) => (
            <Row
              key={a.id}
              title={a.name}
              detail={a.id + " · " + nameOf(state, a.user)}
              end={<Badge status={a.status} />}
              onClick={() => setId(a.id)}
            />
          ))}
        </div>
        {!state.applications.length && <Empty title="ยังไม่มีคำขอ" />}
      </>
    );
  return (
    <>
      <TextLink onClick={() => setId("")}>คำขอทั้งหมด</TextLink>
      <div>
        <p className="eyebrow">พิจารณาร้านค้า</p>
        <h1>{a.name}</h1>
        <Badge status={a.status} />
      </div>
      <Details
        rows={[
          ["หมายเลขคำขอ", a.id],
          ["ผู้สมัคร", nameOf(state, a.user)],
          ["หมวดหมู่", a.category],
          ["ติดต่อ", a.contact],
          ["รายละเอียด", a.details],
          ["ประวัติพิจารณา", a.reason || "ยังไม่มีผลพิจารณา"],
        ]}
      />
      <details className="demo-control">
        <summary>สถานการณ์ผลประโยชน์ทับซ้อน</summary>
        <label className="check-row">
          <input
            type="checkbox"
            checked={conflict}
            onChange={(e) => setConflict(e.target.checked)}
          />
          จำลอง Admin เกี่ยวข้องกับคำขอนี้
        </label>
      </details>
      {conflict && (
        <Info tone="warning">
          มีผลประโยชน์ทับซ้อน ต้องให้ Admin ที่ไม่เกี่ยวข้องเป็นผู้พิจารณา
        </Info>
      )}
      {a.status === "pending" && (
        <div className="button-row">
          <Button
            disabled={conflict || a.user === user.id}
            onClick={() => setDecision("approve")}
          >
            อนุมัติคำขอ
          </Button>
          <Button
            variant="secondary"
            disabled={conflict || a.user === user.id}
            onClick={() => setDecision("reject")}
          >
            ไม่อนุมัติ
          </Button>
        </div>
      )}
      {decision && (
        <Sheet
          title={decision === "approve" ? "ยืนยันอนุมัติร้านค้า" : "ยืนยันไม่อนุมัติ"}
          onClose={() => setDecision("")}
        >
          <Form
            onSubmit={(f) => {
              if (
                update((s) => {
                  const x = s.applications.find((x) => x.id === a.id)!;
                  if (x.status !== "pending" || conflict || x.user === user.id)
                    throw Error("ไม่สามารถพิจารณาคำขอนี้");
                  x.status = decision === "approve" ? "approved" : "rejected";
                  x.reason = value(f, "reason");
                  if (x.status === "approved")
                    s.users.find((u) => u.id === x.user)!.role = "owner";
                  s.audit.unshift("พิจารณา " + x.name + " · " + x.reason);
                  notify(s, x.user, "ผลพิจารณาคำขอร้านค้า", "A06", x.id);
                }, "บันทึกผลพิจารณาแล้ว")
              )
                setDecision("");
            }}
          >
            <Field label="เหตุผล / บันทึกการพิจารณา">
              <textarea name="reason" required />
            </Field>
            <Info>อนุมัติแล้วผู้สมัครจะมีสิทธิ์เจ้าของร้านของตนเองในข้อมูลจำลอง</Info>
            <Button type="submit">ยืนยันผลพิจารณา</Button>
          </Form>
        </Sheet>
      )}
    </>
  );
}
function Disputes() {
  const { state, user, route, update } = useApp();
  const [tab, setTab] = useState(
      route.id?.startsWith("exp") ? "group" : "refund",
    ),
    [id, setId] = useState(route.id || ""),
    [decision, setDecision] = useState(""),
    [conflict, setConflict] = useState(false);
  const r = state.refunds.find(
    (r) => r.id === id && (r.dispute || r.status === "exception"),
  );
  const e = state.expenses.find((e) => e.id === id && e.dispute);
  return (
    <>
      <Tabs
        current={tab}
        onChange={(v) => {
          setTab(v);
          setId("");
          setDecision("");
        }}
        items={[
          { id: "refund", label: "คืนเงิน" },
          { id: "group", label: "ค่าใช้จ่ายกลุ่ม" },
        ]}
      />
      {tab === "refund" ? (
        !r ? (
          <>
            <div className="list">
              {state.refunds
                .filter((r) => r.dispute || r.status === "exception")
                .map((r) => (
                  <Row
                    key={r.id}
                    title={money(r.amount)}
                    detail={r.id + " · " + r.reason}
                    end={<Badge status={r.status} />}
                    onClick={() => setId(r.id)}
                  />
                ))}
            </div>
            {!state.refunds.some(
              (r) => r.dispute || r.status === "exception",
            ) && (
              <Empty title="ยังไม่มีข้อพิพาทคืนเงิน">
                คำขอเกินเวลาและคำขอที่ถูกปฏิเสธแล้วโต้แย้งจะแสดงที่นี่
              </Empty>
            )}
          </>
        ) : (
          <>
            <TextLink onClick={() => setId("")}>รายการข้อพิพาท</TextLink>
            <Panel className="review-summary">
              <p className="muted">ยอดที่ขอคืน</p>
              <p className="result-amount">{money(r.amount)}</p>
              <Badge status={r.status} />
            </Panel>
            <Details
              rows={[
                ["คำขอ", r.id],
                ["ธุรกรรมเดิม", r.tx],
                ["จำนวนเงิน", money(r.amount)],
                ["เหตุผลเดิม", r.reason],
                ["เหตุผลข้อพิพาท", r.disputeReason || "—"],
                ["ผลพิจารณาเดิม", r.note || "ยังไม่ได้พิจารณา"],
                ["หลักฐาน", r.evidence || "ไม่ได้แนบ"],
              ]}
            />
            <RefundProcessing refund={r} />
            {["exception", "rejected"].includes(r.status) && (
              <div className="button-row">
                <Button
                  disabled={conflict || r.user === user.id}
                  onClick={() => setDecision("refund-approve")}
                >
                  อนุมัติคืนเงิน
                </Button>
                <Button
                  variant="secondary"
                  disabled={conflict || r.user === user.id}
                  onClick={() => setDecision("refund-reject")}
                >
                  ไม่อนุมัติ
                </Button>
              </div>
            )}
          </>
        )
      ) : !e ? (
        <>
          <div className="list">
            {state.expenses
              .filter((e) => e.dispute)
              .map((e) => (
                <Row
                  key={e.id}
                  title={e.title}
                  detail={e.disputeReason}
                  end={<Badge status="exception">เปิดข้อพิพาท</Badge>}
                  onClick={() => setId(e.id)}
                />
              ))}
          </div>
          {!state.expenses.some((e) => e.dispute) && (
            <Empty title="ยังไม่มีข้อพิพาทกลุ่ม" />
          )}
        </>
      ) : (
        <>
          <TextLink onClick={() => setId("")}>รายการข้อพิพาท</TextLink>
          <h2>{e.title}</h2>
          <Details
            rows={[
              ["ผู้สำรองจ่าย", nameOf(state, e.payer)],
              ["ผู้แจ้ง", nameOf(state, e.reporter!)],
              ["เหตุผล", e.disputeReason || "—"],
              ["สถานะรายจ่าย", e.attempted ? "ล็อกยอดแล้ว" : "ยังไม่มีการเริ่มชำระคืน"],
            ]}
          />
          <Info>
            ยกเว้นได้เฉพาะหนี้ที่ค้างทั้งส่วน มีความยินยอมสองฝ่าย
            และไม่มีรายการชำระรอผลหรือสำเร็จ ไม่เกิดรายการ Wallet
          </Info>
          {e.shares
            .filter((s) => s.status === "unpaid")
            .map((sh) => {
              const eligible =
                e.attempted &&
                sh.amount > 0 &&
                sh.payerConsent &&
                sh.debtorConsent &&
                !state.transactions.some(
                  (t) =>
                    t.expense === e.id &&
                    t.user === sh.user &&
                    ["pending", "completed"].includes(t.status),
                );
              return (
                <div key={sh.user} className="list">
                  <Row
                    title={nameOf(state, sh.user) + " · " + money(sh.amount)}
                    detail={`ผู้สำรองจ่าย ${sh.payerConsent ? "ยินยอม" : "ยังไม่ยินยอม"} / ลูกหนี้ ${sh.debtorConsent ? "ยินยอม" : "ยังไม่ยินยอม"}`}
                  />
                  <Button
                    variant="secondary"
                    disabled={
                      !eligible ||
                      conflict ||
                      [e.payer, sh.user, e.reporter].includes(user.id)
                    }
                    onClick={() => setDecision("waive:" + sh.user)}
                  >
                    อนุมัติยกเว้นเต็มส่วน
                  </Button>
                </div>
              );
            })}
          <Button
            disabled={conflict || [e.payer, e.reporter].includes(user.id)}
            onClick={() => setDecision("resolve")}
          >
            ยุติข้อพิพาทพร้อมเหตุผล
          </Button>
        </>
      )}
      {(r || e) && (
        <>
          <details className="demo-control">
            <summary>ตรวจสอบความเป็นกลาง</summary>
            <label className="check-row">
              <input
                type="checkbox"
                checked={conflict}
                onChange={(ev) => setConflict(ev.target.checked)}
              />
              จำลอง Admin มีส่วนเกี่ยวข้อง
            </label>
          </details>
          {conflict && (
            <Info tone="warning">ไม่สามารถพิจารณา ต้องส่งให้ผู้ดูแลที่ไม่เกี่ยวข้อง</Info>
          )}
        </>
      )}
      {decision && (
        <Sheet title="ยืนยันผลพิจารณา" onClose={() => setDecision("")}>
          <Form
            onSubmit={(f) => {
              if (
                update((s) => {
                  if (conflict) throw Error("ผู้พิจารณาต้องไม่มีส่วนเกี่ยวข้อง");
                  const reason = value(f, "reason");
                  if (decision.startsWith("refund") && r) {
                    const x = s.refunds.find((x) => x.id === r.id)!;
                    if (decision === "refund-approve") {
                      approveRefund(s, x.id, reason, true);
                    } else {
                      x.status = "rejected";
                      x.decision = "rejected";
                      x.dispute = false;
                      x.finalDecision = true;
                      x.reviewedBy = "admin";
                      x.history = [
                        ...(x.history || []),
                        ...(x.note ? [x.note] : []),
                        "Admin ไม่อนุมัติ · " + reason,
                      ];
                    }
                    x.note = reason;
                    notify(s, x.user, "ผลพิจารณาข้อพิพาทคืนเงิน", "W07", x.tx);
                  } else if (e) {
                    const x = s.expenses.find((x) => x.id === e.id)!;
                    if (decision.startsWith("waive:")) {
                      const sh = x.shares.find(
                        (sh) => sh.user === decision.split(":")[1],
                      )!;
                      if (
                        !x.attempted ||
                        !x.dispute ||
                        sh.status !== "unpaid" ||
                        !sh.payerConsent ||
                        !sh.debtorConsent
                      )
                        throw Error("เงื่อนไขยกเว้นไม่ครบ");
                      sh.status = "waived";
                    } else {
                      x.dispute = false;
                      if (
                        x.shares.every((sh) =>
                          ["self", "settled", "waived"].includes(sh.status),
                        )
                      )
                        x.status = "completed";
                    }
                    x.resolution = reason;
                    for (const sh of x.shares)
                      notify(s, sh.user, "ผลพิจารณาข้อพิพาทกลุ่ม", "G05", x.id);
                  }
                  s.audit.unshift("พิจารณาข้อพิพาท " + id + " · " + reason);
                }, "บันทึกผลพิจารณาแล้ว")
              ) {
                setDecision("");
                if (decision === "resolve") setId("");
              }
            }}
          >
            <Field label="เหตุผลการพิจารณา">
              <textarea name="reason" required />
            </Field>
            <Button type="submit">ยืนยันผลพิจารณา</Button>
          </Form>
        </Sheet>
      )}
    </>
  );
}
function Executive() {
  const { state } = useApp();
  const [period, setPeriod] = useState("month");
  const tx = state.transactions.filter(
    (t) => t.kind === "payment" && t.status === "completed",
  );
  const refund = state.refunds
    .filter((r) => r.status === "succeeded")
    .reduce((n, r) => n + r.amount, 0);
  const people = new Set(tx.map((t) => t.user)).size;
  const enough = people >= 5;
  return (
    <>
      <div>
        <p className="eyebrow">ภาพรวมระดับมหาวิทยาลัย</p>
        <h1>รายงานผู้บริหาร</h1>
      </div>
      <Tabs
        current={period}
        onChange={setPeriod}
        items={[
          { id: "month", label: "รายเดือน" },
          { id: "all", label: "ตลอดโครงการ" },
        ]}
      />
      {period === "month" && (
        <Field label="เดือนรายงาน">
          <select>
            <option>ธันวาคม 2569</option>
          </select>
        </Field>
      )}
      <p className="muted">
        ข้อมูลสมมติ ·{" "}
        {period === "month"
          ? "1–3 ธันวาคม 2569"
          : "ตั้งแต่เริ่มชุดข้อมูลถึง 3 ธันวาคม 2569"}
      </p>
      <Info>
        ปกปิดตัวชี้วัดที่เกี่ยวกับบุคคลเมื่อมีน้อยกว่า 5 คน รวมค่าที่ใช้อนุมานย้อนกลับ ไม่แสดง 0
        แทนข้อมูลที่ถูกปกปิด และไม่มีรายละเอียดรายบุคคล ร้านค้า หรือกลุ่ม
      </Info>
      <Section title="ผลรวมตามช่วงเวลา">
        <p className="muted">เครื่องหมาย — หมายถึงข้อมูลไม่เพียงพอหรือไม่มีตัวชี้วัดในชุดข้อมูลจำลอง ไม่ใช่ยอดศูนย์</p>
        <div className="two-col">
          <div className="metric">
            <small>ยอดชำระสำเร็จ</small>
            <strong className={!enough ? "small-value" : ""}>
              {enough
                ? money(tx.reduce((n, t) => n + t.amount, 0))
                : <span className="metric-unavailable">—</span>}
            </strong>
          </div>
          <div className="metric">
            <small>คืนเงินสำเร็จ</small>
            <strong className={!enough ? "small-value" : ""}>
              {enough ? money(refund) : <span className="metric-unavailable">—</span>}
            </strong>
          </div>
        </div>
        <Details
          rows={[
            ["ผู้ใช้ที่มีธุรกรรม", enough ? people.toString() : <span className="metric-unavailable">—</span>],
            ["จำนวนรายการชำระ", enough ? tx.length.toString() : <span className="metric-unavailable">—</span>],
            [
              "ยอดสุทธิ",
              enough
                ? money(tx.reduce((n, t) => n + t.amount, 0) - refund)
                : <span className="metric-unavailable">—</span>,
            ],
            ["ค่าใช้จ่ายกลุ่ม", <span className="metric-unavailable">—</span>],
            ["การใช้บริการคิว", <span className="metric-unavailable">—</span>],
          ]}
        />
      </Section>
      <Section title="สถานะปัจจุบัน">
        <p className="muted">แยกจากตัวชี้วัดตามช่วงเวลา · {date(NOW)}</p>
        <Details
          rows={[
            ["ร้านที่เปิดใช้งาน", state.merchantActive ? "1 ร้าน" : "0 ร้าน"],
            [
              "โปรโมชันที่เผยแพร่",
              state.merchantActive && state.promotionActive ? "1 รายการ" : "0 รายการ",
            ],
          ]}
        />
      </Section>
    </>
  );
}
function NewsEditor() {
  const { state, user, route, update } = useApp();
  const initial = state.news.find((n) => n.id === route.id);
  const [selected, setSelected] = useState<string | null>(initial?.id || null),
    [title, setTitle] = useState(initial?.title || ""),
    [body, setBody] = useState(initial?.body || ""),
    [category, setCategory] = useState(initial?.category || "ประกาศ"),
    [preview, setPreview] = useState(false),
    [imageName, setImageName] = useState("");
  const n = state.news.find((n) => n.id === selected);
  const open = (n?: News) => {
    setSelected(n?.id || "new");
    setTitle(n?.title || "");
    setBody(n?.body || "");
    setCategory(n?.category || "ประกาศ");
    setImageName(n?.imageName || "");
  };
  const restricted =
    n && ["suspended", "rejected", "pending_review"].includes(n.status);
  const save = (status: News["status"]) => {
    if (!title.trim() || !body.trim()) return;
    let id = selected!;
    if (
      update((s) => {
        if (restricted && status === "published")
          throw Error("ฉบับแก้ไขต้องผ่านการตรวจสอบก่อน");
        const x: News = {
          id: id === "new" ? nextId(s, "NEWS") : id,
          title: title.trim(),
          body: body.trim(),
          category,
          status,
          at: n?.at || NOW,
          imageName,
          reason:
            status === "pending_review"
              ? "ส่งฉบับแก้ไขให้ Admin ตรวจสอบ"
              : n?.reason,
        };
        id = x.id;
        const i = s.news.findIndex((n) => n.id === id);
        if (i < 0) s.news.unshift(x);
        else s.news[i] = x;
        if (status === "pending_review")
          notify(s, "admin", "ข่าวรอตรวจฉบับแก้ไข", "D01");
        s.audit.unshift("ข่าว " + x.title + " · " + status);
      }, "บันทึกข่าวแล้ว")
    )
      setSelected(null);
  };
  if (selected === null)
    return (
      <>
        <div>
          <p className="eyebrow">พื้นที่จัดการเนื้อหา</p>
          <h1>ข่าวสารมหาวิทยาลัย</h1>
        </div>
        <Button onClick={() => open()}>
          <Plus size={20} />
          เขียนข่าวใหม่
        </Button>
        <div className="list">
          {state.news.map((n) => (
            <Row
              key={n.id}
              title={n.title}
              detail={date(n.at) + " · " + n.category}
              end={<Badge status={n.status} />}
              onClick={() => open(n)}
            />
          ))}
        </div>
      </>
    );
  return (
    <>
      <TextLink onClick={() => setSelected(null)}>รายการข่าวทั้งหมด</TextLink>
      <h1>{selected === "new" ? "เขียนข่าวใหม่" : "แก้ไขข่าว"}</h1>
      {n && <Badge status={n.status} />}{" "}
      {restricted && (
        <Info tone="warning">
          {n.reason || "เนื้อหานี้ถูกจำกัดการเผยแพร่"} · แก้ไขแล้วส่งให้ Admin ตรวจสอบ
          ไม่เผยแพร่อัตโนมัติ
        </Info>
      )}
      <Form onSubmit={() => save(restricted ? "pending_review" : "draft")}>
        <Field label="หัวข้อข่าว">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            maxLength={160}
          />
        </Field>
        <Field label="หมวดข่าว">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>ประกาศ</option>
            <option>กิจกรรมนักศึกษา</option>
            <option>คู่มือ</option>
          </select>
        </Field>
        <Field label="เนื้อหาข่าว">
          <textarea
            className="news-body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            rows={10}
          />
        </Field>
        <Field
          label="ภาพประกอบ (ไม่บังคับ)"
          hint="ต้นแบบเก็บชื่อไฟล์เท่านั้น ไม่อัปโหลดหรือเผยแพร่ภาพจริง"
        >
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageName(e.target.files?.[0]?.name || "")}
          />
        </Field>
        {imageName && <p className="file-note">{imageName}</p>}
        <Button
          type="button"
          variant="secondary"
          disabled={!title.trim() || !body.trim()}
          onClick={() => setPreview(true)}
        >
          <Eye size={20} />
          ดูตัวอย่างเนื้อหา
        </Button>
        <Button type="submit">
          {restricted ? "ส่งฉบับแก้ไขให้ตรวจสอบ" : "บันทึกฉบับร่าง"}
        </Button>
        {!restricted && (
          <Button
            type="button"
            disabled={!title.trim() || !body.trim()}
            onClick={() => save("published")}
          >
            เผยแพร่ข่าวจำลอง
          </Button>
        )}
        {n?.status === "published" && (
          <Button
            type="button"
            variant="quiet"
            onClick={() => save("unpublished")}
          >
            ยกเลิกเผยแพร่
          </Button>
        )}
      </Form>
      {preview && (
        <Sheet title="ตัวอย่างก่อนเผยแพร่" onClose={() => setPreview(false)}>
          <article className="article">
            <p className="eyebrow">{category} · ข้อมูลสมมติ</p>
            <h1>{title}</h1>
            {body
              .split("\n")
              .filter(Boolean)
              .map((p, i) => (
                <p key={i}>{p}</p>
              ))}
          </article>
        </Sheet>
      )}
    </>
  );
}
export function AdminScreens() {
  const { route } = useApp();
  switch (route.screen) {
    case "D01":
      return <Dashboard />;
    case "D03":
      return <ApplicationReview />;
    case "D05":
      return <Disputes />;
    case "E01":
      return <Executive />;
    case "N02":
      return <NewsEditor />;
    default:
      return <Denied />;
  }
}
