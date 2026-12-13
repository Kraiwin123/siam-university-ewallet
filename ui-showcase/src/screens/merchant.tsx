import { useState } from "react";
import {
  Plus,
  Minus,
  ShoppingBag,
  Ticket,
  ReceiptText,
  Store,
  CreditCard,
  Users,
  Settings2,
  ChartNoAxesColumn,
  Package,
  Megaphone,
  RefreshCw,
} from "lucide-react";
import { useApp } from "../app";
import {
  money,
  cents,
  date,
  time,
  NOW,
  nextId,
  notify,
  nameOf,
  activeTicket,
  refundRemaining,
  approveRefund,
  settleRefund,
  paymentLabels,
  type Item,
  type Product,
  type Refund,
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
  MockQR,
  Denied,
  Confirm,
} from "../ui";
function StoreSettings({
  mode,
  onClose,
}: {
  mode: string;
  onClose: () => void;
}) {
  const { state, user, update, go } = useApp();
  const [edit, setEdit] = useState<Product | null>(null);
  const owner = user.role === "owner";
  if (!owner && ["bank", "staff", "settings", "reports"].includes(mode))
    return <Denied />;
  return (
    <Sheet
      title={
        {
          products: "สินค้า",
          promotion: "โปรโมชันร้าน",
          bank: "บัญชีรับเงินร้านค้า",
          staff: "พนักงานและสิทธิ์",
          settings: "ตั้งค่าคิว",
          reports: "รายงานร้านค้า",
        }[mode] || "จัดการร้านค้า"
      }
      onClose={onClose}
    >
      {mode === "products" && (
        <>
          <div className="list">
            {state.products.map((p) => (
              <Row
                key={p.id}
                title={p.name}
                detail={
                  money(p.price) +
                  " · " +
                  (p.available ? "พร้อมขาย" : "ไม่พร้อมขาย")
                }
                onClick={() => setEdit(p)}
              />
            ))}
          </div>
          <Button
            onClick={() =>
              setEdit({ id: "", name: "", price: 0, available: true })
            }
          >
            <Plus size={20} />
            เพิ่มสินค้า
          </Button>
          {edit && (
            <Form
              key={edit.id}
              onSubmit={(f) => {
                if (
                  update((s) => {
                    const p = {
                      id: edit.id || nextId(s, "P"),
                      name: value(f, "name"),
                      price: cents(value(f, "price")),
                      available: f.get("available") === "on",
                    };
                    const index = s.products.findIndex((x) => x.id === p.id);
                    if (index < 0) s.products.push(p);
                    else s.products[index] = p;
                  }, "บันทึกสินค้าแล้ว")
                )
                  setEdit(null);
              }}
            >
              <h3>{edit.id ? "แก้ไขสินค้า" : "สินค้าใหม่"}</h3>
              <Field label="ชื่อสินค้า">
                <input name="name" required defaultValue={edit.name} />
              </Field>
              <Field label="ราคา (บาท)">
                <input
                  name="price"
                  inputMode="decimal"
                  required
                  defaultValue={edit.price ? edit.price / 100 : ""}
                />
              </Field>
              <label className="check-row">
                <input
                  name="available"
                  type="checkbox"
                  defaultChecked={edit.available}
                />
                พร้อมขาย
              </label>
              <Button type="submit">บันทึกสินค้า</Button>
            </Form>
          )}
        </>
      )}
      {mode === "promotion" && (
        <Form
          onSubmit={(f) => {
            update((s) => {
              s.promotionTitle = value(f, "title");
              s.promotionActive = f.get("published") === "on";
            }, "บันทึกโปรโมชันแล้ว");
            onClose();
          }}
        >
          <Field label="ชื่อโปรโมชัน">
            <input name="title" defaultValue={state.promotionTitle} required />
          </Field>
          <Details
            rows={[
              ["ระยะเวลา", "1–31 ธันวาคม 2569"],
              ["เงื่อนไข", "ชาไทยเย็น 45 บาท สอบถามหน้าร้าน ไม่มีส่วนลดอัตโนมัติ"],
            ]}
          />
          <label className="check-row">
            <input
              name="published"
              type="checkbox"
              defaultChecked={state.promotionActive}
            />
            เผยแพร่ใน Siam Today
          </label>
          <Button type="submit">บันทึก</Button>
        </Form>
      )}
      {mode === "bank" && (
        <Form
          onSubmit={(f) => {
            update((s) => {
              s.bank = value(f, "bank");
            }, "บันทึกบัญชีสำหรับรายการใหม่แล้ว");
            onClose();
          }}
        >
          <Info>
            ข้อมูลบัญชีจำลองเท่านั้น ใช้กับรายการรับชำระใหม่ รายการเดิมคงข้อมูล ณ เวลาหักเงิน
          </Info>
          <Field label="บัญชีรับเงิน">
            <select name="bank" defaultValue={state.bank}>
              <option>ธนาคารจำลอง •••• 3456</option>
              <option>ธนาคารจำลอง •••• 7890</option>
            </select>
          </Field>
          <Button type="submit">บันทึกบัญชีรับเงิน</Button>
        </Form>
      )}
      {mode === "staff" && (
        <>
          <Row
            title="พนักงาน Siam Café"
            detail="staff@siam.demo · บัญชีจำลอง"
            end={
              <Badge
                status={state.users.find((u) => u.id === "staff")!.status}
              />
            }
          />
          <Info>
            พนักงานใช้ POS และจัดการคิวได้ การคืนเงินต้องได้รับสิทธิ์เฉพาะร้าน รายงาน บัญชีรับเงิน
            และตั้งค่าคิวสงวนให้เจ้าของ
          </Info>
          <label className="check-row">
            <input
              type="checkbox"
              checked={state.staffRefund}
              onChange={(e) =>
                update((s) => {
                  s.staffRefund = e.target.checked;
                }, "ปรับสิทธิ์คืนเงินแล้ว")
              }
            />
            อนุญาตพนักงานพิจารณาคืนเงิน
          </label>
          <Button
            variant="secondary"
            onClick={() =>
              update((s) => {
                const u = s.users.find((u) => u.id === "staff")!;
                u.status = u.status === "active" ? "suspended" : "active";
              }, "ปรับสถานะพนักงานแล้ว")
            }
          >
            {state.users.find((u) => u.id === "staff")!.status === "active"
              ? "ระงับพนักงาน"
              : "เปิดใช้พนักงาน"}
          </Button>
        </>
      )}
      {mode === "settings" && (
        <Form
          onSubmit={(f) => {
            update((s) => {
              s.nextCapacity = Number(value(f, "capacity"));
            }, "บันทึกแล้ว มีผลวันถัดไป");
            onClose();
          }}
        >
          <Details rows={[["จำนวนช่องบริการวันนี้", state.capacity + " ช่อง"]]} />
          <Field label="ช่องบริการสำหรับวันถัดไป">
            <select name="capacity" defaultValue={state.nextCapacity}>
              {[1, 2, 3].map((n) => (
                <option key={n} value={n}>
                  {n} ช่อง
                </option>
              ))}
            </select>
          </Field>
          <Info>การตั้งค่านี้มีผลวันถัดไป ไม่เปลี่ยนความจุคิวที่กำลังให้บริการวันนี้</Info>
          <Button type="submit">บันทึกการตั้งค่า</Button>
        </Form>
      )}
      {mode === "reports" && <SalesReport />}
    </Sheet>
  );
}
function SalesReport() {
  const { state } = useApp();
  const [period, setPeriod] = useState("today");
  const tx = state.transactions.filter(
    (t) => t.kind === "payment" && t.status === "completed",
  );
  const gross = tx.reduce((n, t) => n + t.amount, 0),
    refund = state.refunds
      .filter((r) => r.status === "succeeded")
      .reduce((n, r) => n + r.amount, 0);
  const served = state.tickets.filter(
    (t) => t.status === "completed" && t.startedAt && t.endedAt,
  );
  return (
    <>
      <Tabs
        current={period}
        onChange={setPeriod}
        items={[
          { id: "today", label: "วันนี้" },
          { id: "month", label: "เดือนนี้" },
        ]}
      />
      <p className="muted">
        {period === "today" ? date(NOW) : "ธันวาคม 2569"} · ข้อมูลจำลองของ Siam
        Café
      </p>
      <Details
        rows={[
          ["ยอดขายสำเร็จรวม", money(gross)],
          ["คืนเงินสำเร็จ", money(refund)],
          ["ยอดขายสุทธิ", money(gross - refund)],
          ["โอนให้ร้านสำเร็จ (ก่อนคืนเงิน)", money(gross)],
          [
            "ยอดหักเงินแล้วรอโอน",
            money(
              state.transactions
                .filter((t) => t.kind === "payment" && t.status === "paid")
                .reduce((n, t) => n + t.amount, 0),
            ),
          ],
          ["คิวบริการเสร็จ", served.length + " คิว"],
          [
            "เวลาให้บริการเฉลี่ย",
            served.length
              ? (
                  served.reduce((n, t) => n + (t.endedAt! - t.startedAt!), 0) /
                  served.length /
                  60000
                ).toFixed(1) + " นาที"
              : "ยังไม่มีข้อมูลที่ครบถ้วน",
          ],
        ]}
      />
      <Info>
        ยอดขายสุทธิไม่ใช่กำไร รายงานคิวใช้เฉพาะรายการที่มีเวลาเริ่มและสิ้นสุดบริการครบ
      </Info>
    </>
  );
}
function Overview() {
  const { state, user, route, go } = useApp();
  const [settings, setSettings] = useState("");
  const owner = user.role === "owner";
  const tx = state.transactions.filter((t) => t.kind === "payment");
  const gross = tx
    .filter((t) => t.status === "completed")
    .reduce((n, t) => n + t.amount, 0);
  if (route.mode === "transactions")
    return (
      <>
        <h1>ธุรกรรมร้านค้า</h1>
        <div className="list">
          {tx.map((t) => (
            <Row
              key={t.id}
              title={money(t.amount)}
              detail={
                <>
                  {t.id}
                  <br />
                  {time(t.at)} น. · <Badge status={t.status} />
                </>
              }
              onClick={() =>
                go("M03", t.sale || t.id, t.sale ? "dynamic" : "transaction")
              }
            />
          ))}
        </div>
        {!tx.length && <Empty />}
      </>
    );
  if (route.mode === "manage")
    return (
      <>
        <div>
          <p className="eyebrow">{owner ? "เจ้าของร้าน" : "พนักงาน"}</p>
          <h1>จัดการ Siam Café</h1>
        </div>
        <div className="list">
          {[
            ["products", "สินค้า", Package],
            ["promotion", "โปรโมชัน", Megaphone],
            ...(owner
              ? [
                  ["reports", "รายงานร้านค้า", ChartNoAxesColumn],
                  ["bank", "บัญชีรับเงิน", CreditCard],
                  ["staff", "พนักงานและสิทธิ์", Users],
                  ["settings", "ตั้งค่าคิว", Settings2],
                ]
              : []),
          ].map(([id, title, Icon]) => {
            const I = Icon as typeof Store;
            return (
              <Row
                key={id as string}
                title={title as string}
                icon={<I size={22} />}
                onClick={() => setSettings(id as string)}
              />
            );
          })}
        </div>
        {settings && (
          <StoreSettings mode={settings} onClose={() => setSettings("")} />
        )}
      </>
    );
  return (
    <>
      <div>
        <p className="eyebrow">พื้นที่ร้านค้า · {owner ? "เจ้าของร้าน" : "พนักงาน"}</p>
        <h1>Siam Café</h1>
        <Badge status={state.merchantActive ? "active" : "suspended"} />
      </div>
      {!state.merchantActive && (
        <Info tone="warning">ร้านถูกระงับ หยุดรับชำระและคิวใหม่ ติดตามรายการเดิมได้</Info>
      )}
      {owner && (
        <div className="two-col">
          <div className="metric">
            <small>ยอดขายสำเร็จวันนี้</small>
            <strong>{money(gross)}</strong>
          </div>
          <div className="metric">
            <small>คิวที่ยังไม่สิ้นสุด</small>
            <strong>{state.tickets.filter(activeTicket).length} คิว</strong>
          </div>
        </div>
      )}
      <div className="button-row">
        <Button disabled={!state.merchantActive} onClick={() => go("M02")}>
          <ShoppingBag size={20} />
          ขายสินค้า
        </Button>
        <Button
          variant="secondary"
          onClick={() => go("M03", undefined, "static")}
        >
          QR ให้ผู้จ่ายกรอกยอด
        </Button>
      </div>
      <Section title="งานที่ต้องติดตาม">
        <div className="list">
          <Row
            icon={<Ticket />}
            title="จัดการคิววันนี้"
            detail={`${state.tickets.filter((t) => t.status === "waiting").length} คิวรอ · ความจุ ${state.capacity} ช่อง`}
            onClick={() => go("M04")}
          />
          {(owner || state.staffRefund) && (
            <Row
              icon={<ReceiptText />}
              title="คำขอคืนเงิน"
              detail={`${state.refunds.filter((r) => r.status === "pending").length} คำขอรอพิจารณา`}
              onClick={() => go("M06")}
            />
          )}
          <Row
            title="รายการ QR ที่ยังไม่สิ้นสุด"
            detail={`${state.sales.filter((s) => s.status === "awaiting").length} รายการ`}
            onClick={() =>
              go("M03", state.sales.find((s) => s.status === "awaiting")?.id)
            }
          />
        </div>
      </Section>
      <Section
        title="ธุรกรรมล่าสุด"
        action={
          <TextLink onClick={() => go("M01", undefined, "transactions")}>
            ดูทั้งหมด
          </TextLink>
        }
      >
        {tx.slice(0, 3).map((t) => (
          <Row
            key={t.id}
            title={money(t.amount)}
            detail={t.id}
            end={<Badge status={t.status} />}
            onClick={() =>
              go("M03", t.sale || t.id, t.sale ? "dynamic" : "transaction")
            }
          />
        ))}
      </Section>
    </>
  );
}
function POS() {
  const { state, update, go } = useApp();
  const [query, setQuery] = useState(""),
    [counts, setCounts] = useState<Record<string, number>>({ coffee: 1 }),
    [discount, setDiscount] = useState("0"),
    [review, setReview] = useState(false),
    [products, setProducts] = useState(false);
  const items: Item[] = state.products
    .filter((p) => (counts[p.id] || 0) > 0 && p.available)
    .map((p) => ({
      id: p.id,
      name: p.name,
      quantity: counts[p.id],
      price: p.price,
      participants: [],
    }));
  const subtotal = items.reduce((n, i) => n + i.price * i.quantity, 0);
  const validDiscount = /^\d+(\.\d{1,2})?$/.test(discount);
  const disc = Math.round(Number(discount) * 100) || 0;
  const total = subtotal - disc;
  return (
    <>
      <div>
        <p className="eyebrow">Siam Café · Mini POS</p>
      </div>
      <Field label="ค้นหาสินค้า">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ชื่อสินค้า"
        />
      </Field>
      <Section
        title="สินค้า"
        action={
          <TextLink onClick={() => setProducts(true)}>จัดการสินค้า</TextLink>
        }
      >
        <div className="list">
          {state.products
            .filter((p) => p.name.includes(query))
            .map((p) => (
              <div className="product-row" key={p.id}>
                <div>
                  <strong>{p.name}</strong>
                  <small>
                    {money(p.price)}
                    {!p.available ? " · ไม่พร้อมขาย" : ""}
                  </small>
                </div>
                <div className="quantity">
                  <IconButton
                    label={"ลด " + p.name}
                    disabled={!counts[p.id]}
                    onClick={() => {
                      setCounts({
                        ...counts,
                        [p.id]: Math.max(0, (counts[p.id] || 0) - 1),
                      });
                      setReview(false);
                    }}
                  >
                    <Minus size={18} />
                  </IconButton>
                  <span aria-live="polite">{counts[p.id] || 0}</span>
                  <IconButton
                    label={"เพิ่ม " + p.name}
                    disabled={!p.available}
                    onClick={() => {
                      setCounts({ ...counts, [p.id]: (counts[p.id] || 0) + 1 });
                      setReview(false);
                    }}
                  >
                    <Plus size={18} />
                  </IconButton>
                </div>
              </div>
            ))}
        </div>
      </Section>
      <Field label="ส่วนลดที่ร้านระบุ (บาท)">
        <input
          inputMode="decimal"
          value={discount}
          onChange={(e) => {
            setDiscount(e.target.value);
            setReview(false);
          }}
        />
      </Field>
      <Details
        rows={[
          ["รวมสินค้า", money(subtotal)],
          ["ส่วนลด", money(disc)],
          ["ยอดรับชำระ", <strong className="payable-total">{money(total)}</strong>],
        ]}
      />
      {(!validDiscount || total <= 0) && (
        <Info tone="warning">เลือกสินค้าและกำหนดส่วนลดให้ยอดสุทธิมากกว่า 0</Info>
      )}
      <Footer>
        <Button
          disabled={
            !state.merchantActive ||
            !validDiscount ||
            total <= 0 ||
            !items.length
          }
          onClick={() => setReview(true)}
        >
          ตรวจสอบและสร้าง QR
        </Button>
      </Footer>
      {review && (
        <Sheet title="ยืนยันรายการขาย" onClose={() => setReview(false)}>
          <div className="list">
            {items.map((i) => (
              <Row
                key={i.id}
                title={i.name}
                detail={i.quantity + " × " + money(i.price)}
                end={money(i.quantity * i.price)}
              />
            ))}
          </div>
          <Details
            rows={[
              ["ส่วนลด", money(disc)],
              ["รับชำระ", money(total)],
            ]}
          />
          <Info>
            ยืนยันชื่อสินค้า ราคา และส่วนลดก่อนสร้าง QR ระบุยอดเงิน
            ข้อมูลชุดนี้จะถูกเก็บเป็นรายการขาย
          </Info>
          <Button
            onClick={() => {
              let id = "";
              if (
                update((s) => {
                  id = nextId(s, "POS");
                  s.sales.unshift({
                    id,
                    items: structuredClone(items),
                    discount: disc,
                    amount: total,
                    status: "awaiting",
                    qr: "active",
                    mode: "dynamic",
                  });
                })
              )
                go("M03", id);
            }}
          >
            ยืนยัน · สร้าง QR {money(total)}
          </Button>
        </Sheet>
      )}
      {products && (
        <StoreSettings mode="products" onClose={() => setProducts(false)} />
      )}
    </>
  );
}
function ReceiveQR() {
  const { state, route, user, update, go } = useApp();
  const [mode, setMode] = useState(
      route.mode === "static" ? "static" : "dynamic",
    ),
    [match, setMatch] = useState(false);
  const sale = state.sales.find((s) => s.id === route.id);
  const direct = state.transactions.find(
    (t) => t.id === route.id && t.kind === "payment",
  );
  const t = direct || state.transactions.find((t) => t.sale === sale?.id);
  const current = mode === "static" ? undefined : sale;
  const unknown = t && ["pending", "paid", "reversing"].includes(t.status);
  return (
    <>
      {!direct && <Tabs
        current={mode}
        onChange={setMode}
        items={[
          { id: "dynamic", label: "จากรายการขาย" },
          { id: "static", label: "ลูกค้ากรอกยอด" },
        ]}
      />}
      {!direct && (
        <Info>
          {mode === "dynamic"
            ? "QR ระบุยอดเงิน · ร้านเลือกเมนูและจำนวน ระบบคำนวณยอดสุทธิให้ ลูกค้าสแกนจ่ายตามยอดนี้และแก้ยอดไม่ได้"
            : "QR ให้ผู้จ่ายกรอกยอด · ร้านแสดง QR นี้ให้ลูกค้าสแกน แล้วลูกค้ากรอกยอดในหน้าชำระเงินของตนเอง ร้านไม่ต้องกรอกยอดในหน้านี้"}
        </Info>
      )}
      <div className="result-hero">
        <p className="eyebrow">รับชำระเข้าร้าน</p>
        <h1>Siam Café</h1>
        {direct ? (
          <>
            <p className="result-amount">{money(direct.amount)}</p>
            <Badge status={direct.status} />
          </>
        ) : mode === "dynamic" && !sale ? (
          <Empty
            title="เลือกรายการขายก่อนสร้าง QR"
            action={<Button disabled={!state.merchantActive} onClick={() => go("M02")}>เลือกเมนูและคำนวณยอด</Button>}
          />
        ) : (
          <>
            <p className={current ? "result-amount" : "muted"}>
              {current ? money(current.amount) : "ลูกค้ากรอกยอดหลังสแกน"}
            </p>
            {(!current || current.qr === "active") && state.merchantActive ? (
              <MockQR />
            ) : (
              <div className="empty">
                <Badge
                  status={
                    current?.qr === "consumed" ? "completed" : "cancelled"
                  }
                >
                  {current?.qr === "consumed"
                    ? "QR ใช้แล้ว ไม่สามารถสแกนซ้ำ"
                    : "QR หมดอายุ"}
                </Badge>
              </div>
            )}
            <p className="demo-note">QR จำลอง ไม่สามารถรับเงินจริง</p>
          </>
        )}
      </div>
      {current && !direct && (
        <Section title="รายการขายที่ใช้สร้าง QR">
          <div className="list">
            {current.items.map((item) => (
              <Row key={item.id} title={item.name} detail={`${item.quantity} × ${money(item.price)}`} end={money(item.quantity * item.price)} />
            ))}
          </div>
          <Details rows={[["ส่วนลด", money(current.discount)], ["ยอดรับชำระ", money(current.amount)]]} />
        </Section>
      )}
      {(direct || current) && (
        <Details
          rows={[
            ["รายการอ้างอิง", direct?.id || current!.id],
            ["สถานะการชำระ", t ? paymentLabels[t.status] : "ยังไม่มีการชำระ"],
            [
              "โอนให้ร้าน",
              t?.status === "completed"
                ? "สำเร็จ"
                : t?.status === "paid"
                  ? "รอผลโอน"
                  : t?.status === "reversing" || t?.status === "reversed"
                    ? "โอนไม่สำเร็จ"
                    : "ยังไม่มีการโอน",
            ],
          ]}
        />
      )}
      <Info>
        สมาชิกเปิดสแกนจ่ายจาก Wallet แล้วเลือก QR จำลองนี้ ข้อมูลรายการใช้ร่วมกันข้ามบัญชี
        ไม่สร้างผลสำเร็จจากปุ่มฝั่งร้าน
      </Info>
      {current &&
        current.qr === "active" &&
        !unknown &&
        !t?.status.includes("completed") && (
          <details className="demo-control">
            <summary>สถานะ QR จำลอง</summary>
            <Button
              variant="secondary"
              onClick={() =>
                update((s) => {
                  s.sales.find((x) => x.id === current.id)!.qr = "expired";
                }, "QR หมดอายุแล้ว")
              }
            >
              จำลอง QR หมดอายุ
            </Button>
          </details>
        )}
      {current &&
        !unknown &&
        current.status !== "completed" &&
        current.qr !== "active" && (
          <Button
            variant="secondary"
            onClick={() => {
              let id = "";
              if (
                update((s) => {
                  id = nextId(s, "POS");
                  s.sales.unshift({
                    ...current,
                    id,
                    qr: "active",
                    status: "awaiting",
                    payment: undefined,
                  });
                })
              )
                go("M03", id);
            }}
          >
            สร้างรายการ QR ใหม่
          </Button>
        )}
      {direct && direct.status === "completed" && !direct.sale && (
        <Button variant="secondary" onClick={() => setMatch(true)}>
          จับคู่รายการขายย้อนหลัง
        </Button>
      )}
      {match && direct && (
        <Sheet title="จับคู่รายการขายย้อนหลัง" onClose={() => setMatch(false)}>
          <Info>
            จับคู่เฉพาะยอดตรงกันและไม่มีการชำระของรายการขายเดิม ไม่มีการเรียกเก็บเงินอีกครั้ง
          </Info>
          {state.sales
            .filter(
              (s) =>
                s.status === "awaiting" &&
                s.amount === direct.amount &&
                !state.transactions.some(
                  (t) => t.sale === s.id && t.status !== "failed",
                ),
            )
            .map((s) => (
              <Row
                key={s.id}
                title={s.id}
                detail={money(s.amount)}
                onClick={() => {
                  if (
                    update((st) => {
                      const tx = st.transactions.find(
                        (x) => x.id === direct.id,
                      )!;
                      if (tx.sale) throw Error("รายการนี้ถูกจับคู่แล้ว");
                      tx.sale = s.id;
                      const sale = st.sales.find((x) => x.id === s.id)!;
                      sale.status = "completed";
                      sale.qr = "consumed";
                      sale.payment = tx.id;
                    }, "จับคู่สำเร็จ ไม่มีการชำระใหม่")
                  )
                    setMatch(false);
                }}
              />
            ))}
        </Sheet>
      )}
      <Footer>
        <Button variant="secondary" onClick={() => go("M01")}>
          กลับภาพรวมร้านค้า
        </Button>
      </Footer>
    </>
  );
}
function QueueOps() {
  const { state, user, update } = useApp();
  const [settings, setSettings] = useState(false),
    [cancel, setCancel] = useState(""),
    [tab, setTab] = useState("active");
  const active = state.tickets.filter(activeTicket);
  const occupied = active.filter((t) =>
    ["called", "serving"].includes(t.status),
  ).length;
  const primaryService = active.find((t) => t.status === "serving") || active.find((t) => t.status === "called");
  const first = active
    .filter((t) => t.status === "waiting")
    .sort((a, b) => a.number - b.number)[0];
  const move = (
    id: string,
    status: "called" | "serving" | "completed" | "no_show",
  ) =>
    update((s) => {
      const t = s.tickets.find((x) => x.id === id)!;
      if (status === "called") {
        if (t.id !== first?.id || occupied >= s.capacity)
          throw Error("เรียกได้ตามลำดับและไม่เกินช่องบริการ");
      }
      t.status = status;
      if (status === "serving") t.startedAt = NOW;
      if (["completed", "no_show"].includes(status)) t.endedAt = NOW;
      notify(
        s,
        t.user,
        status === "called" ? "ถึงคิวของคุณแล้ว" : "สถานะคิวเปลี่ยนแล้ว",
        "Q03",
        id,
      );
    }, "อัปเดตคิวแล้ว");
  return (
    <>
      <div className="section-heading">
        <div>
          <p className="eyebrow">Siam Café · วันนี้</p>
          <h1>จัดการคิว</h1>
        </div>
        {user.role === "owner" && (
          <IconButton label="ตั้งค่าคิว" onClick={() => setSettings(true)}>
            <Settings2 />
          </IconButton>
        )}
      </div>
      <div className="two-col">
        <div className="metric">
          <small>เปิดช่องบริการ</small>
          <strong>
            {occupied} / {state.capacity}
          </strong>
        </div>
        <div className="metric">
          <small>รอเรียก</small>
          <strong>
            {active.filter((t) => t.status === "waiting").length} คิว
          </strong>
        </div>
      </div>
      <label className="check-row">
        <input
          type="checkbox"
          checked={state.queueOpen}
          disabled={!state.merchantActive}
          onChange={(e) =>
            update(
              (s) => {
                s.queueOpen = e.target.checked;
              },
              e.target.checked ? "เปิดรับคิวใหม่" : "ปิดรับคิวใหม่แล้ว คิวเดิมดำเนินต่อได้",
            )
          }
        />
        เปิดรับคิวใหม่วันนี้
      </label>
      <Button
        variant={primaryService ? "secondary" : "primary"}
        disabled={!first || occupied >= state.capacity}
        onClick={() => move(first!.id, "called")}
      >
        เรียกคิวถัดไป{first ? " · " + String(first.number).padStart(3, "0") : ""}
      </Button>
      {occupied >= state.capacity && (
        <Info tone="warning">ช่องบริการเต็ม จบการบริการก่อนเรียกคิวถัดไป</Info>
      )}
      <Tabs
        current={tab}
        onChange={setTab}
        items={[
          { id: "active", label: "คิวปัจจุบัน" },
          { id: "history", label: "สิ้นสุดแล้ว" },
        ]}
      />
      <div className="list">
        {state.tickets
          .filter((t) =>
            tab === "active" ? activeTicket(t) : !activeTicket(t),
          )
          .map((t) => (
            <div className="queue-operation" key={t.id}>
              <Row
                title={`คิว ${String(t.number).padStart(3, "0")} · ${nameOf(state, t.user)}`}
                detail={t.request || "ไม่ได้ระบุรายละเอียด"}
                end={<Badge status={t.status} />}
              />
              {t.status === "called" && (
                <div className="button-row">
                  <Button variant={primaryService?.id === t.id ? "primary" : "secondary"} onClick={() => move(t.id, "serving")}>
                    เริ่มบริการ
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => move(t.id, "no_show")}
                  >
                    ไม่มาตามคิว
                  </Button>
                </div>
              )}
              {t.status === "serving" && (
                <Button variant={primaryService?.id === t.id ? "primary" : "secondary"} onClick={() => move(t.id, "completed")}>
                  บริการเสร็จแล้ว
                </Button>
              )}
              {activeTicket(t) && (
                <Button variant="danger" onClick={() => setCancel(t.id)}>
                  ยกเลิกคิว{t.status === "serving" ? " · กรณีพิเศษ" : ""}
                </Button>
              )}
              {t.reason && <p className="muted">เหตุผล: {t.reason}</p>}
            </div>
          ))}
      </div>
      {cancel && (
        <Sheet title="ยืนยันยกเลิกคิว" onClose={() => setCancel("")}>
          <Form
            onSubmit={(f) => {
              if (
                update((s) => {
                  const t = s.tickets.find((t) => t.id === cancel)!;
                  t.status = "cancelled";
                  t.reason = value(f, "reason");
                  t.endedAt = NOW;
                  notify(s, t.user, "ร้านค้ายกเลิกคิวพร้อมเหตุผล", "Q03", t.id);
                }, "ยกเลิกคิวแล้ว")
              )
                setCancel("");
            }}
          >
            <Field label="เหตุผลการยกเลิก">
              <textarea required name="reason" />
            </Field>
            <Button type="submit" variant="danger">
              ยืนยันยกเลิก
            </Button>
          </Form>
        </Sheet>
      )}
      {settings && (
        <StoreSettings mode="settings" onClose={() => setSettings(false)} />
      )}
    </>
  );
}
export function RefundProcessing({ refund }: { refund: Refund }) {
  const { update, user } = useApp();
  const [terminate, setTerminate] = useState(false);
  return (
    <>
      {refund.status === "processing" && (
        <details className="demo-control">
          <summary>ตรวจสอบผลคืนเงินจำลอง</summary>
          <p className="muted">ใช้คำขอเดิม ไม่มีการแก้ยอด Wallet โดยตรง</p>
          <Button
            onClick={() =>
              update(
                (s) => settleRefund(s, refund.id, "succeeded"),
                "ยืนยันผลคืนเงินสำเร็จแล้ว",
              )
            }
          >
            จำลอง: คืนเงินสำเร็จ
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              update(
                (s) => settleRefund(s, refund.id, "failed"),
                "คืนเงินล้มเหลวที่ยืนยันแล้ว",
              )
            }
          >
            จำลอง: ยืนยันล้มเหลว
          </Button>
        </details>
      )}
      {refund.status === "failed" && (
        <Button
          variant="secondary"
          onClick={() =>
            update((s) => {
              const r = s.refunds.find((r) => r.id === refund.id)!;
              if (r.status !== "failed") throw Error("ต้องยืนยันผลล้มเหลวก่อน");
              r.status = "processing";
            }, "ส่งใหม่ภายใต้คำอนุมัติเดิม")
          }
        >
          ลองคืนเงินใหม่ตามคำอนุมัติเดิม
        </Button>
      )}{" "}
      {refund.status === "failed" && user.role === "admin" && (
        <Button variant="quiet" onClick={() => setTerminate(true)}>
          ยุติการคืนเงินพร้อมเหตุผล
        </Button>
      )}
      {terminate && (
        <Sheet title="ยุติการคืนเงินที่ล้มเหลว" onClose={() => setTerminate(false)}>
          <Info tone="warning">
            ยืนยันแล้วว่าไม่มีรายการรอผลหรือสำเร็จ การยุติจะปล่อยยอดสำรอง ไม่สร้างเงินเข้า
            Wallet
          </Info>
          <Form
            onSubmit={(f) => {
              if (
                update(
                  (s) =>
                    settleRefund(
                      s,
                      refund.id,
                      "terminated",
                      value(f, "reason"),
                    ),
                  "ยุติการคืนเงินแล้ว",
                )
              )
                setTerminate(false);
            }}
          >
            <Field label="เหตุผลการยุติ">
              <textarea name="reason" required />
            </Field>
            <Button type="submit" variant="danger">
              ยืนยันยุติการคืนเงิน
            </Button>
          </Form>
        </Sheet>
      )}
    </>
  );
}
function RefundReview() {
  const { state, user, route, update } = useApp();
  const [selected, setSelected] = useState(route.id || ""),
    [decision, setDecision] = useState("");
  if (user.role !== "owner" && !state.staffRefund) return <Denied />;
  const requests = state.refunds.filter((r) => r.status !== "exception");
  const r = requests.find((r) => r.id === selected);
  if (!r)
    return (
      <>
        <h1>คำขอคืนเงิน</h1>
        <div className="list">
          {requests.map((r) => (
            <Row
              key={r.id}
              title={money(r.amount)}
              detail={r.id + " · " + r.reason}
              end={<Badge status={r.status} />}
              onClick={() => setSelected(r.id)}
            />
          ))}
        </div>
        {!requests.length && (
          <Empty title="ยังไม่มีคำขอคืนเงิน">
            คำขอภายใน 10 นาทีของรายการสำเร็จจะแสดงที่นี่
          </Empty>
        )}
      </>
    );
  const tx = state.transactions.find((t) => t.id === r.tx)!;
  return (
    <>
      <TextLink onClick={() => setSelected("")}>คำขอทั้งหมด</TextLink>
      <div>
        <p className="result-amount">{money(r.amount)}</p>
        <Badge status={r.status} />
      </div>
      <Details
        rows={[
          ["คำขอ", r.id],
          ["ธุรกรรมเดิม", r.tx],
          ["ชำระสำเร็จ", money(tx.amount)],
          ["ยอดยังขอคืนได้", money(refundRemaining(state, r.tx))],
          ["จำนวนสินค้าขอคืน", r.itemQty ? `${r.itemQty} ชิ้น` : "คืนเฉพาะเงิน"],
          ["เหตุผล", r.reason],
          ["หลักฐาน", r.evidence || "ไม่ได้แนบ"],
          ["ผลพิจารณา", r.note || "ยังไม่ได้พิจารณา"],
        ]}
      />
      <Info>อนุมัติแล้วจะเข้าสู่ขั้นตอนคืนเงิน ยังไม่ถือว่าคืนสำเร็จจนได้รับผลยืนยัน</Info>
      {r.status === "pending" && (
        <div className="button-row">
          <Button onClick={() => setDecision("approve")}>อนุมัติ</Button>
          <Button variant="secondary" onClick={() => setDecision("reject")}>
            ไม่อนุมัติ
          </Button>
        </div>
      )}
      <RefundProcessing refund={r} />
      {r.dispute && (
        <Info tone="warning">สมาชิกส่งข้อพิพาทแล้ว อยู่ระหว่าง Admin พิจารณา</Info>
      )}
      {decision && (
        <Sheet
          title={decision === "approve" ? "อนุมัติคำขอคืนเงิน" : "ไม่อนุมัติคำขอ"}
          onClose={() => setDecision("")}
        >
          <Form
            onSubmit={(f) => {
              if (
                update((s) => {
                  const x = s.refunds.find((x) => x.id === r.id)!;
                  if (x.status !== "pending") throw Error("คำขอนี้ถูกพิจารณาแล้ว");
                  if (decision === "approve")
                    approveRefund(s, x.id, value(f, "reason"));
                  else {
                    x.status = "rejected";
                    x.decision = "rejected";
                    x.reviewedBy = "merchant";
                    x.note = value(f, "reason");
                    x.history = [
                      ...(x.history || []),
                      "ร้านค้าไม่อนุมัติ · " + x.note,
                    ];
                  }
                  notify(s, x.user, "ผลพิจารณาคืนเงิน", "W07", x.tx);
                }, "บันทึกผลพิจารณาแล้ว")
              )
                setDecision("");
            }}
          >
            <Field label="เหตุผล / บันทึกการพิจารณา">
              <textarea name="reason" required />
            </Field>
            <Button type="submit">ยืนยันผลพิจารณา</Button>
          </Form>
        </Sheet>
      )}
    </>
  );
}
export function MerchantScreens() {
  const { state, user, route } = useApp();
  if (user.role === "owner" && user.id !== "owner") {
    const a = state.applications.find(
      (a) => a.user === user.id && a.status === "approved",
    );
    return (
      <>
        <p className="eyebrow">พื้นที่ร้านค้าของคุณ</p>
        <h1>{a?.name || "ร้านค้าใหม่"}</h1>
        <Badge status="approved" />
        <Empty title="ยังไม่มีรายการของร้านนี้">
          ได้รับสิทธิ์เจ้าของร้านแล้ว ต้นแบบสาธิตงาน POS และคิวเต็ม flow ด้วยบัญชี
          owner@siam.demo ของ Siam Café ข้อมูลร้านอื่นไม่แสดงในพื้นที่นี้
        </Empty>
      </>
    );
  }
  switch (route.screen) {
    case "M01":
      return <Overview />;
    case "M02":
      return <POS />;
    case "M03":
      return <ReceiveQR />;
    case "M04":
      return <QueueOps />;
    case "M06":
      return <RefundReview />;
    default:
      return <Denied />;
  }
}
