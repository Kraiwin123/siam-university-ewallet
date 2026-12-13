# V5.1.1 — Use Case & Sequence
แบบวิเคราะห์ระบบตาม [Section 19](../requirements/00-overview.md) ฉบับ 14 ธันวาคม 2569 และ [Final Scope & Business Rules](../verification/V5_1_1_Final_Scope_and_Business_Rules.md). UI Freeze: 34 หน้าหลัก; ไม่มีข่าว, Pre-order, Sale–Ticket link, รหัสรับสินค้า หรือ fulfillment tracking. แผนภาพแสดงแบบระบบที่ออกแบบไว้ ไม่ใช่ API/DB ที่พัฒนาแล้ว; ดู [Screen Inventory](V5_1_1_Screen_Inventory.md) และ [RTM](../verification/V5_1_1_FR_Traceability_Review.md) สำหรับขอบเขตต้นแบบ. การชำระเงินใช้ Simulator เท่านั้น.

## Use Case Diagram ภาพรวม (PlantUML)
```plantuml
@startuml
left to right direction
actor "เจ้าของบัญชี" as AccountUser
actor "สมาชิกมหาวิทยาลัย" as Member
actor "บัญชีผู้สมัครร้านค้า" as Applicant
actor "เจ้าของร้าน" as Owner
actor "พนักงานร้าน" as Staff
actor "ผู้ดูแลที่ได้รับสิทธิ์" as Admin
actor "ผู้บริหาร" as Executive
actor "Payment Service Simulator" as Sim
rectangle "Siam University E-Wallet (V5.1.1)" {
  usecase "จัดการบัญชีตนเองและแจ้งเตือน" as Account
  usecase "ยืนยันสมาชิก" as VerifyMember
  usecase "ยื่นคำขอเปิดร้าน" as Apply
  usecase "พิจารณาคำขอร้าน" as Approve
  usecase "เติมเงิน" as Topup
  usecase "ชำระด้วย QR" as Pay
  usecase "ตรวจ QR ยอดและสิทธิ์" as Validate
  usecase "ตรวจผลรายการเดิม" as Verify
  usecase "ดูยอดและประวัติของตน" as History
  usecase "ขอคืนเงิน" as Refund
  usecase "พิจารณาคืนเงินตามสิทธิ์ร้าน" as ReviewRefund
  usecase "แจ้งข้อพิพาทคืนเงิน" as RaiseRefundDispute
  usecase "ค้นหาร้านและโปรโมชัน" as Discover
  usecase "รับและติดตามคิวของตน" as Queue
  usecase "ยกเลิกคิวของตน" as CancelOwnQueue
  usecase "จัดการคิวของร้าน" as Operate
  usecase "จัดการกลุ่มและรายจ่าย" as Group
  usecase "ชำระคืนส่วนแบ่ง" as Repay
  usecase "แจ้งปัญหารายจ่าย" as RaiseExpenseDispute
  usecase "ให้หรือถอน consent ยกหนี้" as Consent
  usecase "บันทึกการขาย / ออก QR" as POS
  usecase "จัดการสินค้าและโปรโมชันร้าน" as Store
  usecase "จัดการพนักงานและสิทธิ์รายร้าน" as StaffAccess
  usecase "ตรวจโปรโมชันตามเหตุ" as Moderate
  usecase "พิจารณาข้อพิพาทคืนเงิน" as RefundDispute
  usecase "พิจารณาข้อพิพาทกลุ่มและ Waiver" as Dispute
  usecase "ตรวจธุรกรรมผิดปกติ" as Exception
  usecase "ตรวจสิทธิ์และบันทึก Audit" as Audit
  usecase "ยกเลิกคิวกรณีพิเศษ FR-04-30" as SpecialQueue
  usecase "จัดการบัญชี ร้าน และสิทธิ์" as Manage
  usecase "อ่านรายงานรวม" as Aggregate
}
AccountUser -- Account
AccountUser -- VerifyMember
Applicant -- Apply
Member -- Topup
Member -- Pay
Member -- History
Member -- Verify
Member -- Refund
Member -- RaiseRefundDispute
Member -- Discover
Member -- Queue
Member -- CancelOwnQueue
Member -- Group
Member -- Repay
Member -- RaiseExpenseDispute
Member -- Consent
Admin -- Approve
Owner -- POS
Staff -- POS
Owner -- Operate
Staff -- Operate
Owner -- Store
Staff -- Store
Owner -- StaffAccess
Owner -- ReviewRefund
Staff -- ReviewRefund
Owner -- Verify
Staff -- Verify
Admin -- Verify
Admin -- Moderate
Admin -- RefundDispute
Admin -- Dispute
Admin -- Exception
Admin -- SpecialQueue
Admin -- Manage
Executive -- Aggregate
Admin -- Aggregate
Pay ..> Validate : <<include>>
Exception ..> Audit : <<include>>
SpecialQueue ..> Audit : <<include>>
Moderate ..> Audit : <<include>>
RefundDispute ..> Audit : <<include>>
Dispute ..> Audit : <<include>>
Approve ..> Audit : <<include>>
Manage ..> Audit : <<include>>
StaffAccess ..> Audit : <<include>>
Sim -- Topup
Sim -- Pay
Sim -- Verify
Sim -- Repay
Sim -- ReviewRefund
Sim -- RefundDispute
@enduml
```
หมายเหตุ: Actor เป็นบทบาทขณะทำกิจกรรม บัญชีเดียวเล่นหลายบทบาทได้; ผู้สมัครร้านไม่ใช่ System Role ใหม่. เจ้าของบัญชีรวมผู้ใช้ที่มีสิทธิ์พื้นฐาน ไม่ได้ให้บริการสมาชิกก่อน verified. Owner/Staff ใช้สิทธิ์และ scope ของร้านเป้าหมาย; Staff ไม่ได้ทุกสิทธิ์จากเส้น association. Admin และ Executive ใช้รายงานรวมเมื่อมี view_executive_reports เท่านั้น. ตรวจผลเดิมเป็น Use Case ที่ผู้มีสิทธิ์เรียกภายหลังได้ ไม่บังคับเป็นส่วนขยายของการชำระครั้งแรก. การแจ้งข้อพิพาทและการพิจารณาเป็นคนละเป้าหมาย/ผู้กระทำ. การระงับโปรโมชัน, ถอน consent, ยกเลิกคิวพิเศษ และ editor สิทธิ์เต็มรูปแบบเป็น design controls ที่ต้นแบบยังจำลองไม่ครบ. Actor Simulator แสดงขอบเขตแบบออกแบบ ไม่ใช่บริการธนาคารจริง.

