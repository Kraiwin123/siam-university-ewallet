# Siam University E-Wallet | Final UX Handoff Readiness Report
26 พฤศจิกายน 2569 | Correction Phase 5 | Conditional Pass สำหรับส่งต่อ UX/UI ในระดับแบบ

## ขอบเขตและผลตรวจ
แหล่งหลัก: https://docs.google.com/document/d/1Z-irx8Y9m6eMHk7Guuxth5lG3RAvHHeCA1q_YN9_0aQ/edit?tab=t.0 (8 แท็บ; revision ณ การตรวจ readback: AHj4eMTBAVfUmTZAWRP7IFNpZp0Y8YXZ5jVaj5P3BhQA7e5lpRXmhxG8okGgF4X9-nO4B87pqEzZ7X2MTndMX_9Sgs5kK9inmZnPTqeVmg). ข้อกำหนดกลาง SR-01–21 และ Section 18 เป็นหลักสำหรับข้อชี้แจง P5-01–05. อนุมัติและบันทึกเฉพาะห้าประเด็นดังกล่าวแล้ว ไม่เริ่ม UX/UI, SQL, API, Backend หรือ Implementation.

ระบบ 01 V1.5; 02 V1.11; 03 V1.5; 04 V1.5; 05 V1.7; 06 V1.7; 07 V1.6. คง 233 FR, 281 BR, 21 SR, 49 Entities, 401 Attributes (312 NOT NULL, 89 Nullable), 92 FK, 9 ERD, 6 Roles, 40 Permissions, 5 derived attributes. FR/BR ไม่ซ้ำ; FK register และ Mermaid ตรงกัน 92 รายการ. Data Dictionary CSV 401 แถวตรง Google Docs canonical checksum b8448d84. ปรับ note 3 แถวเท่านั้น. SVG/DOT ทั้ง 9 คงเดิม byte-for-byte จาก Logical V2; ตรวจ node/edge counts และ PK/FK targets. ไม่อ้างว่าตรวจความอ่านง่ายทุกเส้นหรือทดสอบ runtime.

## ผลตรวจข้อแก้ไขที่อนุมัติ
| ID | ผลที่บันทึกและตรวจอ่านกลับ | สถานะระดับแบบ |
|---|---|---|
| P5-01 | SR-02/03/04; FR-01-05/09/16, BR-01-05: สิทธิ์พื้นฐานตาม eligibility แม้ไม่มี System Role; บริการสมาชิก/ร้าน/บริหารยังตรวจ Role, Permission และ scope | ผ่าน |
| P5-02 | SR-07, OI-07, FR-02-19/22, BR-02-23: เลือกบัญชีรับเงิน active ภายใต้ lock เมื่อ debit และสร้าง Settlement; ก่อนหัก pending ยังไม่ freeze; หลังสร้างห้ามเปลี่ยน bank_account_id | ผ่าน |
| P5-03 | RV-03, SR-05/08: ร้านคู่กรณีที่มีสิทธิ์พิจารณา Refund ปกติ; Admin ไม่มีส่วนได้เสียพิจารณา Dispute | ผ่าน |
| P5-04 | RV-02, 8.4, SR-13: active group ต้องมี active owner membership; closed เก็บ owner ในอดีต | ผ่าน |
| P5-05 | 8.2, SR-20, BR-02-09/10: active cards หลายใบ; active default ไม่เกินหนึ่ง; active token tuple ไม่ซ้ำ | ผ่าน |

## Findings ต้นฉบับ 163 รายการ: ข้อจำกัดที่ยังคงอยู่
ทะเบียนเดิมระบุ CF-01–21 ครอบคลุม 148 รายการด้านการออกแบบ และ CF-22 อีก 15 รายการด้าน Database/Backend. หลักฐาน Correction Phase 1–4 รองรับข้อยุติระดับ CF ทั้ง 21 ชุด; รอบนี้แก้และตรวจ P5-01–05 เพิ่มเติม (ไม่รวมใน 163). ไม่พบทะเบียนต้นฉบับที่มีข้อความและ mapping ครบทุก ID ในแหล่งที่เข้าถึงได้ จึงไม่สามารถระบุว่ารายการเดิม ID ใดปิดแล้วหรือยังเปิดครบทุกข้อ และไม่รับรองว่า 148/148 หรือ 163/163 ถูกปิดราย ID. สถานะ: รอตรวจเทียบทะเบียนต้นฉบับเมื่อเข้าถึงได้. ไม่สร้าง ID ขึ้นใหม่แทนทะเบียนเดิม. CF-22 ยังไม่ดำเนินการ. ขอบเขตนี้ไม่เท่ากับความพร้อม production หรือการผ่าน rubric.

## ระดับความพร้อม
ทีม UX/UI เริ่มออกแบบตามข้อกำหนดที่อนุมัติได้ด้วย mock data. งาน User Flow, Navigation, Screen Inventory, Wireframe, UI Design, states และ Interactive Prototype เป็นของผู้รับผิดชอบ UX/UI ไม่ได้จัดทำแทนในแพ็กเกจนี้. หากมีข้อสงสัยในกฎธุรกิจให้ยึด Section 14–18 และแจ้งผู้จัดทำก่อนเปลี่ยน requirement. งานฐานข้อมูลและ Backend แยกตามรายการต่อไปนี้. Chapter 1–2 และเกณฑ์ Google Classroom ยังต้องตรวจในงานรายงาน; ไม่ได้แก้ในรอบนี้.

### CF-22: Implementation backlog (รายการปฏิบัติที่สร้างจาก Section 12.3–12.4, 13.5; ไม่ใช่ mapping 15 ID ต้นฉบับ)
1. Synchronize physical schema 48→49 tables, 394→401 columns, 89→92 FK; ปรับ constraints/seed/tests ตาม V2 (ไม่ดำเนินการใน Phase 5).
2. PostgreSQL 15+ installation + 17 scripted test cases, catalog, integrity, rollback; ยังไม่รัน.
3. C01 concurrent wallet spend / ledger integrity.
4. C02 dual QR/order / payment idempotency.
5. C03 concurrent refund reservation.
6. C04 unknown/failed retry & termination / reference reconciliation.
7. C05 approved quantity/rounding / decimal and finite validation.
8. C06 repayment vs waiver / concurrency.
9. C07 consent revocation/wrong actor / transfer consent & membership guard.
10. C08 queue concurrency/suspension.
11. C09 last-admin and store scope / auth, role, permission, trusted service and DB grants.
12. C10 rollback/audit / immutable and safe snapshots.
13. C11 report fan-out / aggregate sources.
14. C12 revision and immutable snapshots / state transitions.
15. C13 executive privacy / data scope and notification access tests.

ทั้งหมด Pending Implementation/NOT RUN ไม่ใช่ UX scope; การยืนยันจำนวน 15 รายการเดิมต้องใช้ทะเบียนต้นฉบับ. ไม่เปลี่ยน baseline SQL หรืออ้างผล runtime.

## การใช้ไฟล์
เริ่มที่ 00_READ_ME_FIRST.md แล้วเปิด Google Docs ฉบับล่าสุด; ERD HTML/SVG และ CSV/HTML Data Dictionary ในชุดนี้เป็นสำเนา Logical V2 สำหรับ Phase 5. ไฟล์ SQL เดิม 48 Tables, 394 Columns, 89 FK ไม่รวมในแพ็กเกจ UX และไม่ได้แก้ไข. PostgreSQL 17 scripted tests และ C01–C13 ยังไม่มีผลรันที่ยืนยัน. ไฟล์ Review Bundle เดิมรักษาไว้เป็นประวัติ.
