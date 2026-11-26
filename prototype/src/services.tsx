import { useState } from 'react'
import { ArrowUpRight, Coffee, MapPin, Newspaper, Search, Sparkles, Ticket, Users } from 'lucide-react'
import {
  advanceQueue, answerInvite, cents, createGroup, finishRepayment, groupMembersLabel, inviteMember, memberCandidates,
  ownGroups, proposeTransfer, queueActive, queueNumber, recordExpense, respondTransfer, split, startRepayment, takeQueue, waitingBefore,
} from './actions'
import { accountName, baht, cards, day, timeLabel } from './model'
import type { AccountId, Group, Merchant } from './model'
import { Badge, Box, Button, Empty, Field, Heading, Simulator, formData, useDemo, val } from './ui'

export function TodayPage() {
  const { state, modal } = useDemo()
  const [tab, setTab] = useState<'news' | 'stores'>('news')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const visible = state.merchants.filter(store => store.category)
  const matches = visible.filter(store => (!category || store.category === category)
    && [store.name, store.category, store.description].some(value => value.toLowerCase().includes(query.trim().toLowerCase())))
  const news = state.news.filter(item => item.status === 'published')
  return <div className="stack">
    <div className="tabs" aria-label="เนื้อหา Siam Today">
      <button aria-pressed={tab === 'news'} onClick={() => setTab('news')}>ข่าวมหาวิทยาลัย</button>
      <button aria-pressed={tab === 'stores'} onClick={() => setTab('stores')}>ร้านค้าและโปรโมชัน</button>
    </div>
    {tab === 'news' ? <Box><Heading title="ข่าวล่าสุด" />
      <div className="news-grid">{news.map(item => <button className="listing" key={item.id} onClick={() => modal(item.title,
        <><p className="muted">{timeLabel(item.at)}</p><p className="article-content">{item.content}</p></>)}>
        <span className="service-symbol"><Newspaper size={21} /></span>
        <span><strong>{item.title}</strong><small>{timeLabel(item.at)}</small></span><ArrowUpRight size={19} />
      </button>)}</div>
    </Box> : <Box><Heading title="ค้นหาร้านค้า" />
      <div className="form-grid"><div className="search-field"><Search size={19} /><input aria-label="ค้นหาร้านค้า" placeholder="ค้นหาชื่อร้านหรือหมวดหมู่" value={query} onChange={event => setQuery(event.target.value)} /></div>
        <select aria-label="หมวดหมู่" value={category} onChange={event => setCategory(event.target.value)}>
          <option value="">ทุกหมวดหมู่</option>
          {[...new Set(visible.map(store => store.category))].map(item => <option key={item}>{item}</option>)}
        </select></div>
      {!matches.length && <Empty>ไม่พบร้านจากการค้นหานี้</Empty>}
      {matches.map(store => <button className="listing" key={store.id} onClick={() => modal(store.name, <StoreDetails store={store} />)}>
        <span className="service-symbol"><Coffee size={23} /></span><span><strong>{store.name}</strong><small>{store.category} · {store.location}</small></span>
        <ArrowUpRight size={18} />
      </button>)}
    </Box>}
  </div>
}
function StoreDetails({ store }: { store: Merchant }) {
  const { state, go, close } = useDemo()
  const promotion = state.promotion
  const now = Date.now()
  return <div className="stack">
    <div className="info"><MapPin size={18} />{store.location} · {store.category}</div>
    <p>{store.description}</p>
    {store.id === 'cafe' && promotion.starts <= now && now < promotion.ends &&
      <section className="promo-detail"><Sparkles size={22} /><div><h3>{promotion.title}</h3><p>{promotion.terms}</p><small>ถึง {timeLabel(promotion.ends)}</small></div></section>}
    <Button variant="secondary" onClick={() => { close(); go('queue') }}><Ticket size={18} /> ไปที่ระบบคิว</Button>
  </div>
}
export function QueuePage() {
  const { state, user, run } = useDemo()
  const tickets = state.tickets.filter(ticket => ticket.user === user)
  const merchants = state.merchants.filter(merchant => merchant.queueEnabled && merchant.queueDay === day())
  return <div className="stack">
    {tickets.some(queueActive) && <Box><Heading title="คิวที่กำลังดำเนินการ" />
      {tickets.filter(queueActive).map(ticket => <article className="record current-ticket" key={ticket.id}>
        <div className="detail-line"><div><strong className="queue-code">{queueNumber(ticket)}</strong>
          <small>{state.merchants.find(store => store.id === ticket.store)?.name}</small></div><Badge status={ticket.status} /></div>
        {ticket.status === 'waiting' && <p>มี {waitingBefore(state, ticket)} คิวที่รออยู่ก่อนหน้า</p>}
        {ticket.status === 'called' && <p>ถึงคิวแล้ว ไปที่จุดบริการของร้าน</p>}
        {ticket.status === 'serving' && <p>ร้านกำลังให้บริการคิวของคุณ</p>}
        <details><summary>ประวัติสถานะคิว</summary>{ticket.history.map((entry, index) => <p key={index}><Badge status={entry.status} /> · {timeLabel(entry.at)}</p>)}</details>
        {['waiting', 'called'].includes(ticket.status) && <Button variant="quiet" onClick={() => run((next, actor) => advanceQueue(next, actor, ticket.id, 'cancelled'))}>ยกเลิกคิว</Button>}
      </article>)}
    </Box>}
    <Box><Heading title="ร้านที่เปิดรับคิววันนี้" />
      {!merchants.length && <Empty>ยังไม่มีร้านเปิดรับคิว</Empty>}
      {merchants.map(store => {
        const active = tickets.find(ticket => ticket.store === store.id && queueActive(ticket))
        return <div className="record detail-line" key={store.id}>
          <div className="inline"><span className="service-symbol"><Ticket size={22} /></span><div><strong>{store.name}</strong><small>{store.location}</small></div></div>
          <Button disabled={!!active} onClick={() => run((next, actor) => takeQueue(next, actor, store.id))}>{active ? 'มีคิวแล้ว' : 'รับคิว'}</Button>
        </div>
      })}
    </Box>
    {tickets.some(ticket => !queueActive(ticket)) && <Box><Heading title="คิวที่ผ่านมา" />
      {tickets.filter(ticket => !queueActive(ticket)).map(ticket => <article className="record" key={ticket.id}>
        <div className="detail-line"><div><strong>{queueNumber(ticket)}</strong><small>{state.merchants.find(store => store.id === ticket.store)?.name} · {ticket.date}</small></div><Badge status={ticket.status} /></div>
        <details><summary>ประวัติสถานะคิว</summary>{ticket.history.map((entry, index) => <p key={index}><Badge status={entry.status} /> · {timeLabel(entry.at)}</p>)}</details>
      </article>)}
    </Box>}
  </div>
}

