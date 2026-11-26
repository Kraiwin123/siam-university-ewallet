import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { Coffee, Plus, QrCode, ShieldCheck, Ticket } from 'lucide-react'
import {
  advanceQueue, beginDisputeReview, canOperate, categorizeStore, createNews, decideApplication, decideRefund,
  enableQueue, finishRefund, issueQr, linkReceiver, openQueue, publishNews, queueActive, queueNumber,
  retryRefund, reversePayment, settlePayment, startSale, submitApplication, validQr, waitingBefore,
} from './actions'
import { accountName, baht, day, hasRole, products, timeLabel } from './model'
import type { Application, Merchant, Refund, Sale } from './model'
import { Badge, Box, Button, Empty, Field, Heading, Simulator, formData, useDemo, val } from './ui'
import { RefundDetails } from './Wallet'

function SaleForm({ store }: { store: Merchant }) {
  const { run } = useDemo()
  const [product, setProduct] = useState(products[0])
  const [quantity, setQuantity] = useState('1')
  return <form onSubmit={event => {
    event.preventDefault()
    run((state, user) => startSale(state, user, store.id, product.name, Number(quantity)), true)
  }}>
    <Field label="สินค้า"><select value={product.name} onChange={event => setProduct(products.find(item => item.name === event.target.value)!)}>
      {products.map(item => <option value={item.name} key={item.name}>{item.name} · {baht(item.amount)}</option>)}
    </select></Field>
    <Field label="จำนวน"><input type="number" min="1" step="1" value={quantity} onChange={event => setQuantity(event.target.value)} required /></Field>
    <div className="detail-line"><span>ยอดรวม</span><strong>{baht(product.amount * Number(quantity))}</strong></div>
    <Button type="submit">บันทึกฉบับร่าง</Button>
  </form>
}
function QRView({ sale }: { sale: Sale }) {
  const [image, setImage] = useState('')
  useEffect(() => {
    let current = true
    void QRCode.toDataURL(sale.qr, { width: 260, margin: 2 }).then(url => { if (current) setImage(url) }).catch(() => {})
    return () => { current = false }
  }, [sale.qr])
  return <div className="qr-view">
    {image && <img src={image} width={240} height={240} alt={'QR จำลอง ' + sale.qr} />}
    <strong>{sale.qr}</strong><span>{sale.product} · {baht(sale.amount)}</span>
    <small>ใช้ได้ถึง {timeLabel(sale.expires)}</small>
    <p>สลับเป็นสมาชิก แล้วเลือก “สแกนจ่าย” ใน Wallet เพื่อใช้รหัสนี้</p>
  </div>
}
function SaleRecord({ sale }: { sale: Sale }) {
  const { modal, run } = useDemo()
  const payment = sale.payment
  const activeQr = validQr(sale)
  const canIssue = sale.status !== 'completed' && !activeQr && !['pending', 'paid'].includes(payment?.status ?? '')
  return <article className="record">
    <div className="detail-line"><div><strong>{sale.product} × {sale.quantity} · {baht(sale.amount)}</strong><small>{baht(sale.unitPrice)} ต่อชิ้น</small></div><Badge status={sale.status} /></div>
    {!!sale.qr && <div className="detail-line"><span>QR รับชำระ</span><Badge status={sale.qrStatus === 'active' && !activeQr ? 'expired' : sale.qrStatus} /></div>}
    {!!sale.previousPayments?.length && <details><summary>ประวัติผลชำระก่อนหน้า</summary>
      {sale.previousPayments.map(previous => <div className="detail-line" key={previous.id}><span>{previous.id}</span><Badge status={previous.status} /></div>)}
    </details>}
    {payment && <div className="detail-line"><span>การชำระ</span><Badge status={payment.status} /></div>}
    {payment?.settlement && <div className="detail-line"><span>การโอน</span><Badge status={payment.settlement} /></div>}
    <details className="disclosure">
      <summary>ข้อมูลอ้างอิง</summary>
      <small>{[sale.id, payment?.id, payment?.receiver].filter(Boolean).join(' · ')}</small>
    </details>
    <div className="actions">
      {canIssue && <Button onClick={() => run((state, user) => issueQr(state, user, sale.id))}><QrCode size={18} /> สร้าง QR</Button>}
      {activeQr && <Button variant="secondary" onClick={() => modal('QR รับชำระเงิน', <QRView sale={sale} />)}><QrCode size={18} /> แสดง QR</Button>}
      {payment?.status === 'paid' && payment.settlement === 'failed' && <Button variant="secondary" onClick={() => run((state, user) => reversePayment(state, user, sale.id))}>จำลองคืนยอดอัตโนมัติ</Button>}
    </div>
    {payment?.status === 'paid' && payment.settlement === 'pending' &&
      <Simulator label="ตัวจำลองผลโอนเงินให้ร้าน" onResult={outcome => run((state, user) => settlePayment(state, user, sale.id, outcome))} />}
  </article>
}
function StoreQueue({ store }: { store: Merchant }) {
  const { state, user, run, modal } = useDemo()
  const tickets = state.tickets.filter(ticket => ticket.store === store.id).slice().reverse()
  const busy = tickets.filter(ticket => ['called', 'serving'].includes(ticket.status)).length
  const opened = store.queueEnabled && store.queueDay === day()
  return <Box><Heading title="จัดการคิว" description={opened ? 'เปิดรับวันนี้ · ช่องบริการ ' + busy + '/' + store.capacity : 'ยังไม่เปิดรับคิววันนี้'} />
    <div className="actions">
      {!store.queueEnabled && store.owner === user && <Button onClick={() => modal('เปิดใช้ระบบคิว', <QueueSettings store={store} />)}>ตั้งค่าคิว</Button>}
      {!opened && store.queueEnabled && <Button onClick={() => run((next, actor) => openQueue(next, actor, store.id))}>เปิดรับคิววันนี้</Button>}
    </div>
    {!tickets.length && <Empty>ยังไม่มีคิวของร้านนี้</Empty>}
    {tickets.map(ticket => <div className="record" key={ticket.id}>
      <div className="detail-line"><div><strong><Ticket size={14} /> {queueNumber(ticket)} · {accountName(ticket.user)}</strong><small>{ticket.date}</small></div><Badge status={ticket.status} /></div>
      {ticket.status === 'waiting' && waitingBefore(state, ticket) === 0 && <Button disabled={busy >= store.capacity}
        onClick={() => run((next, actor) => advanceQueue(next, actor, ticket.id, 'called'))}>เรียกคิว</Button>}
      {ticket.status === 'called' && <Button onClick={() => run((next, actor) => advanceQueue(next, actor, ticket.id, 'serving'))}>เริ่มบริการ</Button>}
      {ticket.status === 'serving' && <Button onClick={() => run((next, actor) => advanceQueue(next, actor, ticket.id, 'completed'))}>ให้บริการสำเร็จ</Button>}
    </div>)}
  </Box>
}
function QueueSettings({ store }: { store: Merchant }) {
  const { run } = useDemo()
  return <form onSubmit={event => {
    const fields = formData(event)
    run((state, user) => enableQueue(state, user, store.id, Number(fields.get('capacity'))), true)
  }}><Field label="จำนวนช่องบริการ"><select name="capacity"><option>1</option><option>2</option><option>3</option></select></Field>
    <Button type="submit">บันทึกการตั้งค่า</Button></form>
}
function Decision({ label, requiredReason = true, onSubmit }: { label: string; requiredReason?: boolean; onSubmit: (reason: string) => void }) {
  return <form onSubmit={event => onSubmit(val(formData(event), 'reason'))}>
    <Field label={requiredReason ? 'เหตุผลการพิจารณา' : 'หมายเหตุ (ถ้ามี)'}><textarea name="reason" required={requiredReason} /></Field>
    <Button type="submit">{label}</Button>
  </form>
}
function RefundWork({ refund, channel }: { refund: Refund; channel: 'merchant' | 'admin' }) {
  const { state, run, modal } = useDemo()
  const sale = state.sales.find(item => item.id === refund.sale)
  const inReview = channel === 'merchant' ? refund.status === 'pending' : refund.dispute?.status === 'under_review'
  const decide = (approve: boolean) => {
    const label = approve ? 'ยืนยันอนุมัติคืนเงิน' : 'ยืนยันปฏิเสธคืนเงิน'
    modal(label, <Decision label={label} requiredReason={channel === 'admin' || !approve}
      onSubmit={reason => run((state, user) => decideRefund(state, user, refund.id, approve, reason, channel), true)} />)
  }
  return <article className="record">
    <div className="detail-line"><strong>{sale?.product ?? 'คืนเงิน'}</strong><strong>{baht(refund.amount)}</strong></div>
    <details><summary>ข้อมูลอ้างอิง</summary><small>{refund.sale} · {refund.payment} · {refund.id}</small></details>
    <RefundDetails refund={refund} />
    {channel === 'admin' && refund.dispute?.status === 'open' && <Button onClick={() => run((state, user) => beginDisputeReview(state, user, refund.id))}>เริ่มพิจารณาข้อพิพาท</Button>}
    {inReview && <div className="actions">
      <Button onClick={() => decide(true)}>อนุมัติคืนเงิน</Button><Button variant="danger" onClick={() => decide(false)}>ปฏิเสธคืนเงิน</Button>
    </div>}
    {refund.approval?.by === channel && refund.result === 'pending' && <Simulator label="ตัวจำลองผลคืนเงินเข้า Wallet"
      onResult={outcome => run((state, user) => finishRefund(state, user, refund.id, outcome))} />}
    {refund.approval?.by === channel && refund.result === 'failed' && <Button variant="secondary" onClick={() =>
      run((state, user) => retryRefund(state, user, refund.id))}>ลองคืนเงินอีกครั้ง</Button>}
  </article>
}
export function StorePage() {
  const { state, user, run, modal } = useDemo()
  const stores = state.merchants.filter(store => canOperate(state, user, store.id))
  const [selected, setSelected] = useState(stores[0]?.id)
  const store = stores.find(item => item.id === selected) ?? stores[0]
  const [tab, setTab] = useState('sales')
  if (!store) return <Empty>ยังไม่พบร้านที่บัญชีนี้มีสิทธิ์จัดการ</Empty>
  const sales = state.sales.filter(sale => sale.store === store.id)
  const refunds = state.refunds.filter(refund => sales.some(sale => sale.id === refund.sale))
  const completed = sales.filter(sale => sale.status === 'completed')
  const gross = completed.reduce((sum, sale) => sum + sale.amount, 0)
  const returned = refunds.filter(refund => refund.result === 'succeeded').reduce((sum, refund) => sum + refund.amount, 0)
  return <div className="stack">
    <section className="store-header"><Heading title={store.name} />
      {stores.length > 1 && <Field label="เลือกร้าน"><select value={store.id} onChange={event => setSelected(event.target.value)}>
        {stores.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></Field>}
      {!!store.receiver ? <details><summary><ShieldCheck size={16} /> บัญชีรับเงินพร้อมใช้</summary><small>{store.receiver}</small></details>
        : store.owner === user && <Button onClick={() => run((next, actor) => linkReceiver(next, actor, store.id))}>เปิดใช้บัญชีรับเงินจำลอง</Button>}
    </section>
    <div className="tabs" aria-label="เครื่องมือร้าน">{[['sales', 'รายการขาย'], ['queues', 'จัดการคิว'], ['refunds', 'คืนเงิน'], ['report', 'รายงานร้าน']].map(([key, label]) =>
      <button key={key} aria-pressed={tab === key} onClick={() => setTab(key)}>{label}</button>)}</div>
    {tab === 'sales' && <Box><Heading title="รายการขาย" action={<Button onClick={() => modal('สร้างรายการขาย', <SaleForm store={store} />)}><Plus size={18} /> สร้างรายการขาย</Button>} />
      {!sales.length && <Empty>ยังไม่มีรายการขาย</Empty>}{sales.map(sale => <SaleRecord sale={sale} key={sale.id} />)}
    </Box>}
    {tab === 'queues' && <StoreQueue store={store} />}
    {tab === 'refunds' && <Box><Heading title="คำขอคืนเงินของร้าน" />
      {!refunds.length && <Empty>ยังไม่มีคำขอคืนเงิน</Empty>}{refunds.map(refund => <RefundWork key={refund.id} refund={refund} channel="merchant" />)}</Box>}
    {tab === 'report' && <Box><Heading title="รายงานร้านค้า" description="ยอดสะสมของร้านจากผลสำเร็จในเดโม" />
      <div className="metrics"><Metric label="ยอดขายสำเร็จ" value={baht(gross)} /><Metric label="คืนเงินสำเร็จ" value={baht(returned)} />
        <Metric label="ยอดหลังคืนเงิน" value={baht(gross - returned)} /></div></Box>}
  </div>
}
function ApplicationForm() {
  const { run } = useDemo()
  return <form onSubmit={event => {
    const fields = formData(event)
    run((state, user) => submitApplication(state, user, val(fields, 'name'), val(fields, 'contact')), true)
  }}>
    <Field label="ชื่อร้าน"><input name="name" placeholder="เช่น Siam Studio" maxLength={150} required /></Field>
    <Field label="ข้อมูลติดต่อจำลอง"><input name="contact" defaultValue="shop@example.test" maxLength={150} required /></Field>
    <Button type="submit">ส่งใบสมัครร้านค้า</Button>
  </form>
}
export function AccountPage({ role }: { role: string }) {
  const { state, user, modal, go } = useDemo()
  const applications = state.applications.filter(item => item.user === user)
  return <div className="stack">
    <Box><Heading title="ข้อมูลบัญชี" /><p><strong>{accountName(user)}</strong> · {role}</p>
      <div className="detail-line"><span>สถานะบัญชี</span><Badge status="active" /></div>
      <div className="detail-line"><span>การยืนยันสมาชิก</span><strong>{hasRole(user, 'member') ? 'ยืนยันแล้ว' : 'ยังไม่ยืนยัน'}</strong></div></Box>
    <Box><Heading title="สมัครร้านค้า" action={<Button onClick={() => modal('สมัครร้านค้าจำลอง', <ApplicationForm />)}>สมัครร้านค้า</Button>} />
      {!applications.length && <Empty>ยังไม่มีคำขอสมัครร้านค้า</Empty>}
      {applications.map(item => <div className="record" key={item.id}><div className="detail-line"><strong>{item.name}</strong><Badge status={item.status} /></div>
        {item.reason && <p>{item.reason}</p>}
        {item.status === 'approved' && <Button variant="secondary" onClick={() => go('store')}><Coffee size={17} /> เปิดเครื่องมือร้านค้า</Button>}
      </div>)}
    </Box>
  </div>
}
function ApplicationReview({ item }: { item: Application }) {
  const { run, modal } = useDemo()
  return <div className="record"><div className="detail-line"><div><strong>{item.name}</strong><small>{accountName(item.user)} · {item.contact}</small></div><Badge status={item.status} /></div>
    {item.reason && <p>{item.reason}</p>}
    {item.status === 'pending' && <div className="actions">
      <Button onClick={() => modal('อนุมัติร้านค้า', <div className="stack"><p>อนุมัติ {item.name} และให้ผู้สมัครเข้าถึงร้านในฐานะเจ้าของ</p>
        <Button onClick={() => run((state, user) => decideApplication(state, user, item.id, true, ''), true)}>ยืนยันอนุมัติร้านค้า</Button></div>)}>อนุมัติร้านค้า</Button>
      <Button variant="danger" onClick={() => modal('ปฏิเสธใบสมัคร', <Decision label="ยืนยันปฏิเสธใบสมัคร"
        onSubmit={reason => run((state, user) => decideApplication(state, user, item.id, false, reason), true)} />)}>ปฏิเสธใบสมัคร</Button>
    </div>}
  </div>
}
function Metric({ label, value }: { label: string; value: string | number }) {
  return <div className="metric"><span>{label}</span><strong>{value}</strong></div>
}
export function AdminPage() {
  const { state, run } = useDemo()
  const disputes = state.refunds.filter(refund => refund.dispute)
  const pending = state.applications.filter(item => item.status === 'pending').length
  const open = disputes.filter(refund => ['open', 'under_review'].includes(refund.dispute!.status)).length
  const unlisted = state.merchants.filter(store => !store.category)
  return <div className="stack">
    <Box><Heading title="ภาพรวม ณ ปัจจุบัน" /><div className="metrics">
      <Metric label="สมัครร้านรอพิจารณา" value={pending} /><Metric label="ข้อพิพาทคืนเงินที่เปิดอยู่" value={open} />
      <Metric label="คิวที่ยังดำเนินการ" value={state.tickets.filter(queueActive).length} /><Metric label="ร้านที่เปิดใช้งาน" value={state.merchants.length} />
    </div></Box>
    <details className="box work-panel" open={pending + unlisted.length > 0}>
      <summary>ใบสมัครร้านค้า <span className="count">{pending + unlisted.length}</span></summary>
      {!state.applications.length && <Empty>ยังไม่มีใบสมัครร้านค้า</Empty>}
      {state.applications.map(item => <ApplicationReview key={item.id} item={item} />)}
      {unlisted.map(store => <div className="record detail-line wrap" key={store.id}>
        <span>{store.name} · ยังไม่ขึ้นในผลค้นหา</span><Button variant="secondary" onClick={() => run((next, user) => categorizeStore(next, user, store.id))}>กำหนดหมวดอาหารและเครื่องดื่ม</Button>
      </div>)}
    </details>
    <details className="box work-panel" open={open > 0 || disputes.some(refund => refund.approval?.by === 'admin' && ['pending', 'failed'].includes(refund.result ?? ''))}>
      <summary>ข้อพิพาทคืนเงิน <span className="count">{open}</span></summary>
      {!disputes.length && <Empty>ยังไม่มีข้อพิพาทคืนเงิน</Empty>}
      {disputes.map(refund => <RefundWork key={refund.id} refund={refund} channel="admin" />)}
    </details>
    <Box><Heading title="ติดตามธุรกรรม" />
      <div className="metrics"><Metric label="ชำระและโอนสำเร็จ" value={state.sales.filter(item => item.payment?.status === 'completed').length} />
        <Metric label="ชำระรอโอนหรือรอคืนยอด" value={state.sales.filter(item => item.payment?.status === 'paid').length} />
        <Metric label="คืนเงินสำเร็จ" value={state.refunds.filter(item => item.result === 'succeeded').length} /></div></Box>
    <details className="box work-panel"><summary>บันทึกการดำเนินงาน</summary>{!state.audit.length && <Empty>ยังไม่มีบันทึก</Empty>}
      {state.audit.map((item, index) => <div key={index} className="record"><strong>{item.label}</strong><small>{accountName(item.actor)} · {item.target} · {timeLabel(item.at)}</small>
        {item.reason && <p>{item.reason}</p>}</div>)}
    </details>
  </div>
}
export function ReportsPage() {
  const { state } = useDemo()
  const [period, setPeriod] = useState('all')
  const included = (at: number) => period === 'all' || day(at).slice(0, 7) === day().slice(0, 7)
  const payments = state.sales.flatMap(item => item.payment?.status === 'completed' && item.payment.completedAt !== undefined
    && included(item.payment.completedAt) ? [{ user: item.payment.buyer, total: item.amount }] : [])
  const queues = state.tickets.filter(ticket => ticket.status === 'completed' && included(ticket.history.at(-1)!.at))
  const showPayments = new Set(payments.map(item => item.user)).size >= 5
  const showQueues = new Set(queues.map(item => item.user)).size >= 5
  return <div className="stack">
    <Box><Heading title="สถานะระบบ ณ ปัจจุบัน" description="ขอบเขตทั้งมหาวิทยาลัย" /><div className="metrics">
      <Metric label="ร้านที่เปิดใช้งาน" value={state.merchants.length} />
    </div></Box>
    <Box><Heading title="ผลตามช่วงเวลา" />
      <Field label="ช่วงรายงาน"><select value={period} onChange={event => setPeriod(event.target.value)}><option value="all">ทั้งโครงการ</option><option value="month">เดือนนี้</option></select></Field>
      <div className="metrics">
        <Metric label="ยอดชำระสำเร็จ" value={showPayments ? baht(payments.reduce((sum, item) => sum + item.total, 0)) : 'ซ่อนตามเกณฑ์'} />
        <Metric label="คิวให้บริการสำเร็จ" value={showQueues ? queues.length : 'ซ่อนตามเกณฑ์'} />
      </div><p className="muted">แสดงเฉพาะข้อมูลรวมทั้งมหาวิทยาลัย ตัวชี้วัดที่เกี่ยวกับบุคคลจะซ่อนเมื่อมีผู้เกี่ยวข้องน้อยกว่า 5 คน</p>
    </Box>
  </div>
}
function NewsForm() {
  const { run } = useDemo()
  return <form onSubmit={event => {
    const fields = formData(event)
    run((state, user) => createNews(state, user, val(fields, 'title'), val(fields, 'content')), true)
  }}>
    <Field label="หัวข้อข่าว"><input name="title" maxLength={200} required /></Field><Field label="เนื้อหาข่าว"><textarea name="content" required /></Field>
    <Button type="submit">บันทึกข่าวฉบับร่าง</Button>
  </form>
}
export function NewsPage() {
  const { state, run, modal } = useDemo()
  return <Box><Heading title="ข่าวมหาวิทยาลัย" action={<Button onClick={() => modal('เขียนข่าวมหาวิทยาลัย', <NewsForm />)}>เขียนข่าว</Button>} />
    {state.news.map(item => <div className="record" key={item.id}>
      <div className="detail-line"><strong>{item.title}</strong><Badge status={item.status} /></div><p>{item.content}</p>
      {item.status === 'draft' && <Button onClick={() => run((next, user) => publishNews(next, user, item.id))}>เผยแพร่ข่าว</Button>}
    </div>)}</Box>
}