## Sequence 1 — สมัครและอนุมัติร้าน (FR-01-09/10, FR-07-10–13; SR-03/04/05/17/19)
```mermaid
sequenceDiagram
 actor U as ผู้สมัคร
 participant UI as A06
 participant S as Account / Merchant service
 participant DB as merchant_applications / merchants / roles
 actor A as Admin
 participant AU as D03
 U->>UI: ยื่นข้อมูลร้าน
 UI->>S: submitApplication
 S->>DB: ตรวจ eligibility และคำขอซ้ำ
 alt ผ่านเงื่อนไข
   S->>DB: บันทึก pending
   S-->>UI: รับคำขอแล้ว
   A->>AU: เปิดคำขอและพิจารณา
   AU->>S: decision + reason
   S->>DB: ตรวจสิทธิ์ ไม่มีส่วนได้เสีย และสถานะล่าสุด
   alt อนุมัติถูกต้อง
     S->>DB: approved + สร้างร้าน + Owner และสังกัดใน transaction เดียว
   else ปฏิเสธถูกต้อง
     S->>DB: rejected พร้อมเหตุผล
   else ไม่มีสิทธิ์หรือสถานะเปลี่ยน
     S-->>AU: ไม่เปลี่ยนสถานะ
   end
   Note over S,DB: เมื่อ commit ผลจริง บันทึก audit และแจ้งผู้สมัครตาม SR-17
 else ไม่ผ่าน
   S-->>UI: ไม่สร้างคำขอ
 end
```

