import { accountName, baht, cards, day, hasRole, products } from './model'
import type { AccountId, Expense, Group, Outcome, Sale, State, Ticket } from './model'

function check(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message)
}
const member = (user: AccountId) => check(hasRole(user, 'member'), 'บัญชีนี้ไม่มีสิทธิ์ใช้บริการสมาชิก')
const admin = (user: AccountId) => check(hasRole(user, 'admin'), 'บัญชีนี้ไม่มีสิทธิ์ดำเนินงานผู้ดูแล')

export function canOperate(state: State, user: AccountId, store?: string) {
  return state.merchants.some(merchant =>
    (!store || merchant.id === store) && (merchant.owner === user || (user === 'staff' && merchant.id === 'cafe')))
}
function storeAccess(state: State, user: AccountId, store: string) {
  check(canOperate(state, user, store), 'ไม่มีสิทธิ์จัดการข้อมูลร้านค้านี้')
  return state.merchants.find(merchant => merchant.id === store)!
}
const id = (state: State, prefix: string) => prefix + '-' + ++state.sequence
function notify(state: State, user: AccountId, text: string) {
  state.notices.unshift({ id: id(state, 'N'), user, text, read: false })
}
const maxAmount = 99_999_999_999_999
function notifyStore(state: State, store: string, text: string) {
  const merchant = state.merchants.find(item => item.id === store)!
  notify(state, merchant.owner, text)
  if (store === 'cafe') notify(state, 'staff', text)
}
function journal(state: State, user: AccountId, amount: number, label: string, detail: string) {
  check(state.balances[user] !== undefined, 'ไม่พบ Wallet ของบัญชีนี้')
  const balance = state.balances[user] + amount
  check(balance >= 0 && balance <= maxAmount, 'ยอด Wallet อยู่นอกช่วงที่รองรับ')
  state.balances[user] = balance
  state.ledger.unshift({ id: id(state, 'L'), user, label, detail, amount, at: Date.now() })
}
function audit(state: State, actor: AccountId, target: string, label: string, reason?: string) {
  state.audit.unshift({ actor, target, label, at: Date.now(), reason })
}
function required(value: string, name: string, max?: number) {
  const clean = value.trim()
  check(clean && (!max || clean.length <= max), 'ตรวจสอบ' + name + 'อีกครั้ง')
  return clean
}
export function cents(value: string) {
  const clean = value.trim()
  check(/^\d+(\.\d{1,2})?$/.test(clean), 'กรอกยอดเงินไม่เกิน 2 ตำแหน่งทศนิยม')
  const [whole, fraction = ''] = clean.split('.')
  const result = Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
  check(Number.isSafeInteger(result) && result > 0 && result <= maxAmount, 'ยอดเงินอยู่นอกช่วงที่รองรับ')
  return result
}
export function startTopup(state: State, user: AccountId, value: string) {
  member(user)
  check(cards[user], 'ไม่พบบัตรจำลองที่เปิดใช้งาน')
  state.topups.unshift({ id: id(state, 'TOP'), user, amount: cents(value), result: 'pending' })
  return 'สร้างรายการเติมเงินแล้ว เลือกผลจากตัวจำลองด้านล่าง'
}
export function finishTopup(state: State, user: AccountId, reference: string, outcome: Outcome) {
  member(user)
  const entry = state.topups.find(item => item.id === reference && item.user === user)
  check(entry?.result === 'pending', 'รายการนี้มีผลแล้ว')
  entry.result = outcome
  if (outcome === 'succeeded') journal(state, user, entry.amount, 'เติมเงิน Wallet', entry.id)
  notify(state, user, 'เติมเงิน ' + baht(entry.amount) + (outcome === 'succeeded' ? ' สำเร็จ' : ' ล้มเหลว'))
}

