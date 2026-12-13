# 03 Siam Today
Functional & Logical Database Design | Version 1.5
สถานะปัจจุบัน V5.1.1 (14 ธันวาคม 2569): คง UI 34 หน้าจอและ Logical V2; ใช้ Integrated Design Section 19 และข้อชี้แจงท้ายแท็บนี้. ข้อกำหนดแบบระบบไม่เท่ากับฟังก์ชันที่ต้นแบบจำลองครบ; ไม่แก้ SQL/Backend. ประวัติ: Correction Phase 5 อนุมัติ P5-01–05; ใช้ Logical Design V2 และข้อชี้แจง Section 18 สำหรับ UX Handoff แบบมีเงื่อนไข; คง Version และข้อกำหนดระบบเดิม; ยังไม่ปิด Findings ต้นฉบับราย ID ครบ ไม่ปรับ SQL/Backend และไม่ทดสอบ Runtime. ประวัติ: Correction Phase 4 (CF-16–21 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; Logical Design V2; รอ Final Verification & UX Handoff (Phase 5); Physical SQL/Runtime/Implementation ยังไม่ปรับหรือทดสอบ. ประวัติ: Correction Phase 3 (CF-10–15 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; Correction Phase 1 (CF-01–06 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; อนุมัติให้บันทึก 25 พฤศจิกายน 2569; Logical ERD เป็นฉบับแยกระบบก่อนรวมทั้งโครงงาน (ประวัติเดิม); รอ Correction Phase 4–5 และตรวจความสอดคล้องฉบับสุดท้าย.
# 1. System Objective
รวบรวมข้อมูลร้านค้าและโปรโมชัน ให้สมาชิกค้นหา กรองตามหมวดหมู่ ตรวจรายละเอียด เงื่อนไข และระยะเวลาโปรโมชัน. ระบบข่าวพักใช้งาน V5.1.1.
ขอบเขตเป็นระบบประชาสัมพันธ์ ไม่ออกคูปอง ไม่คำนวณส่วนลดอัตโนมัติ และไม่แก้ไขยอดชำระเงิน
# 2. Actors
University Member: ค้นหาร้านค้าและโปรโมชัน
Merchant Owner / Merchant Staff: สร้าง แก้ไข และเผยแพร่โปรโมชันของร้านค้าตามสิทธิ์
[พักใช้งาน V5.1.1 / Legacy] Authorized University Staff: สร้างและเผยแพร่ข่าวสารตามสิทธิ์
Administrator: จัดการหมวดหมู่ ตรวจสอบ ระงับ และพิจารณาการแก้ไขโปรโมชันตามสิทธิ์; ไม่จัดการข่าว
# 3. Approved Design Decisions
D-03-01 | ประชาสัมพันธ์โปรโมชันเท่านั้น ร้านค้าคำนวณส่วนลดเอง
D-03-02 | รองรับประเภทโปรโมชันมาตรฐานและประเภทอื่น
D-03-03 | ร้านค้าเผยแพร่เองได้โดยไม่ต้องอนุมัติครั้งแรก; Admin ระงับได้
D-03-04 | หมดอายุแล้วซ่อนอัตโนมัติ แต่เก็บประวัติ
D-03-05 | [พักใช้งาน V5.1.1 / Legacy] Admin และบุคลากรมหาวิทยาลัยที่ได้รับสิทธิ์เผยแพร่ข่าวสารได้
D-03-06 | หนึ่งร้านค้ามีหลายหมวดหมู่
D-03-07 | ระบุชื่อสินค้าและเงื่อนไขเป็นข้อความ ไม่เชื่อมรายการสินค้า
D-03-08 | เนื้อหาที่ถูกระงับต้องแก้ไขและผ่าน Admin ก่อนเผยแพร่ใหม่
# 4. Functional Requirements
## 4.1 News Management
FR-03-01 | [พักใช้งาน V5.1.1 / Legacy] Create News: สร้างข่าวสารมหาวิทยาลัย; ใช้ manage_news และ Lifecycle SR-11; ห้ามข้ามการระงับ
FR-03-02 | [พักใช้งาน V5.1.1 / Legacy] Edit News: แก้ไขรายละเอียดข่าวสาร; ใช้ manage_news และ Lifecycle SR-11; ห้ามข้ามการระงับ
FR-03-03 | [พักใช้งาน V5.1.1 / Legacy] Publish News: เผยแพร่ข่าวสาร; ใช้ manage_news และ Lifecycle SR-11; ห้ามข้ามการระงับ
FR-03-04 | [พักใช้งาน V5.1.1 / Legacy] Unpublish News: ยกเลิกการเผยแพร่; ใช้ manage_news และ Lifecycle SR-11; ห้ามข้ามการระงับ
FR-03-05 | [พักใช้งาน V5.1.1 / Legacy] View News: แสดงรายการข่าวสาร; แสดงเฉพาะ published และผู้มี view_siam_today ตาม SR-04/11
FR-03-06 | [พักใช้งาน V5.1.1 / Legacy] View News Details: แสดงรายละเอียดข่าวสาร; แสดงเฉพาะ published และผู้มี view_siam_today ตาม SR-04/11
## 4.2 Promotion Management
FR-03-07 | Create Promotion: สร้างโปรโมชัน; ร้าน active และ manage_promotions ของร้านเป้าหมายตาม SR-04/11
FR-03-08 | Select Promotion Type: เลือกประเภทโปรโมชัน; เลือกประเภทเดิม; other ต้องมี custom_type_name
FR-03-09 | Define Promotion Terms: ระบุรายละเอียดสินค้าและเงื่อนไข; ระบุรายละเอียดและเงื่อนไขที่จำเป็น; ไม่ใช้คำนวณส่วนลด
FR-03-10 | Set Promotion Period: กำหนดวันเริ่มต้นและสิ้นสุด; ends_at > starts_at; ใช้เวลาอ้างอิงฝั่งระบบ
FR-03-11 | Edit Promotion: แก้ไขโปรโมชัน; ตรวจสถานะและเพิ่ม revision_no เมื่อแก้ข้อมูล; ห้ามแก้ pending_review
FR-03-12 | Publish Promotion: เผยแพร่โปรโมชัน; เผยแพร่ได้จาก draft/unpublished ที่ไม่ติด Moderation และผ่าน SR-11
FR-03-13 | Unpublish Promotion: ยกเลิกการเผยแพร่; ยกเลิกเผยแพร่จาก published; ไม่ใช้เลี่ยง Moderation
FR-03-14 | View Promotions: แสดงรายการโปรโมชันปัจจุบัน; ใช้เงื่อนไขการแสดงร้าน/โปรโมชัน SR-11 เดียวกันกับผลค้นหาและรายละเอียด
FR-03-15 | View Promotion Details: แสดงรายละเอียดและเงื่อนไข; ใช้เงื่อนไขการแสดงร้าน/โปรโมชัน SR-11 เดียวกันกับผลค้นหาและรายละเอียด
FR-03-16 | Manage Promotion Expiration: ซ่อนโปรโมชันหมดอายุอัตโนมัติ; ใช้เงื่อนไขการแสดงร้าน/โปรโมชัน SR-11 เดียวกันกับผลค้นหาและรายละเอียด
FR-03-17 | View Promotion History: ตรวจสอบประวัติโปรโมชันของร้านค้า; ผู้มีสิทธิ์ร้านเป้าหมายตรวจประวัติรวมหมดอายุ/ซ่อน/ระงับ
## 4.3 Merchant Discovery
FR-03-18 | View Merchants: แสดงรายการร้านค้า; ใช้เงื่อนไขการแสดงร้าน/โปรโมชัน SR-11 เดียวกันกับผลค้นหาและรายละเอียด
FR-03-19 | Search Merchants: ค้นหาร้านค้าด้วยคำค้น; ใช้เงื่อนไขการแสดงร้าน/โปรโมชัน SR-11 เดียวกันกับผลค้นหาและรายละเอียด
FR-03-20 | Filter by Category: กรองร้านค้าตามหมวดหมู่; ใช้เงื่อนไขการแสดงร้าน/โปรโมชัน SR-11 เดียวกันกับผลค้นหาและรายละเอียด
FR-03-21 | Search Promotions: ค้นหาโปรโมชัน; ใช้เงื่อนไขการแสดงร้าน/โปรโมชัน SR-11 เดียวกันกับผลค้นหาและรายละเอียด
FR-03-22 | Filter Promotions: กรองโปรโมชันตามหมวดหมู่ร้านค้า; ใช้เงื่อนไขการแสดงร้าน/โปรโมชัน SR-11 เดียวกันกับผลค้นหาและรายละเอียด
FR-03-23 | View Merchant Details: แสดงข้อมูลและโปรโมชันร้านค้า; ใช้เงื่อนไขการแสดงร้าน/โปรโมชัน SR-11 เดียวกันกับผลค้นหาและรายละเอียด
FR-03-24 | Manage Categories: Admin จัดการหมวดหมู่ร้านค้า
FR-03-25 | Assign Merchant Categories: กำหนดหมวดหมู่ให้ร้านค้า
## 4.4 Content Moderation
FR-03-26 | Review Content: Admin ตรวจสอบเนื้อหา; ใช้ moderate_content
FR-03-27 | Suspend Content: ระงับเนื้อหาพร้อมเหตุผล; ระงับ published พร้อมเหตุผลและ moderation event
FR-03-28 | Revise Suspended Content: แก้ไขเนื้อหาที่ถูกระงับ; แก้ suspended/rejected โดยคงสถานะและเพิ่ม revision_no
FR-03-29 | Submit for Review: ส่งเนื้อหาที่แก้ไขให้ Admin ตรวจสอบ; ส่งฉบับล่าสุดเป็น pending_review และล็อกการแก้ไข
FR-03-30 | Approve or Reject Revision: อนุมัติหรือปฏิเสธการแก้ไข; ตรวจ revision_no ตรงฉบับที่ส่ง และสิทธิ์/เงื่อนไขปัจจุบันก่อนตัดสิน
FR-03-31 | Notify Moderation Result: แจ้งผลการตรวจสอบ; แจ้งผู้รับผิดชอบผลอนุมัติ/ปฏิเสธผ่าน notifications ตาม OI-15; ใช้ SR-17 สำหรับผลระงับ อนุมัติ ปฏิเสธ; บันทึก Audit ตาม SR-19
FR-03-32 | View Moderation History: ตรวจสอบประวัติระงับและพิจารณาเนื้อหา; ตรวจประวัติตามสิทธิ์; เก็บ revision ของเหตุการณ์ ไม่เก็บสำเนาเนื้อหาทุกฉบับ
# 5. Business Rules
## 5.1 News & Access Control
BR-03-01 | [พักใช้งาน V5.1.1 / Legacy] เฉพาะ Admin และบุคลากรที่ได้รับสิทธิ์สร้างและเผยแพร่ข่าวสารได้; ต้องมี manage_news ตาม SR-04
BR-03-02 | ตรวจสิทธิ์จัดการเนื้อหาและขอบเขตบัญชี/ร้านตาม SR-04; การดู Siam Today สงวนแก่สมาชิกตามสิทธิ์และสถานะที่อนุญาต V5.1.1 ใช้กับร้านค้าและโปรโมชันเท่านั้น.
BR-03-03 | [พักใช้งาน V5.1.1 / Legacy] ข่าวสารต้องมีชื่อเรื่องและรายละเอียดก่อนเผยแพร่; title/content ไม่ว่าง; image_url ไม่บังคับ; trim และตรวจข้อความบังคับไม่ว่างตาม SR-20
BR-03-04 | [พักใช้งาน V5.1.1 / Legacy] ข่าวสารที่ยังไม่เผยแพร่หรือถูกระงับต้องไม่แสดงแก่สมาชิก; แสดงเฉพาะ published ที่ผู้มีสิทธิ์อ่าน
## 5.2 Promotion Rules
BR-03-05 | ร้านต้องได้รับอนุมัติและ active ก่อนสร้างหรือเผยแพร่โปรโมชันใหม่; ผู้ดำเนินการต้องมี manage_promotions ของร้านเป้าหมาย
BR-03-06 | ร้านค้าจัดการได้เฉพาะโปรโมชันของตน
BR-03-07 | ร้านค้าเผยแพร่ได้โดยไม่ต้องรออนุมัติครั้งแรก; ใช้กับ draft/unpublished ที่ไม่ติดการระงับเท่านั้น
BR-03-08 | โปรโมชันต้องมีชื่อ ประเภท รายละเอียด และระยะเวลา; ต้องมี title, promotion_type, description, terms_and_conditions, starts_at, ends_at; other ต้องมี custom_type_name; ตรวจข้อมูลบังคับครบก่อนจัดเก็บ draft; custom_type_name ไม่ว่างเมื่อ other ตาม SR-20
BR-03-09 | รองรับส่วนลดเปอร์เซ็นต์ ส่วนลดจำนวนเงิน ซื้อแถม และประเภทอื่น
BR-03-10 | สินค้าที่ร่วมโปรโมชันจัดเก็บเป็นรายละเอียดข้อความ
BR-03-11 | ends_at ต้องมากกว่า starts_at; ใช้เวลาฝั่งระบบตาม Asia/Bangkok
BR-03-12 | โปรโมชันต้องเผยแพร่และอยู่ภายในระยะเวลาที่กำหนดจึงแสดงแก่สมาชิก; แสดงเฉพาะ published, ร้าน active, มีหมวดหมู่ active อย่างน้อยหนึ่งหมวด และ starts_at <= เวลาปัจจุบัน < ends_at
BR-03-13 | โปรโมชันหมดอายุไม่แสดงในรายการปัจจุบัน; หมดอายุคำนวณจากเวลา ไม่เพิ่ม expired status; ใช้เงื่อนไขเดียวกันทุกช่องทาง
BR-03-14 | โปรโมชันหมดอายุหรือยกเลิกเผยแพร่ยังตรวจสอบย้อนหลังได้; ปรับช่วงเวลาใหม่ก่อนเผยแพร่รอบใหม่; หากติด Moderation ต้องผ่าน SR-11
BR-03-15 | Siam Today ไม่คำนวณส่วนลดหรือแก้ไขยอดธุรกรรม
BR-03-16 | โปรโมชันประเภทอื่นต้องระบุรายละเอียดและเงื่อนไขให้ชัดเจน
## 5.3 Merchant Category Rules
BR-03-17 | หนึ่งร้านค้ามีหลายหมวดหมู่ได้; หมวดหมู่ที่ inactive ไม่แสดงเป็นตัวเลือกค้นหา
BR-03-18 | หนึ่งหมวดหมู่มีหลายร้านค้าได้
BR-03-19 | ร้านค้าต้องมีอย่างน้อยหนึ่งหมวดหมู่ก่อนแสดงใน Siam Today; ต้องมีหมวดหมู่ active อย่างน้อยหนึ่งหมวด
BR-03-20 | ร้านค้าต้องไม่ถูกกำหนดหมวดหมู่เดียวกันซ้ำ
BR-03-21 | ร้าน suspended และโปรโมชันของร้านต้องไม่แสดงแก่สมาชิก; เปิดใช้งานร้านอีกครั้งให้ตรวจวันหมดอายุและสถานะ Moderation เดิมตาม SR-06
## 5.4 Content Moderation Rules
BR-03-22 | Admin ระงับเนื้อหาที่ไม่เหมาะสมหรือไม่ถูกต้องได้; ใช้ moderate_content กับ published ตาม SR-11
BR-03-23 | การระงับต้องระบุเหตุผล
BR-03-24 | เนื้อหาที่ถูกระงับต้องหยุดแสดงแก่สมาชิก
BR-03-25 | ผู้รับผิดชอบแก้ไขและส่งตรวจสอบใหม่ได้; แก้ suspended/rejected โดยคงสถานะและส่ง revision ล่าสุด; pending_review ล็อกการแก้
BR-03-26 | เนื้อหาที่ถูกระงับต้องได้รับอนุมัติก่อนเผยแพร่ใหม่; Admin ตรวจ revision ล่าสุดและเงื่อนไขปัจจุบัน; อนุมัติเป็น published หรือปฏิเสธเป็น rejected
BR-03-27 | การแก้ไขไม่ล้างสถานะระงับโดยอัตโนมัติ; ห้ามเปลี่ยน suspended/pending_review/rejected เป็น draft/unpublished เพื่อเลี่ยงการพิจารณา
BR-03-28 | บันทึกผู้ตรวจสอบ ผลพิจารณา เหตุผล และวันเวลา; เก็บ action, previous_status, new_status, revision_no และผู้ดำเนินการ
# 6. Business Processes
## 6.1 News & Promotion Publication
ผู้มีสิทธิ์สร้างฉบับร่าง → ระบุข้อมูลที่จำเป็น → ตรวจสอบสิทธิ์และความครบถ้วน → เผยแพร่ → สมาชิกอ่านข้อมูลที่ผ่านเงื่อนไขการแสดงผล; ผู้รับผิดชอบยกเลิกเผยแพร่ได้โดยเก็บประวัติ; ใช้ manage_news หรือ manage_promotions รายร้าน; ตรวจ Required Fields และ SR-11 ก่อนเผยแพร่; แก้ published/unpublished ตามสิทธิ์และเพิ่ม revision_no เมื่อข้อมูลเปลี่ยน.
สำหรับโปรโมชัน ต้องตรวจสอบสถานะร้านค้า ประเภท เงื่อนไข ช่วงเวลา และสิทธิ์ของผู้จัดการร้านค้า; ช่วง starts_at <= now < ends_at; ซ่อนหมดอายุโดยไม่เพิ่มสถานะ.
## 6.2 Merchant Discovery
สมาชิกค้นหาหรือเลือกหมวดหมู่ → แสดงเฉพาะร้านค้าที่ได้รับอนุมัติ เปิดใช้งาน และมีหมวดหมู่ตามเงื่อนไข → เปิดรายละเอียดร้านค้าและโปรโมชันปัจจุบัน; ทุกผลค้นหาและรายละเอียดใช้ SR-11 รวมหมวดหมู่ active.
## 6.3 Content Moderation
Admin พบข้อมูลไม่ถูกต้อง → ระงับพร้อมเหตุผลและบันทึกประวัติ → เจ้าของเนื้อหาแก้ไข → ส่งตรวจสอบ → Admin อนุมัติหรือปฏิเสธ → แจ้งผล; กรณีปฏิเสธสามารถแก้ไขและส่งใหม่ได้; suspended/rejected คงสถานะระหว่างแก้ไข; ส่งฉบับล่าสุดเป็น pending_review; ตรวจ revision และ eligibility ก่อนอนุมัติ; เก็บ moderation event และแจ้งผล.
เนื้อหาที่รอตรวจสอบถูกล็อกการแก้ไขเพื่อให้ฉบับที่ได้รับอนุมัติตรงกับฉบับที่ส่งตรวจ
# 7. Logical Data Model & Preliminary Data Dictionary
ใช้ users, merchants, merchant_staff, roles, permissions จากระบบ 01; เพิ่ม Candidate Entities 5 รายการ. PK = Primary Key; FK = Foreign Key; UQ = Unique; ? = Nullable; ยังไม่ใช่ Physical Schema
## news_posts
ข่าวสารมหาวิทยาลัย
news_post_id (PK), created_by_user_id (FK), title, content, image_url (?), publication_status, revision_no, published_at (?), created_at, updated_at
## promotions
โปรโมชันร้านค้า
promotion_id (PK), merchant_id (FK), created_by_user_id (FK), title, description, promotion_type, custom_type_name (?), terms_and_conditions, image_url (?), starts_at, ends_at, publication_status, revision_no, published_at (?), created_at, updated_at
## merchant_categories
ข้อมูลหมวดหมู่ร้านค้า
category_id (PK), category_name (UQ), description (?), is_active, created_at, updated_at
## merchant_category_assignments
ตารางเชื่อมร้านค้าและหมวดหมู่
merchant_id (PK, FK), category_id (PK, FK), created_at
## content_moderation_events
ประวัติการระงับ ส่งตรวจ และพิจารณาเนื้อหา
moderation_event_id (PK), news_post_id (FK, ?), promotion_id (FK, ?), performed_by_user_id (FK), action_type, revision_no, reason (?), previous_status, new_status, created_at
# 8. Siam Today: Logical ERD
Relationship specification (Crow’s Foot): 1 = หนึ่ง; 0..1 = อาจไม่มีหรือหนึ่ง; 0..N = อาจไม่มีหรือหลาย
users (1) → news_posts (0..N) : creates
users (1) → promotions (0..N) : creates
merchants (1) → promotions (0..N) : publishes
merchants (1) → merchant_category_assignments (0..N) : belongs_to
merchant_categories (1) → merchant_category_assignments (0..N) : classifies
news_posts (0..1) → content_moderation_events (0..N) : has
promotions (0..1) → content_moderation_events (0..N) : has
users (1) → content_moderation_events (0..N) : performs
merchants ↔ merchant_categories เป็น M:N ผ่าน merchant_category_assignments โดยใช้ Composite PK (merchant_id, category_id). ร้านค้าที่จะแสดงใน Siam Today ต้องมีอย่างน้อยหนึ่งหมวดหมู่ แม้ร้านค้าที่เพิ่งสร้างอาจยังไม่มีหมวดหมู่
merchants → promotions เป็น 1:N เพราะแต่ละโปรโมชันเป็นของร้านค้าหนึ่งแห่ง; Campaign ส่วนกลางแบบ 11.11 หรือ 12.12 เป็นขอบเขตอนาคต
content_moderation_events แต่ละแถวต้องอ้างอิง news_post_id หรือ promotion_id อย่างใดอย่างหนึ่งเท่านั้น (exclusive OR)
# 9. Publication Lifecycle, Constraints & Normalization
## 9.1 Promotion Types
percentage_discount: ส่วนลดเปอร์เซ็นต์; fixed_discount: ส่วนลดจำนวนเงิน; buy_x_get_y: ซื้อแถม; other: โปรโมชันอื่น
เมื่อเลือก other ต้องระบุ custom_type_name และเงื่อนไขให้ชัดเจน. เก็บรายละเอียดส่วนลดเป็นข้อความเพื่อประชาสัมพันธ์ ไม่ใช้คำนวณราคา
## 9.2 Publication Status
draft: ฉบับร่าง; published: เผยแพร่; unpublished: ยกเลิกเผยแพร่; suspended: ถูกระงับ; pending_review: รอตรวจสอบ; rejected: การแก้ไขไม่ผ่าน
State transitions: draft → published → unpublished; unpublished → published ได้หากผ่านเงื่อนไขปกติและไม่ติดการระงับ; published → suspended → pending_review → published (อนุมัติ) หรือ rejected (ปฏิเสธ); rejected → pending_review เมื่อแก้ไขและส่งใหม่
ไม่เก็บ expired เป็นสถานะซ้ำ แต่คำนวณจาก ends_at โดยตรง. แสดงโปรโมชันเมื่อ published และ starts_at <= เวลาปัจจุบัน <= ends_at และร้านค้าได้รับอนุมัติ เปิดใช้งาน และผ่านเงื่อนไขหมวดหมู่
ล็อกการแก้ไขระหว่าง pending_review; การแก้ไขหรือยกเลิกเผยแพร่ต้องไม่ใช้เป็นทางลัดเพื่อข้ามการอนุมัติหลังถูกระงับ
## 9.3 Constraints & Integrity
PRIMARY KEY, FOREIGN KEY, NOT NULL ตามข้อมูลที่จำเป็น; UNIQUE merchant_categories.category_name; Composite PK (merchant_id, category_id) ป้องกันการกำหนดหมวดหมู่ซ้ำ
CHECK ends_at >= starts_at; CHECK promotion_type และ publication_status ตามค่าที่กำหนด; CHECK custom_type_name เมื่อ promotion_type = other; CHECK ให้ moderation event อ้างอิงข่าวสารหรือโปรโมชันเพียงหนึ่งรายการ
Application Validation: ตรวจสอบสิทธิ์และสถานะร้านค้า จำนวนหมวดหมู่ขั้นต่ำ การเปลี่ยนสถานะตาม lifecycle และเงื่อนไขการแสดงผล; Database Transaction: เปลี่ยนสถานะพร้อมบันทึก moderation event
## 9.4 Normalization
แยกข่าวสารจากโปรโมชันเพราะผู้เผยแพร่ รายละเอียด และกฎธุรกิจต่างกัน; แยกหมวดหมู่เป็น master data และตารางเชื่อมเพื่อไม่เก็บหลายค่าในคอลัมน์เดียว; แยก moderation events เพื่อเก็บประวัติหลายครั้งโดยไม่เขียนทับข้อมูลเดิม. ยังไม่รับรอง 3NF ทั้งโครงงานจนกว่าจะสรุป functional dependencies
# 10. Dependencies, Assumptions & Open Items
01 User & Access Management: ใช้บัญชี ร้านค้า บทบาท สิทธิ์ และสถานะร้านค้าเดิม
02 E-Wallet & Payment: ไม่เชื่อมคำนวณส่วนลดโดยตรง ร้านค้าคำนวณราคาสุทธิเองก่อนเรียกเก็บเงิน เช่น ราคา 50 บาท ลด 20% เหลือ 40 บาท
06 Merchant Dashboard: ใช้ merchants ร่วมกัน; รายการสินค้า ยอดขาย และการรับชำระเงินอยู่ในระบบ 06/02. ไม่เชื่อมโปรโมชันกับสินค้าและไม่สามารถระบุได้อย่างแม่นยำว่ายอดขายใดเกิดจากโปรโมชันใด; การวิเคราะห์ผลโปรโมชันเป็นขอบเขตอนาคต
07 Administration: จัดการหมวดหมู่ สิทธิ์เผยแพร่ การระงับ การพิจารณา และประวัติการตรวจสอบ
ข้อออกแบบที่อนุมัติ: ใช้ moderation events ร่วมสำหรับข่าวสารและโปรโมชัน ล็อกเนื้อหาระหว่างรอตรวจ และคำนวณการหมดอายุจากวันที่; ต้องตรวจสอบสิทธิ์และกลไกป้องกันการข้ามการระงับร่วมกับระบบ 07
Phase 2 Resolution (OI-15,17): Backend บังคับ transition และสิทธิ์; lock pending_review และตรวจฉบับที่ส่งตรวจ (revision); ห้ามข้ามการระงับ. แสดงเฉพาะร้าน active มีหมวดหมู่ active และโปรโมชันตามช่วงเวลา; แจ้งผลผ่าน notifications ส่วนกลาง. Phase 3: content_moderation_events.revision_no ระบุฉบับเนื้อหาที่เหตุการณ์อ้างถึง; ไม่ใช่สำเนาเนื้อหาทั้งฉบับ.
นอกขอบเขต: Coupon System, Campaign Management, ระบบคำนวณส่วนลดอัตโนมัติ และการวิเคราะห์ยอดขายรายโปรโมชัน
แหล่งข้อมูล: บทที่ 1 ขอบเขตโครงงาน บทที่ 2 แนวทางแก้ไข ระบบ 01–02 และการตัดสินใจ Step 1–4 ของระบบ 03

## V5.1 Active scope (13 ธันวาคม 2569)

ขอบเขต active เปลี่ยนเป็นร้านค้าและโปรโมชัน; พักฟังก์ชันสร้าง/แก้ไข/เผยแพร่/อ่าน/ตรวจสอบข่าวมหาวิทยาลัย และบัญชีทีมข่าว. ข้อกำหนดข่าวที่อยู่ก่อนหน้านี้เป็น legacy baseline ไม่ใช้เป็นเกณฑ์ตรวจรับ V5.1. คงการค้นหาร้าน โปรโมชันตามเงื่อนไข และ moderation ของโปรโมชันตาม SR-11. ยังไม่ลบ news_posts หรือความสัมพันธ์ content_moderation_events ที่ใช้ร่วมกัน; ดู Section 19. V5.1.1 คงประเภท/เงื่อนไข/ช่วงเวลาและ moderation ตาม SR-11 ในแบบระบบ; ไม่ลด enum/แก้ schema. UI จำลองเผยแพร่และรายละเอียดพื้นฐาน ยังไม่ครบระงับและ review revision. ไม่มีคำนวณส่วนลดอัตโนมัติ.