## Sequence 2 — เติมเงินด้วย QR (FR-02-04–08; SR-07/10)
```mermaid
sequenceDiagram
 actor U as สมาชิก
 participant UI as W02/W05
 participant S as Wallet service
 participant DB as top_ups / wallets / wallet_transactions
 participant P as Simulator
 U->>UI: เลือก QR และยอด ยืนยัน
 UI->>S: initiate(amount, key)
 S->>DB: ตรวจ eligibility ยอด และ key
 alt key เดิมและข้อมูลเดิม
   S-->>UI: คืนผลรายการเดิม
 else ข้อมูลไม่ถูกต้องหรือ key ขัดกัน
   S-->>UI: ปฏิเสธ
 else คำขอใหม่ที่ถูกต้อง
   S->>DB: commit pending ก่อนเรียก Simulator
   S->>P: เริ่มคำสั่งจำลอง
   S-->>UI: QR จำลองและ reference เมื่อพร้อม
 end
 opt มี reference ของคำขอที่รับแล้ว
  U->>UI: ตรวจผลรายการเดิม
  UI->>S: verify(reference)
  S->>P: ตรวจผลเดิม
  alt สำเร็จ
    S->>DB: ตรวจผลซ้ำภายใต้ lock และ credit + ledger + succeeded ครั้งเดียว
    S-->>UI: สำเร็จและยอดใหม่
  else ล้มเหลวแน่ชัด
    S->>DB: failed โดยไม่เพิ่มยอด
    S-->>UI: เริ่มใหม่ได้ตามเงื่อนไข
  else ไม่ทราบผล
    S-->>UI: pending ไม่สร้างรายการซ้ำ
  end
 end
```
ช่วงเตรียม QR และตรวจผลเป็นแบบจำลองของคำสั่งเติมเงิน ไม่เก็บรหัสรับสินค้าหรือเชื่อมคิว.

## Sequence 3 — ร้านออก QR และสมาชิกชำระ (FR-02-13–24, FR-06-13/15; BR-02-15/16; SR-07/16)
```mermaid
sequenceDiagram
 actor M as ร้านค้า
 participant POS as M02/M03
 actor U as สมาชิก
 participant UI as W03/W04/W05
 participant S as Payment service
 participant DB as sales / merchant_qr_codes / payments / settlements / wallets
 participant P as Simulator
 alt จากรายการขาย (Dynamic)
   M->>POS: ยืนยันสินค้า จำนวน ราคา ส่วนลด
   POS->>S: สร้าง QR จากยอดสุทธิและ sale revision ล่าสุด
   S->>DB: ตรวจสิทธิ์และบันทึก QR ระบุยอด
 else ลูกค้ากรอกยอด (Static)
   M->>POS: แสดง QR ไม่ระบุยอดของร้าน
 end
 U->>UI: เลือก QR จำลอง
 UI->>S: ตรวจ QR ร้าน ยอด และ revision
 S-->>UI: แสดงร้านและยอด (แก้ยอดได้เฉพาะ Static)
 U->>UI: ยืนยัน
 UI->>S: pay + idempotency
 S->>DB: ตรวจ key และสถานะเดิม
 alt key เดิมและข้อมูลเดิม
   S-->>UI: แสดงผลเดิม
 else ตรวจไม่ผ่านหรือ key ขัดกัน
   S-->>UI: ปฏิเสธ ไม่หักยอด
 else คำขอใหม่ถูกต้อง
   S->>DB: บันทึก payment pending
   S->>DB: lock ตาม SR-07 ตรวจยอด/ร้าน/QR และเลือกบัญชีรับเงินล่าสุด
   alt หักไม่สำเร็จแน่ชัด
     S->>DB: payment failed ไม่สร้าง debit
   else หักสำเร็จ
     S->>DB: payment paid + debit ledger + settlement pending และ consume Dynamic ใน transaction เดียว
     S->>P: จำลอง settlement ด้วย bank_account_id เดิมหลัง commit
     alt settlement succeeded
       S->>DB: payment completed และ sale completed หากมี Sale ใน transaction เดียว
     else settlement failed แน่ชัด
       S->>DB: settlement failed และ payment ยัง paid
       Note over S,DB: คืน Wallet เดิมและ ledger ครั้งเดียวเมื่อ Reversal สำเร็จ จึง payment reversed
     else ไม่ทราบผล
       S-->>UI: payment paid / settlement pending ตรวจ reference เดิม
     end
   end
   S-->>UI: แสดงสถานะตามผลที่บันทึก
 end
 Note over M,POS: ร้านตรวจผลจากระบบ ไม่ใช้ภาพสลิปเพียงอย่างเดียว
 Note over U,DB: completed เป็นผลการเงิน ไม่ใช่หลักฐานส่งมอบอาหาร
```
ไม่บังคับหมายเลขคิวสำหรับการซื้อ; ไม่เชื่อม Ticket กับ Sale/Payment. ไม่มีการแก้ยอดขายเดิมหลัง completed. Dynamic QR consumed ไม่ย้อน active; Static ใช้ซ้ำได้ตามกฎ. ห้าม retry เมื่อผลเดิมยังไม่ทราบ และไม่ค้าง lock ระหว่าง Simulator call.

