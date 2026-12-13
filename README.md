# Siam University E-Wallet

โครงงานวิชา System and Database Analysis and Design มหาวิทยาลัยสยาม

Siam E-Wallet เป็นเว็บแอปต้นแบบที่รวมการชำระเงิน ร้านค้าและโปรโมชัน ระบบคิว และการแบ่งค่าใช้จ่ายกลุ่มสำหรับสมาชิกมหาวิทยาลัย มีพื้นที่สำหรับเจ้าของร้าน พนักงานร้าน ผู้ดูแลระบบ และผู้บริหาร

**เวอร์ชันปัจจุบัน:** V5.1.1 (7 ระบบ, 34 หน้าจอหลัก; UI Freeze 14 ธันวาคม 2569)  
**กำหนดส่งโครงงาน:** 23 ธันวาคม 2569  
**วันนำเสนอ (Present):** 23 ธันวาคม 2569  

## เว็บไซต์และตัวแอป

| ลิงก์ | รายละเอียด |
| --- | --- |
| [Interactive UI V5.1.1](https://siam-ewallet-ui.kraiwin2000.workers.dev/) | ตัวแอปล่าสุด ทดลองใช้งานทั้งระบบด้วยข้อมูลจำลอง |
| [Project Overview](https://siam-ewallet.pages.dev/) | เว็บไซต์ภาพรวมโครงงานและแบบฐานข้อมูล ฉบับเผยแพร่อาจยังมีภาพรุ่นเดิม |
| [Google Drive โครงงาน](https://drive.google.com/drive/folders/163OXy54HtDs5bvyPAYlgBXvZGdGQmqW6) | เอกสารต้นฉบับและไฟล์ประกอบของกลุ่ม |
| [คู่มือและบัญชีทดลอง](ui-showcase/README.md) | รายชื่อบัญชี วิธีสลับบทบาท รีเซ็ตข้อมูล และรันต้นแบบ |

บัญชีทดลองใช้ชื่อ `a`, `b`, `c`, `owner`, `staff`, `applicant`, `admin`, `executive` ตามด้วย `@siam.demo` รหัสผ่านจำลองทุกบัญชีคือ `Demo1234` ข้อมูลอยู่ในเบราว์เซอร์แต่ละเครื่อง

## ระบบและข้อกำหนด

Functional Design คือเอกสารระบุความสามารถของระบบ (FR), กฎธุรกิจ (BR) และกฎที่ใช้ร่วมกัน (SR) ส่วน ERD แสดงโครงสร้างข้อมูลและความสัมพันธ์ระหว่าง Entity

| ระบบ | ความสามารถหลัก | Functional Design | ERD |
| --- | --- | --- | --- |
| 01 บัญชีและสิทธิ์ | สมัครสมาชิก เข้าสู่ระบบ ยืนยันตัวตน บัญชีและคำขอเปิดร้าน | [FR/BR](docs/requirements/01-user-access-management.md) | [ERD](docs/erd/01_User_Access_Management.svg) |
| 02 Wallet และชำระเงิน | เติมเงิน ชำระ QR ประวัติธุรกรรม และคืนเงิน | [FR/BR](docs/requirements/02-ewallet-payment.md) | [ERD](docs/erd/02_E_Wallet_Payment.svg) |
| 03 ร้านค้าและโปรโมชัน | ค้นหาร้าน รายละเอียดร้านและโปรโมชัน | [FR/BR](docs/requirements/03-siam-today.md) | [ERD](docs/erd/03_Siam_Today.svg) |
| 04 ระบบคิว | รับคิว ตรวจสถานะ และจัดการคิวของร้าน | [FR/BR](docs/requirements/04-queue-management.md) | [ERD](docs/erd/04_Queue_Management.svg) |
| 05 ค่าใช้จ่ายกลุ่ม | สร้างกลุ่ม แบ่งค่าใช้จ่าย ชำระคืนและข้อพิพาท | [FR/BR](docs/requirements/05-group-expense-management.md) | [ERD](docs/erd/05_Group_Expense_Management.svg) |
| 06 ร้านค้า | ขายสินค้า ออก QR จัดการสินค้า คิว และคืนเงินตามสิทธิ์ | [FR/BR](docs/requirements/06-merchant-dashboard.md) | [ERD](docs/erd/06_Merchant_Dashboard.svg) |
| 07 ผู้ดูแลและผู้บริหาร | อนุมัติร้าน พิจารณาข้อพิพาท ตรวจกรณีผิดปกติ จัดการบัญชี และรายงานรวม | [FR/BR](docs/requirements/07-administration.md) | [ERD](docs/erd/07_Administration.svg) |

[Integrated Functional Design / Shared Rules](docs/requirements/00-overview.md) รวมขอบเขตระบบ บทบาท สิทธิ์ และกฎกลาง ส่วน Section 19 เป็นข้อกำหนดขอบเขตสุดท้าย V5.1.1 ฉบับ 14 ธันวาคม 2569 ที่มีผลเหนือข้อความเดิมที่ขัดกัน เอกสารทั้ง 8 แท็บใน [Google Docs ต้นฉบับ](https://docs.google.com/document/d/1Z-irx8Y9m6eMHk7Guuxth5lG3RAvHHeCA1q_YN9_0aQ/edit?tab=t.0) ปรับและตรวจข้อความตรงกับสำเนา GitHub แล้วทั้ง 8 แท็บ

ขอบเขตปัจจุบันไม่มีหน้าข่าวและบัญชีทีมข่าว ผู้ดูแลตรวจข้อมูลเฉพาะงานที่เกี่ยวข้องหรือกรณีผิดปกติ ส่วน QR จากรายการขายเป็นแบบร้านกำหนดยอด (Dynamic) และ QR ที่ลูกค้ากรอกยอดเป็นแบบ Static; การเติมเงิน QR รอการตรวจผลก่อนเพิ่มยอด กฎเหล่านี้อ้างอิง FR/BR/SR เดิมและข้อชี้แจงล่าสุด

แบบระบบมี 226 FR ในขอบเขตปัจจุบันจากทะเบียน 233 FR (7 FR ข่าวเป็น Legacy), 281 BR เดิม (3 BR เฉพาะข่าวเป็น Legacy) และ 21 Shared Rules. การรับคิวฟรีและไม่ใช่คำสั่งซื้อ; ร้านบันทึก No Show โดยไม่หักเงินอัตโนมัติ. หากชำระแล้วไม่ได้รับสินค้าใช้กระบวนการคืนเงินเดิม ภายใน 10 นาทีส่งร้านพิจารณา เกินเวลาส่ง Admin กรณีพิเศษ. ผลชำระเงินสำเร็จไม่ใช่หลักฐานส่งมอบสินค้า.

| เอกสารประกอบ | เนื้อหา |
| --- | --- |
| [Final Scope & Business Rules](docs/verification/V5_1_1_Final_Scope_and_Business_Rules.md) | ขอบเขตและกฎธุรกิจฉบับล่าสุด |
| [FR Traceability Review](docs/verification/V5_1_1_FR_Traceability_Review.md) | จับคู่ FR 233 ข้อกับต้นแบบและข้อจำกัด เป็นผลตรวจ source ไม่ใช่ผลทดสอบ |

## เอกสาร UX/UI และแบบกระบวนการ

| ไฟล์ | เนื้อหา |
| --- | --- |
| [Screen Inventory และ User Flow](docs/handoff/V5_1_1_Screen_Inventory.md) | รายชื่อ 34 หน้าจอ Screen ID บทบาท และเส้นทางการใช้งานหลัก |
| [Use Case และ Sequence](docs/handoff/V5_1_1_Use_Case_and_Sequence.md) | Use Case ภาพรวมและ Sequence 9 กระบวนการตามข้อกำหนดล่าสุด (source ผ่านการตรวจโครงสร้าง; ยังไม่ตรวจภาพ render) |
| [ชุด UML สำหรับรูปเล่ม](docs/uml/README.md) | PlantUML 19 ภาพ (Use Case 9 / Sequence 10 รวมภาพละเอียดภาคผนวก); ตรวจภาพจริงและ rubric ก่อนส่ง |
| [ภาพหน้าจอ V5.1.1](https://github.com/Kraiwin123/siam-university-ewallet/actions/runs/49091379584) | Artifact ภาพ individual, full-page และ review boards; มีอายุจัดเก็บตาม GitHub Actions |
| [UX Review Worksheet](docs/handoff/V5_1_1_UX_Review_Worksheet.md) | แบบบันทึกผลตรวจหน้าจอและสถานการณ์ใช้งาน |
| [Layout QA Report](docs/verification/V5_1_Layout_QA.md) | ผลตรวจ Layout, popup, scroll, accessibility และ QR บน Chromium/WebKit พร้อมข้อจำกัด |
| [Academic Consistency Report](docs/verification/V5_1_1_Academic_Consistency.md) | หลักฐาน QA เดิม และผลตรวจความสอดคล้องของข้อกำหนด แผนภาพ และแบบฐานข้อมูล |

## เอกสารฐานข้อมูล

Logical Design V2 มี 49 Entities, 401 Attributes และ 92 Foreign Keys รวม ERD 9 แผนภาพ ตัวเลขนี้รวมโครงสร้างเดิมของระบบข่าวที่พักใช้งานอยู่

| ไฟล์ | เนื้อหา |
| --- | --- |
| [Integrated ERD](docs/erd/00_Integrated.svg) | ภาพรวมความสัมพันธ์ทั้งฐานข้อมูล |
| [ERD ทั้ง 9 แผนภาพ](docs/erd/Siam_EWallet_Logical_ERD_V2.html) | เอกสาร HTML รวมแผนภาพทั้งหมด |
| [Shared Service ERD](docs/erd/08_Shared_Service.svg) | แบบข้อมูลของบริการร่วม เช่น การแจ้งเตือน |
| [ERD Source](docs/erd/source/) | ไฟล์ DOT ต้นฉบับของแผนภาพ |
| [Data Dictionary](docs/data-dictionary/Siam_EWallet_Data_Dictionary_V2.html) · [CSV](docs/data-dictionary/Siam_EWallet_Data_Dictionary_V2.csv) | ชื่อตาราง ฟิลด์ ชนิดข้อมูล Key และรายละเอียด Attribute |
| [Relationship Register](docs/data-dictionary/Relationship_Register_V2.csv) | รายการ Foreign Key และ Cardinality |
| [Final Design Verification](docs/verification/Final_UX_Handoff_Readiness_Report.md) | ผลตรวจแบบ Logical เดิมและเงื่อนไขที่ยังไม่ปิด |

## รายงานและการนำเสนอ

| ไฟล์ | เนื้อหา |
| --- | --- |
| [บทที่ 1 บทนำ](docs/reports/01-introduction.md) | ที่มา วัตถุประสงค์ ขอบเขต และประโยชน์ |
| [บทที่ 2 วิเคราะห์ระบบงานปัจจุบัน](docs/reports/02-current-system-analysis.md) | ปัญหาและแนวทางแก้ไข |
| [บทที่ 3 การวิเคราะห์และออกแบบระบบ](docs/reports/03-system-design-v5.1.1-draft.md) | ร่างแบบกระบวนการ ฐานข้อมูล และ UI ล่าสุด |
| [บทที่ 4 ผลการพัฒนาต้นแบบและการทดสอบ](docs/reports/04-prototype-validation-v5.1.1-draft.md) | ร่างผลทดสอบและข้อจำกัดของต้นแบบ |
| [ร่างสไลด์และบทสาธิต V5.1.1](docs/presentation/V5_1_1_Demo_and_Slide_Draft.md) | เนื้อหานำเสนอและตัวอย่างการสาธิตระบบ |
| [Presentation Note](docs/presentation/Note.md) | บันทึกการนำเสนอฉบับเดิม |

บทที่ 1–2 ปรับ Google Docs ต้นฉบับและสำเนา GitHub ให้ตรง V5.1.1 แล้ว ([ต้นฉบับบท 1](https://docs.google.com/document/d/18deIjIurAe30OHlaqz6j88M7vTGR9DSeNx-tLnUcGqY/edit), [ต้นฉบับบท 2](https://docs.google.com/document/d/1I9wzET3SBDnSQL1J2tQAvrhV34rAMz4ZwyoItfOlk_Q/edit)) ส่วนบทที่ 3–4 แผนภาพ UML และเนื้อหาสไลด์เป็นร่าง ยังไม่ใช่รูปเล่มฉบับตรวจรับตามเกณฑ์อาจารย์

## Source Code และเอกสารประกอบ

| ตำแหน่ง | เนื้อหา |
| --- | --- |
| [ui-showcase/](ui-showcase/) | Source Code ตัวแอป V5.1.1 (React, TypeScript, Vite), components และ tests |
| [overview/](overview/) | Source Code เว็บไซต์ภาพรวม |
| [prototype/](prototype/) | ตัวต้นแบบ V2 รุ่นเดิม ไม่ใช่ตัวแอปปัจจุบัน |
| [docs/SOURCE_OF_TRUTH.md](docs/SOURCE_OF_TRUTH.md) | เอกสารอ้างอิงต้นฉบับและ Revision ของสำเนาข้อกำหนด |
| [PLANNING.md](PLANNING.md) | แผนงานและสถานะโครงการภายในทีม |
| [AGENTS.md](AGENTS.md) | ขอบเขตและกฎการแก้ไข Repository สำหรับ AI Agent |
| [archive/](archive/) | ไฟล์สำรองและเอกสารย้อนหลัง |

Repository นี้เป็นพื้นที่ Private สำหรับสมาชิกทีม ข้อมูลในต้นแบบเป็นข้อมูลจำลอง ไม่มีการชำระเงินจริง Backend หรือฐานข้อมูลจริง และไม่ได้จำลอง FR/BR ครบทุกข้อ แบบฐานข้อมูลผ่านการตรวจโครงสร้าง แต่ยังไม่ได้ทดสอบ PostgreSQL จริง. การตรวจโปรโมชันเต็มรูปแบบ การยกเลิกคิวกรณีพิเศษ การถอน consent ยกหนี้ และการคืนเงินแบบหลายแถว/ผสมเป็นส่วนของแบบระบบที่ต้นแบบยังจำลองไม่ครบ. ไม่มีการเปลี่ยน UI หรือเพิ่มโครงสร้างฐานข้อมูลจากข้อกำหนดฉบับล่าสุด
