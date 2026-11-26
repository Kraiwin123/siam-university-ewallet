import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowLeftRight, ArrowRight, Bell, ChevronRight, CircleUserRound,
  House, LayoutDashboard, LockKeyhole, Newspaper, RotateCcw, ShieldCheck, Store, Ticket, Users, Wallet,
} from 'lucide-react'
import { canOperate, queueActive, queueNumber } from './actions'
import { accountName, accounts, baht, hasRole, roleNames, seed, timeLabel } from './model'
import type { AccountId, State } from './model'
import { AccountPage, AdminPage, NewsPage, ReportsPage, StorePage } from './operations'
import { GroupsPage, QueuePage, TodayPage } from './services'
import { Badge, Box, Button, Context, Dialog, Empty, Feedback, Heading, LedgerList, TextLink, useDemo, withoutReferences } from './ui'
import type { Operation, Page } from './ui'
import { WalletCard, WalletPage } from './Wallet'
import './fonts/kanit.css'
import './styles.css'

const storageKey = 'siam-wallet-prototype-v1'
function load(): { state: State; user: AccountId } {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || 'null')
    if (data?.state && accounts.some(account => account.id === data.user)) return data
  } catch { /* Storage may be unavailable in a private browser session. */ }
  return { state: seed(), user: 'm01' }
}
const navigation = {
  home: { label: 'หน้าหลัก', title: 'หน้าหลัก', icon: House },
  wallet: { label: 'กระเป๋าเงิน', title: 'กระเป๋าเงิน', icon: Wallet },
  payments: { label: 'กระเป๋าเงิน', title: 'กระเป๋าเงิน', icon: Wallet },
  today: { label: 'Siam Today', title: 'Siam Today', icon: Newspaper },
  queue: { label: 'คิวของฉัน', title: 'คิวของฉัน', icon: Ticket },
  groups: { label: 'ค่าใช้จ่ายกลุ่ม', title: 'ค่าใช้จ่ายกลุ่ม', icon: Users },
  store: { label: 'เครื่องมือร้านค้า', title: 'เครื่องมือร้านค้า', icon: Store },
  admin: { label: 'ดูแลระบบ', title: 'ดูแลระบบ', icon: ShieldCheck },
  reports: { label: 'รายงานภาพรวม', title: 'รายงานภาพรวม', icon: LayoutDashboard },
  news: { label: 'จัดการข่าว', title: 'จัดการข่าว', icon: Newspaper },
  account: { label: 'บัญชีของฉัน', title: 'บัญชีของฉัน', icon: CircleUserRound },
} as const

function pageFromHash(): Page {
  const hash = location.hash.slice(1)
  return Object.hasOwn(navigation, hash) ? hash as Page : 'home'
}
function availablePages(state: State, user: AccountId): Page[] {
  const pages: Page[] = []
  if (hasRole(user, 'member')) pages.push('home', 'wallet', 'today', 'queue', 'groups', 'payments')
  if (canOperate(state, user)) pages.push('store')
  if (hasRole(user, 'admin')) pages.push('admin', 'news', 'reports')
  if (hasRole(user, 'executive')) pages.push('reports')
  if (hasRole(user, 'universityStaff')) pages.push('news')
  return [...pages, 'account']
}
function roleLabel(state: State, user: AccountId) {
  const role = accounts.find(account => account.id === user)!.role
  if (state.merchants.some(store => store.owner === user) && role !== 'owner') {
    return role ? roleNames[role] + ' · ' + roleNames.owner : roleNames.owner
  }
  return role ? roleNames[role] : 'บัญชีทั่วไป'
}
const memberServices = [
  { page: 'today', title: 'Siam Today', icon: Newspaper },
  { page: 'queue', title: 'รับคิว', icon: Ticket },
  { page: 'groups', title: 'หารค่าใช้จ่าย', icon: Users },
] as const

