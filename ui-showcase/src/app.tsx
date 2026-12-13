import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type ReactNode,
} from "react";
import { seed, type State } from "./model";
export const screens = {
  H01: "หน้าหลัก",
  W01: "กระเป๋าเงิน",
  W04: "ยืนยันการชำระเงิน",
  T01: "ร้านค้าและโปรโมชัน",
  Q03: "บัตรคิวของฉัน",
  G02: "รายละเอียดกลุ่ม",
  A01: "เข้าสู่ระบบ",
  A02: "สมัครสมาชิก",
  A03: "ยืนยันตัวตน",
  A04: "บัญชีของฉัน",
  A05: "การแจ้งเตือน",
  A06: "สมัครเปิดร้านค้า",
  W02: "เติมเงินเข้ากระเป๋า",
  W03: "สแกน QR เพื่อชำระเงิน",
  W05: "ผลธุรกรรม",
  W06: "ประวัติธุรกรรม",
  W07: "รายละเอียดธุรกรรม",
  W09: "ขอคืนเงิน",
  T02: "ข่าวสาร",
  T03: "รายละเอียดร้านค้า",
  Q01: "คิวของฉัน",
  Q02: "รับบัตรคิว",
  G01: "กลุ่มของฉัน",
  G03: "สร้างรายจ่ายกลุ่ม",
  G04: "ตรวจสอบการหารยอด",
  G05: "รายละเอียดรายจ่าย",
  G06: "ยืนยันการชำระคืน",
  M01: "ภาพรวมร้านค้า",
  M02: "ขายสินค้า",
  M03: "รับชำระเงิน QR",
  M04: "จัดการคิวร้านค้า",
  M06: "พิจารณาคืนเงิน",
  D01: "พื้นที่ผู้ดูแลระบบ",
  D03: "ตรวจสอบคำขอร้านค้า",
  D05: "พิจารณาข้อพิพาท",
  E01: "รายงานภาพรวม",
  N02: "จัดการข่าวสาร",
} as const;
export type Screen = keyof typeof screens;
export interface Route {
  screen: Screen;
  id?: string;
  mode?: string;
}
// Retired routes remain typed for old links and archived demo components.
function activeScreen(screen: Screen): Screen {
  return screen === "W01" ? "H01" : screen === "T02" ? "T01" : screen === "N02" ? "A04" : screen;
}
function readRoute(): Route {
  const [id, query] = location.hash.replace(/^#\/?/, "").split("?");
  const params = new URLSearchParams(query);
  const requested = (Object.prototype.hasOwnProperty.call(screens, id) ? id : "H01") as Screen;
  const screen = activeScreen(requested);
  return {
    screen,
    id: screen === requested ? params.get("id") || undefined : undefined,
    mode: screen === requested ? params.get("mode") || undefined : undefined,
  };
}
const storage = "siam-ewallet-showcase-v1";
interface ContextType {
  state: State;
  user: State["users"][number];
  route: Route;
  go: (screen: Screen, id?: string, mode?: string) => void;
  back: () => void;
  update: (fn: (draft: State) => void, message?: string) => boolean;
  reset: () => void;
  toast: (text: string) => void;
}
const Context = createContext<ContextType>(null!);
export const useApp = () => useContext(Context);
export function Provider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(() => {
    try {
      const s = JSON.parse(localStorage.getItem(storage) || "null");
      if (s?.version === 1 && s.users?.length) {
        s.users = s.users.filter((u: State["users"][number]) => u.role !== "news");
        if (!s.users.some((u: State["users"][number]) => u.id === s.user)) s.user = s.users[0]?.id || "a";
        if (s.users.length) return s;
      }
    } catch {}
    return seed();
  });
  const [route, setRoute] = useState<Route>(readRoute),
    [notice, setNotice] = useState("");
  useEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    const fn = () => setRoute(readRoute());
    window.addEventListener("hashchange", fn);
    return () => {
      window.removeEventListener("hashchange", fn);
      history.scrollRestoration = previous;
    };
  }, []);
  useLayoutEffect(() => {
    // Run after the destination DOM commits; focus must not undo the scroll reset.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.getElementById("page-title")?.focus({ preventScroll: true });
  }, [route]);
  useEffect(() => {
    try {
      localStorage.setItem(storage, JSON.stringify(state));
    } catch {}
  }, [state]);
  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => setNotice(""), 5000);
      return () => clearTimeout(t);
    }
  }, [notice]);
  const go = (screen: Screen, id?: string, mode?: string) => {
    const target = activeScreen(screen);
    if (target !== screen) {
      screen = target;
      id = undefined;
      mode = undefined;
    }
    const q = new URLSearchParams();
    if (id) q.set("id", id);
    if (mode) q.set("mode", mode);
    const hash = "/" + screen + (q.size ? "?" + q.toString() : "");
    if (location.hash === "#" + hash) {
      setRoute({ screen, id, mode });
    } else location.hash = hash;
  };
  const update = (fn: (draft: State) => void, message?: string) => {
    try {
      const next = structuredClone(state);
      fn(next);
      setState(next);
      if (message) setNotice(message);
      return true;
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "ไม่สามารถทำรายการได้");
      return false;
    }
  };
  const user = state.users.find((u) => u.id === state.user) || state.users[0];
  return (
    <Context.Provider
      value={{
        state,
        user,
        route,
        go,
        back: () => {
          if (history.length > 1 && location.hash) history.back();
          else go(user.role === "member" ? "H01" : "A04");
        },
        update,
        reset: () => {
          setState(seed());
          go("H01");
          setNotice("เริ่มข้อมูลจำลองใหม่แล้ว");
        },
        toast: setNotice,
      }}
    >
      {children}
      <div
        className="toast"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {notice && <span>{notice}</span>}
      </div>
    </Context.Provider>
  );
}