export function startSale(state: State, user: AccountId, store: string, productName: string, quantity: number) {
  storeAccess(state, user, store)
  const product = products.find(item => item.name === productName)
  check(product && Number.isSafeInteger(quantity) && quantity > 0 && Number.isSafeInteger(product.amount * quantity)
    && product.amount * quantity <= maxAmount, 'ตรวจสอบสินค้าและจำนวน')
  state.sales.unshift({
    id: id(state, 'SALE'), store, product: product.name, unitPrice: product.amount, quantity,
    amount: product.amount * quantity, qr: '', expires: 0, status: 'draft', qrStatus: 'cancelled',
  })
  return 'สร้างฉบับร่างแล้ว ยืนยันยอดเพื่อสร้าง QR'
}
function saleById(state: State, reference: string) {
  const sale = state.sales.find(item => item.id === reference)
  check(sale, 'ไม่พบรายการขาย')
  return sale
}
export const validQr = (sale: Sale) => sale.qrStatus === 'active' && Date.now() < sale.expires
export function issueQr(state: State, user: AccountId, reference: string) {
  const sale = saleById(state, reference)
  const merchant = storeAccess(state, user, sale.store)
  check(merchant.receiver, 'ร้านค้ายังไม่มีบัญชีรับเงินจำลองที่เปิดใช้งาน')
  check(sale.status !== 'completed' && !validQr(sale)
    && !['pending', 'paid'].includes(sale.payment?.status ?? ''), 'รายการนี้ยังมี QR หรือผลชำระเดิมที่ดำเนินการอยู่')
  sale.qr = id(state, 'SIAM')
  sale.expires = Date.now() + 10 * 60_000
  sale.qrStatus = 'active'
  sale.status = 'awaiting_payment'
  return 'สร้าง QR จำลองแล้ว'
}
export function linkReceiver(state: State, user: AccountId, store: string) {
  const merchant = storeAccess(state, user, store)
  check(merchant.owner === user, 'สงวนสิทธิ์ให้เจ้าของร้าน')
  merchant.receiver = merchant.receiver || id(state, 'BANK')
  return 'เปิดใช้บัญชีรับเงินจำลองแล้ว'
}
export function startPayment(state: State, user: AccountId, qr: string) {
  member(user)
  const sale = state.sales.find(item => item.qr === qr.trim().toUpperCase())
  check(sale && validQr(sale) && sale.status === 'awaiting_payment', 'QR ใช้ไม่ได้หรือหมดอายุ')
  check(!['pending', 'paid'].includes(sale.payment?.status ?? ''), 'มีรายการเดิมรอผลอยู่')
  check(state.merchants.some(merchant => merchant.id === sale.store && merchant.receiver), 'ร้านยังไม่พร้อมรับชำระ')
  check((state.balances[user] ?? 0) >= sale.amount, 'ยอด Wallet ไม่เพียงพอ')
  if (sale.payment) (sale.previousPayments ??= []).push(sale.payment)
  sale.payment = { id: id(state, 'PAY'), buyer: user, status: 'pending' }
  return 'สร้างคำขอชำระแล้ว และยังไม่มีการหัก Wallet'
}
export function debitPayment(state: State, user: AccountId, reference: string, outcome: Outcome) {
  member(user)
  const sale = saleById(state, reference)
  const payment = sale.payment
  check(payment?.buyer === user && payment.status === 'pending', 'ไม่มีคำขอชำระที่รอหักยอดของบัญชีนี้')
  const merchant = state.merchants.find(item => item.id === sale.store)!
  if (outcome === 'failed' || !validQr(sale) || !merchant.receiver || (state.balances[user] ?? 0) < sale.amount) {
    payment.status = 'failed'
    notify(state, user, 'หักยอดไม่สำเร็จสำหรับ ' + sale.id)
    return 'หักยอดไม่สำเร็จ · Wallet คงเดิม'
  }
  journal(state, user, -sale.amount, 'ชำระที่ ' + merchant.name, sale.id)
  payment.status = 'paid'
  payment.receiver = merchant.receiver
  payment.settlement = 'pending'
  sale.qrStatus = 'consumed'
  return 'หักยอดแล้ว ร้านค้าสามารถตรวจและจำลองผลการโอนได้'
}
export function settlePayment(state: State, user: AccountId, reference: string, outcome: Outcome) {
  const sale = saleById(state, reference)
  storeAccess(state, user, sale.store)
  const payment = sale.payment
  check(payment?.status === 'paid' && payment.settlement === 'pending', 'รายการนี้ไม่มีผลโอนที่รอตรวจ')
  payment.settlement = outcome
  notifyStore(state, sale.store, sale.id + (outcome === 'succeeded' ? ' โอนเงินสำเร็จ' : ' โอนเงินล้มเหลว'))
  if (outcome === 'failed') return 'โอนล้มเหลว · รอคืนยอด Wallet อัตโนมัติจากตัวจำลอง'
  payment.completedAt = Date.now()
  payment.status = 'completed'
  sale.status = 'completed'
  notify(state, payment.buyer, 'ชำระเงิน ' + sale.id + ' สำเร็จ')
}
export function reversePayment(state: State, user: AccountId, reference: string) {
  const sale = saleById(state, reference)
  storeAccess(state, user, sale.store)
  const payment = sale.payment
  check(payment?.status === 'paid' && payment.settlement === 'failed', 'ไม่มีรายการรอคืนยอด')
  journal(state, payment.buyer, sale.amount, 'คืนยอดหลังโอนไม่สำเร็จ', payment.id)
  payment.status = 'reversed'
  notify(state, payment.buyer, 'คืนยอด ' + sale.id + ' สำเร็จ')
}
export function refundable(state: State, sale: Sale) {
  const related = state.refunds.filter(refund => refund.payment === sale.payment?.id)
  return sale.amount - related.reduce((sum, refund) => sum + (refund.approval ? refund.amount : 0), 0)
}
export function requestRefund(state: State, user: AccountId, reference: string, value: string, reason: string) {
  member(user)
  const sale = saleById(state, reference)
  const payment = sale.payment
  check(payment?.buyer === user && payment.status === 'completed' && payment.settlement === 'succeeded'
    && payment.completedAt !== undefined, 'ขอคืนได้เฉพาะยอดชำระสำเร็จของตนเอง')
  const amount = cents(value)
  const message = required(reason, 'เหตุผลขอคืนเงิน')
  const related = state.refunds.filter(refund => refund.payment === payment.id)
  check(amount <= refundable(state, sale), 'ยอดเกินวงเงินที่ขอคืนได้')
  check(!related.some(refund => (refund.status === 'pending' || refund.status === 'pending_exception')
    && !refund.approval && refund.dispute?.status !== 'rejected'), 'คำขอเดิมยังรอการพิจารณา')
  check(!related.some(refund => refund.reason.toLowerCase() === message.toLowerCase()
    && (refund.status === 'rejected' || refund.dispute?.status === 'rejected')), 'ให้ดำเนินการจากคำขอเดิมหรือระบุส่วนที่ยังไม่ได้พิจารณา')
  const late = Date.now() - payment.completedAt > 10 * 60_000
  state.refunds.unshift({
    id: id(state, 'REF'), sale: sale.id, payment: payment.id, buyer: user, amount, reason: message,
    status: late ? 'pending_exception' : 'pending', attempts: [],
    dispute: late ? { type: 'late_refund_request', status: 'open', reason: message } : undefined,
  })
  if (!late) notifyStore(state, sale.store, 'คำขอคืนเงินสำหรับ ' + sale.id)
  return late ? 'เกิน 10 นาที · ส่งข้อพิพาทกรณีพิเศษให้ผู้ดูแล' : 'ส่งคำขอให้ร้านค้าพิจารณาแล้ว'
}
function refundById(state: State, reference: string) {
  const refund = state.refunds.find(item => item.id === reference)
  check(refund, 'ไม่พบคำขอคืนเงิน')
  return refund
}
export function raiseDispute(state: State, user: AccountId, reference: string, reason: string) {
  member(user)
  const refund = refundById(state, reference)
  check(refund.buyer === user && refund.status === 'rejected' && !refund.dispute, 'เปิดข้อพิพาทได้จากคำขอของตนที่ร้านปฏิเสธเท่านั้น')
  refund.dispute = { type: 'merchant_rejection', status: 'open', reason: required(reason, 'เหตุผลข้อพิพาท') }
}
export function beginDisputeReview(state: State, user: AccountId, reference: string) {
  admin(user)
  const refund = refundById(state, reference)
  check(user !== refund.buyer && !canOperate(state, user, saleById(state, refund.sale).store) && refund.dispute?.status === 'open', 'ไม่สามารถพิจารณาข้อพิพาทนี้ได้')
  refund.dispute.status = 'under_review'
}
export function decideRefund(state: State, user: AccountId, reference: string, approve: boolean, reason: string, by: 'merchant' | 'admin') {
  const refund = refundById(state, reference)
  const sale = saleById(state, refund.sale)
  if (by === 'admin') {
    admin(user)
    check(refund.dispute?.status === 'under_review'
      && !canOperate(state, user, sale.store), 'ข้อพิพาทนี้ยังไม่ได้เริ่มพิจารณาหรือไม่มีสิทธิ์')
  } else {
    storeAccess(state, user, sale.store)
    check(refund.status === 'pending', 'คำขอนี้ไม่ได้รอร้านค้าพิจารณา')
  }
  check(refund.buyer !== user && !refund.approval, 'ไม่สามารถพิจารณาคำขอนี้ได้')
  const decision = by === 'admin' || !approve ? required(reason, 'เหตุผลการพิจารณา') : reason.trim()
  if (approve) {
    check(sale.payment?.receiver && refund.amount <= refundable(state, sale), 'ยอดที่อนุมัติเกินวงเงินคงเหลือ')
    check(!state.refunds.some(item => item.payment === refund.payment && ['pending', 'failed'].includes(item.result ?? '')),
      'ยังมียอดคืนเงินที่สำรองไว้อยู่')
    refund.approval = { by, receiver: sale.payment.receiver }
    refund.result = 'pending'
    refund.attempts.push('pending')
  }
  if (by === 'admin' && refund.dispute) {
    refund.dispute.status = approve ? 'approved' : 'rejected'
    refund.dispute.decision = decision
    audit(state, user, reference, 'ตัดสินข้อพิพาทคืนเงิน', decision)
    notifyStore(state, sale.store, 'ข้อพิพาท ' + reference + (approve ? ' ได้รับอนุมัติ' : ' ถูกปฏิเสธ'))
  } else {
    refund.status = approve ? 'approved' : 'rejected'
    refund.merchantReason = decision
  }
  notify(state, refund.buyer, approve ? 'อนุมัติ ' + reference + ' แล้ว · รอผลคืนเงิน' : 'ปฏิเสธ ' + reference)
}
function refundOperation(state: State, user: AccountId, reference: string) {
  const refund = refundById(state, reference)
  check(refund.approval, 'ยังไม่มีคำอนุมัติ')
  if (refund.approval.by === 'admin') admin(user)
  else storeAccess(state, user, saleById(state, refund.sale).store)
  return refund
}
export function finishRefund(state: State, user: AccountId, reference: string, outcome: Outcome) {
  const refund = refundOperation(state, user, reference)
  check(refund.result === 'pending', 'รายการคืนเงินนี้มีผลแล้ว')
  refund.result = outcome
  refund.attempts[refund.attempts.length - 1] = outcome
  if (outcome === 'succeeded') journal(state, refund.buyer, refund.amount, 'คืนเงิน Wallet', refund.id)
  const message = refund.id + (outcome === 'succeeded' ? ' คืนเงินสำเร็จ' : ' คืนเงินล้มเหลว')
  notify(state, refund.buyer, message)
  notifyStore(state, saleById(state, refund.sale).store, message)
}
export function retryRefund(state: State, user: AccountId, reference: string) {
  const refund = refundOperation(state, user, reference)
  check(refund.result === 'failed', 'เริ่มรอบใหม่ได้หลังยืนยันผลล้มเหลวเท่านั้น')
  refund.result = 'pending'
  refund.attempts.push('pending')
  audit(state, user, reference, 'ร้องขอการคืนเงินรอบใหม่')
}

