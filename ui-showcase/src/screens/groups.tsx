import { useState } from "react";
import { Users, Plus, LockKeyhole, Trash2 } from "lucide-react";
import { useApp } from "../app";
import {
  money,
  cents,
  nameOf,
  nextId,
  groupTotals,
  allocate,
  perform,
  notify,
  type Item,
  type Outcome,
} from "../model";
import {
  Button,
  Section,
  Row,
  Info,
  Badge,
  Empty,
  Field,
  FileInput,
  Form,
  value,
  Tabs,
  Details,
  Footer,
  Sheet,
  TextLink,
  CardsSheet,
  CardOptions,
  Denied,
  Confirm,
  IconButton,
} from "../ui";
import { OutcomeSelect } from "./wallet";
function Totals({ group }: { group?: string }) {
  const { state, user } = useApp();
  const t = groupTotals(state, user.id, group);
  return (
    <div className="two-col">
      <div className="metric">
        <small>คุณต้องชำระคืน</small>
        <strong>{money(t.due)}</strong>
      </div>
      <div className="metric">
        <small>คุณรอรับคืน</small>
        <strong>{money(t.receive)}</strong>
      </div>
    </div>
  );
}
function Groups() {
  const { state, user, go, update } = useApp();
  const [create, setCreate] = useState(false);
  const invitations = state.groups.filter(
    (g) => g.invitation?.user === user.id && g.invitation.status === "pending",
  );
  return (
    <>
      <div>
        <p className="eyebrow">แบ่งรายจ่ายให้ชัดเจน</p>
        <h1>กลุ่มของฉัน</h1>
      </div>
      <Totals />
      <Button
        disabled={user.status === "suspended"}
        onClick={() => setCreate(true)}
      >
        <Plus size={20} />
        สร้างกลุ่ม
      </Button>
      {invitations.length > 0 && (
        <Section title="คำเชิญเข้าร่วมกลุ่ม">
          {invitations.map((g) => (
            <div key={g.id} className="panel invitation-card">
              <Row title={g.name} detail={"จาก " + nameOf(state, g.owner)} />
              <div className="button-row">
                <Button
                  variant="secondary"
                  className="service-complete"
                  disabled={user.status === "suspended"}
                  onClick={() =>
                    update((s) => {
                      const x = s.groups.find((x) => x.id === g.id)!;
                      x.members.push(user.id);
                      x.invitation!.status = "accepted";
                    }, "เข้าร่วมกลุ่มแล้ว")
                  }
                >
                  ยอมรับ
                </Button>
                <Button
                  variant="secondary"
                  onClick={() =>
                    update((s) => {
                      s.groups.find((x) => x.id === g.id)!.invitation!.status =
                        "rejected";
                    }, "ปฏิเสธคำเชิญแล้ว")
                  }
                >
                  ปฏิเสธ
                </Button>
              </div>
            </div>
          ))}
        </Section>
      )}
      <Section title="กลุ่มที่เข้าร่วม">
        <div className="list">
          {state.groups
            .filter((g) => g.members.includes(user.id))
            .map((g) => (
              <Row
                key={g.id}
                icon={<Users />}
                title={g.name}
                detail={`${g.members.length} สมาชิก · ${g.closed ? "ปิดกลุ่มแล้ว" : g.owner === user.id ? "คุณเป็นเจ้าของกลุ่ม" : "กลุ่มที่เข้าร่วม"}`}
                end={
                  <span className="amount">
                    {money(groupTotals(state, user.id, g.id).due)}
                  </span>
                }
                onClick={() => go("G02", g.id)}
              />
            ))}
        </div>
        {!state.groups.some((g) => g.members.includes(user.id)) && (
          <Empty title="ยังไม่มีกลุ่ม">สร้างกลุ่มหรือรอรับคำเชิญจากเพื่อน</Empty>
        )}
      </Section>
      {create && (
        <Sheet title="สร้างกลุ่มใหม่" onClose={() => setCreate(false)}>
          <Form
            onSubmit={(f) => {
              let id = "";
              if (
                update((s) => {
                  id = nextId(s, "G");
                  s.groups.push({
                    id,
                    name: value(f, "name"),
                    owner: user.id,
                    members: [user.id],
                    closed: false,
                  });
                })
              )
                go("G02", id);
            }}
          >
            <Field label="ชื่อกลุ่ม">
              <input
                name="name"
                required
                maxLength={80}
                placeholder="เช่น กลุ่มทำรายงาน"
              />
            </Field>
            <Button type="submit">สร้างกลุ่ม</Button>
          </Form>
        </Sheet>
      )}
    </>
  );
}
function GroupDetail() {
  const { state, user, route, go, update } = useApp();
  const g = state.groups.find((g) => g.id === (route.id || "g1"));
  const [members, setMembers] = useState(false),
    [confirm, setConfirm] = useState("");
  if (!g || !g.members.includes(user.id)) return <Denied />;
  const expenses = state.expenses.filter((e) => e.group === g.id);
  const owner = g.owner === user.id;
  const blocked = expenses.some(
    (e) =>
      e.status === "draft" ||
      e.dispute ||
      e.shares.some(
        (sh) =>
          ["unpaid", "pending"].includes(sh.status) && e.status !== "cancelled",
      ),
  );
  return (
    <>
      <div>
        <p className="eyebrow">ค่าใช้จ่ายร่วมกัน</p>
        <h1>{g.name}</h1>
        <TextLink onClick={() => setMembers(true)}>
          {g.members.length} สมาชิก · ดูรายละเอียดกลุ่ม
        </TextLink>
        {g.closed && <Badge status="closed">ปิดกลุ่มแล้ว</Badge>}
      </div>
      <Totals group={g.id} />
      {g.transfer?.status === "pending" && g.transfer.to === user.id && (
        <Info tone="warning">
          คุณได้รับคำขอโอนเจ้าของกลุ่ม
          <div className="button-row">
            <Button
              onClick={() =>
                update((s) => {
                  const x = s.groups.find((x) => x.id === g.id)!;
                  x.owner = user.id;
                  x.transfer!.status = "accepted";
                }, "รับสิทธิ์เจ้าของกลุ่มแล้ว")
              }
            >
              ยอมรับ
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                update((s) => {
                  s.groups.find((x) => x.id === g.id)!.transfer!.status =
                    "rejected";
                }, "ปฏิเสธแล้ว")
              }
            >
              ปฏิเสธ
            </Button>
          </div>
        </Info>
      )}
      <Button
        disabled={g.closed || user.status === "suspended"}
        onClick={() => go("G03", g.id)}
      >
        <Plus size={20} />
        เพิ่มรายจ่าย
      </Button>
      <Section title="รายจ่ายของกลุ่ม">
        <div className="list">
          {expenses.map((e) => {
            const sh = e.shares.find((sh) => sh.user === user.id);
            return (
              <Row
                key={e.id}
                title={e.title}
                detail={
                  <>
                    {nameOf(state, e.payer)} สำรองจ่าย · {money(e.amount)}
                    <br />
                    {e.dispute ? (
                      <Badge status="exception">มีข้อพิพาท · พักการชำระใหม่</Badge>
                    ) : (
                      <Badge status={e.status} />
                    )}
                  </>
                }
                end={
                  <span className="amount">
                    {sh ? money(sh.amount) : "ไม่ได้ร่วม"}
                    {sh && <small>ส่วนของคุณ</small>}
                    <small>{sh && <Badge status={sh.status} />}</small>
                  </span>
                }
                onClick={() => go("G05", e.id)}
              />
            );
          })}
        </div>
        {!expenses.length && (
          <Empty title="ยังไม่มีรายจ่าย">เพิ่มรายจ่ายแรกเพื่อเริ่มแบ่งค่าใช้จ่าย</Empty>
        )}
      </Section>
      {members && (
        <Sheet title="สมาชิกและรายละเอียดกลุ่ม" onClose={() => setMembers(false)}>
          <div className="list">
            {g.members.map((id) => (
              <Row
                key={id}
                title={nameOf(state, id)}
                detail={id === g.owner ? "เจ้าของกลุ่ม" : "สมาชิกที่ยอมรับคำเชิญแล้ว"}
              />
            ))}
          </div>
          {owner && !g.closed && (
            <>
              <Form
                onSubmit={(f) => {
                  if (
                    update((s) => {
                      const x = s.groups.find((x) => x.id === g.id)!;
                      if (x.invitation?.status === "pending")
                        throw Error("มีคำเชิญที่ยังรอคำตอบ");
                      x.invitation = {
                        user: value(f, "invite"),
                        status: "pending",
                      };
                      notify(
                        s,
                        value(f, "invite"),
                        "คำเชิญเข้าร่วม " + g.name,
                        "G01",
                      );
                    }, "ส่งคำเชิญแล้ว")
                  )
                    setMembers(false);
                }}
              >
                <Field label="เชิญสมาชิก">
                  <select name="invite" required defaultValue="">
                    <option value="" disabled>
                      เลือกสมาชิกจำลอง
                    </option>
                    {state.users
                      .filter(
                        (u) =>
                          u.verified &&
                          u.status === "active" &&
                          !g.members.includes(u.id),
                      )
                      .map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.name}
                        </option>
                      ))}
                  </select>
                </Field>
                <Button type="submit" variant="secondary">
                  ส่งคำเชิญ
                </Button>
              </Form>
              {g.members.length > 1 && (
                <Form
                  onSubmit={(f) => {
                    if (
                      update((s) => {
                        s.groups.find((x) => x.id === g.id)!.transfer = {
                          to: value(f, "to"),
                          status: "pending",
                        };
                        notify(
                          s,
                          value(f, "to"),
                          "คำขอโอนเจ้าของกลุ่ม",
                          "G02",
                          g.id,
                        );
                      }, "ส่งคำขอแล้ว ผู้รับต้องยอมรับก่อน")
                    )
                      setMembers(false);
                  }}
                >
                  <Field label="ขอโอนเจ้าของกลุ่มให้">
                    <select name="to">
                      {g.members
                        .filter((id) => id !== user.id)
                        .map((id) => (
                          <option key={id} value={id}>
                            {nameOf(state, id)}
                          </option>
                        ))}
                    </select>
                  </Field>
                  <Button variant="secondary" type="submit">
                    ขอความยินยอมผู้รับ
                  </Button>
                </Form>
              )}
            </>
          )}
          <Info tone="warning">
            {blocked
              ? "ยังมีรายจ่ายร่าง หนี้ค้าง หรือข้อพิพาท จึงยังปิด/ออกจากกลุ่มไม่ได้"
              : owner
                ? "เจ้าของกลุ่มต้องโอนสิทธิ์ก่อนออก หรือปิดกลุ่มเมื่อไม่มีภาระค้าง"
                : "ไม่มีภาระค้างที่ขัดขวางการออกจากกลุ่ม"}
          </Info>
          {!g.closed && (
            <Button
              variant="quiet"
              disabled={blocked}
              onClick={() => {
                setMembers(false);
                setConfirm(owner ? "close" : "leave");
              }}
            >
              {owner ? "ปิดกลุ่ม" : "ออกจากกลุ่ม"}
            </Button>
          )}
        </Sheet>
      )}
      {confirm && (
        <Confirm
          title={confirm === "close" ? "ปิดกลุ่มนี้?" : "ออกจากกลุ่มนี้?"}
          danger
          onClose={() => setConfirm("")}
          onConfirm={() => {
            if (
              update((s) => {
                const x = s.groups.find((x) => x.id === g.id)!;
                if (confirm === "close") x.closed = true;
                else x.members = x.members.filter((id) => id !== user.id);
              }, "บันทึกแล้ว")
            ) {
              setConfirm("");
              go("G01");
            }
          }}
        >
          ประวัติรายจ่ายเดิมยังคงอยู่
        </Confirm>
      )}
    </>
  );
}
function CreateExpense() {
  const { state, user, route, go, update } = useApp();
  const existing = state.expenses.find((e) => e.id === route.id);
  const g = state.groups.find(
    (g) => g.id === (existing?.group || route.id || "g1"),
  );
  const activeMembers =
    g?.members.filter(
      (id) => state.users.find((u) => u.id === id)?.status === "active",
    ) || [];
  const [nextItem, setNextItem] = useState((existing?.items.length || 1) + 1);
  const [items, setItems] = useState<Item[]>(
      existing?.items || [
        {
          id: "item1",
          name: "ค่าอาหาร",
          quantity: 1,
          price: 36000,
          participants: activeMembers,
        },
      ],
    ),
    [source, setSource] = useState(
      existing?.merchant === "Siam Café" ? "internal" : "external",
    ),
    [error, setError] = useState("");
  if (
    !g ||
    !g.members.includes(user.id) ||
    g.closed ||
    user.status === "suspended" ||
    (existing &&
      (existing.payer !== user.id || existing.attempted || existing.dispute))
  )
    return <Denied />;
  const total = items.reduce((n, i) => n + i.price * i.quantity, 0);
  const save = (f: FormData, next: boolean) => {
    setError("");
    let id = existing?.id || "";
    if (
      update(
        (s) => {
          if (
            !items.length ||
            items.some(
              (i) =>
                !i.name.trim() ||
                !Number.isInteger(i.quantity) ||
                i.quantity < 1 ||
                i.price <= 0 ||
                !Number.isSafeInteger(i.price),
            ) ||
            total <= 0
          )
            throw Error("ระบุชื่อ จำนวนเต็ม และราคามากกว่า 0 ให้ครบ");
          const title = value(f, "title");
          const src = source === "internal" ? "Siam Café" : value(f, "source");
          if (!title || !src) throw Error("ระบุชื่อรายจ่ายและแหล่งซื้อ");
          const e = {
            id: id || nextId(s, "EXP"),
            group: g.id,
            title,
            payer: user.id,
            source: src,
            merchant: source === "internal" ? "Siam Café" : undefined,
            items,
            amount: total,
            split: "equal" as const,
            participants: activeMembers,
            shares: allocate(items, activeMembers, "equal", user.id),
            status: "draft" as const,
            dispute: false,
            attempted: false,
            evidence: (f.get("evidence") as File)?.name || existing?.evidence,
          };
          id = e.id;
          const at = s.expenses.findIndex((x) => x.id === id);
          if (at >= 0) s.expenses[at] = e;
          else s.expenses.unshift(e);
        },
        next ? undefined : "บันทึกร่างแล้ว",
      )
    )
      go(next ? "G04" : "G05", id);
  };
  return (
    <>
      <Details
        rows={[
          ["กลุ่ม", g.name],
          ["ผู้สำรองจ่าย", nameOf(state, user.id) + " (คุณ)"],
        ]}
      />
      <Form onSubmit={(f) => save(f, true)}>
        <Field label="ชื่อรายจ่าย">
          <input
            name="title"
            defaultValue={existing?.title || "ค่าอาหารและเครื่องดื่ม"}
            required
            maxLength={100}
          />
        </Field>
        <Field label="ซื้อจาก">
          <select value={source} onChange={(e) => setSource(e.target.value)}>
            <option value="external">ร้านค้าภายนอก / แหล่งอื่น</option>
            <option value="internal">ร้านค้าในระบบ · Siam Café</option>
          </select>
        </Field>
        {source === "external" && (
          <Field label="ชื่อร้าน / แหล่งซื้อ">
            <input
              name="source"
              defaultValue={existing?.source || "ร้านอาหารจำลอง"}
              required
            />
          </Field>
        )}
        <Section title="รายการค่าใช้จ่าย">
          {items.map((item, i) => (
            <div className="expense-item" key={item.id}>
              <div className="section-heading">
                <h3>รายการ {i + 1}</h3>
                <IconButton
                  label={"ลบรายการ " + (i + 1)}
                  disabled={items.length === 1}
                  onClick={() =>
                    setItems(items.filter((x) => x.id !== item.id))
                  }
                  type="button"
                >
                  <Trash2 size={20} />
                </IconButton>
              </div>
              <Field label="ชื่อรายการ">
                <input
                  value={item.name}
                  required
                  onChange={(e) =>
                    setItems(
                      items.map((x) =>
                        x.id === item.id ? { ...x, name: e.target.value } : x,
                      ),
                    )
                  }
                />
              </Field>
              <div className="two-col">
                <Field label="จำนวน">
                  <input
                    type="number"
                    min="1"
                    max="999"
                    step="1"
                    required
                    value={item.quantity}
                    onChange={(e) =>
                      setItems(
                        items.map((x) =>
                          x.id === item.id
                            ? { ...x, quantity: Number(e.target.value) }
                            : x,
                        ),
                      )
                    }
                  />
                </Field>
                <Field label="ราคา / หน่วย (บาท)">
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={item.price / 100}
                    onChange={(e) =>
                      setItems(
                        items.map((x) =>
                          x.id === item.id
                            ? {
                                ...x,
                                price: Math.round(Number(e.target.value) * 100),
                              }
                            : x,
                        ),
                      )
                    }
                  />
                </Field>
              </div>
            </div>
          ))}
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setNextItem(nextItem + 1);
              setItems([
                ...items,
                {
                  id: "item-" + nextItem,
                  name: "",
                  quantity: 1,
                  price: 0,
                  participants: activeMembers,
                },
              ]);
            }}
          >
            <Plus size={18} />
            เพิ่มรายการ
          </Button>
        </Section>
        <Field label="หลักฐาน 1 ไฟล์ (ไม่บังคับ)" hint="เก็บเฉพาะชื่อไฟล์ ไม่มีการอัปโหลด">
          <FileInput name="evidence" accept="image/*,.pdf" />
        </Field>
        <div className="total-summary"><span>ยอดรวมรายจ่าย</span><strong>{money(total)}</strong></div>
        <Info>การบันทึกรายจ่ายไม่สร้างการขายหรือชำระเงินให้ร้านค้า</Info>
        {error && <Info tone="error">{error}</Info>}
        <Button type="submit">ถัดไป · แบ่งค่าใช้จ่าย</Button>
        <Button
          type="button"
          variant="secondary"
          onClick={(e) => {
            const form = e.currentTarget.closest("form")!;
            if (form.reportValidity()) save(new FormData(form), false);
          }}
        >
          บันทึกร่าง
        </Button>
      </Form>
    </>
  );
}
function Split() {
  const { state, user, route, update, go } = useApp();
  const e = state.expenses.find((e) => e.id === route.id);
  const g = state.groups.find((g) => g.id === e?.group);
  const activeMembers =
    g?.members.filter(
      (id) => state.users.find((u) => u.id === id)?.status === "active",
    ) || [];
  const [mode, setMode] = useState<"equal" | "items">(e?.split || "equal"),
    [participants, setParticipants] = useState(
      e?.participants.filter((id) => activeMembers.includes(id)) || [],
    ),
    [items, setItems] = useState(
      e?.items.map((i) => ({
        ...i,
        participants: i.participants.filter((id) => activeMembers.includes(id)),
      })) || [],
    );
  if (
    !e ||
    !g ||
    e.payer !== user.id ||
    e.attempted ||
    e.dispute ||
    user.status !== "active"
  )
    return <Denied />;
  let shares: ReturnType<typeof allocate> = [];
  let error = "";
  try {
    shares = allocate(items, participants, mode, e.payer);
  } catch (x) {
    error = (x as Error).message;
  }
  const toggle = (ids: string[], id: string) =>
    ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  return (
    <>
      <div>
        <h1>{e.title}</h1>
        <p className="result-amount">{money(e.amount)}</p>
      </div>
      <Tabs
        current={mode}
        onChange={setMode}
        items={[
          { id: "equal", label: "หารเท่ากัน" },
          { id: "items", label: "แบ่งตามรายการ" },
        ]}
      />
      {mode === "equal" ? (
        <Section title="เลือกผู้ร่วมรายจ่าย">
          <div className="list">
            {g.members
              .filter(
                (id) =>
                  state.users.find((u) => u.id === id)?.status === "active",
              )
              .map((id) => (
                <label key={id} className="check-row">
                  <input
                    type="checkbox"
                    checked={participants.includes(id)}
                    onChange={() => setParticipants(toggle(participants, id))}
                  />
                  {nameOf(state, id)}
                  {id === e.payer ? " · ผู้สำรองจ่าย" : ""}
                </label>
              ))}
          </div>
        </Section>
      ) : (
        items.map((item) => (
          <Section
            key={item.id}
            title={item.name + " · " + money(item.quantity * item.price)}
          >
            {activeMembers.map((id) => (
              <label key={id} className="check-row">
                <input
                  type="checkbox"
                  checked={item.participants.includes(id)}
                  onChange={() =>
                    setItems(
                      items.map((x) =>
                        x.id === item.id
                          ? { ...x, participants: toggle(x.participants, id) }
                          : x,
                      ),
                    )
                  }
                />
                {nameOf(state, id)}
              </label>
            ))}
          </Section>
        ))
      )}
      <Section title="ตรวจสอบส่วนแบ่ง">
        <div className="list">
          {shares.map((sh) => (
            <Row
              key={sh.user}
              title={nameOf(state, sh.user)}
              detail={
                sh.user === e.payer
                  ? "ส่วนของผู้สำรองจ่าย ไม่ต้องชำระคืน"
                  : "ชำระคืนเต็มส่วนผ่านบัตรที่ผูกไว้"
              }
              end={<span className="amount">{money(sh.amount)}</span>}
            />
          ))}
        </div>
        <Details
          rows={[
            ["รวมส่วนแบ่ง", money(shares.reduce((n, s) => n + s.amount, 0))],
            ["ยอดรายจ่าย", money(e.amount)],
          ]}
        />
      </Section>
      {error && <Info tone="error">{error}</Info>}
      <Info>ส่วนต่างจากการปัดเศษสตางค์จัดสรรตามลำดับรหัสสมาชิก ยอดรวมต้องตรงกัน</Info>
      <Footer>
        <Button
          disabled={!!error || !shares.length}
          onClick={() => {
            if (
              update((s) => {
                const x = s.expenses.find((x) => x.id === e.id)!;
                x.items = items;
                x.participants =
                  mode === "equal"
                    ? participants
                    : [...new Set(items.flatMap((i) => i.participants))];
                x.shares = shares;
                x.split = mode;
                x.status = "confirmed";
                for (const sh of shares.filter((sh) => sh.status === "unpaid"))
                  notify(s, sh.user, "มีค่าใช้จ่ายกลุ่มรอชำระ", "G05", e.id);
              }, "ยืนยันการแบ่งค่าใช้จ่ายแล้ว")
            )
              go("G05", e.id);
          }}
        >
          ยืนยันแบ่งค่าใช้จ่าย
        </Button>
      </Footer>
    </>
  );
}
function ExpenseDetail() {
  const { state, user, route, go, update } = useApp();
  const e = state.expenses.find((e) => e.id === (route.id || "exp1"));
  const [issue, setIssue] = useState(false),
    [cancel, setCancel] = useState(false);
  if (
    !e ||
    !state.groups.some((g) => g.id === e.group && g.members.includes(user.id))
  )
    return <Denied />;
  const sh = e.shares.find((sh) => sh.user === user.id);
  const pending = state.transactions.find(
    (t) => t.expense === e.id && t.user === user.id && t.status === "pending",
  );
  return (
    <>
      <div>
        <p className="eyebrow">รายจ่ายกลุ่ม</p>
        <h1>{e.title}</h1>
        <p className="result-amount">{money(e.amount)}</p>
        <Badge status={e.status} />
      </div>
      <Details
        rows={[
          ["ผู้สำรองจ่าย", nameOf(state, e.payer)],
          ["ซื้อจาก", e.source],
          ["วิธีแบ่ง", e.split === "equal" ? "หารเท่ากัน" : "แบ่งตามรายการ"],
          ...(e.evidence ? [["หลักฐาน", e.evidence] as [string, string]] : []),
        ]}
      />
      {e.attempted && (
        <Info>ล็อกยอดหลังเริ่มชำระคืนครั้งแรกแล้ว ไม่สามารถแก้ไขหรือยกเลิกรายจ่าย</Info>
      )}
      {e.dispute && (
        <Info tone="warning">
          มีข้อพิพาทเปิดอยู่ หยุดการชำระใหม่ทั้งรายจ่าย รายการที่รอผลอยู่ตรวจสอบต่อได้
          <TextLink onClick={() => setIssue(true)}>
            ดูข้อพิพาทและความยินยอม
          </TextLink>
        </Info>
      )}
      <Section title="รายการค่าใช้จ่าย">
        <div className="list">
          {e.items.map((i) => (
            <Row
              key={i.id}
              title={i.name}
              detail={`${i.quantity} × ${money(i.price)}`}
              end={
                <span className="amount">{money(i.quantity * i.price)}</span>
              }
            />
          ))}
        </div>
      </Section>
      <Section title="ส่วนแบ่งสมาชิก">
        <div className="list">
          {e.shares.map((s) => (
            <Row
              key={s.user}
              title={
                nameOf(state, s.user) + (s.user === user.id ? " (คุณ)" : "")
              }
              detail={<Badge status={s.status} />}
              end={<span className="amount">{money(s.amount)}</span>}
            />
          ))}
        </div>
      </Section>
      <Footer>
        {pending ? (
          <Button onClick={() => go("W05", pending.id)}>
            ตรวจสอบรายการชำระคืนเดิม
          </Button>
        ) : (
          sh?.status === "unpaid" &&
          e.status !== "draft" &&
          e.status !== "cancelled" && (
            <Button
              disabled={e.dispute || user.status === "suspended"}
              onClick={() => go("G06", e.id)}
            >
              ชำระคืนส่วนของฉัน {money(sh.amount)}
            </Button>
          )
        )}
        {e.payer === user.id &&
          !e.attempted &&
          !["completed", "cancelled"].includes(e.status) && (
            <>
              <Button
                variant="secondary"
                onClick={() => go(e.status === "draft" ? "G04" : "G03", e.id)}
              >
                {e.status === "draft" ? "แบ่งค่าใช้จ่ายต่อ" : "แก้ไขรายจ่าย"}
              </Button>
              <Button variant="quiet" onClick={() => setCancel(true)}>
                ยกเลิกรายจ่าย
              </Button>
            </>
          )}
        {!["draft", "cancelled", "completed"].includes(e.status) && (
          <Button variant="quiet" onClick={() => setIssue(true)}>
            {e.dispute ? "ติดตามข้อพิพาท" : "แจ้งปัญหารายจ่าย"}
          </Button>
        )}
      </Footer>
      {cancel && (
        <Confirm
          title="ยกเลิกรายจ่ายนี้?"
          danger
          onClose={() => setCancel(false)}
          onConfirm={() => {
            if (
              update((s) => {
                const x = s.expenses.find((x) => x.id === e.id)!;
                if (x.attempted) throw Error("รายจ่ายถูกล็อกแล้ว");
                x.status = "cancelled";
              }, "ยกเลิกแล้ว")
            )
              setCancel(false);
          }}
        >
          ประวัติยังอยู่ แต่สมาชิกไม่ต้องชำระคืนรายจ่ายนี้
        </Confirm>
      )}
      {issue && (
        <Sheet title="ข้อพิพาทรายจ่ายกลุ่ม" onClose={() => setIssue(false)}>
          {e.dispute ? (
            <>
              <Details
                rows={[
                  ["ผู้แจ้ง", nameOf(state, e.reporter!)],
                  ["เหตุผล", e.disputeReason || "—"],
                ]}
              />
              <Info>
                การยกเว้นหนี้ต้องเป็นรายจ่ายที่ล็อกแล้ว ส่วนค้างเต็มจำนวน
                และทั้งผู้สำรองจ่ายกับลูกหนี้ยินยอมก่อน Admin ที่ไม่เกี่ยวข้องพิจารณา
                ไม่คืนเงินหรือเพิ่ม Wallet
              </Info>
              {e.shares
                .filter(
                  (s) =>
                    s.status === "unpaid" &&
                    s.amount > 0 &&
                    e.attempted &&
                    (user.id === e.payer || user.id === s.user),
                )
                .map((s) => (
                  <div className="list" key={s.user}>
                    <Row
                      title={nameOf(state, s.user) + " · " + money(s.amount)}
                      detail={`ผู้สำรองจ่าย: ${s.payerConsent ? "ยินยอมแล้ว" : "ยังไม่ยินยอม"} · ลูกหนี้: ${s.debtorConsent ? "ยินยอมแล้ว" : "ยังไม่ยินยอม"}`}
                    />
                    <Button
                      variant="secondary"
                      disabled={
                        user.id === e.payer ? s.payerConsent : s.debtorConsent
                      }
                      onClick={() =>
                        update((st) => {
                          const share = st.expenses
                            .find((x) => x.id === e.id)!
                            .shares.find((x) => x.user === s.user)!;
                          if (user.id === e.payer) share.payerConsent = true;
                          else share.debtorConsent = true;
                          notify(st, "admin", "มีความยินยอมยกเว้นหนี้", "D05", e.id);
                        }, "บันทึกความยินยอมแล้ว")
                      }
                    >
                      ยินยอมยกเว้นหนี้ส่วนนี้
                    </Button>
                  </div>
                ))}
            </>
          ) : (
            <Form
              onSubmit={(f) => {
                if (
                  update((s) => {
                    const x = s.expenses.find((x) => x.id === e.id)!;
                    x.dispute = true;
                    x.reporter = user.id;
                    x.disputeReason = value(f, "reason");
                    notify(s, "admin", "ข้อพิพาทรายจ่ายกลุ่ม", "D05", e.id);
                  }, "ส่งข้อพิพาทแล้ว")
                )
                  setIssue(false);
              }}
            >
              <Field label="เหตุผลที่แจ้งปัญหา">
                <textarea name="reason" required />
              </Field>
              <Button type="submit">ส่งให้ผู้ดูแลระบบ</Button>
            </Form>
          )}
        </Sheet>
      )}
    </>
  );
}
function Repayment() {
  const { state, user, route, update, go } = useApp();
  const e = state.expenses.find((e) => e.id === (route.id || "exp1"));
  const sh = e?.shares.find((s) => s.user === user.id);
  const [card, setCard] = useState(
      state.cards.find((c) => c.user === user.id && c.active && c.default)
        ?.id || "",
    ),
    [cards, setCards] = useState(false),
    [outcome, setOutcome] = useState<Outcome>("completed");
  if (
    !e ||
    !sh ||
    sh.status !== "unpaid" ||
    !["confirmed", "locked"].includes(e.status)
  )
    return <Denied />;
  return (
    <>
      <div>
        <p className="eyebrow">ชำระคืนส่วนของคุณ</p>
        <h1>{e.title}</h1>
        <p className="result-amount">{money(sh.amount)}</p>
      </div>
      <Details
        rows={[
          ["ผู้รับเงิน", nameOf(state, e.payer)],
          ["ช่องทางรับ", "Wallet ของผู้สำรองจ่าย"],
          ["จำนวนเงิน", "เต็มส่วนแบ่ง ไม่สามารถแบ่งชำระ"],
        ]}
      />
      <Section
        title="เลือกบัตรที่ผูกไว้"
        action={<TextLink onClick={() => setCards(true)}>จัดการบัตร</TextLink>}
      >
        <CardOptions selected={card} onSelect={setCard} />
      </Section>
      <Info>
        ชำระผ่านบัตรจำลองของคุณ ไม่หัก Wallet ของคุณ และเพิ่ม Wallet
        ผู้สำรองจ่ายเมื่อยืนยันผลสำเร็จเท่านั้น
      </Info>
      {e.dispute ? (
        <Info tone="warning">มีข้อพิพาทเปิดอยู่ ไม่สามารถเริ่มชำระคืนใหม่</Info>
      ) : (
        <OutcomeSelect outcome={outcome} onChange={setOutcome} />
      )}
      <Footer>
        <Button
          disabled={e.dispute || !card || user.status === "suspended"}
          onClick={() => {
            let id = "";
            if (
              update((s) => {
                const c = s.cards.find(
                  (c) => c.id === card && c.user === user.id && c.active,
                );
                if (!c) throw Error("เลือกบัตรที่ใช้งานได้");
                id = perform(s, {
                  user: user.id,
                  kind: "repayment",
                  amount: sh.amount,
                  status: outcome,
                  source: "บัตรจำลอง •••• " + c.last4,
                  expense: e.id,
                  recipient: e.payer,
                });
              })
            )
              go("W05", id);
          }}
        >
          ยืนยันชำระคืน {money(sh.amount)}
        </Button>
        <p className="demo-note">ธุรกรรมจำลอง ไม่มีการเรียกเก็บเงินจริง</p>
      </Footer>
      {cards && <CardsSheet onClose={() => setCards(false)} />}
    </>
  );
}
export function GroupScreens() {
  const { route } = useApp();
  switch (route.screen) {
    case "G01":
      return <Groups />;
    case "G02":
      return <GroupDetail />;
    case "G03":
      return <CreateExpense />;
    case "G04":
      return <Split />;
    case "G05":
      return <ExpenseDetail />;
    case "G06":
      return <Repayment />;
    default:
      return <Denied />;
  }
}
