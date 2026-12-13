# V5.1.1 — Use Case & Sequence (ฉบับตรวจรับ)
แหล่ง: [Section 19](../requirements/00-overview.md), Functional Design 01–07, [Screen Inventory](V5_1_1_Screen_Inventory.md). ขอบเขตแบบวิเคราะห์ระบบ ไม่ใช่ API ที่พัฒนาแล้ว; เส้นทางจ่ายเงินจริงทั้งหมดเป็น Simulator. ผู้สมัครคือบัญชีก่อนมี Owner role; news staff และข่าวพักใช้งาน. ตรวจ UML และ rubric ก่อนใช้เป็นรูปเล่มฉบับส่ง.

## Use Case Diagram ภาพรวม (PlantUML source)
```plantuml
@startuml
left to right direction
actor "สมาชิกมหาวิทยาลัย" as Member
actor "บัญชีผู้สมัครร้านค้า" as Applicant
actor "เจ้าของร้าน" as Owner
actor "พนักงานร้าน" as Staff
actor "ผู้ดูแลที่ได้รับสิทธิ์" as Admin
actor "ผู้บริหาร" as Executive
actor "Payment Service Simulator" as Sim
rectangle "Siam University E-Wallet (V5.1.1)" {
  usecase "จัดการบัญชีและยืนยันสมาชิก" as Account
  usecase "ยื่นคำขอเปิดร้าน" as Apply
  usecase "พิจารณาคำขอร้าน" as Approve
  usecase "เติมเงิน" as Topup
  usecase "ชำระด้วย QR" as Pay
  usecase "ตรวจ QR ยอดและสิทธิ์" as Validate
  usecase "ตรวจผลรายการเดิม" as Verify
  usecase "ดูยอดและประวัติของตน" as History
  usecase "ขอคืนเงิน" as Refund
  usecase "พิจารณาคืนเงินตามสิทธิ์ร้าน" as ReviewRefund
  usecase "ค้นหาร้านและโปรโมชัน" as Discover
  usecase "รับและติดตามคิวของตน" as Queue
  usecase "จัดการคิวของร้าน" as Operate
  usecase "จัดการกลุ่มและรายจ่าย" as Group
  usecase "ชำระคืนส่วนแบ่ง" as Repay
  usecase "บันทึกการขาย / ออก QR" as POS
  usecase "จัดการข้อมูลและโปรโมชันร้าน" as Store
  usecase "พิจารณาข้อพิพาท" as Dispute
  usecase "ตรวจธุรกรรมผิดปกติ" as Exception
  usecase "บันทึกเหตุผลและ Audit" as Audit
  usecase "ช่วยคิวตามเงื่อนไข FR-04-30" as SpecialQueue
  usecase "จัดการบัญชี ร้าน และสิทธิ์" as Manage
  usecase "อ่านรายงานรวม" as Aggregate
}
Member -- Account
Member -- Topup
Member -- Pay
Member -- History
Member -- Refund
Member -- Discover
Member -- Queue
Member -- Group
Member -- Repay
Applicant -- Account
Applicant -- Apply
Admin -- Approve
Owner -- POS
Staff -- POS
Owner -- Operate
Staff -- Operate
Owner -- Store
Staff -- Store
Owner -- ReviewRefund
Staff -- ReviewRefund
Admin -- Dispute
Admin -- Exception
Admin -- SpecialQueue
Admin -- Manage
Executive -- Aggregate
Pay ..> Validate : <<include>>
Verify ..> Topup : <<extend>>\n[ผลยังไม่ทราบ]
Verify ..> Pay : <<extend>>\n[ผลยังไม่ทราบ]
Exception ..> Audit : <<include>>
SpecialQueue ..> Audit : <<include>>
Sim -- Topup
Sim -- Pay
Sim -- Repay
Sim -- ReviewRefund
@enduml
```
หมายเหตุ: diagram แสดง use case ระดับเป้าหมาย ไม่ตีความว่า Staff มีทุกสิทธิ์; ต้องตรวจ permission + scope + status ทุกครั้ง. การอนุมัติคำขอเป็นคนละ use case กับการยื่นคำขอ; ไม่ใช้ include ระหว่างผู้กระทำต่างคนโดยไม่มีเงื่อนไข. Actor Simulator แสดง boundary แบบออกแบบ ไม่ใช่บริการภายนอกจริงใน prototype.