export const queueActive = (ticket: Ticket) => !['completed', 'cancelled'].includes(ticket.status)
export function waitingBefore(state: State, ticket: Ticket) {
  return state.tickets.filter(item => item.store === ticket.store && item.date === ticket.date
    && item.status === 'waiting' && item.number < ticket.number).length
}
function checkNearQueue(state: State, store: string) {
  for (const ticket of state.tickets) {
    if (ticket.store === store && ticket.status === 'waiting' && !ticket.nearNotified && waitingBefore(state, ticket) <= 1) {
      notify(state, ticket.user, 'ใกล้ถึงคิว ' + queueNumber(ticket))
      ticket.nearNotified = true
    }
  }
}
export const queueNumber = (ticket: Ticket) => 'Q' + String(ticket.number).padStart(3, '0')
export function enableQueue(state: State, user: AccountId, store: string, capacity: number) {
  const merchant = storeAccess(state, user, store)
  check(merchant.owner === user, 'สงวนสิทธิ์ตั้งค่าคิวให้เจ้าของร้าน')
  check(!merchant.queueEnabled && [1, 2, 3].includes(capacity), 'ตรวจสอบการตั้งค่าคิว')
  merchant.queueEnabled = true
  merchant.capacity = capacity
}
export function openQueue(state: State, user: AccountId, store: string) {
  const merchant = storeAccess(state, user, store)
  const today = day()
  check(merchant.queueEnabled && !state.tickets.some(ticket => ticket.store === store && ticket.date !== today && queueActive(ticket)),
    'ต้องเปิดใช้ระบบคิวและปิดรายการคิวจากวันก่อนให้เรียบร้อย')
  merchant.queueDay = today
}
export function takeQueue(state: State, user: AccountId, store: string) {
  member(user)
  const merchant = state.merchants.find(item => item.id === store)
  const today = day()
  check(merchant?.queueEnabled && merchant.queueDay === today, 'ร้านยังไม่เปิดรับคิววันนี้')
  check(!state.tickets.some(ticket => ticket.store === store && ticket.user === user && queueActive(ticket)), 'คุณมีคิวเดิมของร้านนี้อยู่')
  const number = Math.max(0, ...state.tickets.filter(item => item.store === store && item.date === today).map(item => item.number)) + 1
  const ticket: Ticket = { id: id(state, 'QUEUE'), store, user, date: today, number, status: 'waiting',
    history: [{ status: 'waiting', at: Date.now() }], nearNotified: false }
  state.tickets.unshift(ticket)
  checkNearQueue(state, store)
  return 'รับคิว ' + queueNumber(ticket) + ' แล้ว'
}
export function advanceQueue(state: State, user: AccountId, reference: string, operation: 'called' | 'serving' | 'completed' | 'cancelled') {
  const ticket = state.tickets.find(item => item.id === reference)
  check(ticket, 'ไม่พบคิว')
  if (operation === 'cancelled') {
    member(user)
    check(ticket.user === user && ['waiting', 'called'].includes(ticket.status), 'ยกเลิกได้เฉพาะคิวรอหรือคิวที่เรียกแล้วของตน')
  } else {
    const store = storeAccess(state, user, ticket.store)
    if (operation === 'called') {
      const daily = state.tickets.filter(item => item.store === ticket.store && item.date === ticket.date)
      check(ticket.status === 'waiting' && waitingBefore(state, ticket) === 0, 'ต้องเรียกตามลำดับคิว')
      check(daily.filter(item => ['called', 'serving'].includes(item.status)).length < store.capacity, 'ช่องบริการเต็ม')
      notify(state, ticket.user, 'ถึงคิว ' + queueNumber(ticket) + ' แล้ว')
    }
    if (operation === 'serving') check(ticket.status === 'called', 'ต้องเรียกคิวก่อนเริ่มบริการ')
    if (operation === 'completed') check(ticket.status === 'serving', 'ต้องเริ่มบริการก่อนบันทึกว่าสำเร็จ')
  }
  ticket.status = operation
  ticket.history.push({ status: operation, at: Date.now() })
  checkNearQueue(state, ticket.store)
}