## Sequence 4 — รับคิว เริ่มบริการ No Show และยกเลิก (FR-04-06–29; SR-12/17)
```mermaid
sequenceDiagram
 actor U as สมาชิก
 participant UI as Q02/Q03/Q01
 participant S as Queue service
 participant DB as daily_queues / queue_tickets / queue_status_history
 actor M as ร้านค้า
 participant MU as M04
 U->>UI: รับคิว (รายละเอียดบริการไม่บังคับ)
 UI->>S: requestTicket
 S->>DB: lock ตรวจสิทธิ์ ร้าน active เปิดรับ วันปัจจุบัน และไม่มีคิวเดิมข้ามวัน
 alt รับไม่ได้
   S-->>UI: แสดงเหตุผล ไม่สร้างคิว
 else รับได้
   S->>DB: หมายเลขถัดไป + waiting + history
   S-->>UI: หมายเลขคิวของตน
   Note over UI,DB: รับคิวฟรี ไม่ใช่คำสั่งซื้อและไม่หัก Wallet
   opt ใกล้ถึงคิว (waiting ก่อนหน้าไม่เกิน 1)
     S->>DB: notification ครั้งเดียวต่อ ticket
   end
   alt ยกเลิกขณะ waiting ก่อนเรียก
     U->>UI: ยกเลิกคิวของตน
     UI->>S: cancel
     S->>DB: ตรวจสิทธิ์และ waiting แล้วบันทึก cancelled + history
   else คิวยังรอและมีช่องบริการ
   M->>MU: เรียกคิวตามลำดับ
   MU->>S: call
   S->>DB: ตรวจ FIFO / capacity / scope และบันทึก called + called_at + history
   S-->>UI: แสดงผลและแจ้งเมื่อเรียกสำเร็จ
   alt ลูกค้ามาถึงและเริ่มบริการจริง
     M->>MU: เริ่มบริการ
     MU->>S: start
     S->>DB: called → serving + history
     alt ให้บริการเสร็จจริง
       M->>MU: จบคิว
       MU->>S: complete
       S->>DB: serving → completed + completed_at + history
     else กรณีพิเศษขณะ serving
       M->>MU: ยกเลิกพร้อมเหตุผล
       MU->>S: cancel
       S->>DB: serving → cancelled + history
     end
   else ลูกค้าไม่มาตามคิวที่เรียกแล้ว
     M->>MU: ตรวจว่าไม่มาและเลือก No Show
     MU->>S: markNoShow
     S->>DB: called → no_show + history
     Note over S,DB: ไม่หัก Wallet ไม่ปรับเงิน ไม่ระงับบัญชีอัตโนมัติ
   else ลูกค้าหรือร้านยกเลิกก่อนเริ่ม
     alt เจ้าของคิวยกเลิกขณะ called
       U->>UI: ยกเลิกคิวของตน
       UI->>S: cancel
     else ร้านยกเลิกขณะ called
       M->>MU: ยกเลิกพร้อมเหตุผล
       MU->>S: cancel
     end
     S->>DB: ตรวจสิทธิ์ สถานะ และเหตุผลร้าน แล้วบันทึก cancelled + history
   end
   end
   S-->>UI: สถานะล่าสุดตามสิทธิ์
 end
```
ทุก transition ตรวจสถานะและสิทธิ์ใต้ lock; หากไม่ผ่านห้ามเปลี่ยนสถานะ. แจ้งยกเลิกตามกฎ SR-17; terminal ไม่ย้อนกลับ. การเตรียมอาหารยืนยันกับลูกค้าหน้าร้าน ไม่เริ่มจากข้อความ service_request เพียงอย่างเดียว; ไม่เพิ่ม timer. การจัดการคิวกรณีพิเศษของ Admin ดู Sequence 7.

