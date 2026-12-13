import {
  useLayoutEffect,
  useId,
  Children,
  cloneElement,
  isValidElement,
  type ReactElement,
  useState,
  useRef,
  type ReactNode,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type FormEvent,
} from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDownLeft,
  Check,
  CircleAlert,
  Clock3,
  ChevronRight,
  X,
  RotateCcw,
  CreditCard,
  Plus,
} from "lucide-react";
import { useApp, type Screen } from "./app";
import { labels, money, date, time, nextId, type Card } from "./model";
export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "quiet" | "danger";
}) {
  return (
    <button
      type="button"
      {...props}
      className={`button ${variant} ${className}`}
    >
      {children}
    </button>
  );
}
export function IconButton({
  label,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button type="button" {...props} className="icon-button" aria-label={label}>
      {children}
    </button>
  );
}
export function Badge({
  status,
  children,
}: {
  status: string;
  children?: ReactNode;
}) {
  const tone = [
    "completed",
    "active",
    "verified",
    "succeeded",
    "settled",
    "published",
    "approved",
    "open",
    "resolved",
  ].includes(status)
    ? "success"
    : ["failed", "suspended", "rejected", "cancelled", "no_show"].includes(
          status,
        )
      ? "error"
      : [
            "pending",
            "waiting",
            "unpaid",
            "processing",
            "exception",
            "reversing",
            "locked",
          ].includes(status)
        ? "warning"
        : ["serving", "called"].includes(status)
        ? "progress"
        : "neutral";
  return (
    <span className={`badge ${tone}`}>
      {children || labels[status] || status}
    </span>
  );
}
export function Section({
  title,
  action,
  children,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="section">
      {title && (
        <div className="section-heading">
          <h2>{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`panel ${className}`}>{children}</div>;
}
export function Row({
  title,
  detail,
  end,
  icon,
  onClick,
}: {
  title: ReactNode;
  detail?: ReactNode;
  end?: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
}) {
  const content = (
    <>
      {icon && <span className="row-icon">{icon}</span>}
      <span className="row-copy">
        <strong>{title}</strong>
        {detail && <small>{detail}</small>}
      </span>
      {end && <span className="row-end">{end}</span>}
      {onClick && (
        <ChevronRight size={18} className="chevron" aria-hidden="true" />
      )}
    </>
  );
  return onClick ? (
    <button className="row interactive" onClick={onClick}>
      {content}
    </button>
  ) : (
    <div className="row">{content}</div>
  );
}
export function Info({
  children,
  tone = "info",
}: {
  children: ReactNode;
  tone?: "info" | "warning" | "error" | "success";
}) {
  return (
    <div className={`info ${tone}`}>
      <CircleAlert size={19} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}
export function Empty({
  title = "ยังไม่มีรายการ",
  children,
  action,
}: {
  title?: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="empty">
      <div className="empty-mark">
        <span aria-hidden="true">—</span>
      </div>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
      {action}
    </div>
  );
}
// Keep a real file input for FormData and keyboard access; localize only its visible chrome.
export function FileInput({ onChange, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  const [fileName, setFileName] = useState("");
  return (
    <div className="localized-file">
      <span className="file-trigger" aria-hidden="true">เลือกไฟล์</span>
      <span className="file-name" aria-hidden="true">{fileName || "ยังไม่ได้เลือกไฟล์"}</span>
      <input {...props} type="file" onChange={(e) => {
        setFileName(e.currentTarget.files?.[0]?.name || "");
        onChange?.(e);
      }} />
      <span className="visually-hidden" aria-live="polite">{fileName || "ยังไม่ได้เลือกไฟล์"}</span>
    </div>
  );
}
export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  const id = useId();
  const connect = (nodes: ReactNode): ReactNode =>
    Children.map(nodes, (node) => {
      if (!isValidElement(node)) return node;
      const element = node as ReactElement<{
        children?: ReactNode;
        id?: string;
        "aria-labelledby"?: string;
        "aria-describedby"?: string;
      }>;
      if (
        element.type === FileInput ||
        (typeof element.type === "string" &&
        ["input", "select", "textarea"].includes(element.type))
      )
        return cloneElement(element, {
          id: id + "-control",
          "aria-labelledby": id + "-label",
          "aria-describedby": hint ? id + "-hint" : undefined,
        });
      return element.props.children
        ? cloneElement(element, {}, connect(element.props.children))
        : element;
    });
  return (
    <div className="field">
      <label id={id + "-label"} htmlFor={id + "-control"}>
        {label}
      </label>
      {connect(children)}
      {hint && <small id={id + "-hint"}>{hint}</small>}
    </div>
  );
}

export function Form({
  children,
  onSubmit,
}: {
  children: ReactNode;
  onSubmit: (data: FormData) => void;
}) {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(new FormData(e.currentTarget));
  };
  return (
    <form onSubmit={submit} className="form">
      {children}
    </form>
  );
}
export const value = (f: FormData, k: string) => String(f.get(k) || "").trim();
export function Tabs<T extends string>({
  items,
  current,
  onChange,
  label = "เลือกหมวด",
  variant = "default",
}: {
  items: { id: T; label: string }[];
  current: T;
  onChange: (id: T) => void;
  label?: string;
  variant?: "default" | "filter";
}) {
  return (
    <div className={`tabs ${variant === "filter" ? "filter-tabs" : ""}`} role="group" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={current === item.id}
          className={current === item.id ? "selected" : ""}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
export function Details({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="details">
      {rows.map(([key, val]) => (
        <div key={key}>
          <dt>{key}</dt>
          <dd>{val}</dd>
        </div>
      ))}
    </dl>
  );
}
export function Footer({ children }: { children: ReactNode }) {
  return <div className="action-footer">{children}</div>;
}
// Nested confirmations share one page lock and restore the original scroll only once.
let sheetLocks = 0;
let restorePageScroll: (() => void) | undefined;
function lockPageScroll() {
  if (sheetLocks++ === 0) {
    const { scrollX, scrollY } = window;
    const body = document.body;
    const previous = body.style.cssText;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.position = "fixed";
    body.style.top = `${-scrollY}px`;
    body.style.left = `${-scrollX}px`;
    body.style.width = "100%";
    body.style.paddingRight = `${scrollbar}px`;
    body.style.setProperty("--locked-scroll-y", `${scrollY}px`);
    body.dataset.scrollLocked = "";
    restorePageScroll = () => {
      body.style.cssText = previous;
      delete body.dataset.scrollLocked;
      window.scrollTo({ top: scrollY, left: scrollX, behavior: "instant" });
    };
  }
  return () => {
    if (--sheetLocks === 0) {
      restorePageScroll?.();
      restorePageScroll = undefined;
    }
  };
}
export function Sheet({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const e = ref.current;
    const prior = document.activeElement as HTMLElement;
    const unlock = lockPageScroll();
    const viewport = window.visualViewport;
    const resize = () => {
      e?.style.setProperty("--sheet-visible-height", `${viewport?.height || innerHeight}px`);
      e?.style.setProperty("--sheet-bottom-gap", `${Math.max(0, innerHeight - (viewport?.height || innerHeight) - (viewport?.offsetTop || 0))}px`);
    };
    resize();
    viewport?.addEventListener("resize", resize);
    viewport?.addEventListener("scroll", resize);
    e?.showModal();
    const header = e?.querySelector<HTMLElement>(".sheet-header");
    const observer = new ResizeObserver(() => {
      e?.style.setProperty("--sheet-header-height", `${(header?.offsetHeight || 64) + 16}px`);
    });
    if (header) observer.observe(header, { box: "border-box" });
    return () => {
      observer.disconnect();
      viewport?.removeEventListener("resize", resize);
      viewport?.removeEventListener("scroll", resize);
      e?.close();
      unlock();
      requestAnimationFrame(() => {
        const activeSheet = Array.from(document.querySelectorAll("dialog[open]")).at(-1);
        if (prior?.isConnected && (!activeSheet || activeSheet.contains(prior))) {
          prior.focus({ preventScroll: true });
        }
      });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sheet-inner">
        <div className="sheet-header">
          <h2>{title}</h2>
          <IconButton label="ปิด" onClick={onClose}>
            <X />
          </IconButton>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function Confirm({
  title,
  children,
  onConfirm,
  onClose,
  danger = false,
}: {
  title: string;
  children: ReactNode;
  onConfirm: () => void;
  onClose: () => void;
  danger?: boolean;
}) {
  return (
    <Sheet title={title} onClose={onClose}>
      <p>{children}</p>
      <div className="button-row">
        <Button variant="secondary" onClick={onClose}>
          กลับ
        </Button>
        <Button variant={danger ? "danger" : "primary"} onClick={onConfirm}>
          ยืนยัน
        </Button>
      </div>
    </Sheet>
  );
}
export function TextLink({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button type="button" className="text-link" onClick={onClick}>
      {children}
      <ChevronRight size={16} />
    </button>
  );
}
export function LedgerList({ limit }: { limit?: number }) {
  const { state, user, go } = useApp();
  const rows = state.ledger.filter((l) => l.user === user.id).slice(0, limit);
  return rows.length ? (
    <div className="list">
      {rows.map((l) => (
        <Row
          key={l.id}
          title={l.title}
          detail={`${date(l.at)} · ${time(l.at)} น.`}
          icon={
            l.amount > 0 ? (
              <ArrowDownLeft size={20} />
            ) : (
              <ArrowUpRight size={20} />
            )
          }
          end={
            <span className={`amount ${l.amount > 0 ? "positive" : ""}`}>
              {l.amount > 0 ? "+" : "−"}
              {money(Math.abs(l.amount))}
            </span>
          }
          onClick={() =>
            state.transactions.find((t) => t.id === l.tx)?.recipient === user.id
              ? go(
                  "G05",
                  state.transactions.find((t) => t.id === l.tx)?.expense,
                )
              : go("W07", state.refunds.find((r) => r.id === l.tx)?.tx || l.tx)
          }
        />
      ))}
    </div>
  ) : (
    <Empty title="ยังไม่มีรายการเคลื่อนไหว">เมื่อมีรายการสำเร็จ จะแสดงประวัติที่นี่</Empty>
  );
}
export function StatusIcon({ status }: { status: string }) {
  return (
    <div
      className={`result-icon ${status === "completed" || status === "succeeded" ? "success" : status === "failed" ? "error" : "warning"}`}
    >
      {status === "completed" || status === "succeeded" ? (
        <Check size={28} />
      ) : status === "failed" ? (
        <X size={28} />
      ) : status === "reversed" || status === "reversing" ? (
        <RotateCcw size={28} />
      ) : (
        <Clock3 size={28} />
      )}
    </div>
  );
}
export function MockQR() {
  return (
    <div
      className="mock-qr"
      role="img"
      aria-label="ภาพ QR จำลอง ไม่สามารถสแกนจ่ายเงินจริง"
    >
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="5">
          <rect x="9" y="9" width="29" height="29" rx="3" />
          <rect x="82" y="9" width="29" height="29" rx="3" />
          <rect x="9" y="82" width="29" height="29" rx="3" />
        </g>
        <path
          fill="currentColor"
          d="M19 19h9v9h-9zM92 19h9v9h-9zM19 92h9v9h-9zM50 10h8v19h-8zM63 25h8v26h-8zM10 50h22v8H10zM40 42h10v30H40zM55 64h20v8H55zM82 53h29v8H82zM82 71h8v25h-8zM98 80h13v8H98zM52 90h8v21h-8zM65 101h15v10H65zM98 100h13v11H98z"
        />
      </svg>
      <span>QR จำลอง</span>
    </div>
  );
}
export function CardOptions({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (id: string) => void;
}) {
  const { state, user } = useApp();
  const cards = state.cards.filter((c) => c.user === user.id && c.active);
  return cards.length ? (
    <div className="list">
      {cards.map((c) => (
        <label key={c.id} className="radio-row">
          <CreditCard size={22} />
          <span>
            <strong>
              •••• {c.last4}
              {c.default ? " · บัตรหลัก" : ""}
            </strong>
            <small>{c.bank} · บัตรจำลอง</small>
          </span>
          <input
            type="radio"
            name="linked-card"
            value={c.id}
            checked={c.id === selected}
            onChange={() => onSelect(c.id)}
          />
        </label>
      ))}
    </div>
  ) : (
    <Info tone="warning">ยังไม่มีบัตรที่ผูกไว้ กรุณาเพิ่มบัตรจำลองก่อน</Info>
  );
}
export function CardsSheet({ onClose }: { onClose: () => void }) {
  const { state, user, update } = useApp();
  const cards = state.cards.filter((c) => c.user === user.id && c.active);
  const [unlink, setUnlink] = useState<Card | null>(null);
  return (
    <Sheet title="บัตรที่ผูกไว้" onClose={onClose}>
      <p className="muted">ใช้ข้อมูลจำลองเท่านั้น ไม่กรอกหมายเลขบัตรจริงหรือ CVV</p>
      <div className="list">
        {cards.map((c) => (
          <div className="card-row" key={c.id}>
            <CreditCard />
            <div>
              <strong>•••• {c.last4}</strong>
              <small>{c.default ? "บัตรหลัก" : c.bank}</small>
            </div>
            <Button
              variant="quiet"
              aria-label={"ตั้งบัตร " + c.last4 + " เป็นบัตรหลัก"}
              disabled={c.default || user.status === "suspended"}
              onClick={() =>
                update(
                  (s) =>
                    s.cards
                      .filter((x) => x.user === user.id)
                      .forEach((x) => (x.default = x.id === c.id)),
                  "ตั้งบัตรหลักแล้ว",
                )
              }
            >
              ตั้งเป็นหลัก
            </Button>
            <Button
              variant="quiet"
              aria-label={"ยกเลิกผูกบัตร " + c.last4}
              onClick={() => setUnlink(c)}
            >
              ยกเลิก
            </Button>
          </div>
        ))}
      </div>
      <Button
        disabled={user.status === "suspended"}
        onClick={() =>
          update((s) => {
            const num = ++s.sequence;
            s.cards.push({
              id: "card-" + num,
              user: user.id,
              last4: String(7000 + num).slice(-4),
              bank: "ธนาคารจำลอง",
              default: !cards.length,
              active: true,
            });
          }, "เพิ่มบัตรจำลองแล้ว")
        }
      >
        <Plus size={20} />
        เพิ่มบัตรจำลอง
      </Button>
      {unlink && (
        <Confirm
          title="ยกเลิกผูกบัตรนี้?"
          onClose={() => setUnlink(null)}
          onConfirm={() => {
            if (
              update((s) => {
                const c = s.cards.find((c) => c.id === unlink.id)!;
                c.active = false;
                c.default = false;
              }, "ยกเลิกผูกบัตรแล้ว")
            )
              setUnlink(null);
          }}
        >
          บัตรจำลอง •••• {unlink.last4} จะใช้กับรายการใหม่ไม่ได้ ประวัติรายการเดิมยังอยู่
        </Confirm>
      )}
      {user.status === "suspended" && (
        <Info tone="warning">บัญชีถูกระงับ ไม่สามารถเพิ่มบัตรใหม่ได้</Info>
      )}
    </Sheet>
  );
}
export function Denied() {
  const { go } = useApp();
  return (
    <Empty title="ไม่สามารถเข้าถึงหน้านี้">
      บัญชีปัจจุบันไม่มีสิทธิ์ หรือสถานะรายการเปลี่ยนแล้ว
      <Button onClick={() => go("A04")}>กลับบัญชีของฉัน</Button>
    </Empty>
  );
}
