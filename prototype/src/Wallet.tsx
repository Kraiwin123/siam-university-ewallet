import { useState } from 'react'
import { ArrowRight, CreditCard, Eye, EyeOff, Plus, ScanLine } from 'lucide-react'
import { debitPayment, finishTopup, raiseDispute, refundable, requestRefund, startPayment, startTopup, validQr } from './actions'
import { baht, cards, money, timeLabel } from './model'
import type { Refund, Sale } from './model'
import { Badge, Box, Button, Empty, Field, Heading, LedgerList, Simulator, formData, useDemo, val } from './ui'

export function WalletCard() {
  const { state, user, modal } = useDemo()
  const [visible, setVisible] = useState(true)
  return <section className="wallet-card">
    <div className="wallet-card-top"><span>ยอดเงินคงเหลือ</span>
      <button className="icon-button balance-toggle" onClick={() => setVisible(!visible)} aria-label={visible ? 'ซ่อนยอดเงิน' : 'แสดงยอดเงิน'}>
        {visible ? <Eye size={20} /> : <EyeOff size={20} />}
      </button>
    </div>
    <div className="balance"><div><span className="currency">฿</span> {visible ? money(state.balances[user] ?? 0) : '••••••'}</div></div>
    <div className="actions wallet-buttons">
      <Button onClick={() => modal('สแกน QR จำลอง', <ScanForm />)}><ScanLine size={19} /> สแกนจ่าย</Button>
      <Button variant="secondary" onClick={() => modal('เติมเงิน Wallet', <TopupForm />)}><Plus size={19} /> เติมเงิน</Button>
    </div>
  </section>
}