function getGroup(state: State, reference: string) {
  const group = state.groups.find(item => item.id === reference)
  check(group, 'ไม่พบกลุ่ม')
  return group
}
function groupAccess(state: State, user: AccountId, reference: string) {
  member(user)
  const group = getGroup(state, reference)
  check(group.members.includes(user), 'บัญชีนี้ไม่ได้เป็นสมาชิกกลุ่ม')
  return group
}
export function createGroup(state: State, user: AccountId, name: string) {
  member(user)
  state.groups.unshift({ id: id(state, 'GRP'), name: required(name, 'ชื่อกลุ่ม', 150), owner: user, members: [user], invitations: [], transfers: [] })
}
export function inviteMember(state: State, user: AccountId, reference: string, invitee: AccountId) {
  const group = groupAccess(state, user, reference)
  check(group.owner === user && hasRole(invitee, 'member') && !group.members.includes(invitee)
    && !group.invitations.some(item => item.user === invitee && item.status === 'pending'), 'ส่งคำเชิญไม่ได้')
  group.invitations.push({ user: invitee, status: 'pending' })
  notify(state, invitee, 'คำเชิญเข้ากลุ่ม ' + group.name)
}
export function answerInvite(state: State, user: AccountId, reference: string, accept: boolean) {
  member(user)
  const group = getGroup(state, reference)
  const invitation = group.invitations.find(item => item.user === user && item.status === 'pending')
  check(invitation && !group.members.includes(user), 'ไม่มีคำเชิญที่รอตอบของคุณ')
  invitation.status = accept ? 'accepted' : 'rejected'
  if (accept) group.members.push(user)
  notify(state, group.owner, accountName(user) + (accept ? ' ตอบรับคำเชิญ ' : ' ปฏิเสธคำเชิญ ') + group.name)
}
export function proposeTransfer(state: State, user: AccountId, reference: string, to: AccountId) {
  const group = groupAccess(state, user, reference)
  check(group.owner === user && to !== user && group.members.includes(to)
    && !group.transfers.some(transfer => transfer.status === 'pending'), 'ไม่สามารถเสนอการโอนนี้ได้')
  group.transfers.push({ from: user, to, status: 'pending' })
  audit(state, user, group.id, 'เสนอการโอนเจ้าของกลุ่ม')
  notify(state, to, 'คำขอโอนเจ้าของกลุ่ม ' + group.name)
}
export function respondTransfer(state: State, user: AccountId, reference: string, decision: 'accepted' | 'rejected' | 'cancelled') {
  const group = groupAccess(state, user, reference)
  const transfer = group.transfers.find(item => item.status === 'pending')
  check(transfer && group.owner === transfer.from && group.members.includes(transfer.to)
    && user === (decision === 'cancelled' ? transfer.from : transfer.to), 'ไม่มีสิทธิ์ตอบคำขอโอนนี้')
  transfer.status = decision
  if (decision === 'accepted') group.owner = user
  const label = { accepted: 'ตอบรับแล้ว', rejected: 'ปฏิเสธแล้ว', cancelled: 'ถอนคำขอแล้ว' }[decision]
  audit(state, user, group.id, 'ผลการโอนเจ้าของกลุ่ม · ' + label)
  notify(state, transfer.from, 'การโอนเจ้าของกลุ่ม ' + group.name + ' · ' + label)
  notify(state, transfer.to, 'การโอนเจ้าของกลุ่ม ' + group.name + ' · ' + label)
}
export function split(amount: number, users: AccountId[]) {
  return [...users].sort().map((user, index) => ({ user, amount: Math.floor(amount / users.length) + Number(index < amount % users.length) }))
}
export function recordExpense(state: State, user: AccountId, reference: string, title: string, source: string, value: string, participants: AccountId[]) {
  const group = groupAccess(state, user, reference)
  check(participants.length && new Set(participants).size === participants.length
    && participants.every(participant => group.members.includes(participant)), 'เลือกสมาชิกที่ร่วมแบ่งค่าใช้จ่าย')
  const amount = cents(value)
  const expense: Expense = {
    id: id(state, 'EXP'), group: group.id, payer: user, title: required(title, 'ชื่อรายการ', 200),
    source: required(source, 'แหล่งซื้อ', 150), amount, status: 'confirmed',
    shares: split(amount, participants).map(share => ({
      ...share, status: share.amount === 0 ? 'no_payment_required' : share.user === user ? 'self_covered' : 'unpaid', attempts: [],
    })),
  }
  if (expense.shares.every(share => share.status !== 'unpaid')) expense.status = 'completed'
  state.expenses.unshift(expense)
  for (const share of expense.shares) {
    if (share.status === 'unpaid') notify(state, share.user, expense.title + ' · ส่วนแบ่ง ' + baht(share.amount))
  }
}
function myShare(state: State, user: AccountId, reference: string) {
  const expense = state.expenses.find(item => item.id === reference)
  check(expense, 'ไม่พบค่าใช้จ่าย')
  groupAccess(state, user, expense.group)
  const share = expense.shares.find(item => item.user === user)
  check(share && expense.payer !== user, 'ไม่มีส่วนแบ่งที่เรียกเก็บสำหรับบัญชีนี้')
  return { expense, share }
}
export function startRepayment(state: State, user: AccountId, reference: string) {
  const { expense, share } = myShare(state, user, reference)
  check(share.status === 'unpaid' && cards[user] && ['confirmed', 'locked'].includes(expense.status), 'ส่วนแบ่งนี้ยังเริ่มชำระคืนไม่ได้')
  expense.status = 'locked'
  share.status = 'pending'
  share.attempts.push('pending')
}
export function finishRepayment(state: State, user: AccountId, reference: string, outcome: Outcome) {
  const { expense, share } = myShare(state, user, reference)
  check(share.status === 'pending', 'รายการชำระคืนนี้มีผลแล้ว')
  share.attempts[share.attempts.length - 1] = outcome
  share.status = outcome === 'succeeded' ? 'paid' : 'unpaid'
  if (outcome === 'succeeded') {
    journal(state, expense.payer, share.amount, 'รับเงินคืนจากกลุ่ม', expense.title)
    notify(state, expense.payer, 'ได้รับ ' + baht(share.amount) + ' จาก ' + expense.title)
  } else {
    notify(state, expense.payer, 'ชำระคืน ' + expense.title + ' ล้มเหลว')
  }
  notify(state, user, 'ชำระคืน ' + expense.title + (outcome === 'succeeded' ? ' สำเร็จ' : ' ล้มเหลว'))
  if (expense.shares.every(item => !['pending', 'unpaid'].includes(item.status))) expense.status = 'completed'
}

