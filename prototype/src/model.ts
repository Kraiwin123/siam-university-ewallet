export type Role = 'member' | 'owner' | 'staff' | 'admin' | 'executive' | 'universityStaff'
export const roleNames: Record<Role, string> = {
  member: 'สมาชิกมหาวิทยาลัย',
  owner: 'เจ้าของร้านค้า',
  staff: 'พนักงานร้านค้า',
  admin: 'ผู้ดูแลระบบ',
  executive: 'ผู้บริหาร',
  universityStaff: 'บุคลากรมหาวิทยาลัย',
}
export const accounts = [
  { id: 'm01', name: 'นักศึกษาสยาม A', role: 'member' },
  { id: 'm02', name: 'นักศึกษาสยาม B', role: 'member' },
  { id: 'owner', name: 'เจ้าของ Siam Café', role: 'owner' },
  { id: 'staff', name: 'พนักงาน Siam Café', role: 'staff' },
  { id: 'admin', name: 'ผู้ดูแลระบบสยาม', role: 'admin' },
  { id: 'exec', name: 'ผู้บริหารสยาม', role: 'executive' },
  { id: 'news', name: 'ทีมข่าวมหาวิทยาลัย', role: 'universityStaff' },
  { id: 'applicant', name: 'ผู้สมัครร้านค้าจำลอง', role: null },
] as const satisfies ReadonlyArray<{ id: string; name: string; role: Role | null }>
export type AccountId = typeof accounts[number]['id']
export const accountName = (id: AccountId) => accounts.find(account => account.id === id)!.name
export const hasRole = (id: AccountId, role: Role) => accounts.some(account => account.id === id && account.role === role)
export const money = (cents: number) => (cents / 100).toLocaleString('en-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export const baht = (cents: number) => '฿' + money(cents)
export const day = (time = Date.now()) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Bangkok' }).format(time)
export const timeLabel = (time: number) => new Intl.DateTimeFormat('th-TH', { timeZone: 'Asia/Bangkok', dateStyle: 'medium', timeStyle: 'short' }).format(time)
export const cards: Partial<Record<AccountId, string>> = { m01: '1042', m02: '2078' }
export type Outcome = 'succeeded' | 'failed'
export type Result = 'pending' | Outcome

export interface Ledger {
  id: string
  user: AccountId
  label: string
  detail: string
  amount: number
  at: number
}
export interface Notice {
  id: string
  user: AccountId
  text: string
  read: boolean
}
export interface Application {
  id: string
  user: AccountId
  name: string
  contact: string
  status: 'pending' | 'approved' | 'rejected'
  reason?: string
}
export interface Merchant {
  id: string
  owner: AccountId
  name: string
  category: string
  location: string
  description: string
  receiver?: string
  queueEnabled: boolean
  queueDay?: string
  capacity: number
}
export const products = [
  { name: 'ลาเต้เย็น', amount: 5500 },
  { name: 'มัทฉะลาเต้', amount: 6500 },
  { name: 'ครัวซองต์เนยสด', amount: 4900 },
]
export interface Payment {
  id: string
  buyer: AccountId
  status: 'pending' | 'paid' | 'completed' | 'failed' | 'reversed'
  settlement?: Result
  receiver?: string
  completedAt?: number
}
export interface Sale {
  id: string
  store: string
  product: string
  quantity: number
  unitPrice: number
  amount: number
  qr: string
  expires: number
  qrStatus: 'active' | 'consumed' | 'cancelled'
  status: 'draft' | 'awaiting_payment' | 'completed'
  payment?: Payment
  previousPayments?: Payment[]
}
export interface Topup {
  id: string
  user: AccountId
  amount: number
  result: Result
}
export interface Refund {
  id: string
  sale: string
  payment: string
  buyer: AccountId
  amount: number
  reason: string
  status: 'pending' | 'pending_exception' | 'approved' | 'rejected'
  merchantReason?: string
  dispute?: { type: 'late_refund_request' | 'merchant_rejection'; status: 'open' | 'under_review' | 'approved' | 'rejected'; reason: string; decision?: string }
  approval?: { by: 'merchant' | 'admin'; receiver: string }
  result?: Result
  attempts: Result[]
}
export interface Ticket {
  id: string
  store: string
  date: string
  number: number
  user: AccountId
  status: 'waiting' | 'called' | 'serving' | 'completed' | 'cancelled'
  history: { status: Ticket['status']; at: number }[]
  nearNotified: boolean
}
export interface Group {
  id: string
  name: string
  owner: AccountId
  members: AccountId[]
  invitations: { user: AccountId; status: 'pending' | 'accepted' | 'rejected' }[]
  transfers: { from: AccountId; to: AccountId; status: 'pending' | 'accepted' | 'rejected' | 'cancelled' }[]
}
export interface Expense {
  id: string
  group: string
  payer: AccountId
  title: string
  source: string
  amount: number
  status: 'confirmed' | 'locked' | 'completed'
  shares: { user: AccountId; amount: number; status: 'no_payment_required' | 'self_covered' | 'unpaid' | 'pending' | 'paid'; attempts: Result[] }[]
}
export interface News {
  id: string
  title: string
  content: string
  at: number
  status: 'draft' | 'published'
}
export interface State {
  sequence: number
  balances: Partial<Record<AccountId, number>>
  ledger: Ledger[]
  notices: Notice[]
  applications: Application[]
  merchants: Merchant[]
  sales: Sale[]
  topups: Topup[]
  refunds: Refund[]
  tickets: Ticket[]
  groups: Group[]
  expenses: Expense[]
  news: News[]
  audit: { label: string; actor: AccountId; target: string; at: number; reason?: string }[]
  promotion: { title: string; terms: string; starts: number; ends: number }
}
export function seed(): State {
  const now = Date.now()
  return {
    sequence: 100,
    balances: { m01: 125000, m02: 50000 },
    ledger: [
      { id: 'L3', user: 'm01', label: 'ชำระที่ Siam Café', detail: 'ลาเต้เย็น · SALE-003', amount: -5500, at: now - 86_400_000 },
      { id: 'L2', user: 'm01', label: 'เติมเงิน Wallet', detail: 'บัตรจำลอง •••• 1042', amount: 130500, at: now - 172_800_000 },
      { id: 'L1', user: 'm02', label: 'เติมเงิน Wallet', detail: 'บัตรจำลอง •••• 2078', amount: 50000, at: now - 172_800_000 },
    ],
    notices: [{ id: 'N1', user: 'm01', text: 'เริ่มทดลองใช้งาน Siam Wallet ได้เลย', read: false }],
    applications: [],
    merchants: [{
      id: 'cafe', owner: 'owner', name: 'Siam Café', category: 'อาหารและเครื่องดื่ม',
      location: 'อาคารกิจกรรมนักศึกษา', description: 'กาแฟสด เครื่องดื่ม และขนมอบในมหาวิทยาลัย',
      receiver: 'BANK-CAFE', queueEnabled: true, queueDay: day(now), capacity: 1,
    }],
    sales: [{
      id: 'SALE-003', store: 'cafe', product: 'ลาเต้เย็น', quantity: 1, unitPrice: 5500, amount: 5500,
      status: 'completed', qr: 'SIAM-003', expires: now - 86_400_000, qrStatus: 'consumed',
      payment: { id: 'PAY-003', buyer: 'm01', status: 'completed', settlement: 'succeeded', receiver: 'BANK-CAFE', completedAt: now - 86_400_000 },
    }],
    topups: [], refunds: [], tickets: [], groups: [], expenses: [], audit: [],
    news: [
      { id: 'news-1', title: 'สัปดาห์กิจกรรมมหาวิทยาลัย', content: 'แวะชมบูธชมรมและกิจกรรมสำหรับนักศึกษาที่ลานกิจกรรมกลางมหาวิทยาลัย พบเพื่อนใหม่และเลือกกิจกรรมที่สนใจได้ตลอดสัปดาห์', at: now, status: 'published' },
      { id: 'news-2', title: 'พื้นที่อ่านหนังสือพร้อมเปิดให้บริการ', content: 'หอสมุดจัดพื้นที่สำหรับอ่านหนังสือและทำงานกลุ่ม สอบถามเวลาให้บริการได้ที่เคาน์เตอร์หอสมุด', at: now - 86_400_000, status: 'published' },
    ],
    promotion: { title: 'ชุดกาแฟและครัวซองต์', terms: 'สอบถามชุดพิเศษที่เคาน์เตอร์ Siam Café โปรโมชันนี้ใช้เพื่อประชาสัมพันธ์และไม่มีการหักส่วนลดอัตโนมัติ', starts: now - 86_400_000, ends: now + 7 * 86_400_000 },
  }
}

export const statuses: Record<string, string> = {
  active: 'เปิดใช้งาน', draft: 'ฉบับร่าง', pending: 'รอดำเนินการ', pending_exception: 'รอผู้ดูแลพิจารณา',
  succeeded: 'สำเร็จ', failed: 'ล้มเหลว', paid: 'ชำระแล้ว', completed: 'สำเร็จ', reversed: 'คืนยอดแล้ว',
  awaiting_payment: 'รอชำระ / รอผล', approved: 'อนุมัติ', rejected: 'ปฏิเสธ',
  open: 'เปิดเรื่อง', under_review: 'กำลังพิจารณา', waiting: 'รอเรียก', called: 'เรียกแล้ว',
  serving: 'กำลังให้บริการ', cancelled: 'ยกเลิก', confirmed: 'ยืนยันแล้ว', locked: 'ล็อกยอดแล้ว',
  self_covered: 'ผู้สำรองจ่ายรับผิดชอบเอง', no_payment_required: 'ไม่มียอดต้องชำระ', unpaid: 'ยังไม่ชำระ',
  accepted: 'ตอบรับแล้ว', published: 'เผยแพร่แล้ว', consumed: 'ใช้แล้ว', expired: 'หมดอายุ',
}
