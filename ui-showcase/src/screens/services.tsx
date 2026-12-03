import { useState } from "react";
import { Newspaper, Store, Ticket, Search, MapPin, Clock3 } from "lucide-react";
import { useApp } from "../app";
import { activeTicket, date, time, NOW, nextId, notify } from "../model";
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
  Footer,
  Sheet,
  TextLink,
  Confirm,
  Denied,
} from "../ui";
export function TodayScreens() {
  const { state, route, go, user } = useApp();
  const [tab, setTab] = useState("news"),
    [query, setQuery] = useState(""),
    [category, setCategory] = useState("all"),
    [promo, setPromo] = useState(false);
  const news = state.news.filter((n) => n.status === "published");
  const eligible =
    state.merchantActive &&
    (!query ||
      ("Siam Café คาเฟ่ เครื่องดื่ม " + state.promotionTitle)
        .toLowerCase()
        .includes(query.toLowerCase())) &&
    (category === "all" || category === "food");
  if (route.screen === "T02") {
    const n = news.find((n) => n.id === route.id) || news[0];
    return n ? (
      <article className="article">
        <p className="eyebrow">{n.category} · ข้อมูลสมมติ</p>
        <h1>{n.title}</h1>
        <p className="muted">{date(n.at)} · ทีมข่าวมหาวิทยาลัย</p>
        <div className="article-rule" />
        {n.body.split("\n\n").map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </article>
    ) : (
      <Empty title="ข่าวนี้ไม่พร้อมแสดง">ข่าวอาจถูกยกเลิกเผยแพร่แล้ว</Empty>
    );
  }
  const promotion = (
    <>
      <p className="eyebrow">โปรโมชัน · ข้อมูลสมมติ</p>
      <h3>{state.promotionTitle}</h3>
      <p>ชาไทยเย็นราคา 45 บาท สำหรับสมาชิกมหาวิทยาลัย เฉพาะเมนูที่ร่วมรายการ</p>
      <Details
        rows={[
          ["ช่วงเวลา", "1–31 ธันวาคม 2569"],
          ["เงื่อนไข", "สอบถามหน้าร้านก่อนชำระเงิน ไม่มีคูปองหรือส่วนลดอัตโนมัติ"],
        ]}
      />
    </>
  );
  if (route.screen === "T03")
    return (
      <>
        <div className="store-heading">
          <Store size={32} />
          <p className="eyebrow">อาหารและเครื่องดื่ม</p>
          <h1>Siam Café</h1>
          <Badge status={state.merchantActive ? "active" : "suspended"} />
        </div>
        <p>กาแฟ ชา และของว่างสำหรับช่วงพักระหว่างวัน ข้อมูลร้านนี้จัดทำขึ้นเพื่อสาธิตต้นแบบ</p>
        <Details
          rows={[
            ["ที่ตั้ง", "อาคารกิจกรรมนักศึกษา ชั้น 1 (สมมติ)"],
            ["เปิดให้บริการ", "จันทร์–ศุกร์ 08:00–17:00 น."],
            ["ติดต่อ", "02-000-0101 (ข้อมูลสมมติ)"],
          ]}
        />
        {state.merchantActive && state.promotionActive && (
          <Section title="โปรโมชันของร้าน">
            <Row
              title={state.promotionTitle}
              detail="1–31 ธ.ค. 2569 · ดูเงื่อนไข"
              onClick={() => setPromo(true)}
            />
          </Section>
        )}
        <Section title="คิวหน้าร้าน">
          <Badge
            status={state.queueOpen && state.merchantActive ? "open" : "closed"}
          />
          <p className="muted">รับคิวสำหรับวันนี้ ไม่ต้องชำระเงินล่วงหน้า</p>
          <Button
            disabled={
              !state.queueOpen ||
              !state.merchantActive ||
              user.status === "suspended"
            }
            onClick={() => {
              const q = state.tickets.find(
                (t) => t.user === user.id && activeTicket(t),
              );
              go(q ? "Q03" : "Q02", q?.id);
            }}
          >
            รับคิว / ดูคิวของฉัน
          </Button>
        </Section>
        {promo && (
          <Sheet title="รายละเอียดโปรโมชัน" onClose={() => setPromo(false)}>
            {promotion}
          </Sheet>
        )}
      </>
    );
  return (
    <>
      <div>
        <p className="eyebrow">เรื่องราวและบริการในมหาวิทยาลัย</p>
        <h1>Siam Today</h1>
      </div>
      <Tabs
        current={tab}
        onChange={setTab}
        items={[
          { id: "news", label: "ข่าวสาร" },
          { id: "stores", label: "ร้านค้า" },
          { id: "promotions", label: "โปรโมชัน" },
        ]}
      />
      {tab === "news" ? (
        <>
          {news[0] && (
            <button
              className="hero-story"
              onClick={() => go("T02", news[0].id)}
            >
              <Newspaper size={32} />
              <span className="eyebrow">{news[0].category} · ข้อมูลสมมติ</span>
              <h2>{news[0].title}</h2>
              <span className="muted">{date(news[0].at)} · อ่านเรื่องราว</span>
            </button>
          )}
          <Section title="ข่าวสารล่าสุด">
            <div className="list">
              {news.slice(1).map((n) => (
                <Row
                  key={n.id}
                  title={n.title}
                  detail={date(n.at) + " · " + n.category}
                  onClick={() => go("T02", n.id)}
                />
              ))}
            </div>
            {!news.length && <Empty title="ยังไม่มีข่าวเผยแพร่" />}
          </Section>
        </>
      ) : (
        <>
          <Field label={tab === "stores" ? "ค้นหาร้านค้า" : "ค้นหาโปรโมชัน"}>
            <input
              type="search"
              placeholder={
                tab === "stores" ? "ชื่อร้านหรือหมวดหมู่" : "ชื่อโปรโมชันหรือร้านค้า"
              }
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </Field>
          <Tabs
            current={category}
            onChange={setCategory}
            items={[
              { id: "all", label: "ทั้งหมด" },
              { id: "food", label: "อาหาร / เครื่องดื่ม" },
              { id: "service", label: "บริการ" },
            ]}
          />
          {eligible && (tab === "stores" || state.promotionActive) ? (
            <Row
              icon={<Store size={24} />}
              title={tab === "stores" ? "Siam Café" : state.promotionTitle}
              detail={
                tab === "stores"
                  ? "อาหารและเครื่องดื่ม · อาคารกิจกรรมนักศึกษา"
                  : "Siam Café · 1–31 ธ.ค. 2569"
              }
              onClick={() => (tab === "stores" ? go("T03") : setPromo(true))}
            />
          ) : (
            <Empty title="ไม่พบรายการที่ค้นหา">ลองเปลี่ยนคำค้นหรือเลือกหมวดหมู่อื่น</Empty>
          )}
        </>
      )}
      {promo && (
        <Sheet title="รายละเอียดโปรโมชัน" onClose={() => setPromo(false)}>
          {promotion}
          <Button onClick={() => go("T03")}>ดูข้อมูลร้านค้า</Button>
        </Sheet>
      )}
    </>
  );
}
export function QueueScreens() {
  const { state, user, route, go, update } = useApp();
  const [tab, setTab] = useState("active"),
    [edit, setEdit] = useState(false),
    [cancel, setCancel] = useState(false);
  const own = state.tickets.filter((t) => t.user === user.id);
  const current = own.find(activeTicket);
  const ticket = own.find((t) => t.id === route.id) || current || own[0];
  if (route.screen === "Q01")
    return (
      <>
        <div>
          <p className="eyebrow">บริการคิวประจำวัน</p>
          <h1>คิวของฉัน</h1>
        </div>
        <Tabs
          current={tab}
          onChange={setTab}
          items={[
            { id: "active", label: "คิวปัจจุบัน" },
            { id: "history", label: "ประวัติคิว" },
          ]}
        />
        <div className="list">
          {own
            .filter((t) =>
              tab === "active" ? activeTicket(t) : !activeTicket(t),
            )
            .map((t) => (
              <Row
                key={t.id}
                icon={<Ticket />}
                title={`คิว ${String(t.number).padStart(3, "0")} · ${t.merchant}`}
                detail={date(t.at) + " · " + time(t.at) + " น."}
                end={<Badge status={t.status} />}
                onClick={() => go("Q03", t.id)}
              />
            ))}
        </div>
        {!own.some((t) =>
          tab === "active" ? activeTicket(t) : !activeTicket(t),
        ) && (
          <Empty title={tab === "active" ? "ยังไม่มีคิวที่กำลังรอ" : "ยังไม่มีประวัติคิว"} />
        )}
        <Section title="ร้านค้าที่ให้บริการคิว">
          <Row
            title="Siam Café"
            detail={
              state.queueOpen && state.merchantActive
                ? "เปิดรับคิววันนี้ · ไม่ต้องชำระเงินก่อน"
                : "ปิดรับคิวใหม่"
            }
            end={
              <Badge
                status={
                  state.queueOpen && state.merchantActive ? "open" : "closed"
                }
              />
            }
            onClick={() => go("Q02")}
          />
        </Section>
      </>
    );
  if (route.screen === "Q02")
    return (
      <>
        <div>
          <p className="eyebrow">รับคิวสำหรับวันนี้</p>
          <h1>Siam Café</h1>
          <p className="muted">{date(NOW)} · คิวตามลำดับก่อน–หลัง</p>
        </div>
        <Info>
          รับได้ 1 คิวที่ยังไม่สิ้นสุดต่อร้าน ไม่ใช่การสั่งอาหาร และไม่ต้องชำระเงินล่วงหน้า
        </Info>
        {current ? (
          <>
            <Info tone="warning">คุณมีคิวที่ยังไม่สิ้นสุดของร้านนี้อยู่แล้ว</Info>
            <Button onClick={() => go("Q03", current.id)}>
              ดูบัตรคิว {String(current.number).padStart(3, "0")}
            </Button>
          </>
        ) : !state.queueOpen ||
          !state.merchantActive ||
          user.status === "suspended" ? (
          <Empty title="ยังไม่สามารถรับคิวใหม่">
            ร้านปิดรับคิว หรือบัญชีไม่มีสิทธิ์รับคิวในขณะนี้
          </Empty>
        ) : (
          <Form
            onSubmit={(f) => {
              let id = "";
              if (
                update((s) => {
                  if (
                    !s.queueOpen ||
                    s.tickets.some((t) => t.user === user.id && activeTicket(t))
                  )
                    throw Error("ไม่สามารถรับคิวซ้ำได้");
                  id = nextId(s, "Q");
                  s.tickets.push({
                    id,
                    user: user.id,
                    merchant: "Siam Café",
                    number: Math.max(0, ...s.tickets.map((t) => t.number)) + 1,
                    request: value(f, "request"),
                    status: "waiting",
                    at: NOW,
                  });
                  notify(s, user.id, "รับคิวเรียบร้อยแล้ว", "Q03", id);
                })
              )
                go("Q03", id);
            }}
          >
            <Field
              label="รายละเอียดบริการที่ต้องการ (ไม่บังคับ)"
              hint="แก้ไขได้ขณะรอคิวเท่านั้น"
            >
              <textarea
                name="request"
                maxLength={300}
                placeholder="เช่น รับเครื่องดื่ม / สอบถามบริการ"
              />
            </Field>
            <Button type="submit">ยืนยันรับคิว</Button>
          </Form>
        )}
      </>
    );
  if (!ticket)
    return (
      <Empty
        title="ยังไม่มีบัตรคิว"
        action={<Button onClick={() => go("Q01")}>เลือกร้านค้า</Button>}
      />
    );
  const ahead = state.tickets.filter(
    (t) =>
      t.merchant === ticket.merchant &&
      t.status === "waiting" &&
      t.number < ticket.number,
  ).length;
  const serving = state.tickets.filter(
    (t) => t.merchant === ticket.merchant && t.status === "serving",
  );
  return (
    <>
      <div className="queue-hero">
        <p>{ticket.merchant}</p>
        <p className="eyebrow">หมายเลขคิวของคุณ</p>
        <div className="queue-number">
          {String(ticket.number).padStart(3, "0")}
        </div>
        <Badge status={ticket.status} />
      </div>
      {ticket.status === "called" ? (
        <Info tone="success">ถึงคิวของคุณแล้ว กรุณาไปที่จุดให้บริการและแสดงบัตรคิวนี้</Info>
      ) : ticket.status === "waiting" ? (
        <div className="two-col">
          <div className="metric">
            <small>คิวที่รออยู่ก่อนคุณ</small>
            <strong>{ahead} คิว</strong>
          </div>
          <div className="metric">
            <small>กำลังให้บริการ</small>
            <strong>
              {serving
                .map((t) => String(t.number).padStart(3, "0"))
                .join(", ") || "—"}
            </strong>
          </div>
        </div>
      ) : ticket.status === "serving" ? (
        <Info>ร้านกำลังให้บริการคุณ ไม่สามารถยกเลิกด้วยตนเองได้</Info>
      ) : (
        <Info>คิวนี้สิ้นสุดแล้ว สามารถรับคิวใหม่ได้หากร้านยังเปิดรับ</Info>
      )}
      <Details
        rows={[
          ["รายละเอียดบริการ", ticket.request || "ไม่ได้ระบุ"],
          ["รับคิวเมื่อ", date(ticket.at) + " " + time(ticket.at) + " น."],
          ...(ticket.reason
            ? [["เหตุผลที่ยกเลิก", ticket.reason] as [string, string]]
            : []),
        ]}
      />
      <Footer>
        {ticket.status === "waiting" && (
          <Button variant="secondary" onClick={() => setEdit(true)}>
            แก้ไขรายละเอียดบริการ
          </Button>
        )}
        {["waiting", "called"].includes(ticket.status) && (
          <Button variant="quiet" onClick={() => setCancel(true)}>
            ยกเลิกคิวนี้
          </Button>
        )}
        {!activeTicket(ticket) && (
          <Button onClick={() => go("Q02")}>รับคิวใหม่</Button>
        )}
      </Footer>
      {edit && (
        <Sheet title="แก้ไขรายละเอียดบริการ" onClose={() => setEdit(false)}>
          <Form
            onSubmit={(f) => {
              if (
                update((s) => {
                  const t = s.tickets.find((t) => t.id === ticket.id)!;
                  if (t.status !== "waiting")
                    throw Error("แก้ไขได้เฉพาะคิวที่กำลังรอ");
                  t.request = value(f, "request");
                }, "บันทึกแล้ว")
              )
                setEdit(false);
            }}
          >
            <Field label="รายละเอียดบริการ">
              <textarea
                name="request"
                defaultValue={ticket.request}
                maxLength={300}
              />
            </Field>
            <Button type="submit">บันทึก</Button>
          </Form>
        </Sheet>
      )}
      {cancel && (
        <Confirm
          title="ยกเลิกคิวนี้?"
          danger
          onClose={() => setCancel(false)}
          onConfirm={() => {
            if (
              update((s) => {
                const t = s.tickets.find((t) => t.id === ticket.id)!;
                if (!["waiting", "called"].includes(t.status))
                  throw Error("สถานะคิวเปลี่ยนแล้ว");
                t.status = "cancelled";
                t.endedAt = NOW;
              }, "ยกเลิกคิวแล้ว")
            )
              setCancel(false);
          }}
        >
          หมายเลข {String(ticket.number).padStart(3, "0")} จะสิ้นสุด
          หากต้องการบริการอีกครั้งต้องรับคิวใหม่
        </Confirm>
      )}
    </>
  );
}