export function submitApplication(state: State, user: AccountId, name: string, contact: string) {
  const clean = required(name, 'ชื่อร้าน', 150)
  const address = required(contact, 'ข้อมูลติดต่อจำลอง', 150)
  check(!state.applications.some(item => item.user === user && item.status === 'pending' && item.name.toLowerCase() === clean.toLowerCase()
    && item.contact.toLowerCase() === address.toLowerCase()), 'มีคำขอร้านนี้ที่รอพิจารณาอยู่')
  state.applications.unshift({ id: id(state, 'APP'), user, name: clean, contact: address, status: 'pending' })
}
export function decideApplication(state: State, user: AccountId, reference: string, approve: boolean, reason: string) {
  admin(user)
  const application = state.applications.find(item => item.id === reference)
  check(application?.status === 'pending' && application.user !== user, 'ไม่สามารถพิจารณาคำขอนี้ได้')
  application.reason = approve ? undefined : required(reason, 'เหตุผลปฏิเสธ')
  application.status = approve ? 'approved' : 'rejected'
  if (approve) {
    state.merchants.push({
      id: application.id, owner: application.user, name: application.name, category: '',
      location: 'ภายในมหาวิทยาลัย', description: 'ร้านค้าจำลองที่ผ่านการอนุมัติ', queueEnabled: false, capacity: 1,
    })
  }
  audit(state, user, reference, approve ? 'อนุมัติร้านค้า' : 'ปฏิเสธร้านค้า', application.reason)
  notify(state, application.user, application.name + (approve ? ' ได้รับอนุมัติแล้ว' : ' ถูกปฏิเสธ'))
}
export function categorizeStore(state: State, user: AccountId, reference: string) {
  admin(user)
  const merchant = state.merchants.find(item => item.id === reference)
  check(merchant && !merchant.category, 'ไม่พบร้านที่รอกำหนดหมวดหมู่')
  merchant.category = 'อาหารและเครื่องดื่ม'
}
export function createNews(state: State, user: AccountId, title: string, content: string) {
  check(hasRole(user, 'admin') || hasRole(user, 'universityStaff'), 'ไม่มีสิทธิ์จัดการข่าว')
  state.news.unshift({ id: id(state, 'NEWS'), title: required(title, 'หัวข้อข่าว', 200), content: required(content, 'เนื้อหาข่าว'), status: 'draft', at: Date.now() })
}
export function publishNews(state: State, user: AccountId, reference: string) {
  check(hasRole(user, 'admin') || hasRole(user, 'universityStaff'), 'ไม่มีสิทธิ์จัดการข่าว')
  const news = state.news.find(item => item.id === reference)
  check(news?.status === 'draft', 'พบเฉพาะฉบับร่างที่เผยแพร่ได้')
  news.status = 'published'
  news.at = Date.now()
}
export const ownGroups = (state: State, user: AccountId): Group[] => state.groups.filter(group => group.members.includes(user))
export const memberCandidates = (group: Group) => (['m01', 'm02'] as const).filter(user => !group.members.includes(user)
  && !group.invitations.some(invitation => invitation.user === user && invitation.status === 'pending'))
export const groupMembersLabel = (group: Group) => group.members.map(accountName).join(' · ')
