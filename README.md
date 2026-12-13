# Siam University E-Wallet

โครงงานรายวิชา System and Database Analysis and Design: แอปต้นแบบสำหรับบริการในมหาวิทยาลัยสยาม ครอบคลุม Wallet, ร้านค้าและโปรโมชัน, คิว, ค่าใช้จ่ายกลุ่ม และเครื่องมือร้านค้า/ผู้ดูแลระบบ ใช้บัญชีและธุรกรรมจำลองเพื่อการศึกษาเท่านั้น

## สมาชิกที่รับงาน UX/UI เริ่มที่นี่

**[เปิดคู่มือรับงาน UX/UI V5.1.1](docs/handoff/UX_START_HERE.md)** — รวมลิงก์แอป 34 หน้าจอ, User Flow, ข้อกำหนด, ภาพล่าสุด, แบบบันทึกผลตรวจ และวิธีส่งงานกลับ ไม่ต้องออกแบบใหม่จากศูนย์

Repository เป็น private; สมาชิกต้องมีสิทธิ์ GitHub ก่อนเปิดลิงก์ ส่วนสิทธิ์ Google Docs/Drive แยกกัน

## เริ่มต้นที่นี่ (ประมาณ 5–10 นาที)

| เปิด | ใช้ทำอะไร |
| --- | --- |
| [Project Overview Website](https://siam-ewallet.pages.dev/) | อ่านภาพรวม 7 ระบบ บทบาท ขั้นตอนใช้งาน ฐานข้อมูล และคลังเอกสาร |
| [Interactive UI Prototype (ล่าสุด)](https://siam-ewallet-ui.kraiwin2000.workers.dev) | ทดลอง V5.1.1 ภาษาไทย 34 หน้าจอหลักด้วยข้อมูลจำลอง (หัวหน้าทีมยืนยัน deploy แล้ว; ZIP ที่ส่งเทียบตรง CI assets) ครอบคลุม 7 ระบบ; [คู่มือและบัญชีทดลอง](ui-showcase/README.md) |
| [App Prototype V2 (เดิม)](https://siam-ewallet.pages.dev/siam-wallet-v2-preview.html) | ทดลองกระบวนการด้วยบัญชีจำลอง กดป้าย Demo เพื่อสลับบัญชีหรือ Reset Demo |
| [PLANNING.md](PLANNING.md) | ดู Checklist, งานถัดไป, ผู้รับผิดชอบ, กำหนดส่ง และเกณฑ์ตรวจรับ |
| [AGENTS.md](AGENTS.md) | คำสั่งและข้อจำกัดสำหรับ AI Agent ที่ช่วยทำงานใน Repository |

เว็บไซต์ Overview และ Prototype V2 เปิดผ่าน Cloudflare Pages; Interactive UI Prototype ล่าสุดเปิดผ่าน Cloudflare Workers ตามผลทดลองใช้งานที่หัวหน้าทีมรายงาน ส่วน GitHub และ Google Docs/Drive ใช้สิทธิ์เข้าถึงแยกกัน

1. อ่าน Overview และทดลอง Interactive UI Prototype ล่าสุดเพื่อเข้าใจระบบในระดับภาพรวม
2. เปิด Planning ตรวจงานที่ได้รับมอบหมาย ยืนยันสิ่งที่ต้องส่ง ผู้ตรวจรับ และกำหนดส่ง
3. อ่านเฉพาะ Functional Design ของระบบที่เกี่ยวข้อง พร้อม Shared Rules SR-01–21 และ P5-01–05 ใน [Overview ข้อกำหนด Sections 14–19](docs/requirements/00-overview.md) และระบบที่เชื่อมโยงกับงาน
4. ใช้สารบัญด้านล่างเพื่อหา ERD, Dictionary, รายงาน หรือ Source Code ตามหน้าที่
5. ทำงานและส่งหลักฐานตาม [วิธีทำงานและตรวจรับ](PLANNING.md#4-วิธีทำงานและเกณฑ์ตรวจรับ) หากข้อกำหนดไม่ชัดเจนให้สอบถามหัวหน้าทีมก่อนเปลี่ยนแบบ

## ทดลอง Interactive UI Prototype ล่าสุด

- [เปิดเว็บต้นแบบ](https://siam-ewallet-ui.kraiwin2000.workers.dev) (Cloudflare Workers)
- [Source Code และวิธีรัน](ui-showcase/README.md): Node.js 24 LTS, `npm ci`, `npm run dev`; `npm run build` สำหรับสร้าง `dist/`
- บัญชีจำลอง: `a@siam.demo` (สมาชิก), `owner@siam.demo` (เจ้าของร้าน), `admin@siam.demo` (ผู้ดูแลระบบ) และบัญชีอื่นตามคู่มือ ใช้รหัสผ่านจำลอง `Demo1234` เท่านั้น
- [ZIP ต้นฉบับพร้อมไฟล์ build](archive/siam-ewallet-ui-showcase.zip) เก็บเป็นไฟล์ส่งมอบสำรอง ไม่ใช่ Source Code หลักสำหรับแก้ไข
- ข้อมูลจำลองอยู่ในเบราว์เซอร์ของผู้ทดลอง ไม่ซิงก์ข้ามอุปกรณ์

## สถานะโครงการ

| ส่วน | สถานะ |
| --- | --- |
| Scope / Functional Design ทั้ง 7 ระบบ | ออกแบบแล้ว ตามข้อกำหนดอนุมัติล่าสุด |
| Logical Database Design V2 | จัดทำแล้ว: 49 Entities, 401 Attributes, 92 FK, ERD 9 แผนภาพ |
| UX Handoff | Conditional Pass ระดับ Design; เริ่มงาน UX/UI ได้ตามขอบเขตที่มอบหมาย |
| Overview / Clickable Demo V2 | Deploy แล้ว; ทดสอบเปิดทั้งสองหน้าโดยหัวหน้าทีม |
| Interactive UI Prototype (ล่าสุด) | V5.1.1 / PR #7 merged c9b1aaf; 34 หน้าจอ; CI ผ่านและหัวหน้าทีมยืนยัน deploy; ยังไม่ยืนยันอุปกรณ์ iPhone จริงหรือ rubric ทั้งหมด |
| รายงานและนำเสนอ | บทที่ 1–2 ปรับ scope แล้ว; ร่างบทที่ 3–4, Use Case/Sequence และบทสาธิตอยู่ระหว่างตรวจรับตาม rubric |
| Physical SQL / Backend / Runtime | ยังไม่ผ่านการทดสอบ; รออนุมัติขอบเขตแยก |

ดูสถานะรายงานและงานถัดไปที่ [Planning](PLANNING.md) และผลตรวจ/ข้อจำกัดที่ [Final UX Handoff Readiness Report](docs/verification/Final_UX_Handoff_Readiness_Report.md) — ไม่รับรองว่าปิด Findings ต้นฉบับครบ 163 รายการ และยังไม่ได้ยืนยันว่าครอบคลุม rubric ของอาจารย์

## สารบัญระบบ (Requirements และ ERD)

อ่านกฎกลางก่อน แล้วเลือกเฉพาะระบบที่ได้รับมอบหมาย เอกสาร Functional Design ใน GitHub เป็น snapshot ของ Google Docs

| ระบบ | Functional Design | ERD |
| --- | --- | --- |
| 00 Overview / Shared Rules | [Overview](docs/requirements/00-overview.md) | [Integrated ERD](docs/erd/00_Integrated.svg) |
| 01 User & Access Management | [ข้อกำหนด](docs/requirements/01-user-access-management.md) | [ERD](docs/erd/01_User_Access_Management.svg) |
| 02 E-Wallet & Payment | [ข้อกำหนด](docs/requirements/02-ewallet-payment.md) | [ERD](docs/erd/02_E_Wallet_Payment.svg) |
| 03 ร้านค้าและโปรโมชัน (Siam Today; ข่าวพักใช้งาน) | [ข้อกำหนด](docs/requirements/03-siam-today.md) | [ERD](docs/erd/03_Siam_Today.svg) |
| 04 Queue Management | [ข้อกำหนด](docs/requirements/04-queue-management.md) | [ERD](docs/erd/04_Queue_Management.svg) |
| 05 Group Expense Management | [ข้อกำหนด](docs/requirements/05-group-expense-management.md) | [ERD](docs/erd/05_Group_Expense_Management.svg) |
| 06 Merchant Dashboard | [ข้อกำหนด](docs/requirements/06-merchant-dashboard.md) | [ERD](docs/erd/06_Merchant_Dashboard.svg) |
| 07 Administration | [ข้อกำหนด](docs/requirements/07-administration.md) | [ERD](docs/erd/07_Administration.svg) |
| 08 Shared Service (notifications) | [กฎและแบบรวม](docs/requirements/00-overview.md) | [ERD](docs/erd/08_Shared_Service.svg) |

## เอกสารตรวจรับ V5.1.1

- [Screen Inventory และ User Flow 34 หน้าจอ](docs/handoff/V5_1_1_Screen_Inventory.md)
- [Use Case / Sequence ฉบับตรวจรับ](docs/handoff/V5_1_1_Use_Case_and_Sequence.md)
- [หลักฐานตรวจ Build และ ERD](docs/verification/V5_1_1_Academic_Consistency.md)
- [ร่างบทที่ 3](docs/reports/03-system-design-v5.1.1-draft.md) · [ร่างบทที่ 4](docs/reports/04-prototype-validation-v5.1.1-draft.md) · [ร่างสไลด์และบทสาธิต](docs/presentation/V5_1_1_Demo_and_Slide_Draft.md)

ข่าวและสิทธิ์ทีมข่าวพักจาก active scope ตาม Section 19; Logical V2 ยังเก็บ legacy schema. Overview ที่เผยแพร่เดิมอาจยังมีภาพ V2; ใช้ Workers เป็น UI ล่าสุด.

## สารบัญ Repository

| ตำแหน่ง | เนื้อหา / ใช้เมื่อ |
| --- | --- |
| [PLANNING.md](PLANNING.md) | งานเปิด การมอบหมาย และสถานะตรวจรับ |
| [AGENTS.md](AGENTS.md) | กฎสำหรับ AI Agent |
| [docs/requirements/](docs/requirements/) | ข้อกำหนด 7 ระบบและ Overview |
| [docs/erd/](docs/erd/) | แผนภาพ SVG 9 ภาพ และ [รวม ERD HTML](docs/erd/Siam_EWallet_Logical_ERD_V2.html) |
| [docs/erd/source/](docs/erd/source/) | ต้นฉบับ DOT 9 ไฟล์สำหรับแก้แบบเมื่อได้รับอนุมัติ |
| [docs/data-dictionary/](docs/data-dictionary/) | [Data Dictionary HTML](docs/data-dictionary/Siam_EWallet_Data_Dictionary_V2.html), [CSV](docs/data-dictionary/Siam_EWallet_Data_Dictionary_V2.csv), [Relationship Register](docs/data-dictionary/Relationship_Register_V2.csv) |
| [docs/handoff/](docs/handoff/) | [คู่มือ UX Handoff](docs/handoff/00_READ_ME_FIRST.md) และขอบเขตงานส่งต่อ |
| [docs/verification/](docs/verification/) | [Final Verification Report](docs/verification/Final_UX_Handoff_Readiness_Report.md) และหลักฐานตรวจโครงสร้าง |
| [docs/reports/](docs/reports/) | [บทที่ 1 บทนำ](docs/reports/01-introduction.md), [บทที่ 2 วิเคราะห์ระบบงานปัจจุบัน](docs/reports/02-current-system-analysis.md) |
| [docs/presentation/](docs/presentation/) | [Note](docs/presentation/Note.md) และ [ภาพประกอบ/บทพูดเดิม](docs/presentation/script/) |
| [ui-showcase/](ui-showcase/) | Source Code Interactive UI Prototype ล่าสุด (React/TypeScript/Vite), ฟอนต์พร้อม license, tests และ [คู่มือ](ui-showcase/README.md) |
| [prototype/](prototype/) | Source Code เดโม V2 เดิมและ [คู่มือทดลอง/รันในเครื่อง](prototype/README.md) |
| [overview/](overview/) | Source Code เว็บไซต์และ [คู่มือ Build/Preview](overview/README.md) |
| [archive/](archive/) | ZIP และเอกสารย้อนหลัง ไม่ใช้เป็นข้อกำหนดล่าสุด |
| [docs/SOURCE_OF_TRUTH.md](docs/SOURCE_OF_TRUTH.md) | แหล่งหลัก เวอร์ชันเอกสาร และข้อจำกัด snapshot |

สำหรับ HTML ที่ GitHub แสดงเป็นโค้ด ให้ใช้ลิงก์ใน Overview Website เพื่อดูในเบราว์เซอร์ หรือดาวน์โหลดไฟล์มาเปิดในเครื่อง

## แหล่งข้อมูลและข้อจำกัด

- [Google Docs ต้นฉบับ 8 แท็บ](https://docs.google.com/document/d/1Z-irx8Y9m6eMHk7Guuxth5lG3RAvHHeCA1q_YN9_0aQ/edit?tab=t.0) และ [Google Drive Folder รวม](https://drive.google.com/drive/folders/163OXy54HtDs5bvyPAYlgBXvZGdGQmqW6) — Google Docs เป็นข้อกำหนดหลัก; GitHub ไม่ซิงก์อัตโนมัติ ยึดข้อกำหนดอนุมัติล่าสุดเหนือประวัติเก่า
- Prototype V2 เป็นเดโมเดิม ไม่ใช่ UI ล่าสุด; Interactive UI Prototype ล่าสุดเป็นต้นแบบที่ใช้ข้อมูลจำลองและไม่ครอบคลุมทุก FR/BR ทั้งสองไม่มีเงินจริง, ข้อมูลส่วนบุคคลจริง, backend, database หรือ production authentication
- Physical SQL เดิมยังไม่ตรง Logical V2; ไม่ถือว่าระบบจริงพร้อมใช้งาน
- Repository ยังเป็น Private แต่ Production Website เป็นสาธารณะ ต้องตรวจสิ่งที่รวมใน static build ก่อนเผยแพร่ซ้ำ ห้ามเพิ่มข้อมูลจริงหรือความลับโดยไม่ได้รับอนุมัติ

สมาชิกและ AI Agent ทำงานตาม [Planning](PLANNING.md) และ [AGENTS.md](AGENTS.md) เท่านั้น ไม่เปลี่ยน Requirements, ERD, Data Dictionary หรือขอบเขตที่อนุมัติแล้วเอง