## Sequence 5 — แบ่งค่าใช้จ่ายและชำระคืน (FR-05-09–35; SR-07/13–15)
```mermaid
sequenceDiagram
 actor P as ผู้สำรองจ่าย
 participant PU as G03/G04
 participant S as Expense service
 participant DB as group_expenses / expense_shares / group_repayments / wallets
 actor M as ผู้มีส่วนแบ่ง
 participant MU as G05/G06/W05
 participant Sim as Simulator
 P->>PU: บันทึกรายการและผู้ร่วมจ่าย
 PU->>S: คำนวณเท่ากันหรือตามรายการ
 S->>DB: ตรวจสมาชิกและผลรวม
 P->>PU: ยืนยันส่วนแบ่ง
 PU->>S: confirm
 S->>DB: confirmed และ revision ล่าสุด
 M->>MU: เลือกบัตรและยืนยันชำระคืน
 MU->>S: repay(share, revision, key)
 S->>DB: lock expense/share ตรวจ revision บัตร สิทธิ์ share unpaid และไม่มี dispute open
 alt key เดิม / ผลเดิมยังไม่ทราบ
   S-->>MU: คืนหรือตรวจผลรายการเดิม ไม่สร้าง attempt ใหม่
 else ไม่ผ่าน
   S-->>MU: ปฏิเสธ
 else ผ่าน
   S->>DB: expense locked (ครั้งแรก) + share pending + repayment pending
   S->>Sim: จำลองตัดบัตรหลัง commit
   alt succeeded
     S->>DB: credit Wallet ผู้สำรองจ่าย + ledger + share paid ครั้งเดียว
   else failed แน่ชัด
     S->>DB: repayment failed + share unpaid (expense ยัง locked)
   else ไม่ทราบผล
     S->>DB: คง pending
   end
   S-->>MU: แสดงสถานะ
 end
 Note over S,DB: dispute open ห้ามเริ่ม repayment ใหม่ทั้ง expense; pending เดิมตรวจผลจริง
 Note over S,DB: completed เมื่อ share ทั้งหมดสิ้นสุดและไม่มี pending/open
```
Repayment ใช้บัตรจำลอง ไม่หัก Wallet ลูกหนี้. ตรวจ idempotency, สถานะล่าสุด และ SR-10; ถ้า key เดิมแต่ข้อมูลต่างกันให้ปฏิเสธ.