## Sequence 1 — สมัครและอนุมัติร้าน (FR-01-09/10, SR-03/04/17/19)
```mermaid
sequenceDiagram
 actor U as ผู้สมัคร
 participant UI as A06 / D03
 participant S as บริการบัญชีและร้าน
 participant DB as ข้อมูลออกแบบ
 actor A as Admin
 U->>UI: ยื่นข้อมูลร้าน
 UI->>S: submitApplication
 S->>DB: ตรวจ eligibility และคำขอซ้ำ
 alt ผ่านเงื่อนไข
   S->>DB: บันทึก pending
   A->>UI: เปิดคำขอและพิจารณา
   UI->>S: decision + reason
   S->>DB: ตรวจสิทธิ์/ไม่มีส่วนได้เสีย/สถานะล่าสุด
   alt อนุมัติ
     S->>DB: สร้างร้าน + ให้ Owner ใน transaction เดียว
   else ปฏิเสธ
     S->>DB: บันทึก rejected พร้อมเหตุผล
   end
   S->>DB: notification + audit
   S-->>U: แจ้งผลเมื่อเปิดบัญชี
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
 participant DB as Transaction/Ledger
 participant P as Simulator
 U->>UI: เลือก QR และยอด ยืนยัน
 UI->>S: initiate(amount, key)
 S->>DB: ตรวจ eligibility ยอด และ pending เดิม
 S->>DB: บันทึกคำสั่ง pending + reference
 S-->>UI: QR จำลองและ reference
 U->>UI: ตรวจผลรายการเดิม
 UI->>S: verify(reference)
 S->>P: ตรวจผลเดิม
 alt สำเร็จ
   S->>DB: credit + ledger + succeeded ครั้งเดียว
   S-->>UI: สำเร็จและยอดใหม่
 else ล้มเหลวแน่ชัด
   S->>DB: failed โดยไม่เพิ่มยอด
   S-->>UI: เริ่มใหม่ได้ตามเงื่อนไข
 else ไม่ทราบผล
   S-->>UI: pending ไม่สร้างรายการซ้ำ
 end
```

## Sequence 3 — ร้านออก QR และสมาชิกชำระ (FR-02-13–24, FR-06-13, BR-02-15/16)
```mermaid
sequenceDiagram
 actor M as ร้านค้า
 participant POS as M02/M03
 actor U as สมาชิก
 participant UI as W03/W04/W05
 participant S as Payment service
 participant DB as Sale/Wallet/Ledger
 participant P as Simulator
 alt จากรายการขาย (Dynamic)
   M->>POS: เลือกสินค้า จำนวน ส่วนลด
   POS->>S: ยืนยันรายการและยอดสุทธิ
   S->>DB: บันทึก sale/revision และ QR ระบุยอด
 else ลูกค้ากรอกยอด (Static)
   M->>POS: แสดง QR ไม่ระบุยอด
 end
 U->>UI: เลือก QR จำลอง
 UI->>S: ตรวจ QR ร้าน ยอด และ revision
 S-->>UI: แสดงร้านและยอด (แก้ยอดได้เฉพาะ Static)
 U->>UI: ยืนยัน
 UI->>S: pay + idempotency
 S->>DB: ตรวจยอด/สิทธิ์/สถานะล่าสุดและ lock
 alt ตรวจสอบไม่ผ่าน
   S-->>UI: ปฏิเสธ ไม่หักยอด
 else ตรวจผ่าน
   S->>DB: debit + ledger + payment paid + settlement pending
   S->>P: จำลอง settlement ตามบัญชีที่ snapshot ไว้
   alt สำเร็จ
     S->>DB: completed
   else ล้มเหลวแน่ชัด
     S->>DB: reversal คืนยอดครั้งเดียวเมื่อสำเร็จ
   else ไม่ทราบผล
     S-->>UI: รอตรวจผลเดิม
   end
   S-->>UI: แสดงสถานะจริงของรายการ
 end
```

## Sequence 4 — รับคิวและบริการ (ระบบ 04; FR-04-27/30)
```mermaid
sequenceDiagram
 actor U as สมาชิก
 participant UI as Q02/Q03/M04
 participant S as Queue service
 participant DB as Queue/Ticket/History
 actor M as ร้านค้า
 U->>UI: ขอรับคิว
 UI->>S: requestTicket
 S->>DB: ตรวจร้านเปิดรับคิวและเงื่อนไขเดิม
 alt รับได้
   S->>DB: waiting + history
   S-->>UI: หมายเลขคิวของตน
   M->>UI: เรียกคิว / เริ่มบริการ / จบ
   UI->>S: transition ตามสิทธิ์ร้าน
   S->>DB: ตรวจสถานะเดิมและบันทึก history
   S-->>U: แสดงสถานะและแจ้งเตือนตามกฎ
 else ไม่ผ่าน
   S-->>UI: แสดงเหตุผล ไม่สร้างคิว
 end
```

