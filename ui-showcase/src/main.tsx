import { createRoot } from "react-dom/client";
import { useLayoutEffect } from "react";
import {
  ArrowLeft,
  Bell,
  CircleUserRound,
  House,
  Ticket,
  Users,
  LayoutDashboard,
  ShoppingBag,
  Store,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import { Provider, useApp, screens, type Screen } from "./app";
import { IconButton, Denied } from "./ui";
import { Home, WalletScreens } from "./screens/wallet";
import { AccountScreens } from "./screens/account";
import { TodayScreens, QueueScreens } from "./screens/services";
import { GroupScreens } from "./screens/groups";
import { MerchantScreens } from "./screens/merchant";
import { AdminScreens } from "./screens/admin";
import "./styles.css";
const memberNav = [
  ["H01", "หน้าหลัก", House],
  ["T01", "ร้านค้า", Store],
  ["Q01", "คิว", Ticket],
  ["G01", "กลุ่ม", Users],
] as const;
const merchantNav = [
  ["M01", "ภาพรวม", LayoutDashboard],
  ["M02", "ขายสินค้า", ShoppingBag],
  ["M04", "คิว", Ticket],
  ["M01", "ธุรกรรม", Receipt],
  ["M01", "ร้านค้า", Store],
] as const;
function App() {
  const { route, user, state, go, back } = useApp();
  const id = route.screen;
  const root = ["H01", "T01", "Q01", "G01"].includes(id);
  const memberSection = id === "T03" ? "T01" : id === "Q03" ? "Q01" : ["G02", "G05"].includes(id) ? "G01" : ["W06", "W07"].includes(id) ? "H01" : id;
  const memberNavigation = user.verified && user.emailVerified && (root || ["T03", "Q03", "G02", "G05", "W06", "W07"].includes(id));
  const merchant = id.startsWith("M");
  const merchantRoot = id === "M01";
  const merchantNavigation = merchantRoot || id === "M04";
  const denied =
    (id.startsWith("M") &&
      (!["owner", "staff"].includes(user.role) ||
        user.status === "suspended")) ||
    (id.startsWith("D") &&
      (user.role !== "admin" || user.status === "suspended")) ||
    (id === "E01" &&
      (!["admin", "executive"].includes(user.role) ||
        user.status === "suspended")) ||
    (id === "N02" &&
      (!["admin", "news"].includes(user.role) ||
        user.status === "suspended")) ||
    ((root ||
      [
        "W02",
        "W03",
        "W04",
        "W06",
        "W09",
        "Q02",
        "Q03",
        "G02",
        "G03",
        "G04",
        "G05",
        "G06",
        "T02",
        "T03",
      ].includes(id)) &&
      (!user.verified || !user.emailVerified));
  const unread = state.notices.some((n) => n.user === user.id && !n.read && n.screen !== "T02" && n.screen !== "N02");
  // Reserve the actual chrome height, including wrapped labels and safe areas.
  useLayoutEffect(() => {
    const rootStyle = document.documentElement.style;
    const header = document.querySelector<HTMLElement>(".topbar");
    const nav = document.querySelector<HTMLElement>(".nav");
    const measure = () => {
      rootStyle.setProperty("--header-height", `${header?.offsetHeight || 56}px`);
      rootStyle.setProperty("--nav-height", `${nav?.offsetHeight || 0}px`);
    };
    const observer = new ResizeObserver(measure);
    if (header) observer.observe(header, { box: "border-box" });
    if (nav) observer.observe(nav, { box: "border-box" });
    measure();
    return () => observer.disconnect();
  }, [denied, memberNavigation, merchantNavigation]);
  let content = denied ? (
    <Denied />
  ) : id === "H01" ? (
    <Home />
  ) : id.startsWith("A") ? (
    <AccountScreens />
  ) : id.startsWith("W") ? (
    <WalletScreens />
  ) : id.startsWith("T") ? (
    <TodayScreens />
  ) : id.startsWith("Q") ? (
    <QueueScreens />
  ) : id.startsWith("G") ? (
    <GroupScreens />
  ) : merchant ? (
    <MerchantScreens />
  ) : (
    <AdminScreens />
  );
  return (
    <div
      className={`app ${!denied && (memberNavigation || merchantNavigation) ? "with-nav" : ""}`}
      onClickCapture={(event) => {
        // Safari does not focus clicked buttons by default. Record the real opener
        // through focus before its handler mounts a dialog, including nested sheets.
        if (event.target instanceof Element) {
          event.target.closest("button")?.focus({ preventScroll: true });
        }
      }}
    >
      <a
        href="#main-content"
        className="skip"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        ข้ามไปเนื้อหา
      </a>
      <header className="topbar">
        {!root && !merchantRoot && id !== "A01" && id !== "W05" && (
          <span className="back">
            <IconButton label="ย้อนกลับ" onClick={back}>
              <ArrowLeft size={24} />
            </IconButton>
          </span>
        )}
        <h1
          id="page-title"
          tabIndex={-1}
          className={root || id === "A01" ? "wordmark" : ""}
        >
          {root
            ? "Siam E-Wallet"
            : id === "A01"
              ? "Siam E-Wallet"
              : screens[id]}
        </h1>
        {root ? (
          <div className="topbar-actions">
            <IconButton label="การแจ้งเตือน" onClick={() => go("A05")}>
              <span className={unread ? "bell" : ""}>
                <Bell size={24} />
              </span>
            </IconButton>
            <IconButton label="บัญชีของฉัน" onClick={() => go("A04")}>
              <CircleUserRound size={24} />
            </IconButton>
          </div>
        ) : (
          !["A01", "A02", "A04", "W04", "W05", "W09", "G06"].includes(id) && (
            <IconButton label="บัญชีของฉัน" onClick={() => go("A04")}>
              <CircleUserRound size={24} />
            </IconButton>
          )
        )}
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="screen"
        key={id + route.id + (route.mode || "")}
        data-screen={id}
      >
        {content}
      </main>
      {!denied && memberNavigation && (
        <nav className="nav" aria-label="เมนูสมาชิก">
          {memberNav.map(([screen, label, Icon]) => (
            <button
              key={screen}
              aria-current={screen === memberSection ? "page" : undefined}
              onClick={() => go(screen)}
            >
              <span className="nav-icon">
                <Icon size={22} strokeWidth={2} />
              </span>
              <span>{label}</span>
            </button>
          ))}
        </nav>
      )}
      {!denied && merchantNavigation && (
        <nav className="nav" aria-label="เมนูร้านค้า">
          {merchantNav.map(([screen, label, Icon], i) => (
            <button
              key={label}
              aria-current={
                i ===
                (id === "M04"
                  ? 2
                  : route.mode === "transactions"
                  ? 3
                  : route.mode === "manage"
                    ? 4
                    : 0)
                  ? "page"
                  : undefined
              }
              onClick={() =>
                go(
                  screen,
                  undefined,
                  i === 3 ? "transactions" : i === 4 ? "manage" : undefined,
                )
              }
            >
              <span className="nav-icon">
                <Icon size={22} />
              </span>
              <span>{label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <Provider>
    <App />
  </Provider>,
);
