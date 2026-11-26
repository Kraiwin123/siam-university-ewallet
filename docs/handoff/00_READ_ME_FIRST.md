# เอกสารส่งต่อทีม UX/UI | Siam University E-Wallet
สถานะ: Conditional Pass ระดับ Design | 26 พฤศจิกายน 2569

## เริ่มจากเอกสารหลัก
https://docs.google.com/document/d/1Z-irx8Y9m6eMHk7Guuxth5lG3RAvHHeCA1q_YN9_0aQ/edit?tab=t.0
อ่าน Scope, System Functional Design ของระบบที่ได้รับมอบหมาย, Shared Rules SR-01–21 และ Section 18 (P5-01–05). ยึดเอกสารนี้เป็นข้อกำหนดหลักหากข้อความเก่าไม่ตรงกัน.

## ไฟล์ในชุด
- Final_UX_Handoff_Readiness_Report.md: ผลตรวจและเงื่อนไขค้าง
- Siam_EWallet_Logical_ERD_V2.html: เปิด ERD ทั้ง 9 แผนภาพในเบราว์เซอร์; SVG/DOT ใน ERD/ ใช้ซูมดูหรือแก้แบบจำลองภายหลังเมื่อได้รับอนุมัติ
- Siam_EWallet_Data_Dictionary_V2.html และ .csv: 49 Entities / 401 Attributes; ปรับคำอธิบาย 3 แถวตาม Phase 5
- Relationship_Register_V2.csv: 92 FK
- VALIDATION.txt และ PHASE5_VALIDATION.txt: หลักฐานตรวจโครงสร้าง (ไม่ใช่ runtime)

## ทีม UX รับผิดชอบ
ออกแบบ User Flow, Navigation, Screen Inventory, Wireframe, UI และ Prototype ตาม FR/BR, สิทธิ์และ Lifecycle ของระบบที่ได้รับมอบหมาย โดยใช้ข้อมูลจำลอง. การแสดง Pending/Failed/Success/Empty/Permission denied ต้องสอดคล้องกับข้อกำหนด; ไม่เปลี่ยนกฎเงิน สิทธิ์ หรือ workflow เอง. แพ็กเกจนี้ไม่มีหน้าจอหรือ UX ที่ออกแบบแทนทีม.

## งานที่ไม่อยู่ในขอบเขต UX
Database/Backend: CF-22, SQL schema, constraints, seed, tests, API, auth, transaction/concurrency/idempotency/reconciliation. SQL เดิม 48 ตารางยังไม่ตรง Logical V2; ไม่ใช้เป็นฐานยืนยันความพร้อม. ทีมรายงานตรวจ rubric และปรับบทที่ 1–2 ตามที่ได้รับมอบหมาย. ยังไม่ยืนยันการปิด Findings ต้นฉบับครบ 163 ID; ดูรายงาน.
