# Project Planning | Siam University E-Wallet

อัปเดตฐานสถานะ: 13 ธันวาคม 2569 · แผนงานกลางสำหรับสมาชิกกลุ่ม

เริ่มจาก [README](README.md), [คู่มือรับงาน UX/UI](docs/handoff/UX_START_HERE.md) และ [Interactive UI V5.1.1](https://siam-ewallet-ui.kraiwin2000.workers.dev/) แล้วเลือกเฉพาะงานที่ได้รับมอบหมาย ไม่ต้องอ่านทุกไฟล์ก่อนเริ่ม

## วิธีใช้แผนงาน

- [x] = มีผลงานและหลักฐานรองรับในขอบเขตที่ระบุ; [ ] = ยังไม่ปิดงาน
- สถานะของงานเปิด: Ready (เริ่มได้เมื่อได้รับมอบหมาย), In progress, In review, Blocked, On hold (ยังไม่อนุมัติขอบเขต), Done (ผู้ตรวจรับยืนยันแล้ว)
- หัวหน้าทีมกำหนดผู้รับผิดชอบ ผู้ตรวจรับ และกำหนดส่งตามเกณฑ์อาจารย์ก่อนเริ่มงานที่เกี่ยวข้อง งานที่ระบุว่ารอมอบหมายหรือรอยืนยันยังไม่ถือว่าได้รับอนุมัติ
- อัปเดตสถานะและลิงก์หลักฐานในตารางมอบหมายงานนี้ ไม่สร้าง Checklist ซ้ำใน README หรือ Overview
- งาน Demo, Logical Design และระบบจริงมีเกณฑ์ตรวจรับคนละระดับ

## 1. งานที่ดำเนินการแล้ว (baseline)

- [x] A01 — Scope, Functional Design 7 ระบบ: 233 FR, 281 BR, 21 SR และ P5-01–05 ตามข้อกำหนดอนุมัติ ([Requirements](docs/requirements/00-overview.md))
- [x] A02 — Integrated Logical Design V2: 49 Entities, 401 Attributes, 92 FK, ERD 9 แผนภาพ ([ERD](docs/erd/), [Data Dictionary](docs/data-dictionary/))
- [x] A03 — Correction Phase 5 และผลตรวจแบบ Conditional Pass สำหรับส่งต่อ UX/UI ([Verification](docs/verification/Final_UX_Handoff_Readiness_Report.md)); ไม่รับรองว่าปิด Findings ต้นฉบับทั้ง 163 รายการ
- [x] A04 — นำเอกสารและไฟล์อ้างอิงเข้า GitHub ([Source of Truth](docs/SOURCE_OF_TRUTH.md))
- [x] A05 — Clickable Prototype V2 และ Overview Website สำหรับสาธิต/ส่งต่อ ([Prototype](prototype/README.md), [Overview](overview/README.md))
- [x] A06 — Deploy เว็บทั้งสองผ่าน Cloudflare Pages; หัวหน้าทีมรายงานว่าทดสอบเปิด Overview และ Prototype ผ่าน Incognito สำเร็จ ([Overview](https://siam-ewallet.pages.dev/), [Demo](https://siam-ewallet.pages.dev/siam-wallet-v2-preview.html)); ไม่ใช่ผลทดสอบทุก scenario
- [x] A07 — มีรายงานบทที่ 1–2 ฉบับเดิมสำหรับใช้ต่อ ([บทที่ 1](docs/reports/01-introduction.md), [บทที่ 2](docs/reports/02-current-system-analysis.md)); ยังต้องตรวจเกณฑ์ล่าสุด

- [x] A08 — V5.1.1: PR #7 merged c9b1aaf, CI ผ่าน, หัวหน้าทีมยืนยัน deploy Workers; ZIP เทียบ CI assets ตรงกัน ([หลักฐาน](docs/verification/V5_1_1_Academic_Consistency.md)); ไม่รับรอง physical iOS หรือ rubric

## 2. งานเปิดและลำดับการทำงาน

### Team handoff / academic scope

- [ ] H01 — จัดระเบียบ README, Planning, AGENTS และคู่มือทั้งสอง ตรวจลิงก์และความครบถ้วนก่อนส่งต่อ
- [ ] H02 — ตรวจ rubric / งานที่ต้องส่ง / กำหนดส่งจากอาจารย์ แล้วแบ่งงานจริงและระบุผู้ตรวจรับ
- [ ] H03 — ทบทวน ERD ทั้ง 9 แผนภาพ (ความอ่านง่าย, PK/FK, cardinality, ความตรงกับ Data Dictionary และกฎล่าสุด); รายงานข้อสังเกตก่อนขออนุมัติแก้
- [ ] H04 — ตรวจเนื้อหาที่เผยแพร่บน Pages ว่าเป็นข้อมูลที่อนุญาตให้เปิดสาธารณะ ไม่มีข้อมูลจริงหรือข้อมูลลับ และตรวจลิงก์ที่สมาชิกต้องใช้
- [ ] H05 — ตรวจเทียบ Findings ต้นฉบับครบราย ID เมื่อเข้าถึงทะเบียนเดิมได้; ไม่สร้าง ID ทดแทนหรืออ้างปิดครบ

### UX/UI design (ตามขอบเขตวิชาที่หัวหน้าทีมยืนยัน)

- [ ] UX01 — User Flow และ Navigation ตามบทบาทและกระบวนการข้ามระบบ
- [ ] UX02 — Screen Inventory และ Wireframe อ้างอิง FR/BR, Shared Rules, ERD ตามงานที่รับผิดชอบ
- [ ] UX03 — UI Design และสถานะ Pending/Failed/Success/Empty/Permission denied ที่เกี่ยวข้อง
- [ ] UX04 — Final Interactive Prototype พร้อม scenario และผลตรวจเทียบข้อกำหนด; Demo V2 เป็นตัวอย่าง ไม่ใช่ Final UX/UI

### Academic deliverables

- [ ] R01 — ตรวจและปรับรายงานตาม rubric และแบบล่าสุด; ยืนยันบท/แผนภาพที่อาจารย์ต้องการ
- [ ] R02 — จัดทำสไลด์ บทพูด และลำดับสาธิตตามเกณฑ์ โดยใช้ข้อมูลจำลอง
- [ ] QA01 — ตรวจความสอดคล้องของรายงาน แผนภาพ UI และ Demo; ทดสอบลิงก์/สถานการณ์ที่จะนำเสนอ
- [ ] SUB01 — ผู้ตรวจรับยืนยันความครบถ้วนตาม rubric และส่งงานตามกำหนด

### Database / Backend implementation — On hold

ยังไม่ถือเป็นงานบังคับของวิชา จนกว่าหัวหน้าทีมตรวจ rubric และอนุมัติขอบเขตแยกต่างหาก

- [ ] DB01 — ปรับ Physical SQL เดิม 48 ตาราง/394 คอลัมน์/89 FK ให้ตรง Logical V2 49/401/92 พร้อม constraints, seed และ tests
- [ ] DB02 — ติดตั้ง PostgreSQL 15+ และรัน scripted tests 17 กรณี รวม catalog, integrity, rollback
- [ ] BE01 — API, auth, service, transaction และ Backend ตามขอบเขตที่อนุมัติ
- [ ] BE02 — ทดสอบ Integration และ CF-22 (รวม C01–C13: concurrency, idempotency, reconciliation, access scope และอื่น ๆ)

รายละเอียด CF-22 และข้อจำกัด: [Final Verification Report](docs/verification/Final_UX_Handoff_Readiness_Report.md) — ยัง NOT RUN ไม่ใช่ผลทดสอบระบบจริง

## 3. ทะเบียนมอบหมายงาน

ตารางนี้เป็นจุดเดียวสำหรับอัปเดตผู้รับผิดชอบ สถานะ กำหนดส่ง และหลักฐานของงานเปิด หัวหน้าทีมสามารถแยกงานตามระบบ 01–07 ได้โดยใช้ ID ต่อท้าย (เช่น UX02-04 สำหรับระบบคิว) โดยไม่เปลี่ยนข้อกำหนดระบบ

| ID | งาน / สิ่งที่ต้องส่ง | ต้องทำก่อน / แหล่งอ้างอิง | ผู้รับผิดชอบ | ผู้ตรวจรับ | กำหนดส่ง | สถานะ / หลักฐาน |
| --- | --- | --- | --- | --- | --- | --- |
| H01 | คู่มือทีมและแผนงานพร้อมลิงก์ | A04–A06 | หัวหน้าทีม | หัวหน้าทีม | รอกำหนด | In review — [README](README.md) เป็นสารบัญเอกสารล่าสุดและ [คู่มือ UX](docs/handoff/UX_START_HERE.md) เป็นอ้างอิงเสริม; รอหัวหน้าทีมตรวจรับ |
| H02 | rubric, รายชื่อผู้รับผิดชอบ, กำหนดส่ง | H01 | หัวหน้าทีม | หัวหน้าทีม | รอกำหนด | Ready |
| H03 | ผลตรวจ ERD และรายการข้อสังเกต | [ERD](docs/erd/), [Dictionary](docs/data-dictionary/) | รอมอบหมาย | รอมอบหมาย | รอกำหนด | In review — [ตรวจโครงสร้าง ERD](docs/verification/V5_1_1_Academic_Consistency.md); ตรวจ 9 DOT, 224 edge occurrences, PK/FK type/nullable/cardinality และ 54 attributes ตาม UI Freeze แล้ว; ไม่มี schema delta; ยังไม่ตรวจภาพ render/SQL runtime |
| H04 | ผลตรวจข้อมูลเผยแพร่และลิงก์ | A06, Overview | รอมอบหมาย | หัวหน้าทีม | รอกำหนด | In review — Overview source ปรับ; public build/link review และ deploy ยังต้องตรวจรับ |
| H05 | ทะเบียน findings พร้อม mapping / หลักฐาน | [Verification](docs/verification/Final_UX_Handoff_Readiness_Report.md), ทะเบียนเดิม | รอมอบหมาย | หัวหน้าทีม | รอกำหนด | Blocked: ต้องมีทะเบียนต้นฉบับ |
| UX01 | User Flow / Navigation | H02; [UX Handoff](docs/handoff/00_READ_ME_FIRST.md) | รอมอบหมาย | รอมอบหมาย | รอกำหนด | In review — [Flow](docs/handoff/V5_1_1_Screen_Inventory.md) |
| UX02 | Screen Inventory / Wireframe | UX01; Requirements/ERD | รอมอบหมาย | รอมอบหมาย | รอกำหนด | In review — [Inventory 34](docs/handoff/V5_1_1_Screen_Inventory.md); wireframe ตาม rubric ยังต้องตรวจ |
| UX03 | UI และ states | UX02 | รอมอบหมาย | รอมอบหมาย | รอกำหนด | In review — Design ผ่านแล้วโดยหัวหน้าทีม; [layout QA](docs/verification/V5_1_Layout_QA.md); ตรวจอุปกรณ์จริง |
| UX04 | Final Interactive Prototype / ผลตรวจ FR/BR | UX03 | รอมอบหมาย | รอมอบหมาย | รอกำหนด | In review — PR #7 merged, deploy ZIP verified; [หลักฐาน](docs/verification/V5_1_1_Academic_Consistency.md); [แบบตรวจรับ UX](docs/handoff/V5_1_1_UX_Review_Worksheet.md); [RTM 233 FR](docs/verification/V5_1_1_FR_Traceability_Review.md) ตรวจ source แล้ว; BR/SR/runtime และ rubric ยังไม่ปิด |
| R01 | รายงานฉบับส่งตาม rubric | H02; [Reports](docs/reports/) | รอมอบหมาย | รอมอบหมาย | รอกำหนด | In review — บท 1–2 ปรับต้นฉบับ Google Docs และ snapshot ตรงกัน; [บท 3](docs/reports/03-system-design-v5.1.1-draft.md), [บท 4](docs/reports/04-prototype-validation-v5.1.1-draft.md) ร่างปรับ V5.1.1 ล่าสุด; รอ rubric |
| R02 | สไลด์ บทพูด และ demo flow | H02, R01; [Presentation](docs/presentation/) | รอมอบหมาย | รอมอบหมาย | รอกำหนด | In review — [ร่างสไลด์/บทสาธิต](docs/presentation/V5_1_1_Demo_and_Slide_Draft.md); ยังไม่ได้ทำ deck/ซ้อมจริง |
| QA01 | ผลตรวจและรายการแก้ไข | H03–H04, R01–R02, UX ที่อยู่ในขอบเขต | รอมอบหมาย | หัวหน้าทีม | รอกำหนด | In review — [ความสอดคล้อง V5.1.1](docs/verification/V5_1_1_Academic_Consistency.md); ตรวจข้อกำหนด/แผนภาพ/รายงาน/README ตาม UI Freeze แล้ว; final acceptance และ device จริงยังไม่รับรอง |
| SUB01 | หลักฐานตรวจรับและส่งงาน | QA01, rubric | รอมอบหมาย | หัวหน้าทีม | รอกำหนด | Ready เมื่อผ่านงานก่อนหน้า |
| DB01 | SQL V2, constraints, seed, tests | อนุมัติ scope; H03 | รอยืนยัน | รอยืนยัน | รอกำหนด | On hold |
| DB02 | ผลทดสอบ PostgreSQL | DB01 | รอยืนยัน | รอยืนยัน | รอกำหนด | On hold |
| BE01 | API / Backend ตาม scope | อนุมัติ scope; DB design ที่ยืนยันแล้ว | รอยืนยัน | รอยืนยัน | รอกำหนด | On hold |
| BE02 | ผล Integration / CF-22 | DB02, BE01 | รอยืนยัน | รอยืนยัน | รอกำหนด | On hold |

## 4. วิธีทำงานและเกณฑ์ตรวจรับ

1. อ่าน README และแผนงานนี้ รับงานด้วย ID และยืนยันขอบเขต ผู้ตรวจรับ กำหนดส่ง และสิ่งที่ต้องส่งก่อนลงมือ
2. อ่านข้อกำหนดล่าสุดเฉพาะระบบที่เกี่ยวข้อง รวม Shared Rules SR-01–21 และ P5-01–05 (Overview sections 14–19) ตาม [Source of Truth](docs/SOURCE_OF_TRUTH.md); ใช้ ERD/Dictionary เมื่อเกี่ยวกับข้อมูล
3. ทำงานในไฟล์หรือ branch ที่ตกลงกับหัวหน้าทีม งาน GitHub ใช้ branch/PR ที่เกี่ยวข้อง ไม่เขียนทับงานคนอื่นหรือแก้ข้อกำหนดที่อนุมัติแล้วเอง
4. ส่งงานพร้อม ID, ลิงก์ไฟล์หรือ PR, สิ่งที่เปลี่ยน, FR/BR ที่เกี่ยวข้อง (ถ้ามี), หลักฐานทดสอบ/ผลตรวจ และข้อจำกัดที่ยังค้าง ระบุสิ่งที่ไม่ได้ทดสอบด้วย
5. ผู้รับผิดชอบเปลี่ยนเป็น In review; ผู้ตรวจรับตรวจผลงานตามสิ่งที่ต้องส่งและเกณฑ์อาจารย์ ยืนยัน Done และติ๊ก Checklist พร้อมหลักฐาน หรือคืนให้แก้ หากติดปัญหาให้ระบุ Blocked และสิ่งที่ต้องการจากหัวหน้าทีม

ใช้ AI ได้ตาม [AGENTS.md](AGENTS.md) แต่ผู้รับผิดชอบงานยังต้องตรวจผลงานเอง ห้ามให้ AI สร้างข้อกำหนด เปลี่ยน scope หรือปิดงานแทนผู้ตรวจรับ

## 5. ขอบเขตและความเสี่ยงที่ต้องทราบ

- Google Docs เป็นข้อกำหนดหลัก; GitHub เป็น snapshot ไม่ซิงก์อัตโนมัติ ส่วน archive เป็นประวัติ
- Prototype V5.1.1 ใช้ข้อมูลจำลอง (34 หน้าจอหลัก; V2 เป็น archive) และไม่ได้ครอบคลุมทุกกรณี (เช่น Debt Waiver); ไม่มีเงินจริง, backend, database หรือ production auth
- Logical Design Conditional Pass ไม่เท่ากับ physical SQL หรือ runtime ที่ผ่านแล้ว และยังไม่ยืนยัน findings ครบราย ID
- Production URL เปิดสาธารณะโดยไม่ต้อง Login ตามผลทดสอบของหัวหน้าทีม แต่ Repository ยังเป็น Private; ต้องทบทวนสิ่งที่อยู่ใน static build ก่อนเผยแพร่ซ้ำ
- ไม่กำหนดวันส่ง รายชื่อสมาชิก หรือขอบเขต implementation เพิ่มเองจนกว่าจะมีข้อมูลและการอนุมัติจริง