## Sequence 6 — คืนเงินและข้อพิพาท รวมกรณีไม่ได้รับสินค้า (FR-02-26–33; SR-05/08/09)
```mermaid
sequenceDiagram
 actor U as ผู้ซื้อ
 participant UI as W07/W09
 participant S as Refund service
 participant DB as refund_requests / refund_disputes / refund_approvals / refunds / refund_attempts
 actor M as ร้านค้า
 participant MU as M06
 actor A as Admin
 participant AU as D05
 participant P as Simulator
 U->>UI: ขอคืนจากธุรกรรมเดิมพร้อมเหตุผลและหลักฐานเมื่อมี
 UI->>S: submit(payment, items, amount, reason)
 S->>DB: ตรวจเจ้าของ Payment completed, Settlement succeeded และคำขอที่ถูกต้อง
 alt ผลเงินยังไม่ทราบหรือไม่เข้าเงื่อนไข
   S-->>UI: ตรวจผลเดิมหรือแจ้งเหตุ ไม่เปิด refund
 else คำขอถูกต้อง
   alt requested_at ภายใน 10 นาทีจาก completed_at (รวมจุดครบ)
     S->>DB: request pending
     S-->>MU: งานรอพิจารณาของร้าน
     M->>MU: ตรวจเหตุผลและหลักฐาน ตัดสินพร้อมเหตุผล
     MU->>S: merchantDecision
     alt อนุมัติและผ่านเพดาน/สิทธิ์ใต้ lock
       S->>DB: request approved + approval + refund pending
     else ปฏิเสธโดยถูกต้อง
       S->>DB: request rejected
       opt ผู้ซื้อแจ้งข้อพิพาท
         U->>UI: แจ้ง merchant_rejection
         UI->>S: dispute(request)
         S->>DB: dispute open ของคำขอเดิม
       end
     else ไม่ผ่านการตรวจสิทธิ์/สถานะ/เพดาน
       S-->>MU: ไม่เปลี่ยนผล
     end
   else เกิน 10 นาที
     S->>DB: request pending_exception + late_refund_request dispute open
   end
   opt มีข้อพิพาท open
     A->>AU: ตรวจ Payment / Sale / หลักฐานของคู่กรณี
     AU->>S: reviewAndDecide(reason)
     S->>DB: ตรวจ scope ไม่มีส่วนได้เสีย และผลเดิม ภายใต้ lock
     alt อนุมัติและผ่าน SR-09
       S->>DB: dispute approved + approval + refund pending + audit
     else ปฏิเสธโดยถูกต้อง
       S->>DB: dispute rejected + reason + audit
     else ไม่ผ่านการตรวจสิทธิ์/สถานะ/เพดาน
       S-->>AU: ไม่เปลี่ยนผล
     end
     Note over S,DB: คงผล request/ร้านเดิม และคำตัดสิน Admin เป็นที่สุดของข้อพิพาทนั้น
   end
   opt มี refund pending ที่ได้รับอนุมัติและยังไม่เริ่ม attempt
     S->>DB: commit refund attempt pending
     S->>P: จำลองเรียกคืนเงินหลัง commit
     alt succeeded
       S->>DB: attempt + refund succeeded + credit Wallet เดิมและ ledger ครั้งเดียว
     else failed แน่ชัด
       S->>DB: attempt/refund failed คงยอดสำรอง
     else ไม่ทราบผล
       S->>DB: คง pending ตรวจ reference เดิม
     end
   end
   S-->>UI: แสดง request/dispute/approval/refund/attempt แยกกันตามจริง
 end
```
เงื่อนไข 10 นาทีเป็นการเปลี่ยนผู้พิจารณา ไม่ตัดสิทธิ์กรณีไม่ได้รับสินค้า. คำขอเดิมที่ยื่นทันเวลาพิจารณาต่อได้หลังหมดเวลา. ตรวจคำชี้แจง/หลักฐานทั้งสองฝ่ายตามที่มี ไม่บังคับมีภาพหรือคิว ไม่ใช้ financial completed เป็นหลักฐานส่งมอบ. SR-09 คงเงิน/จำนวนสินค้าคงเหลือรวมยอดสำรอง, หนึ่ง approval ที่ยังไม่สิ้นสุดต่อ Payment และ lock Sale ก่อน Payment เมื่อมีทั้งคู่. Retry หลัง failed แน่ชัดผ่านผู้มีสิทธิ์ ใช้ Approval/Refund เดิมและ Attempt ใหม่; terminate ได้ตาม SR-08 เมื่อไม่มี attempt pending/succeeded. ไม่สร้าง Ledger เมื่อปฏิเสธหรือยังไม่ได้คืนสำเร็จ.

