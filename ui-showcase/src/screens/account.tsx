import { useState } from "react";
import {
  Eye,
  EyeOff,
  ArrowRight,
  Store,
  ShieldCheck,
  ChartNoAxesCombined,
  LogOut,
  Bell,
  UserRound,
  LockKeyhole,
  RotateCcw,
} from "lucide-react";
import { useApp, type Screen } from "../app";
import { nextId, notify, date, time, type Role } from "../model";
import {
  Button,
  IconButton,
  Section,
  Row,
  Field,
  Form,
  value,
  Info,
  Badge,
  Tabs,
  Details,
  Footer,
  Sheet,
  Confirm,
  Empty,
  TextLink,
} from "../ui";
const roleLabel: Record<Role, string> = {
  member: "สมาชิกมหาวิทยาลัย",
  owner: "เจ้าของร้าน",
  staff: "พนักงานร้านค้า",
  admin: "ผู้ดูแลระบบ",
  executive: "ผู้บริหาร",
  news: "ทีมข่าว",
  applicant: "ผู้สมัครเปิดร้านค้า",
};
function Login() {
  const { state, update, go } = useApp();
  const [persona, setPersona] = useState("a"),
    [email, setEmail] = useState("a@siam.demo"),
    [password, setPassword] = useState("Demo1234"),
    [show, setShow] = useState(false),
    [error, setError] = useState(""),
    [recovery, setRecovery] = useState(false),
    [status, setStatus] = useState("active");
  return (
    <>
      <div>
        <h1>เข้าสู่ระบบ</h1>
        <p className="muted">กระเป๋าเงินและบริการสำหรับชาวสยาม</p>
      </div>
      <Form
        onSubmit={() => {
          const u = state.users.find(
            (u) => u.email.toLowerCase() === email.toLowerCase().trim(),
          );
          if (!u || u.role === "news" || password !== "Demo1234") {
            setError("อีเมลหรือรหัสผ่านจำลองไม่ถูกต้อง ใช้ Demo1234");
            return;
          }
          if (
            update((s) => {
              s.user = u.id;
              s.users.find((x) => x.id === u.id)!.status = status as
                "active" | "suspended";
            })
          ) {
            go(
              !u.emailVerified
                ? "A03"
                : status === "suspended"
                  ? "A04"
                  : u.role === "member"
                    ? "H01"
                    : u.role === "owner" || u.role === "staff"
                      ? "M01"
                      : u.role === "admin"
                        ? "D01"
                        : u.role === "executive"
                          ? "E01"
                          : "A04",
            );
          }
        }}
      >
        <Field label="อีเมล">
          <input
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Field>
        <Field label="รหัสผ่าน">
          <div className="password-field">
            <input
              type={show ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <IconButton
              label={show ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
              type="button"
              onClick={() => setShow(!show)}
            >
              {show ? <EyeOff size={20} /> : <Eye size={20} />}
            </IconButton>
          </div>
        </Field>
        {error && <Info tone="error">{error}</Info>}
        <Button type="submit">
          เข้าสู่ระบบ
          <ArrowRight size={20} />
        </Button>
        <TextLink onClick={() => setRecovery(true)}>กู้คืนการเข้าถึงบัญชี</TextLink>
      </Form>
      <div className="button-row">
        <Button variant="secondary" onClick={() => go("A02")}>
          สมัครสมาชิก
        </Button>
      </div>
      <details className="demo-control" open>
        <summary>บัญชีจำลองสำหรับทดลองแต่ละบทบาท</summary>
        <Field label="เลือกบัญชีจำลอง">
          <select
            value={persona}
            onChange={(e) => {
              setPersona(e.target.value);
              setStatus(
                state.users.find((u) => u.id === e.target.value)!.status,
              );
              setEmail(state.users.find((u) => u.id === e.target.value)!.email);
              setPassword("Demo1234");
              setError("");
            }}
          >
            {state.users.filter((u) => u.role !== "news").map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} · {roleLabel[u.role]}
              </option>
            ))}
          </select>
        </Field>
        <Field label="สถานะบัญชีตัวอย่าง">
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="active">ใช้งานปกติ</option>
            <option value="suspended">ถูกระงับ · เข้าถึงรายการเดิมอย่างจำกัด</option>
          </select>
        </Field>
        <p>ข้อมูลสมมติ ไม่มีการยืนยันตัวตนจริง รหัสผ่านตัวอย่าง: Demo1234</p>
      </details>
      {recovery && (
        <Sheet title="กู้คืนการเข้าถึง" onClose={() => setRecovery(false)}>
          <Form
            onSubmit={() => {
              setRecovery(false);
              update(() => {}, "ส่งคำแนะนำกู้คืนจำลองแล้ว ใช้รหัสผ่าน Demo1234");
            }}
          >
            <Field label="อีเมลบัญชี">
              <input type="email" defaultValue={email} required />
            </Field>
            <Info>การกู้คืนไม่เปลี่ยนสถานะการระงับบัญชี ไม่มีอีเมลจริงถูกส่ง</Info>
            <Button type="submit">ส่งคำแนะนำกู้คืนจำลอง</Button>
          </Form>
        </Sheet>
      )}
    </>
  );
}
function Register() {
  const { state, update, go } = useApp();
  const [type, setType] = useState("member"),
    [error, setError] = useState("");
  return (
    <>
      <Tabs
        items={[
          { id: "member", label: "สมาชิกมหาวิทยาลัย" },
          { id: "merchant", label: "ผู้สมัครเปิดร้านค้า / พนักงาน" },
        ]}
        current={type}
        onChange={setType}
      />
      <Info>
        {type === "member"
          ? "สมาชิกต้องยืนยันอีเมลและข้อมูลสมาชิกมหาวิทยาลัยก่อนใช้ Wallet"
          : "บัญชีสำหรับร้านค้าใช้อีเมลทั่วไปได้ ยังไม่สร้าง Wallet หรือสิทธิ์ร้านจนกว่าจะผ่านเงื่อนไข"}
      </Info>
      <Form
        onSubmit={(f) => {
          setError("");
          const email = value(f, "email").toLowerCase();
          if (state.users.some((u) => u.email === email)) {
            setError("อีเมลนี้มีบัญชีอยู่แล้ว กรุณาเข้าสู่ระบบ");
            return;
          }
          if (type === "member" && !/@(.*\.)?siam\.(edu|demo)$/.test(email)) {
            setError("ใช้โดเมนอีเมลมหาวิทยาลัย หรือ @siam.demo สำหรับต้นแบบ");
            return;
          }
          if (
            update((s) => {
              const id = nextId(s, "user");
              s.users.push({
                id,
                name: value(f, "name"),
                email,
                role: type === "member" ? "member" : "applicant",
                status: "active",
                verified: false,
                emailVerified: false,
                memberType: type === "member" ? value(f, "memberType") : "",
                memberId: value(f, "memberId"),
              });
              s.user = id;
            }, "สร้างบัญชีจำลองแล้ว")
          )
            go("A03");
        }}
      >
        <Field label="ชื่อ–นามสกุล (จำลอง)">
          <input
            name="name"
            required
            maxLength={120}
            placeholder="เช่น สมาชิก ง"
          />
        </Field>
        {type === "member" && (
          <>
            <Field label="ประเภทสมาชิก">
              <select name="memberType">
                <option>นักศึกษา</option>
                <option>อาจารย์</option>
                <option>บุคลากร</option>
              </select>
            </Field>
            <Field label="รหัสนักศึกษา / บุคลากร (จำลอง)">
              <input
                name="memberId"
                required
                inputMode="numeric"
                placeholder="เช่น 66000104"
              />
            </Field>
          </>
        )}
        <Field label={type === "member" ? "อีเมลมหาวิทยาลัย" : "อีเมล"}>
          <input
            type="email"
            name="email"
            required
            placeholder={
              type === "member" ? "member@siam.demo" : "shop@example.test"
            }
          />
        </Field>
        <Field
          label="รหัสผ่านจำลอง"
          hint="ต้นแบบไม่เก็บรหัสผ่านจริง บัญชีใหม่ทดลองเข้าสู่ระบบด้วย Demo1234"
        >
          <input
            type="password"
            name="password"
            minLength={8}
            required
            defaultValue="Demo1234"
            autoComplete="new-password"
          />
        </Field>
        {error && <Info tone="error">{error}</Info>}
        <Button type="submit">สมัครและดำเนินการต่อ</Button>
      </Form>
    </>
  );
}
function Verify() {
  const { state, user, update, go } = useApp();
  const [rejected, setRejected] = useState(false);
  const [pending, setPending] = useState<{
    id: string;
    memberType: string;
  } | null>(null);
  return (
    <>
      <Section title="1. ยืนยันการเป็นเจ้าของอีเมล">
        <Details
          rows={[
            ["อีเมล", user.email],
            [
              "สถานะ",
              <Badge status={user.emailVerified ? "verified" : "pending"}>
                {user.emailVerified ? "ยืนยันแล้ว" : "รอยืนยันอีเมล"}
              </Badge>,
            ],
          ]}
        />
        {!user.emailVerified && (
          <Button
            onClick={() =>
              update((s) => {
                s.users.find((u) => u.id === user.id)!.emailVerified = true;
              }, "ยืนยันอีเมลจำลองแล้ว")
            }
          >
            ยืนยันอีเมลจำลอง
          </Button>
        )}
      </Section>
      {user.role === "member" ? (
        <Section title="2. ยืนยันสมาชิกมหาวิทยาลัย">
          {user.verified ? (
            <>
              <Info tone="success">ยืนยันสมาชิกแล้ว กระเป๋าเงินพร้อมใช้งาน</Info>
              <Button onClick={() => go("H01")}>เข้าสู่หน้าหลัก</Button>
            </>
          ) : pending ? (
            <>
              <Info tone="warning">
                ส่งข้อมูลแล้ว อยู่ระหว่างตรวจสอบสมาชิกมหาวิทยาลัย กระเป๋าเงินยังไม่เปิดใช้งาน
              </Info>
              <Details
                rows={[
                  ["รหัสสมาชิก", pending.id],
                  ["สถานะ", "รอตรวจสอบ"],
                ]}
              />
              <details className="demo-control" open>
                <summary>ตรวจสอบผลยืนยันตัวตนจำลอง</summary>
                <Button
                  onClick={() => {
                    if (
                      update((s) => {
                        const u = s.users.find((u) => u.id === user.id)!;
                        u.memberId = pending.id;
                        u.memberType = pending.memberType;
                        u.verified = true;
                        s.balances[u.id] ??= 0;
                        notify(s, u.id, "ยืนยันสมาชิกสำเร็จ", "A04");
                      }, "ยืนยันสมาชิกและสร้าง Wallet แล้ว")
                    )
                      go("H01");
                  }}
                >
                  จำลอง: ยืนยันสมาชิกสำเร็จ
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setPending(null);
                    setRejected(true);
                  }}
                >
                  จำลอง: ข้อมูลไม่ผ่านการตรวจสอบ
                </Button>
              </details>
            </>
          ) : (
            <Form
              onSubmit={(f) => {
                const id = value(f, "memberId");
                if (id.length < 6) {
                  setRejected(true);
                  return;
                }
                setRejected(false);
                setPending({ id, memberType: value(f, "memberType") });
              }}
            >
              <Field label="ประเภทสมาชิก">
                <select name="memberType" defaultValue={user.memberType}>
                  <option>นักศึกษา</option>
                  <option>อาจารย์</option>
                  <option>บุคลากร</option>
                </select>
              </Field>
              <Field label="รหัสสมาชิกจำลอง">
                <input name="memberId" defaultValue={user.memberId} required />
              </Field>
              {rejected && (
                <Info tone="error">
                  ข้อมูลไม่ผ่านการตรวจสอบ กรุณากรอกรหัสจำลองอย่างน้อย 6 ตัว แล้วส่งใหม่
                </Info>
              )}
              <p className="muted">{user.emailVerified ? "ใช้ข้อมูลสมาชิกจำลองเท่านั้น" : "ยืนยันอีเมลในขั้นที่ 1 ก่อนส่งตรวจสอบข้อมูลสมาชิก"}</p>
              <Button disabled={!user.emailVerified} type="submit">
                ส่งตรวจสอบข้อมูลจำลอง
              </Button>
            </Form>
          )}
        </Section>
      ) : (
        <>
          <Info>บัญชีผู้สมัครร้านไม่ต้องยืนยันสมาชิกมหาวิทยาลัย และไม่มี Wallet ส่วนตัว</Info>
          <Button disabled={!user.emailVerified} onClick={() => go("A04")}>
            ไปบัญชีของฉัน
          </Button>
        </>
      )}
    </>
  );
}
function Account() {
  const { state, user, update, go, reset } = useApp();
  const [sheet, setSheet] = useState<
    "edit" | "password" | "logout" | "reset" | null
  >(null);
  const workspaces: [Screen, string, typeof Store][] = [];
  if (user.status === "active") {
    if (["owner", "staff"].includes(user.role))
      workspaces.push([
        "M01",
        "พื้นที่ร้านค้า · " +
          (user.id === "owner" || user.id === "staff"
            ? "Siam Café"
            : state.applications.find(
                (a) => a.user === user.id && a.status === "approved",
              )?.name || "ร้านค้าของคุณ"),
        Store,
      ]);
    if (user.role === "admin") workspaces.push(["D01", "ดูแลระบบ", ShieldCheck]);
    if (["executive", "admin"].includes(user.role))
      workspaces.push(["E01", "รายงานภาพรวม", ChartNoAxesCombined]);
  }
  return (
    <>
      <div className="stack">
        <p className="eyebrow">บัญชีจำลอง</p>
        <h1>{user.name}</h1>
        <p className="muted">{user.email}</p>
        <div className="inline">
          <Badge status={user.status} />
          <Badge status={user.verified ? "verified" : "not_verified"}>
            {roleLabel[user.role]}
            {user.verified ? " · ยืนยันแล้ว" : ""}
          </Badge>
        </div>
      </div>
      {user.status === "suspended" && (
        <Info tone="warning">
          บัญชีถูกระงับ เข้าถึงยอด ประวัติ การแจ้งเตือน และรายการเดิมตามเงื่อนไขเท่านั้น
        </Info>
      )}
      <Section title="ข้อมูลและการเข้าถึง">
        <div className="list">
          <Row
            title="แก้ไขข้อมูลส่วนตัว"
            icon={<UserRound size={22} />}
            onClick={() => setSheet("edit")}
          />
          <Row
            title="เปลี่ยนรหัสผ่าน"
            icon={<LockKeyhole size={22} />}
            onClick={() => setSheet("password")}
          />
          <Row
            title="การแจ้งเตือนของฉัน"
            icon={<Bell size={22} />}
            onClick={() => go("A05")}
          />
          {!user.verified && user.role === "member" && (
            <Row title="ยืนยันสมาชิกมหาวิทยาลัย" onClick={() => go("A03")} />
          )}
        </div>
      </Section>
      {workspaces.length > 0 && (
        <Section title="พื้นที่ทำงานที่ได้รับสิทธิ์">
          <div className="list">
            {workspaces.map(([id, label, Icon]) => (
              <Row
                key={id}
                title={label}
                detail={roleLabel[user.role]}
                icon={<Icon size={22} />}
                onClick={() => go(id)}
              />
            ))}
          </div>
        </Section>
      )}
      {user.verified && (
        <Button variant="secondary" onClick={() => go("H01")}>
          เปิดกระเป๋าเงินของฉัน
        </Button>
      )}
      {user.status === "active" && user.emailVerified && (
        <Row
          title="สมัครเปิดร้านค้า"
          detail="ติดตามคำขอและผลการพิจารณา"
          icon={<Store size={22} />}
          onClick={() => go("A06")}
        />
      )}
      <Button variant="danger" onClick={() => setSheet("logout")}>
        <LogOut size={20} />
        ออกจากระบบ
      </Button>
      <details className="demo-control">
        <summary>ข้อมูลต้นแบบ</summary>
        <p>34 หน้าจอหลัก · ข้อมูลและธุรกรรมจำลอง · ไม่มีเงินจริง</p>
        <Button variant="quiet" onClick={() => setSheet("reset")}>
          <RotateCcw size={18} />
          เริ่มข้อมูลจำลองใหม่
        </Button>
      </details>
      {sheet === "edit" && (
        <Sheet title="แก้ไขข้อมูลส่วนตัว" onClose={() => setSheet(null)}>
          <Form
            onSubmit={(f) => {
              if (
                update((s) => {
                  const n = value(f, "name");
                  if (!n) throw Error("กรุณากรอกชื่อ");
                  s.users.find((u) => u.id === user.id)!.name = n;
                }, "บันทึกข้อมูลแล้ว")
              )
                setSheet(null);
            }}
          >
            <Field label="ชื่อที่แสดง">
              <input
                name="name"
                defaultValue={user.name}
                required
                maxLength={120}
              />
            </Field>
            <p className="muted">
              อีเมลที่ยืนยันแล้ว บทบาท สถานะ และยอดเงินไม่สามารถแก้ไขจากหน้านี้
            </p>
            <Button type="submit">บันทึกข้อมูล</Button>
          </Form>
        </Sheet>
      )}
      {sheet === "password" && (
        <Sheet title="เปลี่ยนรหัสผ่านจำลอง" onClose={() => setSheet(null)}>
          <Form
            onSubmit={(f) => {
              if (value(f, "old") !== "Demo1234") {
                update(() => {
                  throw Error("รหัสผ่านเดิมไม่ถูกต้อง");
                });
                return;
              }
              setSheet(null);
              update(
                () => {},
                "ตรวจสอบการเปลี่ยนรหัสผ่านจำลองแล้ว ไม่บันทึกข้อมูลรหัสผ่านจริง",
              );
            }}
          >
            <Field label="รหัสผ่านเดิม">
              <input type="password" name="old" required />
            </Field>
            <Field label="รหัสผ่านใหม่ (จำลอง)">
              <input type="password" name="new" minLength={8} required />
            </Field>
            <Button type="submit">ยืนยันเปลี่ยนรหัสผ่าน</Button>
          </Form>
        </Sheet>
      )}
      {sheet === "logout" && (
        <Confirm
          title="ออกจากระบบ?"
          onClose={() => setSheet(null)}
          onConfirm={() => go("A01")}
        >
          ข้อมูลจำลองจะยังอยู่ สามารถเข้าสู่ระบบด้วยบัญชีจำลองอื่นเพื่อทำงานต่อได้
        </Confirm>
      )}
      {sheet === "reset" && (
        <Confirm
          title="เริ่มข้อมูลจำลองใหม่?"
          onClose={() => setSheet(null)}
          onConfirm={reset}
        >
          รายการที่ทำในต้นแบบจะกลับเป็นข้อมูลเริ่มต้น ไม่กระทบ Prototype V2
        </Confirm>
      )}
    </>
  );
}
function Notifications() {
  const { state, user, go, update } = useApp();
  const rows = state.notices.filter((n) => n.user === user.id && n.screen !== "T02" && n.screen !== "N02");
  return (
    <>
      <div className="section-heading">
        <h2>รายการล่าสุด</h2>
        <TextLink
          onClick={() =>
            update(
              (s) =>
                s.notices
                  .filter((n) => n.user === user.id)
                  .forEach((n) => (n.read = true)),
              "อ่านทั้งหมดแล้ว",
            )
          }
        >
          อ่านทั้งหมด
        </TextLink>
      </div>
      {rows.length ? (
        <div className="list">
          {rows.map((n) => (
            <Row
              key={n.id}
              title={
                <span className="inline">
                  <span className={`notice-dot ${n.read ? "read" : ""}`} aria-hidden="true" />
                  {n.title}
                </span>
              }
              detail={
                <>
                  {n.detail}
                  <br />
                  {date(n.at)} · {time(n.at)} น.
                </>
              }
              onClick={() => {
                update((s) => {
                  s.notices.find((x) => x.id === n.id)!.read = true;
                });
                go(n.screen as Screen, n.entity);
              }}
            />
          ))}
        </div>
      ) : (
        <Empty title="ยังไม่มีการแจ้งเตือน">การอัปเดตรายการของคุณจะแสดงที่นี่</Empty>
      )}
    </>
  );
}
function Application() {
  const { state, user, update } = useApp();
  const app = state.applications.filter((a) => a.user === user.id).at(-1);
  const [newForm, setNewForm] = useState(false);
  if (user.status !== "active" || !user.emailVerified)
    return <Info tone="warning">ยืนยันอีเมลและใช้บัญชี active ก่อนยื่นคำขอร้านค้า</Info>;
  if (app && !newForm)
    return (
      <>
        <div className="stack">
          <Badge status={app.status} />
          <h1>{app.name}</h1>
          <p className="muted">หมายเลขคำขอ {app.id}</p>
        </div>
        <Details
          rows={[
            ["หมวดหมู่", app.category],
            ["ติดต่อ", app.contact],
            ["รายละเอียด", app.details],
          ]}
        />
        {app.status === "pending" && (
          <Info>คำขออยู่ระหว่างพิจารณา ยังไม่มีสิทธิ์ปฏิบัติงานร้านค้า</Info>
        )}
        {app.reason && (
          <Info tone={app.status === "rejected" ? "error" : "info"}>
            ผลพิจารณา: {app.reason}
          </Info>
        )}
        {app.status === "rejected" && (
          <Button onClick={() => setNewForm(true)}>แก้ไขข้อมูลและยื่นคำขอใหม่</Button>
        )}
        {app.status === "approved" && (
          <Info tone="success">คำขอได้รับอนุมัติ เปิดพื้นที่ร้านค้าได้จากบัญชีของฉัน</Info>
        )}
      </>
    );
  return (
    <>
      <p className="muted">ส่งข้อมูลร้านเพื่อให้ผู้ดูแลระบบพิจารณา ใช้ข้อมูลสมมติเท่านั้น</p>
      <Form
        onSubmit={(f) => {
          if (
            update((s) => {
              if (
                s.applications.some(
                  (a) =>
                    a.user === user.id &&
                    a.status === "pending" &&
                    a.name === value(f, "name"),
                )
              )
                throw Error("มีคำขอร้านนี้รอพิจารณาแล้ว");
              s.applications.push({
                id: nextId(s, "APP"),
                user: user.id,
                name: value(f, "name"),
                contact: value(f, "contact"),
                category: value(f, "category"),
                details: value(f, "details"),
                status: "pending",
                reason: "",
              });
              notify(s, "admin", "คำขอเปิดร้านค้าใหม่", "D03");
            }, "ส่งคำขอแล้ว")
          )
            setNewForm(false);
        }}
      >
        <Field label="ชื่อร้านค้า">
          <input
            name="name"
            placeholder="เช่น ร้านขนมของมหาวิทยาลัย"
            defaultValue={app?.name}
            required
            maxLength={120}
          />
        </Field>
        <Field label="หมวดหมู่">
          <select name="category">
            <option>อาหารและเครื่องดื่ม</option>
            <option>บริการและอุปกรณ์การเรียน</option>
          </select>
        </Field>
        <Field label="ข้อมูลติดต่อร้าน (จำลอง)">
          <input
            name="contact"
            defaultValue={app?.contact || "02-000-0103"}
            required
          />
        </Field>
        <Field label="รายละเอียดร้าน">
          <textarea name="details" placeholder="ประเภทสินค้าและบริการของร้าน" defaultValue={app?.details} required />
        </Field>
        <Button type="submit">ส่งคำขอเปิดร้านค้า</Button>
      </Form>
    </>
  );
}
export function AccountScreens() {
  const { route } = useApp();
  switch (route.screen) {
    case "A01":
      return <Login />;
    case "A02":
      return <Register />;
    case "A03":
      return <Verify />;
    case "A04":
      return <Account />;
    case "A05":
      return <Notifications />;
    default:
      return <Application />;
  }
}
