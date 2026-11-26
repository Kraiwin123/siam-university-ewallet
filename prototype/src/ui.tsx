import { createContext, useContext, useEffect, useRef } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { ArrowDownLeft, ArrowUpRight, Check, ChevronRight, CircleAlert, X } from 'lucide-react'
import type { AccountId, Ledger, Outcome, State } from './model'
import { baht, statuses, timeLabel } from './model'

export type Page = 'home' | 'wallet' | 'payments' | 'today' | 'queue' | 'groups' | 'store' | 'admin' | 'reports' | 'news' | 'account'
export type Operation = (state: State, user: AccountId) => string | void
export interface DemoContext {
  state: State
  user: AccountId
  run: (operation: Operation, close?: boolean) => boolean
  go: (page: Page) => void
  modal: (title: string, content: ReactNode) => void
  close: () => void
}
export const Context = createContext<DemoContext>(null!)
export const useDemo = () => useContext(Context)

export function Button({ children, onClick, variant = 'primary', type = 'button', disabled = false }: {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'danger' | 'quiet'
  type?: 'button' | 'submit'
  disabled?: boolean
}) {
  return <button type={type} className={'button ' + variant} onClick={onClick} disabled={disabled}>{children}</button>
}
export function Box({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={'box ' + className}>{children}</section>
}
export function Heading({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return <div className="section-head"><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{action}</div>
}
export function Empty({ children }: { children: ReactNode }) {
  return <p className="empty">{children}</p>
}
export function Badge({ status, label }: { status: string; label?: string }) {
  const tone = ['active', 'succeeded', 'completed', 'approved', 'accepted', 'published', 'paid'].includes(status) ? 'positive'
    : ['failed', 'rejected', 'cancelled', 'expired'].includes(status) ? 'negative' : 'waiting'
  return <span className={'badge ' + tone}><i />{label || statuses[status] || status}</span>
}
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="field"><span>{label}</span>{children}</label>
}
export function formData(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  return new FormData(event.currentTarget)
}
export const val = (fields: FormData, key: string) => String(fields.get(key) ?? '')
export function Simulator({ label, onResult }: { label: string; onResult: (outcome: Outcome) => void }) {
  return <div className="simulator"><span>{label}</span><div className="actions">
    <Button variant="secondary" onClick={() => onResult('succeeded')}><Check size={16} /> จำลองสำเร็จ</Button>
    <Button variant="danger" onClick={() => onResult('failed')}><X size={16} /> จำลองล้มเหลว</Button>
  </div></div>
}
export function withoutReferences(text: string) {
  return text.replace(/(?:[·:]\s*)?\b(?:(?:SALE|PAY|BANK|TOP|REF|EXP|APP|QUEUE)-\d+|BANK-CAFE)\b/gi, '').replace(/\s{2,}/g, ' ').trim().replace(/·$/, '').trim()
}
export function LedgerList({ rows }: { rows: Ledger[] }) {
  if (!rows.length) return <Empty>ยังไม่มีธุรกรรมใน Wallet นี้</Empty>
  return <div className="ledger">{rows.map(row =>
    <article className="ledger-row" key={row.id}>
      <div className={row.amount > 0 ? 'ledger-icon' : 'ledger-icon outgoing'}>
        {row.amount > 0 ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
      </div>
      <div><strong>{row.label}</strong><small>{[withoutReferences(row.detail), timeLabel(row.at)].filter(Boolean).join(' · ')}</small></div>
      <strong className={row.amount > 0 ? 'credit' : ''}>{row.amount > 0 ? '+' : '−'}{baht(Math.abs(row.amount))}</strong>
    </article>)}</div>
}
export function Dialog({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  return <dialog ref={dialog} onCancel={event => { event.preventDefault(); onClose() }}
    onClick={event => { if (event.target === event.currentTarget) onClose() }} aria-labelledby="dialog-title">
    <div className="dialog-body"><div className="dialog-title"><h2 id="dialog-title">{title}</h2>
      <button className="icon-button" aria-label="ปิด" onClick={onClose}><X size={20} /></button></div>
      {children}
    </div>
  </dialog>
}
export function Feedback({ message, error, onClose }: { message: string; error: boolean; onClose: () => void }) {
  return <div className={'toast ' + (error ? 'error' : '')} role={error ? 'alert' : 'status'}>
    {error ? <CircleAlert size={21} /> : <Check size={21} />}<span>{withoutReferences(message)}</span>
    <button className="icon-button" aria-label="ปิดข้อความ" onClick={onClose}><X size={18} /></button>
  </div>
}
export function TextLink({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return <button className="text-link" onClick={onClick}>{children}<ChevronRight size={17} /></button>
}