function MemberHome() {
  const { state, user, go, modal } = useDemo()
  const tickets = state.tickets.filter(item => item.user === user && queueActive(item))
  const expenses = state.expenses.filter(expense =>
    expense.shares.some(share => ['pending', 'unpaid'].includes(share.status) && (share.user === user || expense.payer === user)))
  const published = state.news.find(item => item.status === 'published')
  return <div className="home-layout">
    <div className="home-wallet"><WalletCard /></div>
    <section className="home-services box">
      <Heading title="ทางลัด" />
      <div className="service-list">{memberServices.map(service => <button className="service-card" key={service.page} onClick={() => go(service.page)}>
        <span className="service-symbol"><service.icon size={22} /></span><strong>{service.title}</strong><ChevronRight size={16} className="service-arrow" />
      </button>)}</div>
    </section>
    {(tickets.length > 0 || expenses.length > 0) && <Box className="home-tasks">
      <Heading title="กำลังดำเนินการ" />
      {tickets.map(ticket => <button key={ticket.id} className="listing" onClick={() => go('queue')}>
        <span className="service-symbol"><Ticket size={19} /></span>
        <span><strong>{queueNumber(ticket)}</strong><small>{state.merchants.find(store => store.id === ticket.store)?.name}</small></span>
        <Badge status={ticket.status} />
      </button>)}
      {expenses.map(expense => {
        const share = expense.shares.find(item => item.user === user)
        const due = share && ['pending', 'unpaid'].includes(share.status) && expense.payer !== user
        const outstanding = expense.shares.filter(item => ['pending', 'unpaid'].includes(item.status)).reduce((total, item) => total + item.amount, 0)
        return <button key={expense.id} className="listing" onClick={() => go('groups')}>
          <span className="service-symbol"><Users size={19} /></span>
          <span><strong>{expense.title}</strong><small>{due ? 'ต้องจ่าย' : 'รอรับ'}</small></span>
          <strong>{baht(due ? share.amount : outstanding)}</strong>
        </button>
      })}
    </Box>}
    <Box className="activity"><Heading title="ธุรกรรมล่าสุด" action={<TextLink onClick={() => go('wallet')}>ดูทั้งหมด</TextLink>} />
      <LedgerList rows={state.ledger.filter(row => row.user === user).slice(0, 4)} />
    </Box>
    {published && <Box className="home-news">
      <Heading title="ข่าวจากสยาม" />
      <button className="listing" onClick={() => modal(published.title,
        <><p className="muted">{timeLabel(published.at)}</p><p className="article-content">{published.content}</p></>)}>
        <span className="service-symbol"><Newspaper size={19} /></span><span><strong>{published.title}</strong><small>{timeLabel(published.at)}</small></span>
        <ChevronRight size={16} />
      </button>
    </Box>}
  </div>
}
function App() {
  const [data, setData] = useState(load)
  const { state, user } = data
  const [page, setPage] = useState(pageFromHash)
  const [dialog, setDialog] = useState<{ title: string; content: ReactNode }>()
  const [feedback, setFeedback] = useState<{ message: string; error: boolean }>()
  const [storageAvailable, setStorageAvailable] = useState(true)
  const pages = availablePages(state, user)
  const landing = pages[0]
  const activePage = page === 'home' ? landing : page
  const links = pages.filter(item => item !== 'account' && item !== 'payments')
  const mobileLinks = hasRole(user, 'member') ? links.filter(item => item !== 'store') : links
  const permitted = pages.includes(activePage)
  const notices = state.notices.filter(item => item.user === user)
  const unread = notices.filter(item => !item.read).length

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(data)) }
    catch { setStorageAvailable(false) }
  }, [data])
  useEffect(() => {
    const update = () => {
      setPage(pageFromHash())
      setDialog(undefined)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    if (!feedback || feedback.error) return
    const timer = setTimeout(() => setFeedback(undefined), 4200)
    return () => clearTimeout(timer)
  }, [feedback])

  function go(next: Page) {
    setPage(next)
    if (pageFromHash() !== next) {
      history.pushState(null, '', '#' + next)
    }
    window.scrollTo(0, 0)
  }
  function run(operation: Operation, close = false) {
    const next = structuredClone(state)
    try {
      const message = operation(next, user)
      setData({ state: next, user })
      setFeedback({ message: message || 'บันทึกการเปลี่ยนแปลงแล้ว', error: false })
      if (close) setDialog(undefined)
      return true
    } catch (error) {
      setFeedback({ message: error instanceof Error ? error.message : 'ทำรายการไม่ได้', error: true })
      return false
    }
  }
  function switchUser(account: AccountId) {
    setData({ state, user: account })
    setDialog(undefined)
    go(availablePages(state, account)[0])
    setFeedback({ message: 'กำลังใช้บัญชี ' + accountName(account), error: false })
  }
  function showDialog(title: string, content: ReactNode) {
    setFeedback(undefined)
    setDialog({ title, content })
  }
  function showAccounts() {
    showDialog('สลับบัญชีเดโม', <>
      <p className="muted">ข้อมูลจำลองชุดเดิมจะยังอยู่เมื่อสลับบัญชี</p>
      <div className="account-list">{accounts.map(account => <button className="listing" key={account.id} onClick={() => switchUser(account.id)}>
        <span className="avatar">{initials(account.id)}</span><span><strong>{account.name}</strong><small>{roleLabel(state, account.id)}</small></span>
        {user === account.id ? <Badge status="active" label="บัญชีปัจจุบัน" /> : <ChevronRight size={17} />}
      </button>)}</div>
    </>)
  }
  function showDemoTools() {
    showDialog('เครื่องมือเดโม', <div className="stack">
      <p className="muted">กำลังใช้ {accountName(user)} · {roleLabel(state, user)}</p>
      <Button variant="secondary" onClick={showAccounts}><ArrowLeftRight size={18} /> สลับบัญชีเดโม</Button>
      <Button variant="quiet" onClick={confirmReset}><RotateCcw size={18} /> Reset Demo</Button>
    </div>)
  }
  function confirmReset() {
    showDialog('คืนค่าข้อมูลเดโม', <div className="stack">
      <p>ข้อมูลที่ทดลองทั้งหมดในเบราว์เซอร์นี้จะถูกคืนค่าเริ่มต้น และระบบจะกลับไปใช้บัญชีนักศึกษาสยาม A</p>
      <Button variant="danger" onClick={() => {
        setData({ state: seed(), user: 'm01' })
        setDialog(undefined)
        go('home')
        setFeedback({ message: 'คืนค่าข้อมูลเดโมแล้ว', error: false })
      }}>ยืนยัน Reset Demo</Button>
    </div>)
  }
  function showNotices() {
    const next = structuredClone(state)
    for (const notice of next.notices) if (notice.user === user) notice.read = true
    setData({ state: next, user })
    showDialog('การแจ้งเตือน', notices.length ? <div className="stack">{notices.map(item => <div className="info" key={item.id}><Bell size={17} /> {withoutReferences(item.text)}</div>)}</div>
      : <Empty>ยังไม่มีการแจ้งเตือน</Empty>)
  }

  const views: Record<Page, ReactNode> = {
    home: <MemberHome />,
    wallet: <WalletPage />, payments: <WalletPage payments />, today: <TodayPage />, queue: <QueuePage />, groups: <GroupsPage />,
    store: <StorePage />, admin: <AdminPage />, reports: <ReportsPage />, news: <NewsPage />, account: <AccountPage role={roleLabel(state, user)} />,
  }
  const current = navigation[activePage]
  const navPage = activePage === 'payments' ? 'wallet' : activePage
  const feedbackElement = feedback && <Feedback {...feedback} onClose={() => setFeedback(undefined)} />
  const accountButton = <button className="account-switch" onClick={() => go('account')} aria-label="บัญชีของฉัน">
    <span className="avatar">{initials(user)}</span><span><strong>{accountName(user)}</strong><small>{roleLabel(state, user)}</small></span>
  </button>
  const demoButton = <button className="demo-label" onClick={showDemoTools} aria-haspopup="dialog" aria-label="เครื่องมือเดโม">Demo</button>

  return <Context.Provider value={{ state, user, run, go, modal: showDialog, close: () => { setDialog(undefined); setFeedback(undefined) } }}>
    <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus() }}>ข้ามไปเนื้อหา</a>
    <div className="shell">
      <aside className="sidebar">
        <Brand go={() => go(landing)} />
        <div className="nav-group"><nav aria-label="เมนูหลัก">{links.map(item => {
          const entry = navigation[item]
          return <button key={item} aria-current={navPage === item ? 'page' : undefined} onClick={() => go(item)}><entry.icon size={20} strokeWidth={1.9} />{entry.label}</button>
        })}</nav></div>
      </aside>
      <div className="app-main">
        <header className="topbar">
          <div className="mobile-brand"><Brand go={() => go(landing)} /></div>
          <div className="top-actions">
            {demoButton}
            <button className="icon-button notification" onClick={showNotices} aria-haspopup="dialog" aria-label={unread ? 'การแจ้งเตือน ' + unread + ' รายการใหม่' : 'การแจ้งเตือน'}><Bell size={21} />{unread > 0 && <i />}</button>
            {accountButton}
          </div>
        </header>
        <main id="main-content" tabIndex={-1}>
          {!storageAvailable && <p className="info">เบราว์เซอร์บันทึกข้อมูลไม่ได้ ข้อมูลจะอยู่จนกว่าจะปิดหรือโหลดหน้านี้ใหม่</p>}
          <div className="page-header">
            <h1>{!permitted ? 'ไม่มีสิทธิ์เข้าถึง' : activePage === 'home' ? 'สวัสดี, ' + accountName(user) : current.title}</h1>
            {!permitted && <p>เมนูนี้สงวนให้บัญชีที่มีสิทธิ์ตามบทบาท</p>}
          </div>
          {permitted ? <div key={user + activePage}>{views[activePage]}</div> : <Box><div className="denied"><LockKeyhole size={26} />
            <Button onClick={showAccounts}>สลับบัญชี</Button><Button variant="secondary" onClick={() => go(landing)}>กลับหน้าหลัก <ArrowRight size={17} /></Button></div></Box>}
        </main>
      </div>
      {mobileLinks.length > 0 && <nav className="mobile-nav" aria-label="เมนูบนมือถือ">{mobileLinks.map(item => {
        const entry = navigation[item]
        return <button key={item} aria-current={navPage === item ? 'page' : undefined} onClick={() => go(item)}><entry.icon size={20} /><span>{({ wallet: 'Wallet', queue: 'คิว', groups: 'กลุ่ม' } as Partial<Record<Page, string>>)[item] ?? entry.label}</span></button>
      })}</nav>}
    </div>
    {dialog ? <Dialog title={dialog.title} onClose={() => { setDialog(undefined); setFeedback(undefined) }}>{dialog.content}{feedbackElement}</Dialog> : feedbackElement}
  </Context.Provider>
}

function initials(user: AccountId) {
  const labels: Record<AccountId, string> = { m01: 'A', m02: 'B', owner: 'SC', staff: 'ST', admin: 'AD', exec: 'EX', news: 'NU', applicant: 'AP' }
  return labels[user]
}
function Brand({ go }: { go: () => void }) {
  return <button className="brand" aria-label="Siam Wallet หน้าหลัก" onClick={go}>
    <span className="brand-mark"><Wallet size={23} strokeWidth={2.1} /></span>
    <strong>Siam Wallet</strong>
  </button>
}

createRoot(document.getElementById('root')!).render(<App />)