## Sequence 5 — แบ่งค่าใช้จ่ายและชำระคืน (FR-05-09–30; SR-13–15)
```mermaid
sequenceDiagram
 actor P as ผู้สำรองจ่าย
 actor M as สมาชิกผู้มีส่วนแบ่ง
 participant UI as G03-G06
 participant S as Expense service
 participant DB as Expense/Share/Wallet
 participant Sim as Simulator
 P->>UI: บันทึกรายการและผู้ร่วมจ่าย
 UI->>S: คำนวณเท่ากันหรือตามรายการ
 S->>DB: ตรวจสมาชิกและผลรวม
 P->>UI: ยืนยันส่วนแบ่ง
 S->>DB: confirmed revision
 M->>UI: เลือกบัตรและยืนยันชำระคืน
 UI->>S: repay(share, revision)
 S->>DB: ตรวจ share unpaid / บัตร / ข้อพิพาท / lock
 alt ไม่ผ่าน
   S-->>UI: ปฏิเสธ
 else ผ่าน
   S->>DB: บันทึก attempt pending
   S->>Sim: จำลองตัดบัตร
   alt สำเร็จ
     S->>DB: credit ผู้สำรองจ่ายครั้งเดียว + share paid
   else failed
     S->>DB: share unpaid
   else ไม่ทราบผล
     S->>DB: คง pending
   end
   S-->>UI: แสดงสถานะ
 end
```

## Sequence 6 — คืนเงินและข้อพิพาท (FR-02-26–33; SR-08/09)
```mermaid
sequenceDiagram
 actor U as ผู้ซื้อ
 participant UI as W09/M06/D05
 participant S as Refund service
 participant DB as Request/Approval/Attempt
 actor M as ร้านค้า
 actor A as Admin
 U->>UI: ขอคืนเงินพร้อมเหตุผล
 UI->>S: submit(paymentRef, amount)
 S->>DB: ตรวจ completed ของตนและเพดาน
 alt คำขอปกติภายใน 10 นาที
   S->>DB: pending
   M->>UI: พิจารณาตามสิทธิ์
 else กรณีพิเศษ
   S->>DB: exception
   A->>UI: พิจารณาตามสิทธิ์
 end
 Note over UI,S: ร้านปฏิเสธแล้วผู้ซื้ออาจแจ้งข้อพิพาทตาม SR-08
 UI->>S: ส่งผลพิจารณา
 S->>DB: ตรวจยอดที่คืนได้ภายใต้ lock
 alt อนุมัติ
   S->>DB: บันทึก approval และจำลองผล refund
   Note over S,DB: เครดิต Wallet เมื่อ refund succeeded เท่านั้น; retry เมื่อ failed แน่ชัด
 else ปฏิเสธ
   S->>DB: เก็บผลและเหตุผล
 end
 S-->>UI: แสดงผลและแจ้งผู้เกี่ยวข้อง
```

## Sequence 7 — Admin ตรวจกรณีผิดปกติ (Section 19; FR-07-23–26/32–34; SR-04/19)
```mermaid
sequenceDiagram
 actor A as Admin
 participant UI as D01
 participant S as Authorization/Audit service
 participant DB as Transaction/Queue/Audit
 A->>UI: เปิดงานที่ต้องพิจารณา
 UI->>S: ขอรายการผิดปกติแบบจำกัด
 S->>DB: ตรวจ scope และคืนข้อมูลขั้นต่ำ
 S-->>UI: แสดงรายการและจำนวน
 A->>UI: กรอก reference + เหตุผล
 UI->>S: lookup(reference, reason)
 alt ไม่มีสิทธิ์หรือเหตุผล
   S-->>UI: ไม่แสดงข้อมูล
 else ได้รับสิทธิ์
   S->>DB: บันทึก sensitive access และอ่านรายการ
   S-->>UI: reference ประเภท ยอดรายการ สถานะ เวลา
 end
 Note over A,DB: ไม่แก้ยอดหรือผลธุรกรรม; คิวปกติร้านดูแล
 Note over S,DB: การช่วยคิวต้องร้าน suspended และไม่มีผู้ปฏิบัติงานที่ได้รับสิทธิ์; history จริงยังไม่พัฒนา
```

## Traceability / ข้อจำกัด
Sequence เหล่านี้เป็นแบบออกแบบจาก FR/BR/SR ไม่อ้างว่ามี DB, service หรือ lock จริงใน UI. ใช้ประกอบรายงานบทออกแบบและตรวจทานกับอาจารย์. ยังไม่ได้ render PlantUML ด้วย engine ในรอบนี้; Mermaid เป็น source สำหรับ GitHub preview. ต้องตรวจการแสดงผลและ UML notation ก่อนส่ง. ไม่อ้างครอบคลุม 233 FR/281 BR ครบทุกข้อ.