## Sequence 7 — Admin ตรวจกรณีผิดปกติและคิวพิเศษ (FR-04-30, FR-07-23–26/32–34; SR-04/06/12/19)
```mermaid
sequenceDiagram
 actor A as Admin
 participant UI as D01
 participant S as Authorization / Operations service
 participant DB as Transaction / Queue / Audit
 A->>UI: เปิดงานที่ต้องพิจารณา
 UI->>S: ขอรายการผิดปกติแบบจำกัด
 S->>DB: ตรวจ permission/scope
 alt ได้รับสิทธิ์
   S-->>UI: แสดงรายการและข้อมูลขั้นต่ำ
 else ไม่ได้รับสิทธิ์
   S-->>UI: ไม่เปิดข้อมูล
 end
 A->>UI: กรอก reference + เหตุผล
 UI->>S: lookup(reference, reason)
 alt ไม่มีสิทธิ์หรือเหตุผล
   S->>DB: denied audit ตาม SR-19
   S-->>UI: ไม่แสดงข้อมูล
 else ได้รับสิทธิ์
   S->>DB: อ่านข้อมูลขั้นต่ำและบันทึก sensitive access
   S-->>UI: reference ประเภท ยอดรายการ สถานะ เวลา
 end
 opt แบบระบบ FR-04-30 (ต้นแบบยังมีเฉพาะการอ่าน)
   A->>UI: ขอจัดการคิวกรณีพิเศษพร้อมเหตุผล
   UI->>S: resolveSuspendedQueue
   S->>DB: lock ตรวจ resolve_suspended_queues ร้าน suspended และไม่มีผู้ปฏิบัติงานได้รับอนุญาต
   alt เข้าเงื่อนไขและคิวยังไม่สิ้นสุด
     S->>DB: cancelled + queue_status_history + audit ใน transaction เดียว
     Note over S,DB: แจ้งเจ้าของคิวตาม SR-17 ห้าม completed เท็จ
   else ไม่เข้าเงื่อนไข
     S-->>UI: ปฏิเสธ ไม่เปลี่ยนสถานะ
   end
 end
 Note over A,DB: ไม่แก้ยอดหรือกำหนดผลธุรกรรมเอง; คิวปกติร้านดูแล
```
ตัวกรองย้อนหลังและการยกเลิกคิวพิเศษในแผนภาพเป็นแบบระบบ ไม่อ้างว่า D01 มี action ครบแล้ว.

## Sequence 8 — ตรวจและระงับโปรโมชัน (FR-03-26–32 / FR-07-19–22; SR-11/19)
แบบระบบที่ต้นแบบยังจำลอง moderation ไม่ครบ; ใช้เฉพาะโปรโมชัน ไม่เปิดข่าว.
```mermaid
sequenceDiagram
 actor A as Admin
 participant AU as Administration
 participant S as Content service
 participant DB as promotions / content_moderation_events / audit_logs
 actor M as ร้านค้า
 participant MU as Merchant
 A->>AU: ตรวจโปรโมชันที่มีเหตุ
 AU->>S: suspend(reason)
 S->>DB: ตรวจ moderate_content และ published ล่าสุด
 alt ผ่านเงื่อนไข
   S->>DB: suspended + event + audit
   Note over S,DB: ซ่อนโปรโมชันและแจ้งผู้เกี่ยวข้อง
   M->>MU: แก้รายละเอียด
   MU->>S: saveRevision
   S->>DB: ตรวจสิทธิ์ร้าน คง suspended/rejected และเพิ่ม revision_no
   M->>MU: ส่งฉบับแก้ไข
   MU->>S: submitReview
   S->>DB: pending_review ล็อกการแก้
   A->>AU: ตรวจ revision ล่าสุดและเหตุผล
   AU->>S: decision
   alt ผ่านการตรวจล่าสุดและอนุมัติ
     S->>DB: published + event + audit
   else ผ่านการตรวจล่าสุดและปฏิเสธ
     S->>DB: rejected + reason + event + audit
   else สิทธิ์หรือ revision ไม่ตรง
     S-->>AU: ไม่เปลี่ยนสถานะ
   end
 else ไม่ผ่าน
   S-->>AU: ไม่เปลี่ยนสถานะ
 end
```
ทุก action ตรวจ permission/scope/status/revision ตาม SR-11; แสดงสมาชิกเฉพาะ published, ร้าน active, หมวด active และอยู่ในช่วงเวลา. ไม่มี auto discount หรือการเพิ่มเมนู.