function NewGroup() {
  const { run } = useDemo()
  return <form onSubmit={event => {
    const fields = formData(event)
    run((state, user) => createGroup(state, user, val(fields, 'name')), true)
  }}><Field label="ชื่อกลุ่ม"><input name="name" placeholder="เช่น โปรเจกต์วิชาออกแบบระบบ" maxLength={150} required /></Field>
    <Button type="submit">สร้างกลุ่ม</Button></form>
}
function ExpenseForm({ group }: { group: Group }) {
  const { run } = useDemo()
  const [participants, setParticipants] = useState(group.members)
  const [amount, setAmount] = useState('')
  let preview: ReturnType<typeof split> = []
  try { preview = split(cents(amount), participants) } catch { /* Show preview once the amount is valid. */ }
  return <form onSubmit={event => {
    const fields = formData(event)
    run((state, user) => recordExpense(state, user, group.id, val(fields, 'title'), val(fields, 'source'), amount, participants), true)
  }}>
    <Field label="รายการ / สินค้าที่สำรองจ่าย"><input name="title" required maxLength={200} /></Field>
    <Field label="ชื่อแหล่งซื้อภายนอก"><input name="source" required maxLength={150} /></Field>
    <Field label="ยอดรวม (บาท)"><input inputMode="decimal" required value={amount} onChange={event => setAmount(event.target.value)} /></Field>
    <fieldset><legend>สมาชิกที่หารเท่ากัน</legend>
      {group.members.map(member => <label className="check" key={member}><input type="checkbox" checked={participants.includes(member)}
        onChange={event => setParticipants(event.target.checked ? [...participants, member] : participants.filter(id => id !== member))} />{accountName(member)}</label>)}
    </fieldset>
    {preview.map(share => <div className="detail-line" key={share.user}><span>{accountName(share.user)}</span><strong>{baht(share.amount)}</strong></div>)}
    <Button disabled={!preview.length} type="submit">ยืนยันและแบ่งค่าใช้จ่าย</Button>
  </form>
}
function MemberForm({ group, transfer }: { group: Group; transfer: boolean }) {
  const { user, run } = useDemo()
  const choices = transfer ? group.members.filter(member => member !== user) : memberCandidates(group)
  return <form onSubmit={event => {
    const fields = formData(event)
    const to = val(fields, 'member') as AccountId
    run((state, actor) => transfer ? proposeTransfer(state, actor, group.id, to) : inviteMember(state, actor, group.id, to), true)
  }}><Field label={transfer ? 'สมาชิกผู้รับโอน' : 'บัญชีสมาชิกที่จะเชิญ'}>
      <select required name="member">{choices.map(member => <option key={member} value={member}>{accountName(member)}</option>)}</select>
    </Field><Button type="submit">{transfer ? 'เสนอให้รับโอน' : 'ส่งคำเชิญ'}</Button></form>
}
function GroupDetails({ group }: { group: Group }) {
  const { state, user, run, modal } = useDemo()
  const transfer = group.transfers.find(item => item.status === 'pending')
  const isOwner = user === group.owner
  return <Box>
    <Heading title={group.name} description={'เจ้าของ · ' + accountName(group.owner)} />
    <p className="inline"><Users size={17} /> {groupMembersLabel(group)}</p>
    <div className="actions">
      <Button onClick={() => modal('บันทึกและแบ่งค่าใช้จ่าย', <ExpenseForm group={group} />)}>บันทึกค่าใช้จ่าย</Button>
      {isOwner && memberCandidates(group).length > 0 && <Button variant="secondary" onClick={() => modal('เชิญสมาชิก', <MemberForm group={group} transfer={false} />)}>เชิญสมาชิก</Button>}
      {isOwner && group.members.length > 1 && !transfer && <Button variant="quiet" onClick={() => modal('โอนเจ้าของกลุ่ม', <MemberForm group={group} transfer />)}>โอนเจ้าของกลุ่ม</Button>}
    </div>
    {group.invitations.some(item => item.status === 'pending') && <p className="muted">รอตอบคำเชิญ · {group.invitations.filter(item => item.status === 'pending').map(item => accountName(item.user)).join(', ')}</p>}
    {transfer && <div className="record"><div className="detail-line"><strong>โอนเจ้าของให้ {accountName(transfer.to)}</strong><Badge status="pending" /></div>
      {transfer.to === user && <div className="actions">
        <Button variant="secondary" onClick={() => run((next, actor) => respondTransfer(next, actor, group.id, 'accepted'))}>รับโอน</Button>
        <Button variant="danger" onClick={() => run((next, actor) => respondTransfer(next, actor, group.id, 'rejected'))}>ปฏิเสธการโอน</Button>
      </div>}
      {transfer.from === user && <Button variant="quiet" onClick={() => run((next, actor) => respondTransfer(next, actor, group.id, 'cancelled'))}>ถอนคำขอโอน</Button>}
    </div>}
    {state.expenses.filter(expense => expense.group === group.id && (expense.payer === user || expense.shares.some(share => share.user === user))).map(expense =>
      <article className="record" key={expense.id}>
        <div className="detail-line"><div><strong>{expense.title} · {baht(expense.amount)}</strong><small>{expense.source} · สำรองจ่ายโดย {accountName(expense.payer)}</small></div><Badge status={expense.status} /></div>
        {expense.shares.filter(share => user === expense.payer || share.user === user).map(share => <div className="share" key={share.user}>
          <div className="detail-line"><span>{accountName(share.user)} · {baht(share.amount)}</span><Badge status={share.status} label={share.status === 'paid' ? 'ชำระคืนแล้ว' : undefined} /></div>
          {share.user === user && share.attempts.length > 0 && <p className="muted">ผลล่าสุด <Badge status={share.attempts.at(-1)!} /></p>}
          {share.user === user && share.status === 'unpaid' && <Button variant="secondary" onClick={() => modal('ยืนยันชำระคืน',
            <RepaymentConfirm reference={expense.id} amount={share.amount} />)}>ชำระคืน {baht(share.amount)}</Button>}
          {share.user === user && share.status === 'pending' && <Simulator label="ตัวจำลองผลตัดบัตรชำระคืน" onResult={outcome => run((next, actor) => finishRepayment(next, actor, expense.id, outcome))} />}
        </div>)}
      </article>)}
  </Box>
}
function RepaymentConfirm({ reference, amount }: { reference: string; amount: number }) {
  const { user, run } = useDemo()
  return <div className="stack"><div className="info">ชำระ {baht(amount)} ด้วยบัตรเดโม •••• {cards[user]}</div>
    <Button onClick={() => run((next, actor) => startRepayment(next, actor, reference), true)}>ยืนยันตัดบัตรจำลอง</Button></div>
}
export function GroupsPage() {
  const { state, user, modal, run } = useDemo()
  const groups = ownGroups(state, user)
  let due = 0
  let expected = 0
  for (const expense of state.expenses.filter(item => groups.some(group => group.id === item.group))) {
    for (const share of expense.shares.filter(item => ['unpaid', 'pending'].includes(item.status))) {
      if (expense.payer === user) expected += share.amount
      else if (share.user === user) due += share.amount
    }
  }
  const invitations = state.groups.filter(group => group.invitations.some(item => item.status === 'pending' && item.user === user))
  return <div className="stack">
    <div className="metrics group-balances">
      <div className="metric"><span>ยอดที่ต้องจ่าย</span><strong>{baht(due)}</strong></div>
      <div className="metric"><span>ยอดที่จะได้รับ</span><strong>{baht(expected)}</strong></div>
    </div>
    <Box><Heading title="กลุ่มของฉัน" action={<Button onClick={() => modal('สร้างกลุ่มใหม่', <NewGroup />)}>สร้างกลุ่ม</Button>} />
      {!groups.length && <Empty>สร้างกลุ่ม แล้วชวนบัญชีสมาชิกอีกคนมาแบ่งค่าใช้จ่าย</Empty>}
      {invitations.map(group => <div className="record" key={group.id}>
        <p>คำเชิญเข้ากลุ่ม <strong>{group.name}</strong></p><div className="actions">
          <Button onClick={() => run((next, actor) => answerInvite(next, actor, group.id, true))}>ตอบรับคำเชิญ</Button>
          <Button variant="danger" onClick={() => run((next, actor) => answerInvite(next, actor, group.id, false))}>ปฏิเสธคำเชิญ</Button>
        </div>
      </div>)}
    </Box>
    {groups.map(group => <GroupDetails key={group.id} group={group} />)}
  </div>
}