function TopupForm() {
  const { user, run, go } = useDemo()
  return <form onSubmit={event => {
    const fields = formData(event)
    if (run((state, actor) => startTopup(state, actor, val(fields, 'amount')), true)) go('wallet')
  }}>
    <Field label="ยอดเติมเงิน (บาท)"><input name="amount" inputMode="decimal" required placeholder="เช่น 100.00" /></Field>
    <div className="info"><CreditCard size={20} /> บัตรเดโม •••• {cards[user]}</div>
    <Button type="submit">ยืนยันเติมเงิน <ArrowRight size={16} /></Button>
  </form>
}
function ScanForm() {
  const { state, run, go } = useDemo()
  const available = state.sales.filter(sale => validQr(sale) && !['pending', 'paid'].includes(sale.payment?.status ?? ''))
  const [code, setCode] = useState('')
  const sale = available.find(item => item.qr === code.trim().toUpperCase())
  return <form onSubmit={event => {
    event.preventDefault()
    if (run((next, user) => startPayment(next, user, code), true)) go('payments')
  }}>
    <p>เลือก QR จากรายการขายของร้านค้า หรือกรอกรหัสที่แสดงใต้ QR</p>
    {available.length > 0 && <Field label="เลือกรายการขาย"><select value={sale?.qr ?? ''} onChange={event => setCode(event.target.value)}>
      <option value="">เลือกรายการ</option>
      {available.map(item => <option key={item.id} value={item.qr}>{state.merchants.find(merchant => merchant.id === item.store)?.name} · {item.product} · {baht(item.amount)}</option>)}
    </select></Field>}
    <Field label="รหัส QR"><input value={code} onChange={event => setCode(event.target.value)} placeholder="SIAM-…" required /></Field>
    {sale && <div className="info">{state.merchants.find(merchant => merchant.id === sale.store)?.name} · {sale.quantity} × {sale.product} · <strong>{baht(sale.amount)}</strong></div>}
    <Button type="submit">ยืนยันชำระเงิน</Button>
  </form>
}
function RefundForm({ sale }: { sale: Sale }) {
  const { state, run } = useDemo()
  const limit = refundable(state, sale)
  return <form onSubmit={event => {
    const fields = formData(event)
    run((next, user) => requestRefund(next, user, sale.id, val(fields, 'amount'), val(fields, 'reason')), true)
  }}>
    <div className="info">วงเงินคงเหลือ {baht(limit)} · {sale.id}</div>
    <Field label="ยอดที่ขอคืน (บาท)"><input name="amount" inputMode="decimal" defaultValue={String(limit / 100)} required /></Field>
    <Field label="เหตุผลขอคืนเงิน"><textarea name="reason" required /></Field>
    <p>ภายใน 10 นาทีส่งให้ร้านพิจารณา หลังจากนั้นจะส่งให้ผู้ดูแลระบบ</p>
    <Button type="submit">ส่งคำขอคืนเงิน</Button>
  </form>
}
export function RefundDetails({ refund }: { refund: Refund }) {
  return <div className="refund-details">
    <div className="detail-line"><span>คำขอคืนเงิน</span><Badge status={refund.status} label={refund.status === 'pending' ? 'รอร้านพิจารณา' : undefined} /></div>
    <p>{refund.reason}</p>
    {refund.merchantReason && <p>ผลจากร้าน · {refund.merchantReason}</p>}
    {refund.dispute && <><div className="detail-line"><span>{refund.dispute.type === 'late_refund_request' ? 'ข้อพิพาท · ขอคืนเกินเวลา' : 'ข้อพิพาท · ร้านปฏิเสธ'}</span><Badge status={refund.dispute.status} /></div>
      <p>{refund.dispute.reason}{refund.dispute.decision && ' · คำตัดสิน: ' + refund.dispute.decision}</p></>}
    {refund.approval && <div className="detail-line"><span>คำอนุมัติ</span><strong>{refund.approval.by === 'admin' ? 'ผู้ดูแลระบบ' : 'ร้านค้า'} · {baht(refund.amount)}</strong></div>}
    {refund.result && <div className="detail-line"><span>ผลคืนเงิน</span><Badge status={refund.result} /></div>}
    {refund.attempts.length > 0 && <p>ประวัติตัวจำลอง {refund.attempts.map((attempt, i) => <Badge key={i} status={attempt} label={'รอบ ' + (i + 1) + ' · ' + ({ pending: 'รอผล', succeeded: 'สำเร็จ', failed: 'ล้มเหลว' }[attempt])} />)}</p>}
  </div>
}
function DisputeForm({ refund }: { refund: Refund }) {
  const { run } = useDemo()
  return <form onSubmit={event => {
    const fields = formData(event)
    run((state, user) => raiseDispute(state, user, refund.id, val(fields, 'reason')), true)
  }}><Field label="เหตุผลของข้อพิพาท"><textarea name="reason" required /></Field><Button type="submit">ส่งข้อพิพาท</Button></form>
}
export function WalletPage({ payments = false }: { payments?: boolean }) {
  const { state, user, modal, run, go } = useDemo()
  const sales = state.sales.flatMap(sale => [sale.payment, ...(sale.previousPayments ?? []).slice().reverse()]
    .filter(payment => payment?.buyer === user).map(payment => ({ sale, payment: payment! })))
  const topups = state.topups.filter(item => item.user === user)
  return <div className="stack">
    <WalletCard />
    {!payments && topups.length > 0 && <Box><Heading title="รายการเติมเงิน" />
      {topups.map(topup => <div className="record" key={topup.id}>
        <div className="detail-line"><strong>{baht(topup.amount)}</strong><Badge status={topup.result} /></div>
        {topup.result === 'pending' && <Simulator label="ตัวจำลองผลบัตรเติมเงิน" onResult={outcome => run((next, actor) => finishTopup(next, actor, topup.id, outcome))} />}
      </div>)}
    </Box>}
    <div className="tabs" aria-label="รายการ Wallet">
      <button aria-pressed={!payments} onClick={() => go('wallet')}>ประวัติธุรกรรม</button>
      <button aria-pressed={payments} onClick={() => go('payments')}>การชำระและคืนเงิน</button>
    </div>
    {payments ? <Box><Heading title="การชำระและคืนเงิน" />
      {!sales.length && <Empty>ยังไม่มีการชำระเงิน</Empty>}
      {sales.map(({ sale, payment }) => {
        const requests = state.refunds.filter(refund => refund.payment === payment.id)
        const inReview = requests.some(refund => (refund.status === 'pending' || refund.status === 'pending_exception')
          && !refund.approval && refund.dispute?.status !== 'rejected')
        return <article className="record" key={payment.id}>
          <div className="detail-line">
            <div><strong>{sale.product}</strong><small>{state.merchants.find(store => store.id === sale.store)?.name}</small></div>
            <div className="align-end"><strong>{baht(sale.amount)}</strong><Badge status={payment.status} label={payment.status === 'paid' ? 'รอผลการโอน' : undefined} /></div>
          </div>
          {payment.status === 'pending' && <Simulator label="ตัวจำลองการหักยอด Wallet" onResult={outcome => run((next, actor) => debitPayment(next, actor, sale.id, outcome))} />}
          {requests.length > 0 && <div className="detail-line"><span>คืนเงิน</span><Badge status={requests[0].result ?? requests[0].dispute?.status ?? requests[0].status} /></div>}
          <details className="disclosure">
            <summary>รายละเอียดการชำระ</summary>
            <small>{sale.id} · {payment.id}{payment.completedAt && ' · ' + timeLabel(payment.completedAt)}</small>
            {payment.settlement && <div className="detail-line"><span>โอนเงินให้ร้าน</span><Badge status={payment.settlement} /></div>}
            {payment.status === 'completed' && refundable(state, sale) > 0 && !inReview && <Button variant="secondary" onClick={() => modal('ขอคืนเงิน', <RefundForm sale={sale} />)}>ขอคืนเงิน</Button>}
            {requests.map(refund => <div key={refund.id}><RefundDetails refund={refund} />
              {refund.status === 'rejected' && !refund.dispute && <Button variant="secondary" onClick={() => modal('แจ้งข้อพิพาท', <DisputeForm refund={refund} />)}>แจ้งข้อพิพาท</Button>}
            </div>)}
          </details>
        </article>
      })}
    </Box> : <Box><Heading title="ประวัติธุรกรรม Wallet" /><LedgerList rows={state.ledger.filter(row => row.user === user)} /></Box>}
  </div>
}