## Sequence 9 — ข้อพิพาทกลุ่มและ Debt Waiver (FR-05-32–35, FR-07-30/31; SR-14/15)
แบบระบบ; G05/D05 มี consent/approve จำลอง แต่การถอนและเงื่อนไขยังไม่ครบ.
```mermaid
sequenceDiagram
 actor U as ผู้เกี่ยวข้อง
 participant UI as G05
 participant S as Expense dispute service
 participant DB as expense_disputes / expense_shares / group_expenses / audit_logs
 actor P as ผู้สำรองจ่าย
 actor D as ลูกหนี้
 actor A as Admin
 participant AU as D05
 U->>UI: แจ้งปัญหารายจ่าย
 UI->>S: openDispute
 S->>DB: ตรวจ confirmed/locked และผู้เกี่ยวข้อง
 alt ถูกต้อง
   S->>DB: dispute open
   Note over S,DB: หยุดเริ่ม repayment ใหม่ทั้ง expense ตรวจ pending เดิมตามจริง
   opt เสนอ waiver ของ share unpaid ใน locked expense
     Note over P,D: ผู้สำรองจ่ายหรือลูกหนี้เริ่มข้อเสนอได้ ไม่บังคับลำดับ
     P->>UI: ให้ consent จากบัญชีตน
     UI->>S: consent(payer)
     S->>DB: lock ตรวจ share/dispute/amount และบันทึก payer_consented_at + audit
     D->>UI: ให้ consent จากบัญชีตน
     UI->>S: consent(debtor)
     S->>DB: lock ตรวจชุดเดียวกันและบันทึก debtor_consented_at + audit
     opt ฝ่ายใดฝ่ายหนึ่งถอนก่อนอนุมัติ
       Note over P,D: ฝ่ายที่ให้ consent ถอนจากบัญชีตนเท่านั้น
       UI->>S: revokeConsent
       S->>DB: ยกเลิกชุด consent และบันทึก audit; คง unpaid
     end
     A->>AU: พิจารณาหลักฐานและ consent ล่าสุด
     AU->>S: decideWaiver
     S->>DB: lock expense/share ตรวจสิทธิ์ ไม่มีส่วนได้เสีย consent ทั้งสองและไม่มี pending/succeeded
     alt ครบเงื่อนไขและอนุมัติ
       S->>DB: share waived + waived_at + approver + audit
       Note over S,DB: ไม่แก้ allocated_amount ไม่สร้าง Wallet หรือ Ledger
     else ปฏิเสธโดยถูกต้อง
       S->>DB: ยกเลิกชุด consent คง unpaid + audit
     else เงื่อนไขไม่ครบ
       S-->>AU: ไม่อนุมัติ
     end
   end
   Note over U,DB: ผู้แจ้งยืนยันข้อยุติหรือ Admin ตัดสินตาม SR-14; ไม่ปิดอัตโนมัติจาก waiver
   Note over S,DB: ไม่มี dispute open ค้างจึงกลับมาชำระได้เมื่อผ่านเงื่อนไขล่าสุด
 else ไม่ถูกต้อง
   S-->>UI: ไม่เปิดข้อพิพาท
 end
```
ภาพแสดงการให้ consent ตามลำดับตัวอย่างเท่านั้น; ขอ/ให้/ถอนจากบัญชีจริงของแต่ละฝ่ายอย่างอิสระตาม SR-15. เปลี่ยนข้อพิพาทหรือข้อพิพาทสิ้นสุดให้ reset ชุด consent ตามกฎเดิม.

## Traceability / ข้อจำกัด
| กระบวนการ | กฎหลัก | จุดอ้างอิงในต้นแบบ |
|---|---|---|
| สมัครร้าน | SR-03–06 | A06 / D03 |
| เติมเงิน / ชำระเงิน | SR-07/10/16 | W02–W05 / M02–M03 |
| คิว | SR-12/17 | Q01–Q03 / M04 |
| แบ่งค่าใช้จ่าย | SR-13–15 | G03–G06 |
| คืนเงินและข้อพิพาท | SR-05/08/09 | W07/W09 / M06 / D05 |
| Admin / รายงานรวม | SR-04/18/19, FR-04-30 | D01 / E01 (บางส่วน) |
| โปรโมชัน | SR-11 | T01/T03 / M01, moderation ยังไม่ครบ |
| Waiver | SR-14/15 | G05/D05 (บางส่วน) |

Use Case เป็นภาพรวมระดับเป้าหมาย ไม่ได้แทน FR ทั้ง 226 ข้อที่ยังอยู่ในแบบระบบ. Sequence เป็นตัวอย่างกระบวนการหลักและความเสี่ยง 9 กระบวนการ ไม่อ้างว่าครอบคลุม BR/FR รายข้อหรือเป็นผลทดสอบ. Participant DB/Service/Simulator เป็น conceptual boundary. Mermaid source ใช้ GitHub preview; PlantUML ต้อง render แยก. ยังไม่ได้ตรวจภาพ render ด้วย engine หรือยืนยัน notation ตาม rubric อาจารย์. ไม่มีการแก้ UI หรือ schema.
