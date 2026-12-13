# Siam University E-Wallet
System Functional Design | เอกสารออกแบบฟังก์ชันระบบ
รายวิชา System and Database Analysis and Design
# 1. ภาพรวมโครงงาน
ระบบต้นแบบเว็บแอปสำหรับสมาชิกมหาวิทยาลัยสยาม ออกแบบสำหรับมือถือ ครอบคลุมการชำระเงิน ร้านค้าและโปรโมชัน ระบบคิว ค่าใช้จ่ายกลุ่ม และการบริหารร้านค้าและระบบ. V5.1.1 คง 7 ระบบ 34 หน้าจอหลัก; ข่าวพักใช้งาน. ธุรกรรมจำลอง ไม่ใช้เงินจริง. ใช้ Section 19 เป็นขอบเขตล่าสุด.
# 2. วัตถุประสงค์ของเอกสาร
กำหนดรายละเอียดการทำงานของแต่ละระบบ กฎทางธุรกิจ และความต้องการข้อมูลให้ชัดเจนก่อนนำไปออกแบบ ER Diagram รวมของโครงงาน
# 3. ลำดับการออกแบบ
01  User & Access Management: สมาชิกและสิทธิ์
02  E-Wallet & Payment: กระเป๋าเงินและการชำระเงิน
03  Siam Today: ร้านค้าและโปรโมชัน (ข่าวพักใช้งาน)
04  Queue Management: การจัดการคิว
05  Group Expense Management: ค่าใช้จ่ายกลุ่ม
06  Merchant Dashboard: ข้อมูลสินค้าและยอดขาย
07  Administration: การบริหารจัดการ
# 4. แนวทางบันทึกข้อมูล
แต่ละแท็บจะบันทึกวัตถุประสงค์ Actors, Functional Requirements, Business Rules, Business Process, Data Requirements และ Candidate Entities หลังจากผ่านการตรวจสอบและอนุมัติแล้ว
สถานะ: System Functional Design 7/7 และ Integrated Design Phase 1–8 อนุมัติในระดับแบบเดิม; Final Independent Design Review Part 1–8 เสร็จตามแผน (Part 7 Static Review); Correction Phase 1 CF-01–06 อนุมัติ 26 พฤศจิกายน 2569 และบันทึกแล้ว. Correction Phase 2 CF-07–09 และ CF-20 ส่วนการเงิน อนุมัติ 26 พฤศจิกายน 2569 และบันทึกแล้ว; Correction Phase 3 CF-10–15 อนุมัติ 26 พฤศจิกายน 2569 และบันทึกแล้ว; Correction Phase 4 CF-16–21 อนุมัติ 26 พฤศจิกายน 2569 และบันทึกแล้ว; Correction Phase 5 อนุมัติ P5-01–05 และบันทึกแล้ว; พร้อมส่งต่อ UX/UI ในระดับแบบแบบมีเงื่อนไข (ดู Section 18); ยังไม่ปิด Findings ต้นฉบับราย ID ครบ; PostgreSQL Runtime, Concurrency และ Backend Authorization ยังไม่ทดสอบ.
Version ปัจจุบัน: 01 V1.5, 02 V1.11, 03 V1.5, 04 V1.5, 05 V1.7, 06 V1.7, 07 V1.6 (Correction Phase 5 / Logical Design V2 + clarification)
ข้อกำหนดสะสม: 233 FR, 281 BR, 49 Logical Entities, 401 Logical Attributes, 92 Direct FK Relationships, 9 ER Diagrams, 6 Roles, 40 Permissions; Logical Design V2 หลัง Correction Phase 5. Physical SQL Baseline เดิมยังเป็น 48 Tables, 394 Columns, 89 FK; ยังไม่แก้ SQL/Seed/Test Script หรือเริ่ม Implementation. พร้อมส่งต่อ UX/UI แบบมีเงื่อนไข; Findings เดิมราย ID และ rubric ยังไม่ยืนยันครบ.
# 5. เอกสารอ้างอิง
บทที่ 1 บทนำ
บทที่ 2 วิเคราะห์ระบบงานปัจจุบัน
# 6. Integrated Design | Phase 2 Resolution Register
อนุมัติ 21/21 ข้อ วันที่ 26 พฤศจิกายน 2569; OI-11 เลือก B. Resolution คือข้อยุติด้านแบบ ไม่ใช่การทดสอบจริง.
OI-01 | Approved | 02/06/07 | แยกคำขอ, refund_approvals, refund_approval_items และผล Refund; คงคำขอเดิม.
OI-02 | Approved | 02/07 | Admin อนุมัติผ่าน refund_disputes; หนึ่งคำขอมีคำอนุมัติที่ใช้ดำเนินการหนึ่งรายการ.
OI-03 | Approved | 02/07 | refund_attempts; retry หลัง failed แน่ชัด; Ledger ครั้งเดียว; terminated ก่อนปล่อยยอดสำรอง.
OI-04 | Approved | 01 | สมาชิกจำลอง; สถานะยืนยันแยก account_status.
OI-05 | Approved | 01/06/07 | หลายร้าน; merchant_staff_permissions; Staff ไม่มีรายงาน/อนุมัติคืนเงินโดยปริยาย.
OI-06 | Approved | 01/07 | คำขอ pending/approved/rejected; ยื่นใหม่แถวใหม่; FK/UQ ร้านกับคำขอ.
OI-07 | Approved | 02 | บัญชี active หนึ่งต่อร้าน; Settlement ระบุบัญชีเมื่อหักยอดและสร้าง Settlement ร่วม Transaction ตาม P5-02; Refund อ้าง Settlement เดิม.
OI-08 | Approved | 02/07 | 10 นาทีจาก payments.completed_at; ทันเวลาพิจารณาต่อได้; เกินเวลา Admin.
OI-09 | Approved | 02/06 | Dynamic QR consumed หลังหักยอด; expired คำนวณ; สร้างใหม่หลัง Reversal สำเร็จ.
OI-10 | Approved | 02/06 | เศษสตางค์ตามลำดับ; คำอนุมัติค้างหนึ่งต่อ Payment; Refund ก่อนเชื่อมสินค้าเป็น amount-only.
OI-11 | Approved | 05/07 | B: Debt Waiver ทั้งส่วนแบ่ง unpaid; สองฝ่ายยินยอม Admin ตรวจ; waived ไม่แก้ยอดเดิม ไม่สร้าง Ledger; ห้าม pending/paid.
OI-12 | Approved | ทุกระบบที่เกี่ยวข้อง | lock สถานะร่วมกับเริ่มธุรกรรม; รายการเดิมจัดการตามสิทธิ์; ห้ามระงับผู้ดูแลสิทธิ์คนสุดท้าย.
OI-13 | Approved | 04/07 | daily_queue_status open/closed; วันเดิม counter เดิม; Admin ยกเลิกคิวเดิมหากไม่มีพนักงาน ไม่บันทึกบริการเท็จ.
OI-14 | Approved | 05 | Owner active; โอนสิทธิ์ด้วยความยินยอมหรือปิดกลุ่ม; กลับผ่านคำเชิญใหม่; ตรวจ Draft/หนี้/Pending/ข้อพิพาท.
OI-15 | Approved | Shared/02–05 | notifications In-App; UNIQUE (user_id,event_key).
OI-16 | Approved | 02/05/07 | หลักฐานหนึ่งไฟล์ต่อรายการ; เก็บ reference และตรวจสิทธิ์.
OI-17 | Approved | 03/07 | บังคับ lifecycle และ lock/revision; ห้ามข้ามการระงับ; ซ่อนหมดอายุและร้านถูกระงับ.
OI-18 | Approved | 02/06 | เชื่อม Static/Dynamic QR อิสระสำเร็จ ยอดก่อน Refund; Mini POS ใช้ Order เดิม.
OI-19 | Approved | 04/06/07 | Asia/Bangkok; เวลาสำเร็จแต่ละเหตุการณ์; aggregate ก่อน JOIN; Executive เฉพาะข้อมูลรวม.
OI-20 | Approved | 07 | Audit Log ตลอดโครงการ; append-only ตามสิทธิ์; ไม่เก็บข้อมูลลับ; Production retention นอกขอบเขต.
OI-21 | Approved | 02/05/06 | revision_no, lock, idempotency, reconciliation, wallet_sequence_no; rollback ไม่ย้อนผลภายนอก.
## Shared Service: notifications
notification_id (PK), user_id (FK → users), notification_type, title, message, event_key, created_at, read_at (?). users (1) → notifications (0..N); UNIQUE (user_id,event_key). แจ้งใกล้ถึงคิวหนึ่งครั้งต่อ ticket; เตือนหนี้ไม่เกินหนึ่งครั้งต่อวันต่อ share ไม่เตือน waived/paid/disputed; ไม่เก็บข้อมูลลับ; สร้างจากเหตุการณ์ที่ commit แล้วพร้อม deduplication; กลไกส่ง/retry อยู่ใน Physical Design.
Candidate Entities: 01=10, 02=12, 03=5, 04=4, 05=9, 06=5, 07=2, Shared=1 รวม 48. ถัดไป Entity Consolidation; ยังต้องตรวจ Cardinality, Normalization, ERD, Data Dictionary และ PostgreSQL.
# 7. Integrated Design | Phase 3 Entity Consolidation Register
ประวัติ Baseline เดิม: อนุมัติวันที่ 26 พฤศจิกายน 2569: คง 48 Entity ที่ไม่ซ้ำกัน เพิ่ม 0 รวม/ลบ 0; 230 FR และ 281 BR คงเดิม. อนุมัติเป็นฐานของ Integrated Logical ERD ไม่ใช่ Physical Schema ที่ผ่านการทดสอบ. ตรวจจาก Version หลัง Phase 2 ทั้ง 7 ระบบและ Shared Service. | ปัจจุบัน Logical Design V2 (Correction Phase 4): 49 Entities / 401 Attributes / 92 FK / 233 FR / 281 BR; ดูทะเบียนฉบับปรับปรุงใน Section นี้. Physical SQL เดิมไม่เปลี่ยน.
## 7.1 Final Entity Inventory (Logical Design V2)
01 User & Access Management | 10 Entities
01 | users | Master | บัญชีและสถานะยืนยันสมาชิก
02 | roles | Reference | บทบาทระดับระบบ
03 | user_roles | Junction | บทบาทของบัญชี
04 | permissions | Reference | รายการสิทธิ์ที่ระบบรองรับ
05 | role_permissions | Junction | สิทธิ์ของ Role
06 | merchants | Master | ร้านค้าที่ได้รับอนุมัติ
07 | merchant_staff | Junction | สมาชิกและบทบาทรายร้าน
08 | merchant_staff_permissions | Junction | สิทธิ์ย่อยรายร้าน
09 | merchant_applications | Workflow | คำขอและผลพิจารณาร้านค้า
10 | wallets | Master | กระเป๋าเงินส่วนตัว; 01 สร้างเมื่อยืนยันสมาชิก, 02 ควบคุมยอดและ Ledger
02 E-Wallet & Payment | 12 Entities
11 | banks | Reference | ข้อมูลอ้างอิงธนาคาร
12 | linked_cards | Master | บัตรจำลองที่ผูกกับบัญชี
13 | merchant_bank_accounts | Master | บัญชีรับเงินของร้าน
14 | merchant_qr_codes | Workflow | QR และสถานะการใช้
15 | top_ups | Transaction | ผลเติมเงิน
16 | payments | Transaction | ผลชำระจาก Wallet
17 | settlements | Transaction | ผลโอนให้ร้าน
18 | refund_requests | Workflow | คำขอคืนเงินต้นฉบับ
19 | refund_approvals | Workflow | คำอนุมัติที่มีผล
20 | refunds | Transaction | ผลดำเนินการคืนเงิน
21 | refund_attempts | History | ประวัติความพยายามคืนเงิน
22 | wallet_transactions | Ledger | เงินเข้าออก Wallet
03 Siam Today | 5 Entities
23 | news_posts | Content | ข่าวสาร
24 | promotions | Content | โปรโมชันร้าน
25 | merchant_categories | Reference | หมวดหมู่ร้าน
26 | merchant_category_assignments | Junction | ร้านกับหมวดหมู่
27 | content_moderation_events | History | ประวัติพิจารณาเนื้อหา
04 Queue Management | 4 Entities
28 | queue_settings | Configuration | ค่าคิวรายร้าน
29 | daily_queues | Workflow | ชุดคิวและ Capacity รายวัน
30 | queue_tickets | Workflow | คิวของสมาชิก
31 | queue_status_history | History | ประวัติสถานะคิว
05 Group Expense Management | 10 Entities
32 | expense_groups | Master | กลุ่มค่าใช้จ่าย
33 | group_members | Junction | ประวัติสมาชิกกลุ่ม
34 | group_invitations | Workflow | คำเชิญและผลตอบรับ
35 | group_expenses | Transaction | ค่าใช้จ่ายและผู้สำรองจ่าย
36 | expense_items | Detail | รายละเอียดสินค้า
37 | expense_shares | Detail | ส่วนแบ่ง หนี้ และ Waiver
38 | expense_item_allocations | Junction | การจัดสรรสินค้าต่อส่วนแบ่ง
39 | group_repayments | Transaction | ความพยายามชำระคืน
40 | expense_disputes | Workflow | ข้อพิพาทกลุ่ม
49 | group_ownership_transfers | Workflow | คำขอโอนเจ้าของกลุ่มและผลตอบรับ
06 Merchant Dashboard | 5 Entities
41 | merchant_products | Master | สินค้าและราคาปัจจุบัน
42 | sales | Transaction | หัวรายการขาย
43 | sale_items | Detail | รายละเอียดและราคา ณ เวลาขาย
44 | refund_request_items | Detail | รายละเอียดสินค้าที่ขอคืน
45 | refund_approval_items | Detail | รายละเอียดคืนที่อนุมัติจริง
07 Administration | 2 Entities
46 | audit_logs | History | ประวัติการใช้อำนาจและเข้าถึงข้อมูล
47 | refund_disputes | Workflow | ข้อพิพาทคืนเงินและคำตัดสิน
Shared Service | 1 Entities
48 | notifications | Service | การแจ้งเตือนและสถานะอ่าน
Classification: Master=7; Reference=4; Junction=7; Workflow=10; Transaction=7; History=4; Ledger=1; Content=2; Configuration=1; Detail=5; Service=1; รวม 49.
## 7.2 Merge & Separation Decisions
คงแยก users/wallets (ผู้ใช้บางประเภทไม่มี Wallet), merchant_applications/merchants (คำขอมีประวัติ), merchant_staff/user_roles (ขอบเขตร้านกับระบบ), payments/settlements (ผลการหักและโอนแยกกัน), refund_approvals/refunds/refund_attempts (การอนุมัติ ผล และความพยายาม), refund_requests/refund_disputes และ refund_request_items/refund_approval_items (รักษาคำขอเดิม).
คงแยก news_posts/promotions (ข้อมูลและวงจรเผยแพร่), queue_settings/merchants (ร้านอาจไม่ใช้คิว), group_members/group_invitations (คำเชิญไม่ใช่การเป็นสมาชิก), expense_shares/group_repayments (หนี้กับความพยายาม), sales/payments (Order อาจไม่มี Payment และกลับกัน), audit_logs/ประวัติธุรกิจ (วัตถุประสงค์ต่างกัน). ไม่รวม expense_items กับ sale_items เพราะค่าใช้จ่ายกลุ่มอาจเกิดนอกระบบ.
## 7.3 Source of Truth
users: บัญชี/การยืนยันสมาชิก; user_roles: บทบาทบัญชี; role_permissions: สิทธิ์ระดับระบบ; merchant_staff และ merchant_staff_permissions: ขอบเขตและสิทธิ์รายร้าน; merchants: สถานะร้าน; merchant_applications: คำขอและผลพิจารณา.
wallets.balance: ยอดคงเหลือปัจจุบันสำหรับตรวจสอบก่อนชำระ; wallet_transactions: หลักฐานเงินเข้าออกและฐานตรวจสอบยอดสะสม. อัปเดตพร้อมกันใน transaction; ถ้ายอดไม่ตรงกันให้ตรวจสอบสาเหตุ ไม่แก้ยอดโดยพลการ. top_ups/payments/settlements: ผลเติม/ชำระ/โอนตามลำดับ.
refund_requests/refund_request_items: ยอดและจำนวนที่ร้องขอ; refund_approvals/refund_approval_items: ยอดและจำนวนอนุมัติ; refunds: ผลคืนเงิน; refund_attempts: ผลแต่ละครั้ง. จำนวนคืนจริงอ้าง approval items เฉพาะ Refund succeeded.
merchant_products: ชื่อ/ราคาปัจจุบัน; sale_items: ข้อมูล ณ เวลาขาย; sales: รายการขาย; queue_tickets: สถานะคิวปัจจุบัน; queue_status_history: ประวัติ; queue_settings: ค่าตั้งต้น; daily_queues: ค่าใช้จริงรายวัน.
expense_shares: หนี้และผล waived; group_repayments: ผลชำระคืน; expense_disputes: ข้อพิพาทกลุ่ม; refund_disputes: ผลตัดสินข้อพิพาทคืนเงิน; news_posts/promotions: สถานะเผยแพร่; content_moderation_events: ประวัติพิจารณา; audit_logs: ประวัติใช้อำนาจและ consent/revoke; notifications: การแจ้งเตือนผู้รับ; expense_groups.owner_user_id = เจ้าของปัจจุบัน; group_ownership_transfers = สถานะคำขอโอน; Audit = หลักฐานเหตุการณ์
Ownership: wallets นับใน 01 เพียงครั้งเดียว แต่ 02 ควบคุมยอด; Refund หลักอยู่ 02, รายละเอียดสินค้า 06, ข้อพิพาท 07; notifications เป็น Shared Service ไม่เป็นของระบบใดระบบหนึ่ง.
## 7.4 Attribute Redundancy Review
ไม่เพิ่ม payments.merchant_id/user_id (อ่านผ่าน QR/Wallet), refund_disputes.payment_id, refunds.refund_request_id/wallet_id (ผ่านคำอนุมัติและคำขอ), refund_approval_items.sale_item_id, queue_tickets ชื่อสมาชิก/ร้าน, expense_shares.user_id, expense_item_allocations.group_member_id, merchant_staff_permissions.merchant_id/user_id; รักษา FK ต้นทางไม่ซ้ำ.
คงข้อมูลที่จำเป็นอย่างตั้งใจ: wallets.balance, ledger.balance_before/balance_after, sale_items.product_name_snapshot/unit_price, daily_queues.service_capacity, expense_shares.allocated_amount, merchant_qr_codes.amount, refunds.amount (ต้องตรง approved_amount). Snapshot หรือยอดคงเหลือที่เก็บซ้ำต้องรักษาความสอดคล้อง; ทบทวน Functional Dependencies ใน Phase 5; คง group_ownership_transfers.group_id เพื่อขอบเขตและหนึ่ง pending ต่อกลุ่ม; ต้องตรง membership ทั้งสอง; wallets.currency_code ค่าคงที่ THB ตาม SR-21
คำนวณจากข้อมูลต้นทาง: ยอดขายสุทธิ จำนวนสินค้าขายสุทธิ หนี้ค้าง ยอด waived จำนวนคิวก่อนหน้า เวลาให้บริการเฉลี่ย และสถานะหมดอายุ QR/โปรโมชัน. ไม่เก็บตาราง Dashboard/Report ซ้ำ; subtotal_amount, item_total และ header totals ทบทวนการจัดเก็บหรือคำนวณใน Phase 5.
## 7.5 Key & Cross-Table Validation Register
EC-01 merchants.application_id เป็น FK/UQ ต่อคำขอ
EC-02 merchant_staff_id เป็น PK ของสมาชิกแต่ละร้าน; สิทธิ์ย่อยอ้างสมาชิกนั้น
EC-03 owner_user_id ต้องเป็นสมาชิก active ของกลุ่มเดียวกัน
EC-04 expense_item_allocations เชื่อม item/share ของ expense เดียวกัน
EC-05 QR และ Order ต้องเป็นร้านเดียวกัน
EC-06 Payment กับ Order ต้องตรงยอด ร้านค้า และ Order ต้นทาง
EC-07 รายละเอียดอนุมัติและข้อพิพาทต้องอ้างคำขอเดียวกัน
EC-08 Waiver ต้องอ้างข้อพิพาท expense เดียวกันและ consent ตรงส่วนแบ่ง
EC-09 Ledger มีแหล่งธุรกรรมเพียงหนึ่งและ Wallet/amount/type ถูกต้อง
EC-10 Moderation อ้างข่าวหรือโปรโมชันเพียงหนึ่งรายการ
## 7.6 Approved Technical Clarifications & Next Phase
ระบบ 01 ยังต้องจัดทำ Data Dictionary เต็มของ 10 Entity ใน Phase 7; Phase 4 เสนอ PK/FK และ optionality เบื้องต้นก่อน. คำอนุมัติร้านค้าและ Admin ต้องจองยอด/จำนวนและสร้าง refund_approvals, refund_approval_items (ถ้ามี), refunds ใน transaction เดียวกัน; ใช้ lock Payment และคงคำขอเดิม. content_moderation_events เพิ่ม revision_no ของเนื้อหาฉบับที่พิจารณา. Debt Waiver ตรวจ consent ของทั้งสองฝ่ายให้ตรง share/dispute/amount ผ่านบริการที่ได้รับอนุญาต; ผู้ใช้ไม่เขียน Audit Log โดยตรง.
ไม่สร้าง admins, executives, customers, merchant_wallets, reversals, debt_waivers, dashboards, reports, attachments, inventory, coupons, financial_accounts แยกในขอบเขตนี้. ข้อเสนอ Phase 4: ตรวจความสัมพันธ์โดยตรงทุก FK, minimum/maximum cardinality, uniqueness, lifecycle, ข้อจำกัดข้ามตารางและวงจร FK; ยังไม่ทดสอบ PostgreSQL. การเปลี่ยนแบบใหม่ใน Phase 4 ต้องอนุมัติก่อนบันทึก.
# 8. Integrated Design | Phase 4 Relationship & Cardinality Register
ประวัติ Baseline เดิม: อนุมัติวันที่ 26 พฤศจิกายน 2569: 48 Entities, 89 Direct FK Relationships, 230 FR, 281 BR. นับตามตารางที่ถือ FK; ไม่นับความสัมพันธ์ทางอ้อมหรือ polymorphic target ของ audit_logs. ยังไม่ใช่ผลทดสอบ PostgreSQL. | ปัจจุบัน Logical Design V2 (Correction Phase 4): 49 Entities / 401 Attributes / 92 FK / 233 FR / 281 BR; ดูทะเบียนฉบับปรับปรุงใน Section นี้. Physical SQL เดิมไม่เปลี่ยน.
## 8.1 Primary Key & Foreign Key Inventory
รูปแบบ: Entity | PK | FK→Parent; ? = nullable (ฝั่งลูกอ้าง parent 0..1), ไม่มี ? = parent 1; UQ = parent มีลูก 0..1 มิฉะนั้น 0..N. Minimum ที่บังคับตามธุรกิจระบุแยกใน 8.4. PK ผสมแสดงด้วยเครื่องหมายจุลภาค.
01 User & Access | 10 Entities | 13 FK
users | PK: user_id | FK: ไม่มี
roles | PK: role_id | FK: ไม่มี
permissions | PK: permission_id | FK: ไม่มี
user_roles | PK: user_id, role_id | FK: user_id→users; role_id→roles
role_permissions | PK: role_id, permission_id | FK: role_id→roles; permission_id→permissions
merchants | PK: merchant_id | FK: application_id→merchant_applications UQ
merchant_staff | PK: merchant_staff_id | FK: merchant_id→merchants; user_id→users
merchant_staff_permissions | PK: merchant_staff_id, permission_id | FK: merchant_staff_id→merchant_staff; permission_id→permissions; granted_by_user_id→users
merchant_applications | PK: application_id | FK: applicant_user_id→users; reviewed_by_user_id→users ?
wallets | PK: wallet_id | FK: user_id→users UQ
02 E-Wallet & Payment | 12 Entities | 24 FK
banks | PK: bank_id | FK: ไม่มี
linked_cards | PK: card_id | FK: user_id→users; bank_id→banks
merchant_bank_accounts | PK: bank_account_id | FK: merchant_id→merchants; bank_id→banks
merchant_qr_codes | PK: qr_code_id | FK: merchant_id→merchants; sale_id→sales ?
top_ups | PK: top_up_id | FK: wallet_id→wallets; card_id→linked_cards ?
payments | PK: payment_id | FK: wallet_id→wallets; qr_code_id→merchant_qr_codes
settlements | PK: settlement_id | FK: payment_id→payments UQ; bank_account_id→merchant_bank_accounts
refund_requests | PK: refund_request_id | FK: payment_id→payments; reviewed_by_user_id→users ?
refund_approvals | PK: refund_approval_id | FK: refund_request_id→refund_requests UQ; approved_by_user_id→users; refund_dispute_id→refund_disputes ? UQ
refunds | PK: refund_id | FK: refund_approval_id→refund_approvals UQ
refund_attempts | PK: refund_attempt_id | FK: refund_id→refunds
wallet_transactions | PK: wallet_transaction_id | FK: wallet_id→wallets; top_up_id→top_ups ? UQ; payment_id→payments ? (max 2, unique per type); refund_id→refunds ? UQ; repayment_id→group_repayments ? UQ
03 Siam Today | 5 Entities | 8 FK
news_posts | PK: news_post_id | FK: created_by_user_id→users
promotions | PK: promotion_id | FK: merchant_id→merchants; created_by_user_id→users
merchant_categories | PK: category_id | FK: ไม่มี
merchant_category_assignments | PK: merchant_id, category_id | FK: merchant_id→merchants; category_id→merchant_categories
content_moderation_events | PK: moderation_event_id | FK: news_post_id→news_posts ?; promotion_id→promotions ?; performed_by_user_id→users
04 Queue Management | 4 Entities | 7 FK
queue_settings | PK: merchant_id | FK: merchant_id→merchants UQ (PK); updated_by_user_id→users
daily_queues | PK: daily_queue_id | FK: merchant_id→queue_settings
queue_tickets | PK: queue_ticket_id | FK: daily_queue_id→daily_queues; user_id→users
queue_status_history | PK: queue_status_history_id | FK: queue_ticket_id→queue_tickets; performed_by_user_id→users
05 Group Expense | 10 Entities | 25 FK
expense_groups | PK: group_id | FK: owner_user_id→users
group_members | PK: group_member_id | FK: group_id→expense_groups; user_id→users
group_invitations | PK: invitation_id | FK: group_id→expense_groups; invited_by_user_id→users; invited_user_id→users
group_expenses | PK: expense_id | FK: group_id→expense_groups; payer_member_id→group_members; merchant_id→merchants ?
group_ownership_transfers | PK: transfer_id | FK: group_id→expense_groups; proposed_by_member_id→group_members; proposed_to_member_id→group_members
expense_items | PK: expense_item_id | FK: expense_id→group_expenses
expense_shares | PK: expense_share_id | FK: expense_id→group_expenses; group_member_id→group_members; waiver_dispute_id→expense_disputes ?; waiver_approved_by_user_id→users ?
expense_item_allocations | PK: expense_item_id, expense_share_id | FK: expense_item_id→expense_items; expense_share_id→expense_shares
group_repayments | PK: repayment_id | FK: expense_share_id→expense_shares; card_id→linked_cards; recipient_wallet_id→wallets
expense_disputes | PK: dispute_id | FK: expense_id→group_expenses; reported_by_member_id→group_members; resolved_by_user_id→users ?
06 Merchant Dashboard | 5 Entities | 10 FK
merchant_products | PK: product_id | FK: merchant_id→merchants
sales | PK: sale_id | FK: merchant_id→merchants; created_by_user_id→users; payment_id→payments ? UQ
sale_items | PK: sale_item_id | FK: sale_id→sales; product_id→merchant_products
refund_request_items | PK: refund_request_item_id | FK: refund_request_id→refund_requests; sale_item_id→sale_items
refund_approval_items | PK: refund_approval_item_id | FK: refund_approval_id→refund_approvals; refund_request_item_id→refund_request_items UQ
07 Administration | 2 Entities | 4 FK
audit_logs | PK: audit_log_id | FK: performed_by_user_id→users
refund_disputes | PK: refund_dispute_id | FK: refund_request_id→refund_requests; submitted_by_user_id→users; resolved_by_user_id→users ?
Shared Service | 1 Entities | 1 FK
notifications | PK: notification_id | FK: user_id→users
## 8.2 Junction & Key Constraints
M:N ผ่าน 7 Junction: user_roles, role_permissions, merchant_staff, merchant_staff_permissions, merchant_category_assignments, group_members, expense_item_allocations. sale_items, expense_shares, refund_request_items เป็น associative details ที่มีข้อมูลธุรกิจเพิ่ม.
Unique: users.email (เปรียบเทียบไม่สนตัวพิมพ์), roles.role_name, permissions.permission_code, wallets.user_id, merchants.application_id, banks.bank_code, merchant_qr_codes.qr_token, settlements.payment_id, refund_approvals.refund_request_id และ refund_dispute_id เมื่อไม่ NULL, refunds.refund_approval_id, merchant_categories.category_name, daily_queues(merchant_id,queue_date), queue_tickets(daily_queue_id,queue_number), expense_shares(expense_id,group_member_id), sales.payment_id เมื่อไม่ NULL, refund_request_items(refund_request_id,sale_item_id), refund_approval_items.refund_request_item_id, notifications(user_id,event_key), wallet_transactions(wallet_id,wallet_sequence_no); idempotency keys ตามแบบเดิม. ป้องกันรหัสสมาชิกที่ยืนยันแล้วซ้ำตามประเภท/ขอบเขตที่กำหนดใน Data Dictionary.
Partial Unique: merchant_staff active ต่อร้าน/ผู้ใช้; linked_cards ที่ card_status=active และ is_default=true ไม่เกินหนึ่งต่อผู้ใช้ (active หลายใบได้); merchant_bank_accounts active ต่อร้าน; queue_tickets waiting/called/serving ต่อ daily_queue/user; group_members active ต่อ group/user; group_invitations pending ต่อ group/invited_user; group_repayments pending/succeeded ต่อ expense_share; refund_attempts pending/succeeded ต่อ refund; refund_disputes open/under_review ต่อ refund_request. Ledger จำกัด top_up_id, refund_id, repayment_id ไม่ซ้ำและ payment_id + transaction_type ไม่ซ้ำ; group_ownership_transfers pending ต่อ group_id; linked_cards active ต่อ (user_id,bank_id,card_token) ตาม SR-20; conditional unique ไม่ใช่ candidate key ทั้ง relation
การจำกัดคำอนุมัติค้างหนึ่งต่อ Payment และ Payment ที่ยังดำเนินการ/สำเร็จต่อ Order ต้องตรวจข้ามตารางและ lock ไม่ใช้ Unique ของ FK เพียงอย่างเดียว.
## 8.3 Cross-Table Validation
RV-01 Merchant Ownership: QR, Order, sale_items.product, Payment, Settlement.bank_account ต้องเป็นร้านเดียวกัน; ยอดและ Order ต้นทางต้องตรง; Static/Dynamic QR อิสระเชื่อมย้อนหลังได้เฉพาะ Payment ที่ไม่ถูกเชื่อมและสำเร็จ.
RV-02 Group Membership: เฉพาะ group active ที่ owner ต้องเป็น membership active (account status แยกตาม SR-06); closed คง Owner ในอดีตโดยไม่บังคับ membership active (P5-04); payer/share/reporter ต้องอยู่ group เดียวกัน; allocation item/share ต้องอยู่ expense เดียวกัน; repayment.card เป็นของลูกหนี้และ wallet เป็นของผู้สำรองจ่าย; transfer membership ทั้งสองอยู่กลุ่มเดียวกันและคนละ user; ผู้เสนอเป็น Owner ปัจจุบันเมื่อเสนอและตอบรับ; ตรวจบัญชี/สมาชิก active; accepted เปลี่ยน owner และ audit ร่วม Transaction
RV-03 Refund: dispute, approval, request item และ approval item ต้องเป็นคำขอเดียวกัน; Refund ปกติพิจารณาโดยผู้มี review_refund_requests ของร้านคู่กรณีตาม scope; Refund Dispute พิจารณาโดย Admin ที่มี resolve_refund_disputes และไม่มีส่วนได้เสียตาม SR-05 (P5-03); ยอด/จำนวนไม่เกินคำขอและเพดานคงเหลือ รวมยอดที่สำรอง; จองยอดภายใต้ lock Payment.
RV-04 Waiver: dispute อยู่ expense เดียวกัน, consent สองฝ่ายตรง share/amount, ห้าม pending/paid → waived; ไม่มี Ledger; ตรวจ consent ล่าสุดตรง share/dispute/amount; locked expense, ไม่มี repayment pending/succeeded; ล้าง consent ที่หมดผลตาม SR-15
RV-05 Moderation: FK news_post_id หรือ promotion_id เพียงหนึ่ง; revision_no ตรงฉบับที่พิจารณา; ตรวจ transition และสิทธิ์.
RV-06 Ledger: เลือก FK ต้นทางเพียงหนึ่งและตรง transaction_type (top_up/payment/reversal/refund/group_repayment); wallet และ amount ตรงต้นทาง; before/after ต่อเนื่องและยอดไม่ติดลบ. Payment มี Ledger 0..2 (หักหนึ่งและ reversal หนึ่ง); reversal ต้องมีการหักเดิมและ Settlement ล้มเหลวแน่ชัด; top_up/refund/repayment succeeded มีเครดิตหนึ่งรายการ. ใช้ CHECK/UNIQUE สำหรับกฎในแถวและ transaction/locking สำหรับกฎข้ามแถว.
## 8.4 Conditional Cardinality & Lifecycle
สมาชิกยืนยันแล้วมี Wallet 1; คำขอร้าน approved มี Merchant 1 และร้านมี Owner ที่ได้รับสิทธิ์อย่างน้อยหนึ่งคน; Payment ที่หักยอดแล้วมี Settlement 1; Refund Request ได้รับอนุมัติมี Approval 1; Approval กับ Refund เป็น 1:1 หลัง commit (สร้างร่วมกัน); Refund succeeded มี Ledger 1; Refund pending/failed ที่ยัง retry ได้คงยอดสำรอง.
Sale draft อาจไม่มี sale_items; ก่อน QR Mini POS และเมื่อ completed ต้องมีรายละเอียดอย่างน้อยหนึ่ง; completed มี Payment สำเร็จหนึ่ง; Payment ที่รับผ่าน QR อิสระอาจไม่มี Sale. Group Expense confirmed มี shares รวมตรงยอด; Paid share มี repayment succeeded หนึ่ง; group active มีสมาชิกอย่างน้อยหนึ่งและ Owner membership active; group closed คง Owner ในอดีต; Queue Ticket มี history อย่างน้อยหนึ่งตั้งแต่สร้าง; FK cardinality แสดง physical 0..N หรือ 0..1 ของฝั่งลูก; business minima แยก; Active group ต้องมี Owner membership active แต่ account status แยก; transfer pending ไม่เกินหนึ่งต่อ group
Group Expense ที่ไม่มีส่วนแบ่งต้องชำระคืนให้ completed ได้หลังตรวจยอดและยืนยัน โดยไม่สร้าง repayment ปลอมหรือบังคับ locked; ไม่มี Pending/ข้อพิพาทเปิด. Debt Waiver ใช้กฎเดิมที่อนุมัติ.
## 8.5 Circular Relationships & Referential Integrity
วงจร sales.payment_id → payments.qr_code_id → merchant_qr_codes.sale_id → sales จัดการโดยสร้าง sales (payment_id NULL), QR, Payment และเชื่อม payment_id เมื่อ Payment/Settlement สำเร็จ; เพิ่ม FK หลังสร้างตารางใน Physical Design. FK อื่นที่อ้างข้อมูลข้ามระบบกำหนดลำดับสร้างตารางตาม dependency.
Default จำกัดการลบที่กระทบประวัติ; ใช้การเปลี่ยนสถานะของ users, merchants, products, cards, groups/members, queue; ไม่ลบหรือแก้ผลธุรกรรมเดิม; audit_logs append-only ตามสิทธิ์; ลบความสัมพันธ์ปัจจุบันได้เฉพาะไม่ทำลายประวัติและ audit ตามความจำเป็น. Referential Actions ราย FK ใน Phase 8; ไม่ใช้ CASCADE โดยทั่วไป; FK ใหม่สามรายการ RESTRICT; ห้ามลบ membership/group ที่ทำลายประวัติโอน
## 8.6 Next Phase
Phase 5: ตรวจ functional dependencies, 1NF/2NF/3NF/BCNF ตาม candidate keys ที่กำหนด; ทบทวน Snapshot, derived attributes และ denormalization. ข้อมูลระบบ 01 ยังเป็น preliminary attribute set และต้องยืนยัน Data Dictionary ใน Phase 7. ยังไม่ทดสอบ constraints/concurrency บน PostgreSQL.
# 9. Integrated Design | Phase 5 Normalization Register
ประวัติ Baseline เดิม: อนุมัติ 26 พฤศจิกายน 2569; 48 Entity, 89 FK, 230 FR, 281 BR คงเดิม. 3NF เป็นเป้าหมายหลัก; BCNF เมื่อ FD รองรับ. ผลเป็นการประเมินจากแบบและกฎที่มีอยู่ ไม่ใช่การพิสูจน์ครบทุก FD หรือผลทดสอบ PostgreSQL; ระบบ 01 ยังมี Attribute เบื้องต้น. | ปัจจุบัน Logical Design V2 (Correction Phase 4): 49 Entities / 401 Attributes / 92 FK / 233 FR / 281 BR; ดูทะเบียนฉบับปรับปรุงใน Section นี้. Physical SQL เดิมไม่เปลี่ยน.
## 9.1 Functional Dependencies Inventory
ทุก PK และ candidate key ที่มีผลทุกแถวกำหนด non-key attributes ทั้งหมด; ตารางต่อไปนี้ระบุ determinant หลักและข้อสังเกต. Unique แบบ nullable/partial ไม่ถือเป็น candidate key ของทุกแถว. BCNF* หมายถึงยังไม่พบ FD ที่ขัดกับ BCNF ใน attribute set ที่ตรวจ ไม่ใช่การรับรอง; ต้องตรวจ conditional FD และกฎข้ามตารางแยก.
users | user_id ; email (case-insensitive) → attributes ของ Entity | BCNF* (เบื้องต้น)
roles | role_id ; role_name → attributes ของ Entity | BCNF* (เบื้องต้น)
permissions | permission_id ; permission_code → attributes ของ Entity | BCNF* (เบื้องต้น)
user_roles | user_id, role_id → attributes ของ Entity | BCNF* (เบื้องต้น)
role_permissions | role_id, permission_id → attributes ของ Entity | BCNF* (เบื้องต้น)
merchants | merchant_id ; application_id → attributes ของ Entity | BCNF* (เบื้องต้น)
merchant_staff | merchant_staff_id → attributes ของ Entity | BCNF* (เบื้องต้น)
merchant_staff_permissions | merchant_staff_id, permission_id → attributes ของ Entity | BCNF* (เบื้องต้น)
merchant_applications | application_id → attributes ของ Entity | BCNF* (เบื้องต้น)
wallets | wallet_id ; user_id → attributes ของ Entity | BCNF* (เบื้องต้น)
banks | bank_id ; bank_code → attributes ของ Entity | BCNF* (เบื้องต้น)
linked_cards | card_id → attributes ของ Entity | BCNF* (เบื้องต้น)
merchant_bank_accounts | bank_account_id → attributes ของ Entity | BCNF* (เบื้องต้น)
merchant_qr_codes | qr_code_id ; qr_token → attributes ของ Entity | BCNF* (เบื้องต้น)
top_ups | top_up_id ; idempotency_key → attributes ของ Entity | BCNF* (เบื้องต้น)
payments | payment_id ; idempotency_key → attributes ของ Entity | BCNF* (เบื้องต้น)
settlements | settlement_id ; payment_id, idempotency_key → attributes ของ Entity | BCNF* (เบื้องต้น)
refund_requests | refund_request_id → attributes ของ Entity | BCNF* (เบื้องต้น)
refund_approvals | refund_approval_id ; refund_request_id → attributes ของ Entity | BCNF* (เบื้องต้น)
refunds | refund_id ; refund_approval_id ; idempotency_key → attributes ของ Entity | BCNF* (เบื้องต้น)
refund_attempts | refund_attempt_id ; idempotency_key → attributes ของ Entity | BCNF* (เบื้องต้น)
wallet_transactions | wallet_transaction_id ; (wallet_id,wallet_sequence_no) → attributes ของ Entity | (balance_before,transaction_type,amount) → balance_after; derived; sequence and cross-row continuity
news_posts | news_post_id → attributes ของ Entity | BCNF* (เบื้องต้น)
promotions | promotion_id → attributes ของ Entity | BCNF* (เบื้องต้น)
merchant_categories | category_id ; category_name → attributes ของ Entity | BCNF* (เบื้องต้น)
merchant_category_assignments | merchant_id, category_id → attributes ของ Entity | BCNF* (เบื้องต้น)
content_moderation_events | moderation_event_id → attributes ของ Entity | BCNF* (เบื้องต้น)
queue_settings | merchant_id → attributes ของ Entity | BCNF* (เบื้องต้น)
daily_queues | daily_queue_id ; (merchant_id,queue_date) → attributes ของ Entity | BCNF* (เบื้องต้น)
queue_tickets | queue_ticket_id ; (daily_queue_id,queue_number) → attributes ของ Entity | BCNF* (เบื้องต้น)
queue_status_history | queue_status_history_id → attributes ของ Entity | BCNF* (เบื้องต้น)
expense_groups | group_id → attributes ของ Entity | BCNF* (เบื้องต้น)
group_members | group_member_id → attributes ของ Entity | BCNF* (เบื้องต้น)
group_invitations | invitation_id → attributes ของ Entity | BCNF* (เบื้องต้น)
group_expenses | expense_id → attributes ของ Entity | BCNF* (เบื้องต้น)
group_ownership_transfers | transfer_id → attributes อื่นทั้งหมด | proposed_by_member_id → group_id; proposed_to_member_id → group_id; controlled redundancy ไม่ใช่ strict 3NF/BCNF
expense_items | expense_item_id → attributes ของ Entity | (quantity,unit_price) → item_total; derived
expense_shares | expense_share_id ; (expense_id,group_member_id) → attributes ของ Entity | BCNF* (เบื้องต้น)
expense_item_allocations | expense_item_id, expense_share_id → attributes ของ Entity | BCNF* (เบื้องต้น)
group_repayments | repayment_id ; idempotency_key → attributes ของ Entity | expense_share_id → amount, recipient_wallet_id under locked full-share policy; controlled denormalization, not strict 3NF/BCNF
expense_disputes | dispute_id → attributes ของ Entity | BCNF* (เบื้องต้น)
merchant_products | product_id → attributes ของ Entity | BCNF* (เบื้องต้น)
sales | sale_id → attributes ของ Entity | (subtotal_amount,discount_amount) → total_amount; derived; header subtotal/discount validated against detail
sale_items | sale_item_id → attributes ของ Entity | (quantity,unit_price) → subtotal_amount; (subtotal_amount,discount_amount) → total_amount; derived
refund_request_items | refund_request_item_id ; (refund_request_id,sale_item_id) → attributes ของ Entity | BCNF* (เบื้องต้น)
refund_approval_items | refund_approval_item_id ; refund_request_item_id → attributes ของ Entity | BCNF* (เบื้องต้น)
audit_logs | audit_log_id → attributes ของ Entity | BCNF* (เบื้องต้น)
refund_disputes | refund_dispute_id → attributes ของ Entity | BCNF* (เบื้องต้น)
notifications | notification_id ; (user_id,event_key) → attributes ของ Entity | BCNF* (เบื้องต้น)
## 9.2 Decision Register
NF-01 | expense_items.item_total = quantity × unit_price; derived.
NF-02 | sale_items.subtotal_amount = quantity × unit_price; total_amount = quantity × unit_price − discount_amount; derived.
NF-03 | sales.total_amount = subtotal_amount − discount_amount; derived. คง subtotal_amount และ discount_amount ที่ยืนยันแล้วและตรวจผลรวมรายละเอียดก่อนล็อก.
NF-04 | wallet_transactions.balance_after = balance_before ± amount ตาม transaction_type; derived. คง balance_before snapshot; ตรวจความต่อเนื่องของ wallet_sequence_no และ wallets.balance.
NF-05 | คง group_repayments.amount และ recipient_wallet_id เป็นหลักฐานคำสั่งชำระ; ตรวจตรง allocated_amount และ Wallet ผู้สำรองจ่ายก่อนเริ่ม; ห้ามแก้หลังเริ่ม. Controlled denormalization ไม่ใช่ strict 3NF/BCNF.
NF-06 | คง sale_items.product_name_snapshot/unit_price, daily_queues.service_capacity, merchant_qr_codes.amount, expense_shares.allocated_amount, refunds.amount; คงประวัติคำขอร้านค้าแยกข้อมูลปัจจุบัน และ moderation revision/Audit JSONB snapshot. refunds.amount ต้องตรง approved_amount.
NF-07 | คง wallets.balance และ daily_queues.last_queue_number เป็นยอดสะสม/counter ภายใต้ transaction และ lock; ตรวจผลเทียบข้อมูลต้นทาง.
NF-08 | Dashboard คำนวณจาก Entity ต้นทาง แยก aggregate ก่อน JOIN; ไม่สร้างตารางสรุปซ้ำ.
NF-09 | คง group_ownership_transfers.group_id เพื่อ scope และ pending unique; FD ของ membership ทั้งสองกำหนด group_id; controlled redundancy; ตรวจข้ามตาราง.
NF-10 | wallets.currency_code = THB ค่าคงที่ในขอบเขตต้นแบบ; บันทึก constant dependency; ไม่อ้าง strict BCNF.
## 9.3 Normal Form & Integrity Notes
Composite PK 5 ตาราง: user_roles, role_permissions, merchant_staff_permissions, merchant_category_assignments, expense_item_allocations; ไม่พบ partial dependency จาก attribute set ปัจจุบัน. 2NF ตรวจทุก candidate key ไม่ใช่ PK เท่านั้น. 3NF: nontrivial FD X→A ต้องมี X เป็น superkey หรือ A เป็น prime attribute; BCNF: X ต้องเป็น superkey. Derived attribute ยังเป็น FD หากนับเป็นคอลัมน์ relation; generated column ควบคุมค่า ไม่ทำให้ FD หายไป. Phase 8 เลือก generated หรือ query; PostgreSQL generated expression ไม่ควรอ้าง generated column อื่นโดยตรง จึงใช้สูตรจาก base fields; Nullable Unique และ Conditional Unique ไม่ใช่ candidate key ของทุกแถว; ดู SR-21
ไม่เก็บชื่อธนาคาร/ร้าน/ผู้ใช้ซ้ำในตารางธุรกรรมที่อ่านผ่าน FK ได้; ไม่เก็บรายการหลายค่าในคอลัมน์แทน junction. JSONB audit เป็น snapshot แบบมีขอบเขต ไม่ใช้แทนข้อมูลสัมพันธ์หลัก. 4NF ตรวจ independent multivalued dependencies; ยังไม่พบเหตุให้แยก 5NF/6NF ในต้นแบบ; ไม่อ้างว่าพิสูจน์ครบแล้ว.
ข้อสังเกตเพิ่มเติมสำหรับ Phase 7–8: conditional dependencies เช่น QR ที่ผูก sale ต้องมี merchant เดียวกัน, ledger source/type ต้องตรงต้นทาง, approval_source สอดคล้อง dispute, requested/approved totals เท่ากับ detail + amount-only. ไม่รับรองว่า 43 ตารางที่ไม่มี derived/redundancy หลักผ่าน BCNF แน่นอน; ต้องยืนยัน attribute set และ FD ตาม business rules. ไม่เปลี่ยน Entity/FK ในขั้นนี้.
Phase 6: จัดทำ Integrated ERD และ ERD รายระบบตามทะเบียน 89 FK; แสดง derived attributes และ conditional cardinality; Attribute ที่ระบบ 01 ยังไม่กำหนดชัดเจนเป็น preliminary และจะยืนยันใน Phase 7. ยังไม่ทดสอบ constraints/concurrency.
# 10. Integrated Design | Phase 6 Integrated Logical ERD
ประวัติ Baseline เดิม: อนุมัติ 26 พฤศจิกายน 2569: Integrated Logical ERD 48 Entities, 89 direct FK relationships; 7 ระบบและ Shared Service รวมแผนภาพ 9 ฉบับ. ใช้ Crow's Foot; คง Entity และ FK ที่อนุมัติใน Phase 3–5 ไม่เพิ่มหรือลบ. ผลตรวจนับ Phase 6 เป็นการตรวจแบบ ไม่ใช่การทดสอบฐานข้อมูลจริง. | ปัจจุบัน Logical Design V2 (Correction Phase 4): 49 Entities / 401 Attributes / 92 FK / 233 FR / 281 BR; ดูทะเบียนฉบับปรับปรุงใน Section นี้. Physical SQL เดิมไม่เปลี่ยน.
## 10.1 Diagram Inventory & Files
00 Integrated: 49 Entities, 92 FK (ภาพรวม PK/FK)
01 User & Access: 10 Entities, 13 FK
02 E-Wallet & Payment: 12 Entities, 24 FK
03 Siam Today: 5 Entities, 8 FK
04 Queue Management: 4 Entities, 7 FK
05 Group Expense: 10 Entities, 25 FK
06 Merchant Dashboard: 5 Entities, 10 FK
07 Administration: 2 Entities, 4 FK
08 Shared Service: 1 Entity, 1 FK
แต่ละ ERD รายระบบแสดง Entity เจ้าของระบบพร้อม external reference stubs สีเทา; เส้นซ้ำข้ามแผนภาพไม่นับเพิ่มใน 92 FK. V2: displayed FK 00=92, 01=45, 02=29, 03=8, 04=7, 05=26, 06=11, 07=5, 08=1.
ไฟล์ฉบับอนุมัติจาก Phase 6: Siam_EWallet_Logical_ERD.html (เปิดดู 9 แผนภาพ), Siam_EWallet_Integrated_ERD.svg (ภาพรวม), Siam_EWallet_ERD_SVG_and_Source.zip (SVG, DOT และ schema.txt); ไฟล์ภาพแยกจาก Google Docs ไม่ได้ฝังในเอกสารนี้. | ฉบับ Logical V2: Siam_EWallet_Logical_ERD_V2.html และ ERD/ SVG+DOT ทั้ง 9 ใน Siam_EWallet_Logical_Design_V2.zip; แยกต้นฉบับเดิม.
## 10.2 Reading Convention & Conditional Rules
PK = Primary Key, FK = Foreign Key, UQ = Unique, ? = nullable, D = Derived. Attribute ระบบ 01 ยืนยันใน Data Dictionary V2 แล้ว ไม่ใช้ [P]. Composite/partial unique ดู 8.2; cross-table 8.3; business conditional minima 8.4; เส้น ERD ใช้ physical FK cardinality.
Refund Approval → Refund เป็น 1:1 หลัง commit; Queue Ticket → Status History 1:N ตั้งแต่สร้าง; Expense Group → Group Members อย่างน้อยหนึ่งเมื่อสร้างกลุ่มสำเร็จ; Payment → Wallet Transactions สูงสุด 2 รายการตามประเภท payment/reversal. FK source ของ Ledger และ Moderation ใช้ XOR; audit_logs.target_entity/target_id ไม่ใช่ FK.
Derived: wallet_transactions.balance_after, expense_items.item_total, sales.total_amount, sale_items.subtotal_amount, sale_items.total_amount. คง Snapshot และ controlled denormalization ตาม Phase 5.
วงจร sales → payments → merchant_qr_codes → sales จัดลำดับ insert/update ตาม Phase 4; ไม่สร้าง FK ทางอ้อมซ้ำ. ERD แสดง FK โดยตรง ไม่ได้แทนเงื่อนไขธุรกิจทั้งหมด.
## 10.3 Reproducible Relationship Source (Mermaid)
erDiagram
    users ||--o{ user_roles : user_id
    roles ||--o{ user_roles : role_id
    roles ||--o{ role_permissions : role_id
    permissions ||--o{ role_permissions : permission_id
    merchant_applications ||--o| merchants : application_id
    merchants ||--o{ merchant_staff : merchant_id
    users ||--o{ merchant_staff : user_id
    merchant_staff ||--o{ merchant_staff_permissions : merchant_staff_id
    permissions ||--o{ merchant_staff_permissions : permission_id
    users ||--o{ merchant_staff_permissions : granted_by_user_id
    users ||--o{ merchant_applications : applicant_user_id
    users o|--o{ merchant_applications : reviewed_by_user_id
    users ||--o| wallets : user_id
    users ||--o{ linked_cards : user_id
    banks ||--o{ linked_cards : bank_id
    merchants ||--o{ merchant_bank_accounts : merchant_id
    banks ||--o{ merchant_bank_accounts : bank_id
    merchants ||--o{ merchant_qr_codes : merchant_id
    sales o|--o{ merchant_qr_codes : sale_id
    wallets ||--o{ top_ups : wallet_id
    linked_cards o|--o{ top_ups : card_id
    wallets ||--o{ payments : wallet_id
    merchant_qr_codes ||--o{ payments : qr_code_id
    payments ||--o| settlements : payment_id
    merchant_bank_accounts ||--o{ settlements : bank_account_id
    payments ||--o{ refund_requests : payment_id
    users o|--o{ refund_requests : reviewed_by_user_id
    refund_requests ||--o| refund_approvals : refund_request_id
    users ||--o{ refund_approvals : approved_by_user_id
    refund_disputes o|--o| refund_approvals : refund_dispute_id
    refund_approvals ||--o| refunds : refund_approval_id
    refunds ||--o{ refund_attempts : refund_id
    wallets ||--o{ wallet_transactions : wallet_id
    top_ups o|--o| wallet_transactions : top_up_id
    payments o|--o{ wallet_transactions : payment_id
    refunds o|--o| wallet_transactions : refund_id
    group_repayments o|--o| wallet_transactions : repayment_id
    users ||--o{ news_posts : created_by_user_id
    merchants ||--o{ promotions : merchant_id
    users ||--o{ promotions : created_by_user_id
    merchants ||--o{ merchant_category_assignments : merchant_id
    merchant_categories ||--o{ merchant_category_assignments : category_id
    news_posts o|--o{ content_moderation_events : news_post_id
    promotions o|--o{ content_moderation_events : promotion_id
    users ||--o{ content_moderation_events : performed_by_user_id
    merchants ||--o| queue_settings : merchant_id
    users ||--o{ queue_settings : updated_by_user_id
    queue_settings ||--o{ daily_queues : merchant_id
    daily_queues ||--o{ queue_tickets : daily_queue_id
    users ||--o{ queue_tickets : user_id
    queue_tickets ||--o{ queue_status_history : queue_ticket_id
    users ||--o{ queue_status_history : performed_by_user_id
    users ||--o{ expense_groups : owner_user_id
    expense_groups ||--o{ group_members : group_id
    expense_groups ||--o{ group_ownership_transfers : group_id
    group_members ||--o{ group_ownership_transfers : proposed_by_member_id
    group_members ||--o{ group_ownership_transfers : proposed_to_member_id
    users ||--o{ group_members : user_id
    expense_groups ||--o{ group_invitations : group_id
    users ||--o{ group_invitations : invited_by_user_id
    users ||--o{ group_invitations : invited_user_id
    expense_groups ||--o{ group_expenses : group_id
    group_members ||--o{ group_expenses : payer_member_id
    merchants o|--o{ group_expenses : merchant_id
    group_expenses ||--o{ expense_items : expense_id
    group_expenses ||--o{ expense_shares : expense_id
    group_members ||--o{ expense_shares : group_member_id
    expense_disputes o|--o{ expense_shares : waiver_dispute_id
    users o|--o{ expense_shares : waiver_approved_by_user_id
    expense_items ||--o{ expense_item_allocations : expense_item_id
    expense_shares ||--o{ expense_item_allocations : expense_share_id
    expense_shares ||--o{ group_repayments : expense_share_id
    linked_cards ||--o{ group_repayments : card_id
    wallets ||--o{ group_repayments : recipient_wallet_id
    group_expenses ||--o{ expense_disputes : expense_id
    group_members ||--o{ expense_disputes : reported_by_member_id
    users o|--o{ expense_disputes : resolved_by_user_id
    merchants ||--o{ merchant_products : merchant_id
    merchants ||--o{ sales : merchant_id
    users ||--o{ sales : created_by_user_id
    payments o|--o| sales : payment_id
    sales ||--o{ sale_items : sale_id
    merchant_products ||--o{ sale_items : product_id
    refund_requests ||--o{ refund_request_items : refund_request_id
    sale_items ||--o{ refund_request_items : sale_item_id
    refund_approvals ||--o{ refund_approval_items : refund_approval_id
    refund_request_items ||--o| refund_approval_items : refund_request_item_id
    users ||--o{ audit_logs : performed_by_user_id
    refund_requests ||--o{ refund_disputes : refund_request_id
    users ||--o{ refund_disputes : submitted_by_user_id
    users o|--o{ refund_disputes : resolved_by_user_id
    users ||--o{ notifications : user_id
หมายเหตุ: Mermaid source เป็นทะเบียนเส้น FK แบบย่อเพื่อใช้สร้างภาพซ้ำได้; conditional cardinality และ attributes ให้ใช้ 8.4, 9.2 และไฟล์ ERD ฉบับอนุมัติร่วมกัน.
## 10.4 Next Phase
Phase 7: Final Data Dictionary ระบุทุก Attribute, PostgreSQL data type, nullability, default, PK/FK/UQ/CHECK, domain และ cross-table constraints; ยืนยัน [P] ของระบบ 01 โดยไม่เปลี่ยน business scope. Phase 8 สร้างและทดสอบ Physical Schema; ยังไม่อ้างว่าทดสอบจริงแล้ว.
# 11. Integrated Design | Phase 7 Final Data Dictionary
ประวัติ Baseline เดิม: อนุมัติ 26 พฤศจิกายน 2569: 48 Entity, 394 Attributes, 89 FK; 5 Derived Attributes; 6 Roles, 40 Permission Codes. คง 230 FR และ 281 BR; ไม่เพิ่ม Entity หรือ FK. Data Dictionary นี้ยืนยัน attribute เบื้องต้นระบบ 01 และเป็น baseline สำหรับ PostgreSQL Physical Schema. | ปัจจุบัน Logical Design V2 (Correction Phase 4): 49 Entities / 401 Attributes / 92 FK / 233 FR / 281 BR; ดูทะเบียนฉบับปรับปรุงใน Section นี้. Physical SQL เดิมไม่เปลี่ยน.
## 11.1 Data Dictionary (Logical Design V2)
แถวต่อไปนี้อ้าง Siam_EWallet_Data_Dictionary_V2.csv: Attribute, PostgreSQL Type, Key, Nullable, Default / Formula, Description, Constraint / Note. 401 Attributes (312 NOT NULL, 89 Nullable); — หมายถึงไม่กำหนดค่า; D = derived. กฎข้ามตารางและ conditional constraints ใช้ Sections 8, 9 และ SR-01–21. Physical SQL baseline เดิมไม่เปลี่ยน.
## 01 User & Access Management
### users | 12 Attributes
user_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ บัญชีและสมาชิกมหาวิทยาลัย,—
email,VARCHAR(254),UQ lower(email),NO,—,อีเมลสำหรับเข้าสู่ระบบ,เปรียบเทียบ lower(email); ไม่เก็บช่องว่างขอบ; SR-02/20: trim; nonempty; case-insensitive unique.
password_hash,TEXT,—,NO,—,ค่าแฮชรหัสผ่าน ไม่ใช่รหัสผ่านจริง,ข้อมูลจำลอง/ลับ จำกัดสิทธิ์อ่าน
full_name,VARCHAR(255),—,NO,—,ชื่อและนามสกุล,SR-20: trim; nonempty.
phone_number,VARCHAR(32),—,YES,—,หมายเลขโทรศัพท์ติดต่อ (เก็บเป็นข้อความ),—
account_status,VARCHAR(32),—,NO,pending_verification,สถานะการใช้งานบัญชี,"CHECK IN (pending_verification, active, suspended)"
member_type,VARCHAR(32),—,YES,—,ประเภทสมาชิกมหาวิทยาลัย,"CHECK IN (student, lecturer, staff); SR-02/20: required when verified."
member_identifier,VARCHAR(255),—,YES,—,รหัสนักศึกษาหรือบุคลากร เก็บเลขศูนย์นำหน้า,SR-02/20: required when verified; nonempty text; preserve leading zeros.
member_verification_status,VARCHAR(32),—,NO,not_verified,ผลยืนยันสมาชิกจากข้อมูลจำลอง,"CHECK IN (not_verified, verified, rejected)"
member_verified_at,TIMESTAMPTZ,—,YES,—,เวลายืนยันสมาชิกสำเร็จ,SR-02/20: required when verified.
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
updated_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาแก้ไขล่าสุด (อัปเดตโดย Backend),Backend อัปเดตเมื่อแก้ไข; DEFAULT ไม่อัปเดตเอง; SR-20: default does not auto-update.
### roles | 3 Attributes
role_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ บทบาทระดับระบบ,—
role_name,VARCHAR(64),UQ,NO,—,ชื่อบทบาทที่กำหนดล่วงหน้า,SR-20: nonempty after trim.
description,TEXT,—,YES,—,รายละเอียดเพิ่มเติม,—
### user_roles | 2 Attributes
user_id,BIGINT,PK / FK,NO,—,รหัส บัญชีและสมาชิกมหาวิทยาลัย,อ้าง users.user_id
role_id,BIGINT,PK / FK,NO,—,รหัส บทบาทระดับระบบ,อ้าง roles.role_id
### permissions | 3 Attributes
permission_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ รายการสิทธิ์,—
permission_code,VARCHAR(255),UQ,NO,—,รหัสสิทธิ์ที่ Backend รองรับ,SR-20: nonempty after trim.
description,TEXT,—,YES,—,รายละเอียดเพิ่มเติม,—
### role_permissions | 2 Attributes
role_id,BIGINT,PK / FK,NO,—,รหัส บทบาทระดับระบบ,อ้าง roles.role_id
permission_id,BIGINT,PK / FK,NO,—,รหัส รายการสิทธิ์,อ้าง permissions.permission_id
### merchants | 8 Attributes
merchant_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ ร้านค้าที่อนุมัติแล้ว,—
application_id,BIGINT,FK / UQ,NO,—,รหัส คำขอร้านค้า,อ้าง merchant_applications.application_id
merchant_name,VARCHAR(255),—,NO,—,ชื่อร้านค้า,SR-20: nonempty after trim.
description,TEXT,—,YES,—,รายละเอียดเพิ่มเติม,—
contact_information,TEXT,—,YES,—,ข้อมูลติดต่อร้านค้า,—
merchant_status,VARCHAR(32),—,NO,active,สถานะการให้บริการร้าน,"CHECK IN (active, suspended)"
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
updated_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาแก้ไขล่าสุด (อัปเดตโดย Backend),Backend อัปเดตเมื่อแก้ไข; DEFAULT ไม่อัปเดตเอง; SR-20: default does not auto-update.
### merchant_staff | 7 Attributes
merchant_staff_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ ประวัติการสังกัดร้าน,—
merchant_id,BIGINT,FK,NO,—,รหัส ร้านค้าที่อนุมัติแล้ว,อ้าง merchants.merchant_id
user_id,BIGINT,FK,NO,—,รหัส บัญชีและสมาชิกมหาวิทยาลัย,อ้าง users.user_id
staff_role,VARCHAR(32),—,NO,—,บทบาทภายในร้านเท่านั้น,"CHECK IN (owner, staff)"
staff_status,VARCHAR(32),—,NO,active,สถานะสิทธิ์การสังกัดร้าน,"CHECK IN (active, inactive)"
joined_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาเริ่มเป็นสมาชิกหรือพนักงาน,—
left_at,TIMESTAMPTZ,—,YES,—,เวลาสิ้นสุดการเป็นสมาชิกหรือพนักงาน,—
### merchant_staff_permissions | 4 Attributes
merchant_staff_id,BIGINT,PK / FK,NO,—,รหัส ประวัติการสังกัดร้าน,อ้าง merchant_staff.merchant_staff_id
permission_id,BIGINT,PK / FK,NO,—,รหัส รายการสิทธิ์,อ้าง permissions.permission_id
granted_by_user_id,BIGINT,FK,NO,—,ผู้มอบสิทธิ์,อ้าง users.user_id
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
### merchant_applications | 10 Attributes
application_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ คำขอร้านค้า,—
applicant_user_id,BIGINT,FK,NO,—,ผู้ยื่นคำขอร้านค้า,อ้าง users.user_id
reviewed_by_user_id,BIGINT,FK,YES,—,ผู้พิจารณาคำขอ,อ้าง users.user_id; SR-03/05/20: required for approved/rejected.
merchant_name,VARCHAR(255),—,NO,—,ชื่อร้านค้า,SR-20: nonempty after trim.
description,TEXT,—,YES,—,รายละเอียดเพิ่มเติม,—
contact_information,TEXT,—,YES,—,ข้อมูลติดต่อร้านค้า,—
application_status,VARCHAR(32),—,NO,pending,ผลพิจารณาคำขอร้านค้า,"CHECK IN (pending, approved, rejected)"
review_note,TEXT,—,YES,—,เหตุผลหรือหมายเหตุการพิจารณา,—
submitted_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลายื่นคำขอ,—
reviewed_at,TIMESTAMPTZ,—,YES,—,เวลาพิจารณาเสร็จ,SR-03/20: required for approved/rejected.
### wallets | 7 Attributes
wallet_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ Wallet ส่วนบุคคล,—
user_id,BIGINT,FK / UQ,NO,—,รหัส บัญชีและสมาชิกมหาวิทยาลัย,อ้าง users.user_id
balance,"NUMERIC(14,2)",—,NO,0.00,ยอด Wallet ปัจจุบัน,≥ 0; SR-10: finite; range; user input max 2 decimal places.
currency_code,CHAR(3),—,NO,THB,สกุลเงินของ Wallet,CHECK IN (THB); SR-10/21: fixed THB; documented constant dependency.
wallet_status,VARCHAR(32),—,NO,active,สถานะการใช้งาน Wallet,"CHECK IN (active, suspended); SR-06 A: synchronize with account_status in one transaction; no independent suspension."
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
updated_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาแก้ไขล่าสุด (อัปเดตโดย Backend),Backend อัปเดตเมื่อแก้ไข; DEFAULT ไม่อัปเดตเอง; SR-20: default does not auto-update.
## 02 E-Wallet & Payment
### banks | 4 Attributes
bank_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ ธนาคารอ้างอิง,—
bank_code,VARCHAR(64),UQ,NO,—,รหัสธนาคารอ้างอิง,SR-20: nonempty after trim.
bank_name,TEXT,—,NO,—,ชื่อธนาคาร,SR-20: nonempty after trim.
is_active,BOOLEAN,—,NO,TRUE,เปิดใช้งานหรือไม่,—
### linked_cards | 9 Attributes
card_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ บัตรจำลอง,—
user_id,BIGINT,FK,NO,—,รหัส บัญชีและสมาชิกมหาวิทยาลัย,อ้าง users.user_id
bank_id,BIGINT,FK,NO,—,รหัส ธนาคารอ้างอิง,อ้าง banks.bank_id
card_token,VARCHAR(255),—,NO,—,รหัสอ้างอิงบัตรจำลอง ไม่เก็บ PAN หรือ CVV,"ข้อมูลจำลอง/ลับ จำกัดสิทธิ์อ่าน; SR-20: conditional uniqueness (user_id, bank_id, card_token) where card_status=active; secret; not last_four_digits."
card_type,VARCHAR(32),—,NO,—,ประเภทบัตร,"CHECK IN (credit, debit)"
last_four_digits,CHAR(4),—,NO,—,เลขท้ายบัตร 4 หลัก,^[0-9]{4}$
is_default,BOOLEAN,—,NO,FALSE,บัตรเริ่มต้น,P5-05: active default at most one per user; multiple active cards allowed.
card_status,VARCHAR(32),—,NO,active,สถานะการผูกบัตร,"CHECK IN (active, inactive)"
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
### merchant_bank_accounts | 8 Attributes
bank_account_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ บัญชีรับเงินจำลอง,—
merchant_id,BIGINT,FK,NO,—,รหัส ร้านค้าที่อนุมัติแล้ว,อ้าง merchants.merchant_id
bank_id,BIGINT,FK,NO,—,รหัส ธนาคารอ้างอิง,อ้าง banks.bank_id
account_reference,VARCHAR(255),—,NO,—,รหัสอ้างอิงบัญชีรับเงินจำลอง,ข้อมูลจำลอง/ลับ จำกัดสิทธิ์อ่าน
masked_account_number,VARCHAR(64),—,NO,—,เลขบัญชีแบบปิดบัง,ข้อมูลจำลอง/ลับ จำกัดสิทธิ์อ่าน
account_holder_name,VARCHAR(255),—,NO,—,ชื่อเจ้าของบัญชีรับเงิน,—
account_status,VARCHAR(32),—,NO,—,สถานะบัญชีรับเงินที่ผ่านการตรวจสอบจำลอง,"CHECK IN (active, inactive)"
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
### merchant_qr_codes | 9 Attributes
qr_code_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ QR รับชำระ,—
merchant_id,BIGINT,FK,NO,—,รหัส ร้านค้าที่อนุมัติแล้ว,อ้าง merchants.merchant_id
sale_id,BIGINT,FK,YES,—,รหัส หัวรายการขาย,อ้าง sales.sale_id
qr_type,VARCHAR(32),—,NO,—,ประเภท QR รับชำระ,"CHECK IN (static, dynamic)"
qr_token,VARCHAR(255),UQ,NO,—,รหัสอ้างอิง QR ที่ไม่ซ้ำ,—
amount,"NUMERIC(14,2)",—,YES,—,ยอดที่ร้านกำหนดสำหรับ Dynamic QR,> 0 สำหรับ dynamic; static NULL; SR-10: finite; range; user input max 2 decimal places.
qr_status,VARCHAR(32),—,NO,active,สถานะการใช้ QR; หมดอายุคำนวณจากเวลา,"CHECK IN (active, consumed, cancelled)"
expires_at,TIMESTAMPTZ,—,YES,—,เวลาหมดอายุ QR,—
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
### top_ups | 10 Attributes
top_up_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ การเติมเงิน,—
wallet_id,BIGINT,FK,NO,—,รหัส Wallet ส่วนบุคคล,อ้าง wallets.wallet_id
card_id,BIGINT,FK,YES,—,รหัส บัตรจำลอง,อ้าง linked_cards.card_id
amount,"NUMERIC(14,2)",—,NO,—,ยอดของรายการ,> 0 (เมื่อมีค่า); SR-10: finite; range; user input max 2 decimal places.
top_up_method,VARCHAR(32),—,NO,—,ช่องทางเติมเงินจำลอง,"CHECK IN (card, qr, bank_transfer)"
top_up_status,VARCHAR(32),—,NO,pending,ผลรายการเติมเงิน,"CHECK IN (pending, succeeded, failed)"
provider_reference,VARCHAR(255),—,YES,—,รหัสอ้างอิงผลจากระบบจำลอง,—
idempotency_key,VARCHAR(255),UQ,NO,—,รหัสป้องกันประมวลผลคำขอซ้ำ,—
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
completed_at,TIMESTAMPTZ,—,YES,—,เวลาที่รายการถึงผลตาม lifecycle ที่กำหนด,—
### payments | 9 Attributes
payment_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ การชำระเงิน,—
wallet_id,BIGINT,FK,NO,—,รหัส Wallet ส่วนบุคคล,อ้าง wallets.wallet_id
qr_code_id,BIGINT,FK,NO,—,รหัส QR รับชำระ,อ้าง merchant_qr_codes.qr_code_id
amount,"NUMERIC(14,2)",—,NO,—,ยอดของรายการ,> 0 (เมื่อมีค่า); SR-10: finite; range; user input max 2 decimal places.
payment_status,VARCHAR(32),—,NO,pending,ผลและขั้นตอน Payment,"CHECK IN (pending, paid, completed, failed, reversed)"
idempotency_key,VARCHAR(255),UQ,NO,—,รหัสป้องกันประมวลผลคำขอซ้ำ,—
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
paid_at,TIMESTAMPTZ,—,YES,—,เวลาหักยอด Wallet สำเร็จ,SR-07/10/20: required for paid/completed/reversed.
completed_at,TIMESTAMPTZ,—,YES,—,เวลาที่รายการถึงผลตาม lifecycle ที่กำหนด,SR-07/10/20: required for completed; successful settlement confirmation time used for refund window.
### settlements | 9 Attributes
settlement_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ การโอนให้ร้าน,—
payment_id,BIGINT,FK / UQ,NO,—,รหัส การชำระเงิน,อ้าง payments.payment_id
bank_account_id,BIGINT,FK,NO,—,รหัส บัญชีรับเงินจำลอง,อ้าง merchant_bank_accounts.bank_account_id; P5-02: select current active account under lock at debit/settlement creation; immutable after creation.
amount,"NUMERIC(14,2)",—,NO,—,ยอดของรายการ,> 0 (เมื่อมีค่า); SR-10: finite; range; user input max 2 decimal places.
settlement_status,VARCHAR(32),—,NO,pending,ผลโอนเงินให้ร้าน,"CHECK IN (pending, succeeded, failed)"
provider_reference,VARCHAR(255),—,YES,—,รหัสอ้างอิงผลจากระบบจำลอง,—
idempotency_key,VARCHAR(255),UQ,NO,—,รหัสป้องกันประมวลผลคำขอซ้ำ,—
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
completed_at,TIMESTAMPTZ,—,YES,—,เวลาที่รายการถึงผลตาม lifecycle ที่กำหนด,—
### refund_requests | 11 Attributes
refund_request_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ คำขอคืนเงินเดิม,—
payment_id,BIGINT,FK,NO,—,รหัส การชำระเงิน,อ้าง payments.payment_id
reviewed_by_user_id,BIGINT,FK,YES,—,ผู้พิจารณาคำขอ,อ้าง users.user_id
requested_amount,"NUMERIC(14,2)",—,NO,—,ยอดรวมที่ลูกค้าขอคืน,> 0 (เมื่อมีค่า); SR-10: finite; range; user input max 2 decimal places.
amount_only_refund,"NUMERIC(14,2)",—,NO,0.00,ยอดที่ขอคืนโดยไม่ระบุจำนวนสินค้า,≥ 0; SR-10: finite; range; user input max 2 decimal places.
reason,TEXT,—,NO,—,เหตุผลของรายการ,SR-20: nonempty after trim.
evidence_reference,TEXT,—,YES,—,รหัสไฟล์หลักฐานหนึ่งไฟล์ ตรวจสิทธิ์ก่อนอ่าน,—
request_status,VARCHAR(32),—,NO,—,ผลการพิจารณาคำขอเดิม ไม่ทับด้วยคำตัดสิน Admin,"CHECK IN (pending, approved, rejected, pending_exception)"
review_note,TEXT,—,YES,—,เหตุผลหรือหมายเหตุการพิจารณา,—
requested_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาที่ระบบรับคำขอคืนเงินที่ถูกต้อง,SR-08/10: server acceptance time of valid request.
reviewed_at,TIMESTAMPTZ,—,YES,—,เวลาพิจารณาเสร็จ,—
### refund_approvals | 9 Attributes
refund_approval_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ คำอนุมัติคืนเงิน,—
refund_request_id,BIGINT,FK / UQ,NO,—,รหัส คำขอคืนเงินเดิม,อ้าง refund_requests.refund_request_id
approved_by_user_id,BIGINT,FK,NO,—,ผู้อนุมัติคืนเงิน,อ้าง users.user_id
refund_dispute_id,BIGINT,FK / UQ,YES,—,รหัส ข้อพิพาทคืนเงิน,อ้าง refund_disputes.refund_dispute_id
approval_source,VARCHAR(32),—,NO,—,แหล่งคำอนุมัติ ร้านค้าหรือ Admin,"CHECK IN (merchant, admin)"
approved_amount,"NUMERIC(14,2)",—,NO,—,ยอดรวมที่อนุมัติจริง,> 0 (เมื่อมีค่า); SR-10: finite; range; user input max 2 decimal places.
approved_amount_only,"NUMERIC(14,2)",—,NO,0.00,ยอดคืนเฉพาะเงินที่อนุมัติ,≥ 0; SR-10: finite; range; user input max 2 decimal places.
approval_note,TEXT,—,NO,—,เหตุผลประกอบการอนุมัติ,—
approved_at,TIMESTAMPTZ,—,NO,—,เวลาที่อนุมัติ,—
### refunds | 9 Attributes
refund_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ ผลการคืนเงินหลัก,—
refund_approval_id,BIGINT,FK / UQ,NO,—,รหัส คำอนุมัติคืนเงิน,อ้าง refund_approvals.refund_approval_id
amount,"NUMERIC(14,2)",—,NO,—,ยอดของรายการ,> 0 (เมื่อมีค่า); SR-10: finite; range; user input max 2 decimal places.
refund_status,VARCHAR(32),—,NO,pending,ผลของ Refund หลัก,"CHECK IN (pending, failed, succeeded, terminated)"
idempotency_key,VARCHAR(255),UQ,NO,—,รหัสป้องกันประมวลผลคำขอซ้ำ,—
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
completed_at,TIMESTAMPTZ,—,YES,—,เวลาที่รายการถึงผลตาม lifecycle ที่กำหนด,SR-08/10: succeeded confirmation time; not a promise of success.
terminated_at,TIMESTAMPTZ,—,YES,—,เวลายุติ Refund ถาวร,SR-08/20: required when terminated.
termination_reason,TEXT,—,YES,—,เหตุผลยุติการดำเนินการ,SR-08/20: nonempty when terminated.
### refund_attempts | 8 Attributes
refund_attempt_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ ความพยายามคืนเงิน,—
refund_id,BIGINT,FK,NO,—,รหัส ผลการคืนเงินหลัก,อ้าง refunds.refund_id
attempt_status,VARCHAR(32),—,NO,pending,ผลความพยายามคืนเงินครั้งนี้,"CHECK IN (pending, succeeded, failed)"
idempotency_key,VARCHAR(255),UQ,NO,—,รหัสป้องกันประมวลผลคำขอซ้ำ,—
provider_reference,VARCHAR(255),—,YES,—,รหัสอ้างอิงผลจากระบบจำลอง,—
failure_reason,TEXT,—,YES,—,เหตุผลล้มเหลวที่ยืนยันได้,—
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
completed_at,TIMESTAMPTZ,—,YES,—,เวลาที่รายการถึงผลตาม lifecycle ที่กำหนด,—
### wallet_transactions | 12 Attributes
wallet_transaction_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ บัญชีเคลื่อนไหว Wallet,—
wallet_id,BIGINT,FK,NO,—,รหัส Wallet ส่วนบุคคล,อ้าง wallets.wallet_id
top_up_id,BIGINT,FK / UQ,YES,—,รหัส การเติมเงิน,อ้าง top_ups.top_up_id
payment_id,BIGINT,FK,YES,—,รหัส การชำระเงิน,อ้าง payments.payment_id
refund_id,BIGINT,FK / UQ,YES,—,รหัส ผลการคืนเงินหลัก,อ้าง refunds.refund_id
repayment_id,BIGINT,FK / UQ,YES,—,รหัส ความพยายามชำระคืน,อ้าง group_repayments.repayment_id
wallet_sequence_no,BIGINT,—,NO,—,ลำดับ Ledger ภายใน Wallet,> 0; กำหนดภายใต้ lock
transaction_type,VARCHAR(32),—,NO,—,ประเภทการเคลื่อนไหวของยอด,"CHECK IN (top_up, payment, reversal, refund, group_repayment)"
amount,"NUMERIC(14,2)",—,NO,—,ยอดของรายการ,> 0 (เมื่อมีค่า); SR-10: finite; range; user input max 2 decimal places.
balance_before,"NUMERIC(14,2)",—,NO,—,ยอดก่อนรายการนี้ (Snapshot),≥ 0; SR-10: finite; range; user input max 2 decimal places.
balance_after,"NUMERIC(14,2)",D,NO,คำนวณ,ยอดหลังรายการนี้ (Derived),≥ 0; balance_before + CASE WHEN transaction_type = 'payment' THEN -amount ELSE amount END; SR-10: finite; range; user input max 2 decimal places.
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
## 03 Siam Today
### news_posts | 10 Attributes
news_post_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ ข่าวสาร,—
created_by_user_id,BIGINT,FK,NO,—,ผู้สร้างข้อมูล,อ้าง users.user_id
title,VARCHAR(255),—,NO,—,หัวข้อข่าว โปรโมชัน หรือแจ้งเตือน,SR-20: nonempty after trim.
content,TEXT,—,NO,—,เนื้อหาข่าวสาร,SR-20: nonempty after trim.
image_url,TEXT,—,YES,—,URL หรือรหัสอ้างอิงภาพ,—
publication_status,VARCHAR(32),—,NO,draft,สถานะการเผยแพร่,"CHECK IN (draft, published, unpublished, suspended, pending_review, rejected)"
revision_no,INTEGER,—,NO,1,เลขฉบับข้อมูลที่ใช้ตรวจความตรงกัน,> 0; เพิ่มเมื่อข้อมูลที่ยืนยันเปลี่ยน
published_at,TIMESTAMPTZ,—,YES,—,เวลาเผยแพร่ครั้งล่าสุด,SR-20: latest publication time.
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
updated_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาแก้ไขล่าสุด (อัปเดตโดย Backend),Backend อัปเดตเมื่อแก้ไข; DEFAULT ไม่อัปเดตเอง; SR-20: default does not auto-update.
### promotions | 16 Attributes
promotion_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ โปรโมชัน,—
merchant_id,BIGINT,FK,NO,—,รหัส ร้านค้าที่อนุมัติแล้ว,อ้าง merchants.merchant_id
created_by_user_id,BIGINT,FK,NO,—,ผู้สร้างข้อมูล,อ้าง users.user_id
title,VARCHAR(255),—,NO,—,หัวข้อข่าว โปรโมชัน หรือแจ้งเตือน,SR-20: nonempty after trim.
description,TEXT,—,NO,—,รายละเอียดเพิ่มเติม,—
promotion_type,VARCHAR(32),—,NO,—,ประเภทโปรโมชันเพื่อประชาสัมพันธ์,"CHECK IN (percentage_discount, fixed_discount, buy_x_get_y, other)"
custom_type_name,VARCHAR(255),—,YES,—,ชื่อประเภทเมื่อเลือก other,SR-11/20: nonempty when promotion_type=other.
terms_and_conditions,TEXT,—,NO,—,เงื่อนไขโปรโมชัน ไม่ใช้คำนวณราคา,SR-20: nonempty after trim.
image_url,TEXT,—,YES,—,URL หรือรหัสอ้างอิงภาพ,—
starts_at,TIMESTAMPTZ,—,NO,—,เวลาเริ่มโปรโมชัน,—
ends_at,TIMESTAMPTZ,—,NO,—,เวลาสิ้นสุดโปรโมชัน,"SR-11: ends_at > starts_at; visible in [starts_at, ends_at)."
publication_status,VARCHAR(32),—,NO,draft,สถานะการเผยแพร่,"CHECK IN (draft, published, unpublished, suspended, pending_review, rejected)"
revision_no,INTEGER,—,NO,1,เลขฉบับข้อมูลที่ใช้ตรวจความตรงกัน,> 0; เพิ่มเมื่อข้อมูลที่ยืนยันเปลี่ยน
published_at,TIMESTAMPTZ,—,YES,—,เวลาเผยแพร่ครั้งล่าสุด,SR-20: latest publication time.
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
updated_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาแก้ไขล่าสุด (อัปเดตโดย Backend),Backend อัปเดตเมื่อแก้ไข; DEFAULT ไม่อัปเดตเอง; SR-20: default does not auto-update.
### merchant_categories | 6 Attributes
category_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ หมวดหมู่,—
category_name,VARCHAR(255),UQ,NO,—,ชื่อหมวดหมู่ร้านค้า,SR-20: nonempty after trim.
description,TEXT,—,YES,—,รายละเอียดเพิ่มเติม,—
is_active,BOOLEAN,—,NO,TRUE,เปิดใช้งานหรือไม่,—
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
updated_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาแก้ไขล่าสุด (อัปเดตโดย Backend),Backend อัปเดตเมื่อแก้ไข; DEFAULT ไม่อัปเดตเอง; SR-20: default does not auto-update.
### merchant_category_assignments | 3 Attributes
merchant_id,BIGINT,PK / FK,NO,—,รหัส ร้านค้าที่อนุมัติแล้ว,อ้าง merchants.merchant_id
category_id,BIGINT,PK / FK,NO,—,รหัส หมวดหมู่,อ้าง merchant_categories.category_id
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
### content_moderation_events | 10 Attributes
moderation_event_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ ประวัติพิจารณาเนื้อหา,—
news_post_id,BIGINT,FK,YES,—,รหัส ข่าวสาร,อ้าง news_posts.news_post_id
promotion_id,BIGINT,FK,YES,—,รหัส โปรโมชัน,อ้าง promotions.promotion_id
performed_by_user_id,BIGINT,FK,NO,—,ผู้ดำเนินการจริง,อ้าง users.user_id
action_type,VARCHAR(64),—,NO,—,ประเภทกิจกรรมที่บันทึก,"CHECK IN (suspend, submit_review, approve, reject, publish, unpublish)"
revision_no,INTEGER,—,NO,—,ฉบับเนื้อหาที่เหตุการณ์พิจารณา,> 0
reason,TEXT,—,YES,—,เหตุผลของรายการ,—
previous_status,VARCHAR(32),—,NO,—,สถานะก่อนเปลี่ยน,"CHECK IN (draft, published, unpublished, suspended, pending_review, rejected)"
new_status,VARCHAR(32),—,NO,—,สถานะหลังเปลี่ยน,"CHECK IN (draft, published, unpublished, suspended, pending_review, rejected)"
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
## 04 Queue Management
### queue_settings | 6 Attributes
merchant_id,BIGINT,PK / FK,NO,—,รหัส ร้านค้าที่อนุมัติแล้ว,อ้าง merchants.merchant_id
updated_by_user_id,BIGINT,FK,NO,—,ผู้แก้ไขการตั้งค่า,อ้าง users.user_id
service_capacity,INTEGER,—,NO,1,จำนวนคิว called + serving ที่อนุญาตพร้อมกัน,1–3
is_enabled,BOOLEAN,—,NO,FALSE,เปิดใช้ระบบคิวของร้านหรือไม่,—
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
updated_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาแก้ไขล่าสุด (อัปเดตโดย Backend),Backend อัปเดตเมื่อแก้ไข; DEFAULT ไม่อัปเดตเอง; SR-20: default does not auto-update.
### daily_queues | 9 Attributes
daily_queue_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ ชุดคิวรายวัน,—
merchant_id,BIGINT,FK,NO,—,รหัส ตั้งค่าคิว,อ้าง queue_settings.merchant_id
queue_date,DATE,—,NO,—,วันที่ให้บริการตาม Asia/Bangkok,—
last_queue_number,INTEGER,—,NO,0,เลขคิวล่าสุดในวันนั้น,≥ 0
service_capacity,INTEGER,—,NO,—,จำนวนคิว called + serving ที่อนุญาตพร้อมกัน,1–3
daily_queue_status,VARCHAR(32),—,NO,open,สถานะเปิดรับคิวรายวัน,"CHECK IN (open, closed)"
opened_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาเปิดรับคิวครั้งแรกของชุดรายวัน,SR-12/20: first opening of the daily queue.
closed_at,TIMESTAMPTZ,—,YES,—,เวลาปิดรับคิวครั้งล่าสุด (คงไว้เมื่อเปิดซ้ำ),SR-12/20: latest closing; may remain non-null when reopened; required if closed; >= opened_at.
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
### queue_tickets | 11 Attributes
queue_ticket_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ หมายเลขคิวสมาชิก,—
daily_queue_id,BIGINT,FK,NO,—,รหัส ชุดคิวรายวัน,อ้าง daily_queues.daily_queue_id
user_id,BIGINT,FK,NO,—,รหัส บัญชีและสมาชิกมหาวิทยาลัย,อ้าง users.user_id
queue_number,INTEGER,—,NO,—,เลขลำดับคิวในชุดรายวัน,> 0
service_request,TEXT,—,YES,—,ข้อความเมนูหรือบริการที่ต้องการ ไม่ใช่ Order,—
queue_status,VARCHAR(32),—,NO,waiting,สถานะของ Queue Ticket,"CHECK IN (waiting, called, serving, completed, cancelled, no_show)"
requested_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลายื่นคำขอหรือรับคิว,—
called_at,TIMESTAMPTZ,—,YES,—,เวลาเรียกคิว,—
service_started_at,TIMESTAMPTZ,—,YES,—,เวลาเริ่มให้บริการ,—
completed_at,TIMESTAMPTZ,—,YES,—,เวลาให้บริการสำเร็จ,SR-12/18/20: successful service completion; cancelled/no_show event time from queue_status_history.
updated_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาแก้ไขล่าสุด (อัปเดตโดย Backend),Backend อัปเดตเมื่อแก้ไข; DEFAULT ไม่อัปเดตเอง; SR-20: default does not auto-update.
### queue_status_history | 7 Attributes
queue_status_history_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ ประวัติสถานะคิว,—
queue_ticket_id,BIGINT,FK,NO,—,รหัส หมายเลขคิวสมาชิก,อ้าง queue_tickets.queue_ticket_id
performed_by_user_id,BIGINT,FK,NO,—,ผู้ดำเนินการจริง,อ้าง users.user_id
previous_status,VARCHAR(32),—,YES,—,สถานะก่อนเปลี่ยน,"CHECK IN (waiting, called, serving, completed, cancelled, no_show)"
new_status,VARCHAR(32),—,NO,—,สถานะหลังเปลี่ยน,"CHECK IN (waiting, called, serving, completed, cancelled, no_show)"
reason,TEXT,—,YES,—,เหตุผลของรายการ,—
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
## 05 Group Expense Management
### expense_groups | 7 Attributes
group_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ กลุ่มค่าใช้จ่าย,—
owner_user_id,BIGINT,FK,NO,—,เจ้าของกลุ่ม,อ้าง users.user_id; P5-04: active group requires active owner membership; closed retains historical owner.
group_name,VARCHAR(255),—,NO,—,ชื่อกลุ่มค่าใช้จ่าย,SR-20: nonempty after trim.
description,TEXT,—,YES,—,รายละเอียดเพิ่มเติม,—
group_status,VARCHAR(32),—,NO,active,สถานะกลุ่ม,"CHECK IN (active, closed)"
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
updated_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาแก้ไขล่าสุด (อัปเดตโดย Backend),Backend อัปเดตเมื่อแก้ไข; DEFAULT ไม่อัปเดตเอง; SR-20: default does not auto-update.
### group_members | 6 Attributes
group_member_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ ประวัติสมาชิกกลุ่ม,—
group_id,BIGINT,FK,NO,—,รหัส กลุ่มค่าใช้จ่าย,อ้าง expense_groups.group_id
user_id,BIGINT,FK,NO,—,รหัส บัญชีและสมาชิกมหาวิทยาลัย,อ้าง users.user_id
membership_status,VARCHAR(32),—,NO,active,สถานะสมาชิกกลุ่ม,"CHECK IN (active, left)"
joined_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาเริ่มเป็นสมาชิกหรือพนักงาน,—
left_at,TIMESTAMPTZ,—,YES,—,เวลาสิ้นสุดการเป็นสมาชิกหรือพนักงาน,—
### group_invitations | 7 Attributes
invitation_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ คำเชิญเข้ากลุ่ม,—
group_id,BIGINT,FK,NO,—,รหัส กลุ่มค่าใช้จ่าย,อ้าง expense_groups.group_id
invited_by_user_id,BIGINT,FK,NO,—,ผู้เชิญ,อ้าง users.user_id
invited_user_id,BIGINT,FK,NO,—,ผู้ได้รับเชิญ,อ้าง users.user_id
invitation_status,VARCHAR(32),—,NO,pending,สถานะคำเชิญ,"CHECK IN (pending, accepted, rejected, cancelled)"
invited_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาส่งคำเชิญ,—
responded_at,TIMESTAMPTZ,—,YES,—,เวลาตอบรับ ปฏิเสธ หรือยกเลิก,—
### group_ownership_transfers | 7 Attributes
transfer_id,BIGINT,PK,NO,IDENTITY,รหัสคำขอโอนเจ้าของกลุ่ม,—
group_id,BIGINT,FK,NO,—,กลุ่มที่เสนอการโอน,อ้าง expense_groups.group_id; SR-13: one pending per group; same group as both memberships
proposed_by_member_id,BIGINT,FK,NO,—,สมาชิกผู้เสนอ (Owner ปัจจุบันเมื่อเสนอ),อ้าง group_members.group_member_id; SR-13: active and distinct user; same group
proposed_to_member_id,BIGINT,FK,NO,—,สมาชิกผู้รับข้อเสนอ,อ้าง group_members.group_member_id; SR-13: active and distinct user; same group; own consent
transfer_status,VARCHAR(32),—,NO,pending,สถานะคำขอโอน,"CHECK IN (pending, accepted, rejected, cancelled); SR-13: terminal immutable"
proposed_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาเสนอคำขอ,SR-13: server time
resolved_at,TIMESTAMPTZ,—,YES,—,เวลาตอบรับ ปฏิเสธ หรือยกเลิก,SR-13: NULL while pending; required when terminal; >= proposed_at
### group_expenses | 17 Attributes
expense_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ หัวค่าใช้จ่าย,—
group_id,BIGINT,FK,NO,—,รหัส กลุ่มค่าใช้จ่าย,อ้าง expense_groups.group_id
payer_member_id,BIGINT,FK,NO,—,สมาชิกผู้สำรองจ่าย,อ้าง group_members.group_member_id
merchant_id,BIGINT,FK,YES,—,รหัส ร้านค้าที่อนุมัติแล้ว,อ้าง merchants.merchant_id
purchase_source_name,VARCHAR(255),—,YES,—,ชื่อแหล่งซื้อภายนอกหรือรายละเอียดที่ระบุ,SR-14/20: required nonempty if merchant_id IS NULL.
expense_title,VARCHAR(255),—,NO,—,ชื่อรายการค่าใช้จ่าย,SR-20: nonempty after trim.
description,TEXT,—,YES,—,รายละเอียดเพิ่มเติม,—
total_amount,"NUMERIC(14,2)",—,NO,—,ยอดสุทธิหรือยอดค่าใช้จ่ายรวม,> 0; SR-10: finite; range; user input max 2 decimal places.
split_method,VARCHAR(32),—,NO,—,วิธีแบ่งค่าใช้จ่าย,"CHECK IN (equal_split, item_based_split)"
evidence_reference,TEXT,—,YES,—,รหัสไฟล์หลักฐานหนึ่งไฟล์ ตรวจสิทธิ์ก่อนอ่าน,—
expense_status,VARCHAR(32),—,NO,draft,สถานะค่าใช้จ่าย,"CHECK IN (draft, confirmed, locked, completed, cancelled)"
revision_no,INTEGER,—,NO,1,เลขฉบับข้อมูลที่ใช้ตรวจความตรงกัน,> 0; เพิ่มเมื่อข้อมูลที่ยืนยันเปลี่ยน
expense_date,DATE,—,NO,—,วันที่ซื้อหรือเกิดค่าใช้จ่าย,—
confirmed_at,TIMESTAMPTZ,—,YES,—,เวลายืนยันยอดและส่วนแบ่ง,—
locked_at,TIMESTAMPTZ,—,YES,—,เวลาเริ่มล็อกค่าใช้จ่าย,"SR-14/20: retained after first repayment attempt, including failed."
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
updated_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาแก้ไขล่าสุด (อัปเดตโดย Backend),Backend อัปเดตเมื่อแก้ไข; DEFAULT ไม่อัปเดตเอง; SR-20: default does not auto-update.
### expense_items | 7 Attributes
expense_item_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ รายการสินค้าในค่าใช้จ่าย,—
expense_id,BIGINT,FK,NO,—,รหัส หัวค่าใช้จ่าย,อ้าง group_expenses.expense_id
item_name,VARCHAR(255),—,NO,—,ชื่อสินค้าหรือรายการค่าใช้จ่าย,SR-20: nonempty after trim.
quantity,INTEGER,—,NO,—,จำนวนหน่วย,> 0
unit_price,"NUMERIC(14,2)",—,NO,—,ราคาต่อหน่วย,≥ 0; SR-10: finite; range; user input max 2 decimal places.
item_total,"NUMERIC(14,2)",D,NO,คำนวณ,ยอดรายการจากจำนวนคูณราคาต่อหน่วย,≥ 0; quantity * unit_price; SR-10: finite; range; user input max 2 decimal places.
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
### expense_shares | 14 Attributes
expense_share_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ ส่วนแบ่งหนี้และ Waiver,—
expense_id,BIGINT,FK,NO,—,รหัส หัวค่าใช้จ่าย,อ้าง group_expenses.expense_id
group_member_id,BIGINT,FK,NO,—,รหัส ประวัติสมาชิกกลุ่ม,อ้าง group_members.group_member_id
waiver_dispute_id,BIGINT,FK,YES,—,ข้อพิพาทที่ใช้อ้างอิงการยกเว้นหนี้,อ้าง expense_disputes.dispute_id; SR-15: same expense; required for current waiver proposal and waived share.
waiver_approved_by_user_id,BIGINT,FK,YES,—,Admin ผู้อนุมัติยกเว้นหนี้,อ้าง users.user_id; SR-15/20: required when waived.
allocated_amount,"NUMERIC(14,2)",—,NO,—,ยอดที่จัดสรรให้ส่วนแบ่งหรือรายการสินค้า,≥ 0; SR-10: finite; range; user input max 2 decimal places.
share_status,VARCHAR(32),—,NO,—,สถานะภาระหนี้ของส่วนแบ่ง,"CHECK IN (unpaid, pending, paid, self_covered, no_payment_required, waived)"
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
paid_at,TIMESTAMPTZ,—,YES,—,เวลาชำระส่วนแบ่งสำเร็จ,SR-14/20: required when paid.
payer_consented_at,TIMESTAMPTZ,—,YES,—,เวลาผู้สำรองจ่ายยินยอมยกเว้นหนี้,SR-15: both consents required before approval; clear effective consent on reset.
debtor_consented_at,TIMESTAMPTZ,—,YES,—,เวลาลูกหนี้ยินยอมยกเว้นหนี้,SR-15: both consents required before approval; clear effective consent on reset.
waived_at,TIMESTAMPTZ,—,YES,—,เวลาอนุมัติยกเว้นหนี้,SR-15/20: required when waived.
waiver_evidence_reference,TEXT,—,YES,—,รหัสหลักฐานการยินยอม,SR-15/20: evidence required as approved; one reference; authorize access.
updated_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาแก้ไขล่าสุด (อัปเดตโดย Backend),Backend อัปเดตเมื่อแก้ไข; DEFAULT ไม่อัปเดตเอง; SR-20: default does not auto-update.
### expense_item_allocations | 3 Attributes
expense_item_id,BIGINT,PK / FK,NO,—,รหัส รายการสินค้าในค่าใช้จ่าย,อ้าง expense_items.expense_item_id
expense_share_id,BIGINT,PK / FK,NO,—,รหัส ส่วนแบ่งหนี้และ Waiver,อ้าง expense_shares.expense_share_id
allocated_amount,"NUMERIC(14,2)",—,NO,—,ยอดที่จัดสรรให้ส่วนแบ่งหรือรายการสินค้า,≥ 0; SR-10: finite; range; user input max 2 decimal places.
### group_repayments | 11 Attributes
repayment_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ ความพยายามชำระคืน,—
expense_share_id,BIGINT,FK,NO,—,รหัส ส่วนแบ่งหนี้และ Waiver,อ้าง expense_shares.expense_share_id
card_id,BIGINT,FK,NO,—,รหัส บัตรจำลอง,อ้าง linked_cards.card_id
recipient_wallet_id,BIGINT,FK,NO,—,Wallet ผู้สำรองจ่ายที่รับเงิน,อ้าง wallets.wallet_id
amount,"NUMERIC(14,2)",—,NO,—,ยอดของรายการ,> 0 (เมื่อมีค่า); SR-10: finite; range; user input max 2 decimal places.
repayment_status,VARCHAR(32),—,NO,pending,ผลความพยายามชำระคืน,"CHECK IN (pending, succeeded, failed)"
provider_reference,VARCHAR(255),—,YES,—,รหัสอ้างอิงผลจากระบบจำลอง,—
idempotency_key,VARCHAR(255),UQ,NO,—,รหัสป้องกันประมวลผลคำขอซ้ำ,—
failure_reason,TEXT,—,YES,—,เหตุผลล้มเหลวที่ยืนยันได้,—
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
completed_at,TIMESTAMPTZ,—,YES,—,เวลาที่รายการถึงผลตาม lifecycle ที่กำหนด,—
### expense_disputes | 10 Attributes
dispute_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ ข้อพิพาทกลุ่ม,—
expense_id,BIGINT,FK,NO,—,รหัส หัวค่าใช้จ่าย,อ้าง group_expenses.expense_id
reported_by_member_id,BIGINT,FK,NO,—,สมาชิกผู้แจ้งข้อพิพาท,อ้าง group_members.group_member_id
resolved_by_user_id,BIGINT,FK,YES,—,ผู้ตัดสินข้อพิพาท,อ้าง users.user_id
reason,TEXT,—,NO,—,เหตุผลของรายการ,SR-20: nonempty after trim.
evidence_reference,TEXT,—,YES,—,รหัสไฟล์หลักฐานหนึ่งไฟล์ ตรวจสิทธิ์ก่อนอ่าน,—
dispute_status,VARCHAR(32),—,NO,open,สถานะข้อพิพาท,"CHECK IN (open, resolved, rejected)"
resolution_note,TEXT,—,YES,—,ข้อยุติและเหตุผล,—
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
resolved_at,TIMESTAMPTZ,—,YES,—,เวลาตัดสินหรือปิดข้อพิพาท,—
## 06 Merchant Dashboard
### merchant_products | 7 Attributes
product_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ รายการสินค้า,—
merchant_id,BIGINT,FK,NO,—,รหัส ร้านค้าที่อนุมัติแล้ว,อ้าง merchants.merchant_id
product_name,VARCHAR(255),—,NO,—,ชื่อสินค้าปัจจุบัน,SR-20: nonempty after trim.
unit_price,"NUMERIC(14,2)",—,NO,—,ราคาต่อหน่วย,> 0; SR-10: finite; range; user input max 2 decimal places.
is_available,BOOLEAN,—,NO,TRUE,เปิดให้เลือกขายหรือไม่,—
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
updated_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาแก้ไขล่าสุด (อัปเดตโดย Backend),Backend อัปเดตเมื่อแก้ไข; DEFAULT ไม่อัปเดตเอง; SR-20: default does not auto-update.
### sales | 12 Attributes
sale_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ หัวรายการขาย,—
merchant_id,BIGINT,FK,NO,—,รหัส ร้านค้าที่อนุมัติแล้ว,อ้าง merchants.merchant_id
created_by_user_id,BIGINT,FK,NO,—,ผู้สร้างข้อมูล,อ้าง users.user_id
payment_id,BIGINT,FK / UQ,YES,—,รหัส การชำระเงิน,อ้าง payments.payment_id
subtotal_amount,"NUMERIC(14,2)",—,NO,0.00,ยอดก่อนส่วนลด,≥ 0; SR-10: finite; range; user input max 2 decimal places.
discount_amount,"NUMERIC(14,2)",—,NO,0.00,ยอดส่วนลดที่จัดสรร,≥ 0; SR-10: finite; range; user input max 2 decimal places.
total_amount,"NUMERIC(14,2)",D,NO,คำนวณ,ยอดสุทธิหรือยอดค่าใช้จ่ายรวม,≥ 0; subtotal_amount - discount_amount; SR-10: finite; range; user input max 2 decimal places.
sale_status,VARCHAR(32),—,NO,draft,สถานะ Order,"CHECK IN (draft, awaiting_payment, completed, cancelled)"
revision_no,INTEGER,—,NO,1,เลขฉบับข้อมูลที่ใช้ตรวจความตรงกัน,> 0; เพิ่มเมื่อข้อมูลที่ยืนยันเปลี่ยน
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
completed_at,TIMESTAMPTZ,—,YES,—,เวลาที่รายการถึงผลตาม lifecycle ที่กำหนด,SR-07/18: time sale recorded as completed; reports use payments.completed_at for original sale date.
updated_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาแก้ไขล่าสุด (อัปเดตโดย Backend),Backend อัปเดตเมื่อแก้ไข; DEFAULT ไม่อัปเดตเอง; SR-20: default does not auto-update.
### sale_items | 9 Attributes
sale_item_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ รายละเอียดขาย,—
sale_id,BIGINT,FK,NO,—,รหัส หัวรายการขาย,อ้าง sales.sale_id
product_id,BIGINT,FK,NO,—,รหัส รายการสินค้า,อ้าง merchant_products.product_id
product_name_snapshot,VARCHAR(255),—,NO,—,ชื่อสินค้าขณะขาย (Snapshot),SR-20: nonempty after trim.
unit_price,"NUMERIC(14,2)",—,NO,—,ราคาต่อหน่วย,> 0; SR-10: finite; range; user input max 2 decimal places.
quantity,INTEGER,—,NO,—,จำนวนหน่วย,> 0
subtotal_amount,"NUMERIC(14,2)",D,NO,คำนวณ,ยอดก่อนส่วนลด,≥ 0; quantity * unit_price; SR-10: finite; range; user input max 2 decimal places.
discount_amount,"NUMERIC(14,2)",—,NO,0.00,ยอดส่วนลดที่จัดสรร,≥ 0; SR-10: finite; range; user input max 2 decimal places.
total_amount,"NUMERIC(14,2)",D,NO,คำนวณ,ยอดสุทธิหรือยอดค่าใช้จ่ายรวม,≥ 0; quantity * unit_price - discount_amount; SR-10: finite; range; user input max 2 decimal places.
### refund_request_items | 6 Attributes
refund_request_item_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ สินค้าที่ขอคืน,—
refund_request_id,BIGINT,FK,NO,—,รหัส คำขอคืนเงินเดิม,อ้าง refund_requests.refund_request_id
sale_item_id,BIGINT,FK,NO,—,รหัส รายละเอียดขาย,อ้าง sale_items.sale_item_id
return_quantity,INTEGER,—,NO,—,จำนวนสินค้าที่ขอคืน,> 0
refund_amount,"NUMERIC(14,2)",—,NO,—,ยอดคืนที่ร้องขอของรายการสินค้า,≥ 0; SR-10: finite; range; user input max 2 decimal places.
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
### refund_approval_items | 6 Attributes
refund_approval_item_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ สินค้าที่อนุมัติคืน,—
refund_approval_id,BIGINT,FK,NO,—,รหัส คำอนุมัติคืนเงิน,อ้าง refund_approvals.refund_approval_id
refund_request_item_id,BIGINT,FK / UQ,NO,—,รหัส สินค้าที่ขอคืน,อ้าง refund_request_items.refund_request_item_id
approved_return_quantity,INTEGER,—,NO,—,จำนวนสินค้าที่ได้รับอนุมัติให้คืน,> 0
approved_refund_amount,"NUMERIC(14,2)",—,NO,—,ยอดคืนสินค้าที่อนุมัติจริง,≥ 0; SR-10: finite; range; user input max 2 decimal places.
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
## 07 Administration
### audit_logs | 10 Attributes
audit_log_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ ประวัติใช้อำนาจและความยินยอม,—
performed_by_user_id,BIGINT,FK,NO,—,ผู้ดำเนินการจริง,อ้าง users.user_id; SR-19: identified real user only; automatic callbacks in source/technical logs; no fake user.
action_type,VARCHAR(64),—,NO,—,ประเภทกิจกรรมที่บันทึก,SR-19: approved event catalog.
target_entity,VARCHAR(64),—,NO,—,ชนิดเป้าหมายการตรวจสอบจาก allowlist,SR-19: allowlist; not FK.
target_id,VARCHAR(255),—,NO,—,ตัวระบุเป้าหมายหรือขอบเขตกิจกรรม ไม่ใช่ FK,SR-19: target identifier or scope; not FK.
old_values,JSONB,—,YES,—,Snapshot ก่อนเปลี่ยน เฉพาะฟิลด์ที่อนุญาต,object snapshot; allowlist; SR-19: allowlisted snapshot; never secrets.
new_values,JSONB,—,YES,—,Snapshot หลังเปลี่ยน เฉพาะฟิลด์ที่อนุญาต,object snapshot; allowlist; SR-19: allowlisted snapshot; never secrets.
reason,TEXT,—,YES,—,เหตุผลของรายการ,—
action_result,VARCHAR(32),—,NO,—,ผลการดำเนินการ,"CHECK IN (succeeded, failed, denied); SR-19: succeeded atomic with business update; failed/denied separately after rollback."
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
### refund_disputes | 11 Attributes
refund_dispute_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ ข้อพิพาทคืนเงิน,—
refund_request_id,BIGINT,FK,NO,—,รหัส คำขอคืนเงินเดิม,อ้าง refund_requests.refund_request_id
submitted_by_user_id,BIGINT,FK,NO,—,ผู้ยื่นข้อพิพาท,อ้าง users.user_id
resolved_by_user_id,BIGINT,FK,YES,—,ผู้ตัดสินข้อพิพาท,อ้าง users.user_id
dispute_type,VARCHAR(32),—,NO,—,ประเภทข้อพิพาทคืนเงิน,"CHECK IN (merchant_rejection, late_refund_request)"
reason,TEXT,—,NO,—,เหตุผลของรายการ,SR-20: nonempty after trim.
evidence_reference,TEXT,—,YES,—,รหัสไฟล์หลักฐานหนึ่งไฟล์ ตรวจสิทธิ์ก่อนอ่าน,—
dispute_status,VARCHAR(32),—,NO,open,สถานะข้อพิพาท,"CHECK IN (open, under_review, approved, rejected)"
resolution_note,TEXT,—,YES,—,ข้อยุติและเหตุผล,—
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
resolved_at,TIMESTAMPTZ,—,YES,—,เวลาตัดสินหรือปิดข้อพิพาท,—
## 08 Shared Service
### notifications | 8 Attributes
notification_id,BIGINT,PK,NO,IDENTITY,ตัวระบุ แจ้งเตือนในแอป,—
user_id,BIGINT,FK,NO,—,รหัส บัญชีและสมาชิกมหาวิทยาลัย,อ้าง users.user_id
notification_type,VARCHAR(64),—,NO,—,รหัสประเภทการแจ้งเตือนจากระบบ,SR-17: approved event catalog.
title,VARCHAR(255),—,NO,—,หัวข้อข่าว โปรโมชัน หรือแจ้งเตือน,SR-20: nonempty after trim.
message,TEXT,—,NO,—,ข้อความแจ้งเตือน,SR-20: nonempty after trim.
event_key,VARCHAR(255),—,NO,—,คีย์เหตุการณ์สำหรับป้องกันการแจ้งซ้ำ,"SR-17: UNIQUE(user_id,event_key); controlled event type, source ID and occurrence/revision; not authorization.; SR-20: nonempty after trim."
created_at,TIMESTAMPTZ,—,NO,CURRENT_TIMESTAMP,เวลาสร้างแถวหรือเหตุการณ์,—
read_at,TIMESTAMPTZ,—,YES,—,เวลาเปิดอ่านครั้งแรก,"SR-17: NULL unread; first read timestamp, immutable after first read."
## 11.2 Role & Permission Catalog
university_member | สมาชิกมหาวิทยาลัย
merchant_owner | เจ้าของร้านค้า
merchant_staff | พนักงานร้านค้า
administrator | ผู้ดูแลระบบ
executive | ผู้บริหาร
university_staff | บุคลากรที่ได้รับมอบหมาย
ทุกบัญชีตามขอบเขตตนเอง | manage_own_profile, view_own_notifications; สิทธิ์พื้นฐานตามสถานะ/eligibility ไม่ต้องมี System Role ก่อน; ข้อยกเว้น SR-06
ผู้สมัครร้าน | submit_merchant_application; บัญชี active ที่ผ่านเงื่อนไข SR-03 ใช้ได้แม้ยังไม่มี System Role; ไม่ได้สิทธิ์ merchant_owner ก่อนอนุมัติ
สมาชิกยืนยันแล้ว | manage_own_wallet, manage_linked_cards, make_payments, request_refunds, view_siam_today, request_queues, manage_expense_groups, manage_group_expenses, repay_group_expenses, report_expense_disputes
Owner และ Staff ที่ได้รับมอบหมายรายร้าน | manage_products, manage_sales, receive_payments, review_refund_requests, manage_queues, manage_promotions, view_merchant_reports
Owner เท่านั้น | manage_queue_settings, manage_merchant_staff, manage_merchant_bank_accounts
Admin ตามสิทธิ์ | manage_users, manage_user_roles, manage_role_permissions, review_merchant_applications, manage_merchants, manage_merchant_categories, moderate_content, monitor_transactions, resolve_refund_disputes, resolve_expense_disputes, monitor_queues, resolve_suspended_queues, monitor_merchant_sales, view_admin_dashboard, view_audit_logs
Admin หรือ University Staff ตามสิทธิ์ | manage_news
Executive หรือ Admin ตามสิทธิ์ (aggregate เท่านั้น) | view_executive_reports
ตรวจสิทธิ์ระดับระบบและขอบเขตร้าน/ข้อมูลตนเองร่วมกัน; Staff ไม่มีสิทธิ์ owner-only; Admin ได้เฉพาะสิทธิ์ที่มอบหมาย; Executive ไม่เห็นธุรกรรมส่วนบุคคล. Seed ผู้ดูแลสิทธิ์อย่างน้อยหนึ่งคน; ห้ามเพิ่มสิทธิ์ตนเองหรือทำให้สูญเสีย Admin คนสุดท้าย.
## 11.3 Physical Design Handoff
ใช้ BIGINT identity สำหรับ PK เดี่ยวที่ไม่ใช่ FK; NUMERIC(14,2) เงิน; TIMESTAMPTZ เวลาเหตุการณ์ และ DATE สำหรับวันธุรกิจตาม Asia/Bangkok; VARCHAR/TEXT/BOOLEAN/JSONB ตาม Data Dictionary. Derived 5 รายการใช้สูตร Phase 5; Key/Partial UQ ตาม Phase 4. Cross-table validation, lifecycle, lock order, permissions, reconciliation และ referential actions ต้องกำหนดในการสร้าง SQL/Backend; ไม่ถือว่าการอนุมัติ Data Dictionary คือการทดสอบจริง.
ไฟล์ต้นฉบับ Phase 7: Siam_EWallet_Data_Dictionary.csv และ Siam_EWallet_Final_Data_Dictionary.html (มี table-level constraints/permission scope รายละเอียด). เอกสารนี้บันทึกข้อมูลระดับ attribute และ permission codes; ยังไม่ได้ฝังไฟล์ HTML. ถัดไป Phase 8. | ฉบับ Logical V2: Siam_EWallet_Data_Dictionary_V2.csv และ Siam_EWallet_Data_Dictionary_V2.html (401 Attributes); Table-Level constraints ใน Sections 8/17; SQL เดิมยังไม่ตรงแบบใหม่.
# 12. Integrated Design | Phase 8 Physical Database Schema
อนุมัติวันที่ 26 พฤศจิกายน 2569 ในระดับการออกแบบ (Design Approved). รับทราบว่าการทดสอบ PostgreSQL Runtime, Concurrent Transactions และ Backend Authorization ยังไม่ได้ดำเนินการ. Integrated Database Design ครบ 8/8 Phase; ไม่ใช่ Implementation Complete หรือ Production Ready.
## 12.1 Approved Physical Schema Baseline
Physical SQL Baseline เดิม (ยังไม่ปรับเป็น Logical V2): เป้าหมาย PostgreSQL 15 ขึ้นไป; schema siam_ewallet; 48 tables, 394 columns, 48 PK, 89 FK, 139 CHECK constraints, 29 UNIQUE constraints, 85 explicit indexes (รวม 11 unique expression/partial indexes; ไม่รวม implicit indexes ของ PK/UQ), 28 triggers, 5 stored generated columns; 6 roles และ 40 permission definitions. คง 230 FR, 281 BR และโครงสร้าง Entity/FK ตาม Phase 7.
เงิน NUMERIC(14,2); เวลา TIMESTAMPTZ; วันธุรกิจ Asia/Bangkok; PK เดี่ยวที่ไม่ใช่ FK ใช้ BIGINT identity. Referential actions ค่าเริ่มต้น ON UPDATE/DELETE RESTRICT เพื่อรักษาประวัติ; สร้าง FK หลังตารางทั้งหมดเพื่อรองรับวงจร sales/payment/QR. Derived columns ไม่รับค่าเขียนโดยตรง; updated_at ควบคุมโดย service ยกเว้น wallet posting ที่ trigger จัดการ.
## 12.2 SQL Package & Installation Order
ไฟล์ฉบับอนุมัติ: Siam_EWallet_PostgreSQL_Phase8.zip (9 ไฟล์). ไฟล์เหล่านี้เป็น artifact แยกจาก Google Docs; ไม่ได้ฝังหรืออัปโหลด ZIP เข้า Drive ในขั้นนี้.
01_schema.sql: สร้าง schema, tables, columns, PK/FK, CHECK/UQ, indexes และ generated columns.
02_integrity.sql: triggers สำหรับ ownership, ledger source/amount, balance posting, append-only history, refund reservation และ deferred approval checks. ไม่ครอบคลุมทุก Business Rule.
03_seed.sql: 6 Role, 40 Permission, baseline grants และธนาคารจำลอง; ต้องแต่งตั้ง Admin จริงสำหรับระบบทดสอบ.
04_demo.sql: ข้อมูลสมาชิก ร้านค้า Wallet สินค้า QR และข้อมูลจำลองอื่น; ไม่ใช้ข้อมูลจริงหรือบัญชี login จริง.
05_tests.sql: 17 scripted scenarios ที่ออกแบบให้ทดสอบภายใน transaction และ rollback; ยังไม่ได้รัน.
Siam_EWallet_Data_Dictionary.csv: สำเนา baseline ฉบับอนุมัติ; schema_manifest.json: structural inventory; README.md: วิธีติดตั้ง; VALIDATION.md: static result, transaction contract และ runtime test matrix.
ติดตั้งบน database ทดสอบเปล่า เช่น siam_ewallet_dev; รัน 01–05 ตามลำดับใน psql (ON_ERROR_STOP=1) หรือ pgAdmin Query Tool. ตรวจผลแต่ละไฟล์; ไม่ใช้กับฐานข้อมูลจริง. หากพบข้อผิดพลาดให้บันทึกและแก้ SQL พร้อมทดสอบใหม่.
## 12.3 Integrity & Transaction Contract
DB layer: PK/FK/CHECK/UNIQUE/partial indexes, row guards, derived amounts และประวัติที่กำหนด. Wallet Ledger ใช้ BEFORE INSERT ตรวจต้นทางและล็อก Wallet; AFTER INSERT ปรับยอดจริง เพื่อไม่เพิ่ม/ลดยอดซ้ำเมื่อ INSERT ไม่สำเร็จ. ห้าม service อัปเดต balance ซ้ำหลังโพสต์ Ledger. ตรวจ source status, Ledger และยอดพร้อมกันใน transaction; ต้องบังคับการเขียนผ่าน trusted service.
Service layer: ตรวจ authenticated actor, Role/Permission, merchant scope, active status, revision, lifecycle, idempotency และข้อมูลข้ามตาราง. ใช้ lock order ที่สอดคล้องกัน: account → merchant → parent (sale ก่อน payment หากมีทั้งคู่) → QR/related child → wallet. ไม่ค้าง lock ระหว่าง simulated external call; commit pending ก่อนเรียกผลจำลอง; reconcile unknown ด้วย reference เดิม; retry หลังยืนยัน failed เท่านั้น.
Refund: lock Payment ก่อนอนุมัติ/สำรองยอด; ตรวจคำขอ ยอด จำนวนสินค้าและเศษสตางค์สะสม; approval/refund/approved items ร่วม transaction; credit ledger ครั้งเดียวหลังผลสำเร็จ. Group repayment: lock expense/share; ตรวจ consent สองฝ่ายและ Admin สำหรับ waiver; ไม่มี Ledger เมื่อ waived. Queue: ticket/history atomic, FIFO/capacity, suspension. Admin: ป้องกัน self-escalation และ last-admin loss; audit success ร่วม transaction และเก็บ failed/denied นอก rollback. รายละเอียดอยู่ใน VALIDATION.md.
ไม่ถือว่า trigger และ CHECK เพียงพอสำหรับ workflow/permissions ทั้งหมด; ต้องจำกัด raw DML/TRUNCATE, จัดสิทธิ์ DB, ทำ reconciliation และทดสอบทุก service ก่อนใช้งาน.
## 12.4 Validation Result & Remaining Tests
Static validation PASS: ชื่อและจำนวน table/column, FK target เทียบ CSV, PK/generated column counts, constraint/index names ไม่ซ้ำและยาวไม่เกิน 63 ตัวอักษร. Runtime syntax/DDL, seed/demo installation, deferred constraints และ trigger behavior: NOT RUN; ไม่มี PostgreSQL executable/server ใน environment ที่สร้างชุดไฟล์. Runtime tests passed: 0 confirmed (ไม่ได้รัน ไม่ใช่ทดสอบแล้วไม่ผ่าน).
17 scripted cases: schema/seed counts, duplicate email/wallet, negative amount, duplicate ledger/wrong wallet/insufficient balance, refund retry & balance, reversal duplicate & balance, duplicate repayment/group repayment balance, immutable ledger, notification dedup, refund cap และ ON CONFLICT side effects. ผลที่คาดหวัง: Wallet ผู้รับยอดสุดท้าย 500 บาทและ Wallet ลูกหนี้ 0 บาท; ต้องรันจริงก่อนรายงานผล.
Additional tests C01–C13 (NOT RUN): concurrent wallet spend, dual QR/order, concurrent refund, unknown/failed retry & termination, approved quantity/rounding, repayment vs waiver, consent revocation/wrong actor, queue concurrency/suspension, last-admin and store scope, rollback/audit, report fan-out, revision and immutable snapshots, executive privacy. ต้องมี trusted service และ/หรือ multi-session harness; ห้ามอ้าง production readiness.
# 13. Final Project Design Summary
## 13.1 Project Scope & Current Status
Siam University E-Wallet เป็น Mobile Application Prototype สำหรับบริการสมาชิกมหาวิทยาลัยและร้านค้าที่เข้าร่วม; React Native/JavaScript, Node.js/Express และ PostgreSQL ตามแนวทางโครงงาน. ใช้ข้อมูลและธุรกรรมจำลองเท่านั้น; ไม่เชื่อมระบบเงินจริง ทะเบียนมหาวิทยาลัยจริง หรือบัญชีธนาคารจริง. ไม่เก็บ PAN/CVV; ไม่เพิ่ม Blockchain, merchant wallet, inventory หรือระบบบัญชีเต็มรูปแบบ.
System Functional Design: 7/7 ระบบอนุมัติในระดับแบบ; Integrated Logical & Physical Database Design: 8/8 Phase อนุมัติในระดับแบบเดิม. Final Independent Design Review Part 1–8 เสร็จตามแผน; Correction Phase 1–5 บันทึกข้อแก้ไขที่ได้รับอนุมัติแล้ว; P5-01–05 ผ่านการตรวจ readback หลังแก้ในระดับข้อกำหนด; การปิด Findings เดิมราย ID ยังไม่ยืนยันครบ. Application Implementation, PostgreSQL Runtime และเกณฑ์ส่งงานยังไม่ยืนยัน.
## 13.2 System Inventory & Approved Versions
01 User & Access Management V1.5 | 16 FR | 15 BR | 10 Entities: สมาชิก บทบาท สิทธิ์ ร้านค้า และ Wallet.
02 E-Wallet & Payment V1.11 | 38 FR | 50 BR | 12 Entities: เติมเงิน ชำระ QR, settlement, reversal, refund และ Ledger.
03 Siam Today V1.5 | 32 FR | 28 BR | 5 Entities: ข่าวสาร โปรโมชัน หมวดร้าน และ moderation.
04 Queue Management V1.5 | 30 FR | 43 BR | 4 Entities: คิวรายวัน FIFO, capacity 1–3 และประวัติสถานะ.
05 Group Expense Management V1.7 | 43 FR | 53 BR | 10 Entities: ค่าใช้จ่าย/ส่วนแบ่ง ชำระคืน ข้อพิพาท และ Debt Waiver และ Group Ownership Transfer.
06 Merchant Dashboard V1.7 | 34 FR | 44 BR | 5 Entities: Mini POS, รายการขาย, การเชื่อม QR ย้อนหลัง และรายละเอียดคืนสินค้า.
07 Administration V1.6 | 40 FR | 48 BR | 2 Entities: สิทธิ์บริหาร ข้อพิพาทคืนเงิน นโยบายระงับและ Audit; Executive อ่านรายงานรวม.
Shared Service | 1 Entity: notifications. รวม 233 FR, 281 BR, 49 Entity (นับ Wallet ครั้งเดียว), 401 Attributes, 92 FK. Requirement ข้ามระบบใช้ business logic ร่วมกัน ไม่ใช่ 233 endpoint อิสระ.
## 13.3 Integrated Design Approval Record
Phase 1: Cross-System Consistency Review | 13 findings, 21 Open Items.
Phase 2: Open Items Resolution | ยุติ 21/21; เพิ่ม 5 Entity จาก 43 เป็น 48; อนุมัติ Debt Waiver ทางเลือก B.
Phase 3: Entity Consolidation | คง 48 Entity; Source of Truth และ redundancy review.
Phase 4: Relationship & Cardinality Validation | 89 direct FK, key/conditional/cross-table constraints.
Phase 5: Normalization Review | FD ทั้ง 48 Entity, 8 decisions, 5 derived attributes; controlled denormalization และ historical snapshots; ไม่รับรอง BCNF ทั้งหมด.
Phase 6: Integrated Logical ERD | 9 แผนภาพ (รวม 1 + 7 ระบบ + Shared Service 1), Mermaid relationship source.
Phase 7: Final Data Dictionary | 394 attributes, 6 roles, 40 permission codes.
Phase 8: Physical Database Schema | PostgreSQL package, static validation และ test plan; อนุมัติแบบโดยรับทราบ runtime/concurrency ยังไม่ทดสอบ.
## 13.4 Deliverables Register
Google Docs ฉบับนี้: Overview และ 7 system tabs; Phase 2–8 registers, relationship/FD/data dictionary และ Final Summary. Phase 6 files: Siam_EWallet_Logical_ERD.html, Siam_EWallet_Integrated_ERD.svg, Siam_EWallet_ERD_SVG_and_Source.zip. Phase 7 files: Siam_EWallet_Final_Data_Dictionary.html, Siam_EWallet_Data_Dictionary.csv. Phase 8 files: Siam_EWallet_PostgreSQL_Phase8.zip (รายละเอียด 12.2). ไฟล์ภายนอกต้องเก็บไว้ร่วมกับรายงาน/คลังงานกลุ่ม; ยังไม่ได้ฝังหรืออัปโหลดทั้งหมดเข้า Drive. | Correction Phase 4 Logical V2: Siam_EWallet_Logical_Design_V2.zip, Siam_EWallet_Logical_ERD_V2.html, Siam_EWallet_Data_Dictionary_V2.csv/.html และ Relationship_Register_V2.csv. ไฟล์ V2 จัดทำแยกจากต้นฉบับ; ไม่ได้อ้างว่าอัปโหลด ZIP เข้า Drive.
## 13.5 Remaining Work Before Submission
S01 | ผู้จัดทำ/กลุ่ม | ตรวจเกณฑ์และรายการไฟล์ที่อาจารย์กำหนดใน Google Classroom; แยกงานที่ต้องส่งเป็น Design-only กับงานที่ต้องมี implementation/demo. ยังไม่ได้ยืนยัน rubric ล่าสุดในการสรุปรอบนี้.
S02 | ผู้จัดทำ | ตรวจ ERD รวมและแยกรายระบบ; ทำความเข้าใจความสัมพันธ์สำคัญ 01, 02, 04, 05, 06, 07, PK/FK, cardinality, refund chain, ledger, queue_status_history และ Debt Waiver; ตรวจสิ่งที่เปลี่ยนหลังจบ 07 Administration ตาม Phase 1–8; ใช้ Logical ERD V2 ทั้ง 9 และตรวจ Owner Transfer; ตรวจ phase 5 ก่อน UX Handoff
S03 | สมาชิกที่รับผิดชอบฐานข้อมูล | สร้าง PostgreSQL 15+ test database; รัน 01_schema, 02_integrity, 03_seed, 04_demo; ตรวจ Messages, catalog counts, generated columns และสิทธิ์. บันทึก version, output และ error; แก้และทดสอบใหม่หากจำเป็น; Physical SQL เดิมยังไม่ตรง Logical V2; ปรับ schema/constraints/seed/tests แยก CF-22 ก่อนทดสอบแบบใหม่
S04 | สมาชิกที่รับผิดชอบฐานข้อมูล | รัน 05_tests ทั้ง 17 กรณี; ตรวจผลจริง, deferred constraints และ rollback. เก็บหลักฐาน pass/fail และแก้ข้อผิดพลาด. ห้ามเปลี่ยนสถานะเป็น tested จนรันจริง.
S05 | กลุ่มพัฒนา (หากอยู่ในเกณฑ์ส่งงาน) | พัฒนา API/Backend และ simulator, auth, scoped permissions, transaction workflows, idempotency/reconciliation และเชื่อม Mobile Application; DB ไม่ครอบคลุมทุก BR. ทดสอบ C01–C13 ด้วย multi-session/service harness และ UAT ตามฟังก์ชันที่นำไปใช้.
S06 | กลุ่มรายงาน | ปรับบทวิเคราะห์/ออกแบบและภาคผนวกให้ตรง Version ล่าสุด; ใส่ ERD, Data Dictionary, แบบจำลองกระบวนการ/Use Case/Sequence Diagram ตาม rubric; ไม่อ้างว่ามี application หรือ test result ที่ยังไม่มี. ตรวจความสอดคล้องบทที่ 1–2 กับขอบเขตปัจจุบัน.
S07 | กลุ่มนำเสนอ | เตรียมสไลด์และตัวอย่างข้อมูลจำลอง; อธิบายเหตุผลที่แยก 49 Logical Entities, Source of Truth, Normalization/denormalization, Payment/Refund และ Waiver; ซ้อมตอบคำถาม ไม่จำเป็นต้องจำ 401 Attributes.
S08 | กลุ่ม | รวมไฟล์ตามจำนวนและรูปแบบที่อาจารย์กำหนด ตรวจลิงก์/ไฟล์เปิดได้ ชื่อสมาชิก รหัสนักศึกษา Version และหลักฐานทดสอบจริง; สำรอง SQL/CSV/ERD และรายงานก่อนส่ง.
ลำดับแนะนำ: S01 และ S02 ก่อน จากนั้น S03–S04 หากมี requirement ฐานข้อมูลจริง; S05 เฉพาะขอบเขต implementation ที่อาจารย์กำหนด; S06–S08 ก่อนส่ง. รายการนี้เป็นแผนงาน ไม่ใช่การมอบหมายสมาชิกกลุ่มจริงหรือการรับรองว่ารายงานพร้อมส่งแล้ว.
## 13.6 Closure Statement
ประวัติการอนุมัติ: System Functional Design และ Integrated Database Design เคยอนุมัติครบ 8/8 Phase ในระดับเอกสาร. หลัง Final Independent Design Review ให้ใช้ Shared Rules ใน Section 14–18 เป็นข้อกำหนดล่าสุดสำหรับ CF-01–21; Correction Phase 5 บันทึก P5-01–05 แล้ว; Final Verification จำกัดตามหลักฐานที่เข้าถึงได้. Static structural validation ไม่ใช่ผล PostgreSQL runtime/concurrency/backend test. UX Handoff พร้อมแบบมีเงื่อนไขในระดับแบบ ไม่ถือว่าโครงงาน/Implementation เสร็จหรือปิด Findings เดิมทั้งหมด.
# 14. Final Design Correction | Phase 1 Scope & Shared Rules
## 14.1 Scope & Acceptance Criteria (CF-01 / SR-01)
โครงงาน Siam University E-Wallet เป็น Mobile Application Prototype สำหรับสมาชิกมหาวิทยาลัยสยามและร้านค้าที่เข้าร่วม ประกอบด้วยระบบหลัก 7 ระบบตาม Section 3; User & Access Management แยกจาก E-Wallet เพื่อแบ่งความรับผิดชอบ (รายงานบทที่ 1 เดิมแบ่ง 6 ระบบโดยรวมบัญชีไว้ใน E-Wallet) ไม่เพิ่มขอบเขตธุรกิจ. React Native/JavaScript, Node.js/Express, PostgreSQL ตามแนวทางเดิม; ข้อมูลสมาชิกและธุรกรรมจำลองเท่านั้น. ไม่ใช้เงินจริง ถอนเงินจริง เชื่อมทะเบียนมหาวิทยาลัย/ธนาคารจริง เก็บ PAN/CVV, merchant wallet, Blockchain, inventory, บัญชีเต็มรูปแบบ, สินเชื่อ/ดอกเบี้ย หรือ SMS/Push ภายนอกที่ยังไม่กำหนด. Notifications ภายในแอปตาม OI-15.
ขอบเขตงานออกแบบ: FR, BR, Business Process, Logical/Physical Database Design และข้อกำหนดสำหรับส่งต่อ UX; งาน UX/UI, Wireframe, Prototype ระดับหน้าจอ, Application, API และ SQL Query สำหรับหน้าจอไม่ดำเนินการใน Correction Phase 1. การทดสอบและ Implementation เป็นงานแยกตามเกณฑ์ที่อาจารย์กำหนด. ยังไม่ยืนยัน rubric Google Classroom; S01 ยังค้าง.
Acceptance Criteria ของแบบ: (1) ทุกฟังก์ชันมี Actor/ข้อกำหนด (2) FR/BR ข้ามระบบไม่ขัดกัน (3) ข้อมูลจำเป็นมี Source of Truth (4) ระบุ Role/Permission/Data Scope (5) ทีม UX ไม่ต้องตัดสิน Business Rules เอง (6) เอกสาร/ERD/Data Dictionary สอดคล้องกัน. เป็นเกณฑ์ตรวจแบบของทีม ไม่ใช่ rubric อาจารย์หรือการรับรอง Runtime.
## 14.2 Authentication & Eligibility (CF-02 / SR-02)
สมาชิกสมัครด้วยอีเมลมหาวิทยาลัย; ผู้สมัครร้านและพนักงานใช้อีเมลทั่วไปได้. ใช้บัญชีเดียวต่ออีเมลที่เปรียบเทียบแบบไม่สนตัวพิมพ์และตัดช่องว่างขอบ. pending_verification → active เมื่อยืนยันการเป็นเจ้าของอีเมล; ไม่ผ่านให้คง pending_verification. pending_verification เข้าถึงเฉพาะกระบวนการยืนยัน/กู้คืนที่เกี่ยวข้อง; suspended ใช้ข้อยกเว้น SR-06. active → suspended → active โดย Admin ตามสิทธิ์ เหตุผล และ Audit Log.
member_verification_status แยกจาก account_status: not_verified → verified หรือ rejected จากข้อมูลสมาชิกจำลอง (รหัสนักศึกษา/บุคลากรและข้อมูลอีเมล); rejected ส่งข้อมูลแก้ไขตรวจใหม่ได้. บัญชี active ที่ยังไม่ verified สมัครร้านได้ แต่ไม่ใช้บริการสงวนสมาชิก. เมื่อ active และ verified ให้กำหนด university_member และสร้าง Wallet ยอด 0 เพียงใบเดียวภายใน Transaction เดียว (ไม่สร้างซ้ำ). บัญชีร้านอย่างเดียวไม่สร้าง Wallet. Role ไม่แทนการยืนยันสมาชิก. Admin, Executive, University Staff ได้บทบาทจากผู้มีอำนาจ ไม่เลือกเอง; บัญชี active ที่ยังไม่มี Role ใช้สิทธิ์พื้นฐานตาม P5-01/SR-04 เท่านั้นและตามเงื่อนไขการยืนยันสมาชิก
Profile แก้เฉพาะข้อมูลส่วนตัวที่อนุญาต ไม่แก้ Role, Verification Status, Wallet Balance หรืออีเมลยืนยันโดยตรง. Change/Reset Password ต้องยืนยันตัวตนและไม่คืนสิทธิ์ที่ถูกระงับ; Logout ยุติ Session ปัจจุบัน. Token ยืนยัน/กู้คืนและ Session เป็นความรับผิดชอบ Authentication Service ในขั้น Implementation; ยังไม่เพิ่ม Entity หรือกำหนดวิธีติดตั้ง.
## 14.3 Merchant Registration (CF-03 / SR-03)
บัญชี active ยื่นคำขอร้านได้โดยไม่ต้อง verified เป็นสมาชิกมหาวิทยาลัย. pending → approved/rejected; ห้ามคำขอ pending ซ้ำของร้านเดียวกัน; คนเดียวสมัครหลายร้านได้หากคนละร้าน. ตรวจข้อมูลชื่อร้าน ติดต่อ และประวัติคำขอโดย Admin ไม่ใช้ชื่อร้านเป็น Unique Key เดี่ยว. ผู้พิจารณาต้องมี review_merchant_applications และไม่เป็นผู้มีส่วนได้เสีย SR-05; rejected ระบุเหตุผลและสมัครใหม่เป็นแถวใหม่. approved สร้าง Merchant หนึ่งรายการต่อ application_id พร้อม Owner Membership และ Role ที่เกี่ยวข้องใน Transaction เดียว; จัดการข้อมูลร้านตามสิทธิ์. การรับชำระต้องมีบัญชีรับเงินจำลอง active และผ่านระบบ 02.
## 14.4 Role, Permission & Data Scope (CF-04 / SR-04)
คง 6 Roles และ 40 Permissions ตาม Section 11.2 ซึ่งเป็น Allowlist: สิทธิ์บัญชีตนเอง manage_own_profile, view_own_notifications ใช้ตามสถานะ; submit_merchant_application ใช้สำหรับบัญชี active ที่สมัครร้านได้ ไม่ต้องให้ merchant_owner ก่อนอนุมัติ. สิทธิ์บริการสมาชิกต้อง university_member และ verified; Owner/Staff ใช้สิทธิ์รายร้าน; Owner-only สงวน Owner ร้านเป้าหมาย; Admin ตามสิทธิ์; manage_news สำหรับ Admin/University Staff; view_executive_reports สำหรับ Executive/Admin ที่ได้รับสิทธิ์และข้อมูล Aggregate. Allowlist ไม่ใช่การมอบสิทธิ์ทุกข้อโดยอัตโนมัติ; P5-01: สิทธิ์พื้นฐาน manage_own_profile, view_own_notifications และ submit_merchant_application ใช้ตามคุณสมบัติ สถานะ และขอบเขตตนเองโดยไม่บังคับว่าต้องมี System Role; submit_merchant_application เฉพาะบัญชี active ที่ผ่าน SR-03; pending_verification/suspended ใช้เฉพาะข้อยกเว้นเดิม; ไม่ให้สิทธิ์บริการสมาชิกหรือร้าน/บริหารเพิ่ม
ตรวจทุกคำขอตามลำดับ: ยืนยันตัวตนและ Account Status (รวมข้อยกเว้น SR-06) → สิทธิ์พื้นฐานตาม eligibility (P5-01) หรือ Role และ Permission ล่าสุดสำหรับสิทธิ์ที่ขึ้นกับ Role → Data Scope → Business Rules. ข้อมูลร้านตรวจ merchant_staff ที่ active และบทบาทภายในร้าน; Staff ต้องมีสิทธิ์ที่ Owner มอบหมายรายร้านจากรายการอนุญาต; ห้ามใช้สิทธิ์ Owner ร้านอื่น, ห้าม Staff ได้ Owner-only หรือ Admin จากสิทธิ์ร้าน; ผู้ถือหลาย Role ใช้สิทธิ์ที่ตรงกับการดำเนินการนั้นและไม่ขยายขอบเขต Executive View. ถอนสิทธิ์ร้านหนึ่งไม่ถอนสิทธิ์ร้านอื่นหรือ Wallet ส่วนตัว. Group Owner/Payer/Debtor/Member เป็นบทบาทตามข้อมูล ไม่เพิ่ม System Role.
Function-Permission Mapping: 01 ข้อมูลตนเอง = manage_own_profile; สมัครร้าน = submit_merchant_application; จัดการพนักงาน/สิทธิ์รายร้าน = manage_merchant_staff (Owner เท่านั้น). 02 Wallet/บัตร/ชำระ/ขอคืนเงิน = manage_own_wallet / manage_linked_cards / make_payments / request_refunds ตามงาน; รับชำระ QR อิสระ = receive_payments; บัญชีรับเงิน = manage_merchant_bank_accounts (Owner เท่านั้น); พิจารณาคืนเงิน = review_refund_requests. 03 อ่านข่าว/โปรโมชัน = view_siam_today; จัดการโปรโมชัน = manage_promotions; ข่าวมหาวิทยาลัย = manage_news; หมวดหมู่ = manage_merchant_categories; Moderation = moderate_content. 04 รับคิว = request_queues; เปิด/ปิด/เรียก/จัดการคิว = manage_queues; ตั้งค่า Capacity = manage_queue_settings (Owner เท่านั้น); Admin ตรวจคิว = monitor_queues; กรณี OI-13 = resolve_suspended_queues. 05 จัดการกลุ่ม/ค่าใช้จ่าย/ชำระคืน/ข้อพิพาท = manage_expense_groups / manage_group_expenses / repay_group_expenses / report_expense_disputes; ตรวจสิทธิ์สมาชิกและส่วนแบ่งที่เกี่ยวข้อง. 06 สินค้า = manage_products; Draft Sale และเชื่อม Payment = manage_sales; สร้าง QR Mini POS = manage_sales + receive_payments; คืนเงิน = review_refund_requests; รายงาน = view_merchant_reports; การรับชำระหน้าร้านเห็นเฉพาะข้อมูลจำเป็นสำหรับรายการที่เกี่ยวข้อง. Shared Notifications = view_own_notifications.
07 รายชื่อ/รายละเอียด/สถานะบัญชี = manage_users; บทบาท = manage_user_roles; Permission Role = manage_role_permissions; คำขอร้าน = review_merchant_applications; รายละเอียด/สถานะร้าน = manage_merchants; ข่าว/หมวด/Moderation ตามระบบ 03; ตรวจธุรกรรม = monitor_transactions; ตัดสินคืนเงิน = resolve_refund_disputes; ข้อพิพาทกลุ่มและ Waiver = resolve_expense_disputes; ตรวจคิว/กรณีพิเศษ = monitor_queues / resolve_suspended_queues; ตรวจยอดร้าน = monitor_merchant_sales; Dashboard = view_admin_dashboard และสิทธิ์แต่ละหมวดข้อมูล; Executive = view_executive_reports (Aggregate เท่านั้น); Audit = view_audit_logs. การบันทึก Audit โดยระบบตามกฎเดิมไม่ต้องมอบสิทธิ์อ่าน Log ให้ผู้ดำเนินการ.
Admin มอบ/เพิกถอนสิทธิ์ภายใน Permission ที่ได้รับอนุญาตและ Allowlist ของ Role เท่านั้น; ตรวจสิทธิ์จริงก่อนและหลังการเปลี่ยน ห้ามเพิ่มสิทธิ์ตนเองทางตรงหรืออ้อมและใช้บัญชีอื่นเลี่ยงข้อจำกัด. ต้องคง Admin active ที่มีสิทธิ์จัดการ Role และ Permission อย่างน้อยหนึ่งคนหลังเปลี่ยนแปลง/ระงับ. การเปลี่ยนสิทธิ์มีผลครั้งถัดไป; บันทึก Audit Log. ไม่เพิ่ม Role/Permission ใหม่. ข้อกำหนดนี้เป็นแบบสำหรับ Backend ตรวจจริง ไม่ใช่ PostgreSQL GRANT หรือ Seed ที่แก้แล้ว.
## 14.5 Conflict of Interest (CF-05 / SR-05)
ผู้มีสิทธิ์พิจารณาต้องไม่เป็นผู้มีส่วนได้เสีย: Merchant Application = ผู้ยื่นคำขอ; Refund Dispute = ผู้ซื้อ, Owner และพนักงานที่สังกัดร้านคู่กรณี; Group Expense Dispute = ผู้แจ้ง, ผู้สำรองจ่าย และสมาชิกที่มีส่วนแบ่งเกี่ยวข้อง; Debt Waiver = ผู้สำรองจ่าย, ลูกหนี้ และคู่กรณีในข้อพิพาท. ใช้ความสัมพันธ์ข้อมูลเดิมในการตรวจ. หากผู้พิจารณามีส่วนได้เสียให้ Admin อื่นที่ได้รับ Permission ดำเนินการแทน; หากไม่มีให้คงรอพิจารณา ไม่ข้ามกฎ. ไม่เพิ่มระบบตรวจเครือญาติหรืออุทธรณ์หลายระดับ.
## 14.6 Suspension & Reactivation (CF-06 / SR-06)
Wallet Suspension ทางเลือก A (อนุมัติ): users.account_status เป็นแหล่งสถานะบัญชี; wallets.wallet_status เก็บตามบัญชีและเปลี่ยนร่วมกันภายใน Transaction เดียวเมื่อระงับ/เปิดบัญชี (Wallet ของสมาชิก verified ที่มีอยู่); ไม่มีฟังก์ชันระงับ Wallet แยก. merchants.merchant_status แยกตามร้าน; merchant_staff.staff_status แยกตามการสังกัด. ตรวจสถานะร่วมกับการเริ่มรายการใหม่ตาม OI-12; ระบุเหตุผลและ Audit Log. ห้ามแก้ยอดเงินหรือย้อนผลภายนอกด้วยการระงับ.
บัญชี suspended: อนุญาตยืนยันตัวตนเพื่อดูสถานะบัญชี ยอด Wallet ประวัติ และ Notifications ของตนเอง; ห้ามเติมเงิน/ชำระเงิน/ผูกบัตรใหม่ รับคิวใหม่ สร้างกลุ่ม/เพิ่มค่าใช้จ่าย เริ่ม Repayment ใหม่ ปฏิบัติงานร้านหรือบริหารระบบ. อนุญาตเฉพาะรายการเดิมที่เกี่ยวข้องและผ่านเงื่อนไขของระบบ: ยื่น Refund/ข้อพิพาทจากรายการเดิม ดู/ยกเลิกคิวเดิม ให้หรือถอนความยินยอม Waiver เดิม. ข้อยกเว้นไม่ใช่การคืนสิทธิ์ทั่วไป; เครดิตจากธุรกรรมเดิมที่สำเร็จยังบันทึกได้ตามจริง.
ร้าน suspended: ซ่อนร้านและโปรโมชันจากสมาชิก; ห้ามรับชำระ สร้าง QR ออกคิว สร้าง/เผยแพร่โปรโมชัน สร้าง/แก้ Sale ใหม่ เพิ่มสินค้า เปลี่ยนราคา หรือเชื่อม Sale ย้อนหลัง. Settlement/Reversal เดิมดำเนินตามผลจริง; ผู้มีสิทธิ์จัดการ Refund เดิม คิวเดิม รายงาน/ประวัติเดิม และยกเลิก Draft เดิมได้ตาม Lifecycle. หากไม่มีพนักงานที่จัดการคิวเดิมได้ Admin ที่มี resolve_suspended_queues ยกเลิกตาม OI-13 พร้อมเหตุผล/ประวัติ ไม่บันทึก completed หากไม่ได้บริการ. ถอนสิทธิ์ Staff: ห้ามเข้าถึงร้านที่ถูกถอน แต่คงสิทธิ์ร้านอื่นและสิทธิ์สมาชิกส่วนตัวตามสถานะ.
ถ้าระงับบัญชี Owner คนสุดท้ายที่ปฏิบัติงานได้ ให้ระงับร้านที่ไม่มี Owner ปฏิบัติงานได้พร้อมเหตุผลและ Audit Log; หากยังมี Owner อื่น active ไม่ต้องระงับร้าน. กลุ่มที่ Owner ถูกระงับให้คงกลุ่มและประวัติ จำกัด Action ที่ต้องใช้ Owner; ไม่โอนสิทธิ์อัตโนมัติ รายละเอียด CF-12 รอ Phase 3. รายการที่เริ่มแล้วตรวจผลจริงและบันทึก Ledger เมื่อเข้าเงื่อนไข (ไม่เปิดให้เริ่มรายการใหม่จากข้อยกเว้น).
Reactivate: คืน Wallet Status ตามบัญชี; ไม่คืน Role/Staff Permission ที่ถูกถอน; QR หมดอายุ/ยกเลิก/ใช้แล้วไม่กลับมา, QR เดิมที่ยังใช้ได้ต้องตรวจเงื่อนไขปัจจุบัน; โปรโมชันหมดอายุไม่แสดงและถูก Admin ระงับต้องผ่าน Moderation เดิม; Daily Queue ต้องเปิดรับใหม่ตามระบบ 04; รายการสิ้นสุดไม่เปลี่ยนย้อนหลัง; ร้านต้องมี Owner ปฏิบัติงานได้และเปิดใช้งานร้านตามสิทธิ์ ไม่เปิดร้านอัตโนมัติเมื่อ Owner active. Audit/Notification Event Catalog จะสรุปใน Correction Phase 4.
## 14.7 Correction Log & Pending Verification
26 พฤศจิกายน 2569 | Approved by ผู้จัดทำ | Correction Phase 1: CF-01–06 (37 รายการตรวจสอบเดิมที่จัดกลุ่ม; ยังไม่ถือว่าปิดรายข้อจนตรวจ Final Consistency). Wallet Suspension = A. Version เดิม 01 V1.2 / 02 V1.7 / 03 V1.2 / 04 V1.2 / 05 V1.3 / 06 V1.3 / 07 V1.2 → 01 V1.3 / 02 V1.8 / 03 V1.3 / 04 V1.3 / 05 V1.4 / 06 V1.4 / 07 V1.3. SR-01–06 เป็นข้อกำหนดล่าสุดของหัวข้อที่แก้ หากขัดกับข้อความประวัติเดิมให้ใช้ SR ตามขอบเขตที่อนุมัติ; OI-01–21 ส่วนอื่นยังคงเดิม.
คง 230 FR, 281 BR, 48 Entities, 394 Attributes, 89 FK, 9 ERDs, 6 Roles, 40 Permissions. ไม่แก้ SQL, Seed, ERD หรือ Data Dictionary ไฟล์ต้นฉบับใน Phase นี้; การทำเอกสาร/แบบจำลองฉบับส่งมอบอยู่ Phase 4, การตรวจปิด Finding และ UX Handoff อยู่ Phase 5. CF-07–09 และ CF-20 ส่วนการเงินรอ Phase 2; CF-10–15 รอ Phase 3; CF-16–21 ส่วนที่เหลือรอ Phase 4; CF-22 แยก Implementation. ยังไม่ได้ตรวจ rubric Google Classroom และยังไม่มี PostgreSQL Runtime Test.
# 15. Final Design Correction | Phase 2 Financial Integrity
## 15.1 Payment & Settlement Lifecycle (CF-07 / SR-07)
ใช้ SR-02, SR-04, SR-05, SR-06 และ OI-07/09/12/18/21 เดิม. Payment pending = เริ่มคำขอแต่ยังไม่หักยอด; failed = ยืนยันไม่หักยอดสำเร็จ; paid = หักยอดสำเร็จแต่รอ Settlement หรือ Reversal; completed = Payment และ Settlement สำเร็จสมบูรณ์; reversed = Settlement failed แน่ชัดและคืนยอด Wallet สำเร็จ. pending → paid/failed; paid → completed/reversed. Settlement pending → succeeded/failed แยกจาก Payment; paid + failed คือรอ Reversal ไม่ใช่ reversed. completed/failed/reversed เป็นผลสิ้นสุดของ Payment; Refund ไม่เปลี่ยน completed. ไม่เพิ่มสถานะฐานข้อมูล.
เริ่ม Payment: ตรวจ actor, permission, scope, Account/Wallet/Merchant active, ยอด, QR status/type/expiry, Sale Revision และผลธุรกรรมก่อนหน้าใต้ Lock ตาม Section 12.3 (account → merchant → parent, Sale ก่อน Payment เมื่อมีทั้งคู่ → QR/child → Wallet). บันทึก paid, Ledger เดบิต, Settlement pending ที่ระบุ bank_account_id ของบัญชี active ล่าสุด ณ Transaction หักยอด และ Dynamic QR consumed ใน Transaction เดียวเมื่อหักยอดสำเร็จ. P5-02: Payment pending ก่อนหักยังไม่ผูกบัญชีรับเงินถาวร; ตรวจและเลือกบัญชี active ของร้านภายใต้ Lock ณ Transaction หักยอดและสร้าง Settlement; หลังสร้าง Settlement ห้ามเปลี่ยน bank_account_id. Static QR ใช้ซ้ำได้. ถ้าหักไม่สำเร็จแน่ชัดเป็น failed ไม่หัก Ledger; Dynamic QR ใช้ต่อได้เฉพาะยัง active ไม่หมดอายุ/ยกเลิกและไม่มีรายการที่ยังอาจสำเร็จ. ไม่ค้าง Lock ระหว่าง simulated external call.
Settlement สำเร็จ: บันทึกผลและ Payment completed พร้อม Sale completed เมื่อเป็น Mini POS และเชื่อม Payment เดิมใน Transaction เดียว. ไม่ทราบผล: คง Settlement pending, Payment paid ตรวจ reference เดิม; ห้ามชำระซ้ำ. failed แน่ชัด: Payment คง paid จน Reversal คืนยอดเต็มเข้า Wallet เดิมและ Ledger เครดิตสำเร็จร่วม Transaction แล้วจึง reversed. QR consumed ไม่คืน active; หลัง reversed สร้าง Dynamic QR ใหม่สำหรับ Sale เดิมได้ตามสิทธิ์และตรวจสถานะปัจจุบัน. Sale awaiting_payment ครอบคลุมการรอชำระ/รอโอน/รอ Reversal; completed เมื่อ Payment completed และ Settlement succeeded; ไม่เพิ่ม Sale Status. ก่อนคืน draft หรือยกเลิก Sale ต้องปิด QR เดิมที่ยังใช้ได้และยืนยันว่าไม่มีคำสั่งเดิมที่ยังอาจสำเร็จ; หากแก้ข้อมูลยืนยันให้เพิ่ม revision_no ก่อน QR ใหม่. Sale ที่ completed ห้ามแก้ข้อมูลเดิม. Payment/Sale completed เป็นผลการเงิน ไม่ใช่หลักฐานส่งมอบสินค้า; คิว completed เมื่อบริการเสร็จจริง. ไม่เพิ่มสถานะส่งมอบหรือผูก Sale กับ Ticket.
รักษา Snapshot คำสั่ง: เลือกบัญชีรับเงิน active ล่าสุด ณ Transaction หักยอดและสร้าง Settlement; ก่อนหัก Payment pending ยังไม่ผูกปลายทางถาวร; หลังสร้าง Settlement ใช้ bank_account_id เดิม แม้ร้านเปลี่ยนบัญชี; Refund อ้าง Settlement ต้นฉบับ. ยกเลิกบัตรหลังเริ่ม Top-up/Repayment ไม่เปลี่ยน card_id หรือคำสั่งเดิม; ตรวจผลเดิม. การระงับใช้ SR-06 ทางเลือก A: ไม่เริ่มธุรกรรมใหม่ แต่บันทึกผลรายการเดิมตามจริง. Top-up pending → succeeded/failed; failed ไม่เพิ่มยอด; Repayment ใช้บัตรจำลองและเครดิต Wallet ผู้สำรองจ่ายเฉพาะผลสำเร็จ ไม่หัก Wallet ลูกหนี้.
Idempotency: key เดิม+ข้อมูลสำคัญเดิมคืนผลเดิม; key เดิมแต่ข้อมูลต่างกันปฏิเสธ. Commit pending ก่อนเรียก Simulator; unknown คง pending ตรวจ reference เดิม; retry เมื่อยืนยัน failed เท่านั้นตาม Lifecycle ของแต่ละระบบ. Source status, Ledger และ Wallet ต้องสอดคล้องใน Transaction; ไม่ปรับ Balance โดยตรงหรือซ้ำหลัง Ledger Posting; callback ซ้ำไม่สร้างผลเงินซ้ำ; rollback ฐานข้อมูลไม่ย้อนผลภายนอก. Admin ที่มี monitor_transactions ตรวจหรือร้องขอตรวจผลเดิม ไม่กำหนดผลเอง. Trusted Service, Lock และ Runtime Test เป็นงาน Implementation แยก CF-22.
## 15.2 Refund & Dispute Lifecycle (CF-08 / SR-08)
เฉพาะผู้ซื้อของ Payment completed และ Settlement succeeded ยื่น Refund; ใช้ requested_at ฝั่งระบบเมื่อรับคำขอที่ถูกต้อง เทียบ payments.completed_at ณ เวลาสำเร็จสมบูรณ์. ภายใน 10 นาทีรวมจุดครบกำหนด: request_status pending ร้านพิจารณาตาม review_refund_requests และ merchant scope; คำขอที่ยื่นทันเวลาพิจารณาต่อหลังหมดเวลาได้. เกิน 10 นาที: pending_exception และสร้าง late_refund_request dispute ให้ Admin; ไม่เปิด Refund ก่อนอนุมัติ. Automatic Reversal ไม่อยู่ในกฎนี้. บัญชี/ร้าน suspended จัดการรายการเดิมตาม SR-06 เท่านั้น. เหตุไม่ได้รับสินค้า ได้รับไม่ครบ หรือสินค้าไม่ตรง ใช้คำขอเดิมและหลักฐานตาม OI-16. 10 นาทีเป็นเกณฑ์ส่งต่อผู้พิจารณา ไม่ใช่หมดสิทธิ์ขอคืนเงิน; คงเวลานับจาก completed_at. ตรวจข้อเท็จจริงและหลักฐาน/คำชี้แจงทั้งสองฝ่ายตามที่มี; ไม่ปฏิเสธอัตโนมัติเพราะไม่มีภาพหรือหมายเลขคิว. หากผลเงินยังไม่ทราบให้ตรวจ reference เดิมก่อน.
Request เดิม pending → approved/rejected โดยร้าน; pending_exception คงผลคำขอเดิมให้ Dispute เป็นแหล่งผล Admin. ร้านปฏิเสธแล้วผู้ซื้อแจ้ง merchant_rejection dispute ได้; dispute open → under_review → approved/rejected. มี open/under_review ไม่เกินหนึ่งต่อคำขอ; Admin ที่มี resolve_refund_disputes และไม่เป็นผู้มีส่วนได้เสีย SR-05 ตัดสินพร้อมเหตุผล. คำตัดสิน Admin เป็นข้อยุติสุดท้ายของข้อพิพาทนั้น: ไม่เปิดใหม่ในคำขอเดิมหลังตัดสิน ไม่ยื่นเรื่องเดิมซ้ำเพื่อเลี่ยงคำตัดสิน; ตรวจประวัติ/เหตุผล ไม่ใช้ Payment ID หรือยอดเพียงอย่างเดียว; ขอคืนสินค้าอื่นหรือส่วนที่ยังไม่พิจารณาได้ตามกฎเวลาและเพดาน. ไม่เพิ่มชั้นอุทธรณ์.
การอนุมัติทั้งร้านและ Admin ตรวจสิทธิ์, คำขอเดิม, ผลเดิม, เพดาน SR-09 ภายใต้ Lock; เก็บ refund_approvals หนึ่งรายการต่อคำขอ, refund_approval_items ถ้ามี และ refunds ใน Transaction เดียวกับคำอนุมัติ/คำตัดสินและ Audit Log สำหรับ Admin. Admin approval อ้าง refund_dispute_id ของคำขอเดิมและคงผลร้าน/คำขอเดิม. การอนุมัติไม่ใช่ผลคืนเงิน. แสดง Request/Dispute/Approval/Refund/Attempt แยกตามความหมาย; Refund อ้าง Approval ที่มีผล ไม่ใช้ request_status แทน.
Refund pending → succeeded หรือ failed; unknown คง pending ตรวจ reference เดิม; failed ที่ยืนยันแล้ว retry ด้วย Attempt ใหม่จาก Approval/Refund เดิม (ไม่ออก Approval ซ้ำ) กลับ pending; failed → terminated เมื่อยืนยันไม่มี Attempt pending/succeeded และยุติพร้อมเหตุผลและ Audit Log. succeeded/terminated สิ้นสุด ห้าม retry. ผู้มี review_refund_requests ของร้านหรือ Admin ที่มี resolve_refund_disputes ของข้อพิพาทเกี่ยวข้องร้องขอ Retry/Termination ตามขอบเขตคำอนุมัติและ SR-04/05/06; ผู้ซื้อไม่ยกเลิก Refund ที่กำลังดำเนินการเพื่อปล่อยยอดเอง. Refund pending/failed สำรองยอดและจำนวนจน succeeded หรือ terminated แน่ชัด. เมื่อผลคืนจำลอง succeeded ให้บันทึก Attempt, Refund, Ledger เครดิต Wallet เดิมครั้งเดียวใน Transaction เดียว; หากยังไม่สำเร็จไม่มีเครดิต. Audit และ Notification ตามกฎเดิม; Event Catalog รอ Phase 4.
## 15.3 Refund Calculation & Reservation (CF-09 / SR-09)
รองรับ Item-Based, Amount-Only, Mixed ด้วย Entity เดิม. requested_amount = SUM(refund_request_items.refund_amount) + amount_only_refund; approved_amount = SUM(refund_approval_items.approved_refund_amount) + approved_amount_only; refunds.amount = approved_amount; ยอด/จำนวนอนุมัติไม่เกินองค์ประกอบคำขอเดิมและเพดานคงเหลือ. คืนเฉพาะเงินไม่ลดจำนวนสินค้า; คงคำขอ/คำอนุมัติเดิม; ห้ามปรับยอดขายต้นฉบับ.
เพดานเงิน = Payment.amount ต้นฉบับ − SUM(Refund succeeded) − SUM(Refund pending/failed ที่สำรองอยู่). หนึ่ง Payment มีคำอนุมัติที่ยังไม่สิ้นสุดได้เพียงหนึ่งรายการ; หากยังมีรายการสำรอง ห้ามอนุมัติใหม่แม้เหลือเพดาน. ตรวจจำนวนสินค้าสำเร็จสะสม + จำนวนสำรอง + จำนวนอนุมัติใหม่ ไม่เกิน sale_items.quantity; ตรวจยอดเงินและจำนวนภายใต้ Payment Lock เดียวกับการเชื่อม Sale ย้อนหลัง (Sale ก่อน Payment ถ้ามีทั้งคู่). เมื่อ succeeded เปลี่ยนยอดสำรองเป็นยอดคืนจริงโดยไม่หักซ้ำ; terminated แน่ชัดจึงปล่อยสำรอง. Admin ใช้สูตรเดียวกัน ไม่ข้ามเพดาน.
Manual Discount: คง OI-10 และระบบ 06; subtotal_item = quantity × unit_price; subtotal_sale = SUM(subtotal_item); กระจาย discount_sale ตามสัดส่วน subtotal_item ในหน่วยสตางค์ ปัดลงก่อน แจกเศษตามเศษทศนิยมมากไปน้อย ถ้าเท่ากันเรียง sale_item_id; SUM(discount_item) = discount_sale; total_item = subtotal_item − discount_item >= 0; total_sale = subtotal_sale − discount_sale > 0 เมื่อจะชำระ. ไม่คำนวณส่วนลดจาก Siam Today อัตโนมัติ.
คืนหลายหน่วยในแถว: T = ยอดสุทธิแถวหน่วยสตางค์, n = จำนวนที่ขาย, q = floor(T/n), r = T mod n. หน่วย 1..r มีมูลค่า q+1 ที่เหลือ q; จำนวนคืนใหม่เริ่มจากหน่วยถัดจากจำนวนคืนสำเร็จสะสม. ยอดอนุมัติรายแถวต้องเท่าผลรวมมูลค่าหน่วยที่อนุมัติจริงและไม่เกินยอด/จำนวนคำขอและเพดานคงเหลือ. หากไม่พอให้ลดจำนวนที่อนุมัติเมื่อทำได้ตามคำขอ หรือปฏิเสธพร้อมเหตุผล; ไม่แก้คำขอหรือราคาหน่วยย้อนหลัง. ตัวอย่าง T=10000, n=3: 33.34+33.33+33.33=100.00 บาท. แถว/หน่วยคืนยอดศูนย์อยู่ร่วมกับ Refund ที่ยอดรวม > 0 ได้; ไม่สร้าง Refund มูลค่าศูนย์แยกหรือระบบคืนสินค้าที่ไม่มีการเงินใหม่.
Amount-Only ก่อนเชื่อม Sale คงประเภทเดิม ไม่กระจายไปสินค้าในภายหลัง. Retrospective Matching ใช้ Payment completed/Settlement succeeded ของร้านเดียวกัน ยังไม่เชื่อม จาก Static QR หรือ Dynamic QR อิสระ; Mini POS ใช้ Sale เดิม. ยอด Sale ต้องตรง Payment.amount ก่อน Refund; ไม่สร้าง Payment/Ledger ใหม่. เช่น Payment 100 คืนเฉพาะเงิน 20 → เชื่อม Sale 100; Gross Sales 100, Refund 20, Net Sales 80; จำนวนสินค้าลดเฉพาะ approved_return_quantity ของ Refund succeeded. Amount-Only ที่คืนแล้วลดเพดานรวม แต่ไม่ลดมูลค่าหน่วยย้อนหลัง. ตัวอย่าง A=60 B=40 คืนเฉพาะเงิน 20 แล้วคืน A 60 ได้หากผ่านกฎอื่น เหลือเพดาน 20 ไม่อนุมัติ B 40.
## 15.4 Financial Data Validation (CF-20 ส่วนการเงิน / SR-10)
คง NUMERIC(14,2) สำหรับจำนวนเงิน; รับค่าที่ผู้ใช้กรอกเป็นตัวเลขจำกัด ไม่ใช่ NaN/Infinity ไม่เกิน 2 ตำแหน่งทศนิยม และไม่เกินขอบเขตจัดเก็บ 999999999999.99 บาท; ไม่ปัด Input ผิดรูปแบบโดยอัตโนมัติ. ยอดเติม/ชำระ/Refund รวม/ราคาหน่วย > 0; Wallet >= 0; ส่วนลดและ amount-only component >= 0 และไม่เกินเพดาน; Sale Item สุทธิ >= 0 แต่ Sale ที่จะชำระ > 0; จำนวนสินค้าเป็นจำนวนเต็มบวกและตรวจผลคำนวณไม่ล้นช่วง; Repayment ตรงยอดส่วนแบ่งที่ล็อก. ตรวจ finite/range ก่อนและหลังคำนวณ. ใช้ Decimal แม่นยำหรือหน่วยสตางค์ในการคำนวณภายใน; ใช้กฎ Equal Split/Item-Based Split เดิมเรียง user_id และ Discount Allocation/Refund Unit SR-09; ไม่ใช้ FLOAT. การแก้ SQL NaN Constraint และ Runtime Test อยู่ CF-22/ขั้นงานฐานข้อมูลภายหลัง; ไม่แก้ SQL ใน Phase นี้.
TIMESTAMPTZ และ Asia/Bangkok ตามเดิม. payments.created_at = เวลาสร้าง; paid_at = เวลาหักยอดยืนยัน; completed_at สำหรับ Payment completed = เวลายืนยัน Payment และ Settlement สำเร็จสมบูรณ์ (ใช้กับกฎ Refund 10 นาที; ไม่ใช้เวลาของ Payment failed/reversed เป็นฐานคำนวณ); settlements.completed_at = เวลายืนยันผลสุดท้าย; refund_requests.requested_at = เวลารับคำขอที่ถูกต้อง; refunds.completed_at สำหรับ succeeded = เวลายืนยันคืนเงินจริง; terminated_at = เวลายุติ; refund_attempts.completed_at = เวลายืนยันผล Attempt. ตรวจอายุ QR/เวลา Refund จากเวลาฝั่งระบบ ณ เหตุการณ์ที่กำหนด ไม่ใช้เวลาจากอุปกรณ์หรือเวลาเริ่ม Transaction เพียงอย่างเดียว. รายละเอียดเงื่อนไขเวลา/Nullability ของ Data Dictionary และ SQL ให้ตรวจเทียบใน Phase 4 และ Implementation; ไม่เปลี่ยนชนิดข้อมูลหรือเพิ่มคอลัมน์.
## 15.5 Correction Log & Pending Verification
26 พฤศจิกายน 2569 | Approved by ผู้จัดทำ | Correction Phase 2: CF-07, CF-08, CF-09 และ CF-20 เฉพาะส่วนการเงิน (26 รายการของ CF-07–09 และส่วนการเงินของ CF-20; ยังไม่ปิด Findings รายข้อ). Version 02 V1.8 → V1.9, 05 V1.4 → V1.5, 06 V1.4 → V1.5, 07 V1.3 → V1.4; 01/03/04 คง V1.3. ใช้ SR-07–10 เป็นข้อกำหนดล่าสุดเฉพาะขอบเขตที่อนุมัติร่วมกับ SR-01–06 และ OI เดิม; ประวัติการอนุมัติก่อนหน้าคงไว้.
คง 230 FR, 281 BR, 48 Entities, 394 Attributes, 89 FK, 9 ERDs, 6 Roles, 40 Permissions. ไม่แก้ SQL, Seed, ERD, Data Dictionary ต้นฉบับ ไม่เริ่ม UX/UI, API, Query หน้าจอ หรือ Implementation. CF-10–15 รอ Phase 3 (Group Membership/Expense Dispute/Debt Waiver ยังไม่แก้); CF-16–21 ส่วนที่เหลือรวม CF-20 นอกการเงินรอ Phase 4; CF-22 แยก Implementation; Final Verification/UX Handoff รอ Phase 5. PostgreSQL Runtime, Simulator และ rubric Google Classroom ยังไม่ยืนยัน.
# 16. Final Design Correction | Phase 3 Functional Systems
## 16.1 Content Lifecycle & Moderation (CF-10 / SR-11)
ใช้ SR-02/04/06 และ OI-17. ข่าวและ manage_news เป็น legacy ไม่เปิดใช้ใน V5.1.1; โปรโมชัน manage_promotions ของร้าน active เป้าหมาย; Moderation ใช้ moderate_content; หมวดหมู่ใช้ manage_merchant_categories; อ่านใช้ view_siam_today. ข้อกำหนด News title/content เก็บเป็น legacy; Promotion ต้อง title, promotion_type, description, terms_and_conditions, starts_at, ends_at; other ต้อง custom_type_name; image_url ไม่บังคับ. โปรโมชันเป็นข้อความประชาสัมพันธ์ ไม่คำนวณส่วนลดอัตโนมัติ. คง moderation โปรโมชันในแบบระบบ; ต้นแบบยังไม่จำลองครบ.
Lifecycle: draft → published → unpublished; unpublished → published เมื่อไม่ติด Moderation และผ่านเงื่อนไขปัจจุบัน. published → suspended โดย Admin พร้อมเหตุผล; suspended/rejected แก้ได้โดยคงสถานะและเพิ่ม revision_no; ส่งฉบับล่าสุด → pending_review; ล็อกการแก้; Admin ตรวจ revision ตรงและสิทธิ์/เงื่อนไขล่าสุดก่อน approve → published หรือ reject → rejected พร้อมเหตุผล. ห้ามเปลี่ยน suspended/pending_review/rejected เป็น draft/unpublished เพื่อเลี่ยง Moderation. published แก้ได้ตามสิทธิ์และเพิ่ม revision เมื่อข้อมูลเปลี่ยน. บันทึก content_moderation_events พร้อม previous/new status, revision, actor, time และ reason ตาม action; ไม่เก็บ full content version history. แจ้งผลผ่าน notifications ตาม OI-15.
แสดงร้านเมื่อ approved/active และมีหมวดหมู่ active อย่างน้อยหนึ่งหมวด; แสดงโปรโมชันเมื่อ published และร้านเข้าเงื่อนไข และ starts_at <= เวลาฝั่งระบบ < ends_at; ends_at > starts_at. ใช้เงื่อนไขเดียวกันในรายการ ค้นหา กรอง และรายละเอียด; หมวดหมู่ inactive ไม่เป็นตัวเลือก. expired เป็นผลจากเวลา ไม่ใช่ status; คงประวัติสำหรับผู้มีสิทธิ์. เปิดร้านอีกครั้งไม่ล้าง Moderation หรือเปิดโปรโมชันหมดอายุ; ต้องปรับช่วงเวลาก่อนเผยแพร่รอบใหม่และผ่าน Moderation หากยังติดสถานะระงับ. คง 5 Entity เดิม.
## 16.2 Queue Lifecycle & Operations (CF-11 / SR-12)
queue_settings.is_enabled เปิดความสามารถใช้คิวของร้าน; Owner มี manage_queue_settings ตั้ง Capacity 1–3 และ is_enabled. Owner/Staff ที่มี manage_queues เปิด/ปิด daily_queue_status รายวัน. รับใหม่เมื่อร้าน active, is_enabled = true, daily_queue_status = open, queue_date = วันปัจจุบัน Asia/Bangkok และสมาชิก active verified มี request_queues ไม่มีคิวไม่สิ้นสุดของร้าน (ตรวจข้ามวัน). ปิด is_enabled/ปิดรับรายวัน/ระงับร้าน หยุดรับใหม่ทันที ไม่ลบ/ยกเลิกคิวเดิมอัตโนมัติ. Daily capacity เป็น Snapshot; เปลี่ยน settings มีผลวันถัดไป. เปิดวันเดิมใช้ counter เดิม; opened_at เวลาเปิดครั้งแรก, closed_at เวลาปิดล่าสุด, last_queue_number หมายเลขล่าสุด. ไม่ออกคิวให้ชุดวันเก่าหลังเที่ยงคืน; คิวเดิมสิ้นสุดตามจริงได้ข้ามวัน แต่ต้องสิ้นสุดก่อนเปิดชุดวันใหม่. ตรวจ Timestamp constraints ใน Phase 4.
Lifecycle waiting → called → serving → completed; waiting/called → cancelled โดยเจ้าของคิวหรือร้านตามสิทธิ์; called → no_show โดยร้านหลังเรียกแล้วลูกค้าไม่มา (ไม่อัตโนมัติ); serving → cancelled เฉพาะกรณีพิเศษพร้อมเหตุผล. ร้านยกเลิกต้องระบุเหตุผล. ทุกสถานะสิ้นสุดไม่ย้อนกลับ; เรียก FIFO จาก waiting หมายเลขต่ำสุด; called + serving <= daily capacity; ตรวจใต้ Lock และบันทึก queue_status_history ร่วม Transaction. จำนวนผู้รอก่อนหน้า = จำนวน waiting หมายเลขต่ำกว่า; 0 ไม่รับประกันช่องบริการว่าง. ร้าน suspended จัดการคิวเดิมตาม SR-06; หากไม่มีผู้ปฏิบัติงานได้รับอนุญาต Admin ที่มี resolve_suspended_queues ยกเลิก waiting/called/serving ตาม FR-04-30 พร้อมเหตุผล/ประวัติ ไม่บันทึก completed ถ้าไม่ได้บริการจริง. เริ่มบริการเมื่อพบลูกค้าและให้บริการจริง; ร้านแจ้งเวลารอที่เหมาะสมและตรวจว่าไม่มาก่อน No Show. ไม่กำหนดเวลารอคงที่ ไม่เพิ่ม Timer ไม่หักเงิน/ค่าปรับหรือระงับบัญชีอัตโนมัติ. คิว completed เมื่อบริการจริง.
แจ้งใกล้ถึงคิวเมื่อสร้างแล้วเหลือ waiting ก่อนหน้า <= 1 หรือเมื่อจำนวนลดถึงเกณฑ์; event_key กันซ้ำหนึ่งครั้งต่อ ticket. แจ้งเมื่อถูกเรียกหรือร้าน/Admin ยกเลิกพร้อมเหตุผลที่เปิดเผยได้. สมาชิกทั่วไปเห็นหมายเลข/สถานะ ไม่เห็นชื่อหรือรายละเอียดบริการผู้อื่น; เจ้าของคิวดูรายการและประวัติตน; ร้าน/Admin ตาม permission/scope. Direct Purchase เป็นนโยบายหน้าร้าน ไม่ใช้แซงคิวบริการเดียวกัน แต่ระบบไม่รับประกันป้องกันการแซงคิวจริงเพราะไม่ผูก Sale/Payment. คง 4 Entity; เพิ่ม FR-04-30 โดยใช้ Permission เดิม. รับคิวฟรีและ service_request เป็นข้อมูลอำนวยความสะดวก ไม่ใช่คำสั่งซื้อ. ร้านยืนยันรายการกับลูกค้าก่อนเตรียมอาหาร.
## 16.3 Group Membership & Ownership (CF-12 / SR-13)
สร้างกลุ่มพร้อม Owner membership active; กลุ่ม active ต้องมี Owner ที่เป็นสมาชิก active (membership_status); account_status เป็นข้อจำกัดการใช้งานแยกตาม SR-06. ส่ง invitation โดยผู้มีสิทธิ์ในกลุ่ม active; pending → accepted/rejected/cancelled. ผู้รับตอบรับหรือปฏิเสธหลังตรวจ eligibility ล่าสุด; accepted สร้าง membership active เมื่อยังไม่มี active ของ user/group; ผู้เชิญหรือ Owner ยกเลิก pending ได้; ผู้เชิญออกให้ยกเลิกคำเชิญ pending ที่ตนส่ง; ปิดกลุ่มยกเลิก pending invitation/transfer. กลับผ่านคำเชิญใหม่และ membership แถวใหม่; ค่าใช้จ่ายใหม่ใช้ membership active ล่าสุดเท่านั้น ตรวจ user_id ไม่ซ้ำต่อ expense; ประวัติเดิมอ้างแถวเดิม.
ก่อนออก/ปิด ตรวจยอดต้องจ่าย ยอดต้องรับ Pending ข้อพิพาท open และ Draft ที่อาจก่อภาระใหม่; ออกตรวจรายการที่เกี่ยวข้อง ปิดตรวจทั้งกลุ่ม. Owner ต้องโอนหรือปิดกลุ่มก่อนออก; เมื่อโอนแล้วการออกยังต้องผ่านเงื่อนไขเดิม. closed รักษาประวัติและ Owner ในอดีต ไม่บังคับ membership active และไม่สร้างรายการใหม่. สมาชิกที่ออกอ่านประวัติที่ตนเกี่ยวข้อง ไม่เข้าถึงค่าใช้จ่ายใหม่หรือข้อมูลสมาชิกปัจจุบันทั้งหมด. Owner account suspended จำกัด action Owner ไม่โอนอัตโนมัติหรือให้ Admin แต่งตั้งแทน; สมาชิกอื่นจัดการ/ชำระรายการเดิมตามสิทธิ์; เมื่อเปิดบัญชีตรวจ eligibility ใหม่.
Group Ownership Transfer ทางเลือก B (อนุมัติ): เพิ่ม group_ownership_transfers เพื่อบันทึกคำขอข้าม Session. Owner ปัจจุบันเสนอให้สมาชิก active คนอื่นในกลุ่มเดียวกัน; ทั้งบัญชีและ Membership ของทั้งสองต้อง active และผ่าน SR-02/04. หนึ่ง group มี pending ได้ไม่เกินหนึ่ง. pending → accepted/rejected โดยผู้รับโอน หรือ cancelled โดยผู้เสนอถอน/กลุ่มปิด/ผู้เกี่ยวข้องหมดคุณสมบัติ. ตรวจ Owner ล่าสุดและทั้งสอง Membership/Account ภายใต้ Lock ก่อนตอบรับ; accepted เปลี่ยน expense_groups.owner_user_id พร้อม transfer_status/resolved_at และ Audit ใน Transaction เดียว; ไม่เปลี่ยน Owner เมื่อ rejected/cancelled; ไม่แก้ประวัติที่สิ้นสุด. ไม่สร้าง Role/Permission ใหม่; ใช้ manage_expense_groups ร่วมกับ Owner/Member scope. เพิ่ม FR-05-43.
### Logical Entity: group_ownership_transfers (7 Attributes, 3 FK)
transfer_id | BIGINT | PK | NOT NULL | IDENTITY. group_id | BIGINT | FK → expense_groups.group_id | NOT NULL. proposed_by_member_id | BIGINT | FK → group_members.group_member_id | NOT NULL. proposed_to_member_id | BIGINT | FK → group_members.group_member_id | NOT NULL. transfer_status | VARCHAR(32) | NOT NULL | default pending | pending/accepted/rejected/cancelled. proposed_at | TIMESTAMPTZ | NOT NULL | default CURRENT_TIMESTAMP. resolved_at | TIMESTAMPTZ | Nullable | NULL ขณะ pending; ต้องมีเมื่อ terminal.
Logical Constraints: PK transfer_id; FK ทั้งสามอ้าง Parent เดียวกันตามกลุ่ม; ผู้เสนอและผู้รับโอนต้องเป็นคนละ user และเป็นสมาชิกกลุ่มเดียวกัน; FK RESTRICT ตามนโยบายรักษาประวัติเดิม; หนึ่ง pending ต่อ group (conditional uniqueness); resolved_at >= proposed_at เมื่อมีค่า; terminal immutable; การยินยอมต้องมาจากผู้รับโอนจริงและ Audit ระบุ actor/ผล. Cardinality expense_groups 1 : 0..N group_ownership_transfers; group_members 1 : 0..N ในแต่ละบทบาท proposed_by และ proposed_to; child ต้องมี parent ครบสามรายการ. Source of Truth: owner_user_id = Owner ปัจจุบัน; transfer_status = workflow; Audit = หลักฐานเหตุการณ์. FD transfer_id → Attributes อื่น; ไม่ถือ conditional unique เป็น candidate key ทั้ง relation. Integrated Register, ERD, Data Dictionary รอ Phase 4; SQL เดิมยังไม่มีตารางนี้.
## 16.4 Expense Lifecycle & Dispute (CF-13 / SR-14)
ใช้ SR-07/10 และ OI-14/16/21. draft → confirmed หรือ cancelled; confirmed → locked เมื่อเริ่ม Repayment attempt แรก (locked_at คงอยู่แม้ failed), หรือ completed หากไม่มีส่วนแบ่งต้องชำระและไม่มี open; confirmed ยกเลิกก่อน attempt แรกได้เมื่อจัดการข้อพิพาท; locked → completed เมื่อทุกส่วนแบ่งสิ้นสุดและไม่มี Pending/open. completed/cancelled terminal. แก้ confirmed ก่อน attempt แรกและ locked_at NULL ได้ด้วยการคำนวณ Items/Shares/Allocations และยืนยัน revision ใหม่แบบ atomic; เพิ่ม revision_no และแจ้งผู้เกี่ยวข้อง; ปฏิเสธชำระจาก revision เก่า. ไม่แก้ยอดที่ล็อก; การแก้ไขไม่ปิดข้อพิพาทอัตโนมัติ.
ผู้สำรองจ่ายต้องเป็น active member ของกลุ่มและบันทึกเอง; แหล่งซื้อในระบบระบุ merchant_id, purchase_source_name ไม่บังคับ; ภายนอก merchant_id NULL และ purchase_source_name ไม่ว่าง; ต้องมีแหล่งซื้ออย่างน้อยหนึ่ง. ไม่สร้าง Payment/Sale อัตโนมัติ. หลักฐานหนึ่งไฟล์ไม่บังคับและตรวจสิทธิ์ก่อนอ่าน. เลือก active membership กลุ่มเดียวกันและไม่ซ้ำ user_id. Share 0 ใช้ no_payment_required แม้เป็นผู้สำรองจ่าย; ผู้สำรองจ่ายส่วนแบ่ง > 0 self_covered; ผู้อื่น > 0 unpaid → pending → paid หรือกลับ unpaid เมื่อ failed แน่ชัด; unpaid → waived ตาม SR-15. Pending ไม่ใช่เงินรับจริง; ใช้ผลตาม SR-07/10.
ผู้เกี่ยวข้องแจ้งข้อพิพาทเฉพาะ confirmed/locked; draft ให้แก้ก่อน; completed/cancelled ไม่เปิดข้อพิพาทใหม่. open ระงับการเริ่ม Repayment ทุก share ของ expense ทั้งก่อนและหลังล็อก; Pending เดิมตรวจผลจริง ไม่ยกเลิกหรือคืนเงินอัตโนมัติ. ผู้แจ้งยืนยันข้อยุติหรือ Admin ที่มี resolve_expense_disputes และไม่มีส่วนได้เสียบันทึก resolved/rejected พร้อมเหตุผล; ผู้สำรองจ่ายไม่ปิดข้อพิพาทของผู้อื่นฝ่ายเดียว. ไม่มี open ค้างจึงกลับมาชำระตามเงื่อนไขล่าสุด. ผู้เกี่ยวข้องดูข้อมูล/หลักฐานเท่าที่จำเป็น; Owner ไม่ได้สิทธิ์ข้อมูลการชำระส่วนบุคคลหรือหลักฐานทุกคนโดยอัตโนมัติ; Admin ตาม permission/scope. ไม่เพิ่ม Entity หรือ status; นิยามยอดรายงาน CF-17 รอ Phase 4.
## 16.5 Debt Waiver & Consent (CF-14 / SR-15)
คง OI-11 ทางเลือก B: เฉพาะ expense locked, share unpaid, allocated_amount > 0, dispute open ของ expense เดียวกัน และไม่มี Repayment pending/succeeded ของ share. ก่อนล็อกใช้การแก้ไข/ยกเลิกตาม SR-14. ผู้สำรองจ่ายหรือลูกหนี้เริ่มข้อเสนอ; หนึ่ง share มีข้อเสนอที่มีผลหนึ่งรายการ; ใช้ waiver_dispute_id และ payer_consented_at/debtor_consented_at ผูกกับ share, dispute, amount เดียวกัน; ให้ความยินยอมจากบัญชีของแต่ละฝ่ายแยกกันโดยไม่กำหนดลำดับ. Audit Log เก็บการขอ ให้/ถอน consent ปฏิเสธ อนุมัติ actor/share/amount/dispute/time/reason ตามกฎเดิม. ข้อมูลบน expense_shares เป็นสถานะปัจจุบัน; Audit เป็นหลักฐานย้อนหลัง ไม่ใช่ Workflow Table ใหม่.
ถอน consent ก่อนอนุมัติ เปลี่ยน dispute ข้อพิพาทสิ้นสุด หรือ Admin ปฏิเสธ: ยกเลิกชุด consent ที่ใช้ดำเนินการและรักษาประวัติ/เหตุผลใน Audit; ต้องยืนยันใหม่ก่อนพิจารณาใหม่; หนี้ยัง unpaid. บัญชี suspended ให้/ถอน consent เดิมได้ตาม SR-06. Admin มี resolve_expense_disputes และไม่มีส่วนได้เสียตาม SR-05 ตรวจหลักฐานและ consent ล่าสุด/ผล Attempt ภายใต้ Lock Expense/Share เดียวกับ Repayment และ consent/revoke. อนุมัติแล้ว unpaid → waived, บันทึก waiver_approved_by_user_id, waived_at และข้อมูลความยินยอมร่วม Transaction; เป็นผลสุดท้าย. ไม่แก้ allocated_amount, ไม่เพิ่ม Wallet, ไม่สร้าง Ledger, ไม่รองรับยกเว้นบางส่วน/หักกลบ/คืนเงินที่ paid. ปิดข้อพิพาทเมื่อยุติจริง มิฉะนั้นคง open; completed ตาม SR-14. แจ้งผลตาม OI-15; Event Catalog และ Data Dictionary constraint synchronization รอ Phase 4. คง Entity เดิม ไม่เพิ่ม waiver_pending status.
## 16.6 Product Snapshot & Retrospective Matching (CF-15 / SR-16)
merchant_products เป็นชื่อ/ราคาปัจจุบันและ is_available; sale_items เป็น snapshot ชื่อ/ราคาที่ขายจริง. สำหรับ draft Mini POS เลือกสินค้าของร้านที่ is_available; ก่อนสร้าง QR ตรวจชื่อ/ราคา/availability ล่าสุดกับ draft snapshot; หากเปลี่ยนให้แจ้งและให้ร้านยืนยันใหม่ คำนวณยอด/ส่วนลดใหม่และเพิ่ม Sale revision เมื่อข้อมูลยืนยันเปลี่ยน; หากปิดขายให้แก้รายการก่อนสร้าง QR. เมื่อ QR ล็อกแล้วคง snapshot แม้ Product Master เปลี่ยน; การคืน draft/แก้ไขใช้ SR-07; completed ไม่แก้ย้อนหลัง. ไม่เพิ่ม Product Revision หรือ Price History Table.
Retrospective Matching คง OI-18/SR-07/09: ร้านเดียวกัน, Payment completed + Settlement succeeded, Static QR หรือ Dynamic QR อิสระที่ยังไม่เชื่อม, ยอด Sale ตรง Payment ต้นฉบับก่อน Refund, ไม่สร้าง Payment/Ledger ซ้ำและไม่แปลง Amount-Only เดิม. ผู้มี manage_sales กรอกชื่อ ราคา จำนวน และส่วนลดจริง ณ เวลาขาย; เลือก Product Master ของร้านที่ยังขายหรือปิดขายแล้วได้เฉพาะย้อนหลัง. หากไม่เคยมี Product Master ให้ผู้มี manage_products สร้างก่อน (ไม่สร้างสิทธิ์แฝงให้ manage_sales); product_id ยังคง NOT NULL. ไม่ใช้ราคาปัจจุบันแทนประวัติอัตโนมัติ; ไม่เพิ่ม inventory/price history. ร้าน suspended ไม่เชื่อมย้อนหลังตาม SR-06.
## 16.7 Correction Log & Pending Verification
26 พฤศจิกายน 2569 | Approved by ผู้จัดทำ | Correction Phase 3: CF-10–15 (40 Findings ที่ครอบคลุม ยังไม่ตรวจปิดรายข้อ), Group Ownership Transfer ทางเลือก B เพิ่ม group_ownership_transfers 1 Entity / 7 Attributes / 3 FK; FR-04-30 และ FR-05-43. Version 03 V1.3 → V1.4, 04 V1.3 → V1.4, 05 V1.5 → V1.6, 06 V1.5 → V1.6, 07 V1.4 → V1.5; 01 V1.3 และ 02 V1.9 คงเดิม. SR-11–16 เป็นกฎล่าสุดเฉพาะส่วนที่อนุมัติ ร่วม SR-01–10 และ OI เดิม; ประวัติเดิมรักษาไว้.
Logical Baseline: 232 FR, 281 BR, 49 Entities, 401 Attributes, 92 FK, 9 ER Diagrams (จำนวนเดิม รอปรับ), 6 Roles, 40 Permissions. Physical/Integrated Artifact Baseline เดิม: 48 Tables, 394 Columns, 89 FK. Logical Entity ใหม่และข้อกำหนดถูกบันทึกใน 05 และ Section 16.3 แล้ว; ยังไม่ปรับ ERD/Relationship Register/Data Dictionary ต้นฉบับ, SQL, Seed, Test Script. Phase 4 ทำ Synchronization รวม CF-16–21 (CF-20 นอกการเงิน), ตรวจ conditional constraint/normalization และปรับ ERD/Data Dictionary ให้ตรง Logical Baseline; CF-22 และ SQL Runtime แยก Implementation. Phase 5 ตรวจ Final Consistency และ UX Handoff; ยังไม่เริ่ม UX/UI/API/Query หน้าจอหรือ Application Implementation; rubric Google Classroom และ PostgreSQL Runtime ยังไม่ยืนยัน.
# 17. Final Design Correction | Phase 4 Documentation Synchronization
## 17.1 Shared Notifications (CF-16 / SR-17)
คง notifications 8 Attributes, In-App ตาม OI-15, UNIQUE(user_id,event_key). FR-01-16 ใช้ view_own_notifications ให้ผู้รับอ่านของตนและบันทึก read_at ครั้งแรก (NULL = unread; อ่านซ้ำไม่แก้เวลา). บัญชี suspended อ่านของตนตาม SR-06. เปิดข้อมูลอ้างถึงต้องตรวจ Permission/Data Scope/สถานะล่าสุด; ไม่ได้สิทธิ์จาก event_key; ข้อความเดิมไม่เปิดเผยข้อมูลลับหรือข้อมูลที่หมดสิทธิ์. ไม่เพิ่ม is_read, target table, SMS/Push ภายนอก.
Event Catalog: member_verification_result → เจ้าของบัญชีเมื่อผล verified/rejected; merchant_application_result → ผู้สมัครเมื่อ approved/rejected; account_status_changed → เจ้าของบัญชีเมื่อ suspend/reactivate; merchant_status_changed → Owner ที่เกี่ยวข้อง; staff_access_changed → staff ที่ได้รับ/ถอนสิทธิ์; top_up_result → เจ้าของ Wallet เมื่อ succeeded/failed แน่ชัด; payment_result → ผู้ซื้อเมื่อ completed/failed/reversed; settlement_result → ผู้มีสิทธิ์รับชำระของร้านเมื่อ succeeded/failed แน่ชัด; refund_requested → ผู้พิจารณาร้านของคำขอปกติ; refund_decision → ผู้ซื้อเมื่อร้าน/Admin ตัดสิน; refund_result → ผู้ซื้อและร้านที่เกี่ยวข้องเมื่อ succeeded/failed/terminated; refund_dispute_decision → ผู้ซื้อและร้านที่เกี่ยวข้อง; content_moderation_result → ผู้รับผิดชอบเมื่อ suspended/approved/rejected.
Event Catalog (ต่อ): upcoming_queue → เจ้าของ ticket เมื่อ waiting ก่อนหน้า <=1 ตั้งแต่สร้างหรือเมื่อถึงเกณฑ์ (ครั้งเดียว); queue_called → เจ้าของ ticket; queue_cancelled → เจ้าของ ticket เมื่อร้าน/Admin ยกเลิก; group_invitation → ผู้รับเชิญ; invitation_result → ผู้เชิญเมื่อ accepted/rejected/cancelled; ownership_transfer_requested → ผู้รับโอน; ownership_transfer_result → ผู้เสนอและผู้รับโอนเมื่อ accepted/rejected/cancelled; expense_confirmed/revised → สมาชิกที่เกี่ยวข้องตาม revision; outstanding_debt → ลูกหนี้เมื่อเกิดภาระยืนยัน (ไม่เพิ่มกำหนดเตือนซ้ำตามเวลา); repayment_result → ลูกหนี้/ผู้สำรองจ่ายที่เกี่ยวข้อง; expense_dispute → ผู้สำรองจ่ายและสมาชิกที่ได้รับผลกระทบเมื่อเปิดหรือยุติ; waiver_consent_requested → ผู้ต้องให้ความยินยอม; waiver_result → ผู้สำรองจ่ายและลูกหนี้เมื่ออนุมัติ/ปฏิเสธ/ยกเลิก. Admin งานค้างจาก dashboard เดิม ไม่ส่งทุกคน.
Event key ควบคุมโดยระบบ ใช้ชนิดเหตุการณ์ + source ID + outcome/occurrence/revision/attempt เมื่อจำเป็นเพื่อกันเหตุการณ์ซ้ำโดยไม่กลืนเหตุการณ์ใหม่; เช่น queue:125:upcoming, payment:205:completed, expense:81:revision:2, ownership_transfer:12:accepted. ตรวจผู้รับจริงและขอบเขต; แจ้งผลธุรกรรมหลังผลยืนยันและ commit เท่านั้น; ความล้มเหลวการแจ้งเตือนไม่ย้อนธุรกรรมสำเร็จ. ไม่เพิ่ม Attribute; ใช้ Event Key สำหรับอ้างรายการภายในแบบควบคุม ไม่ใช่ authorization.
## 17.2 Reporting & Metric Definitions (CF-17 / SR-18)
Merchant: Gross Sales = SUM(payment.amount) จาก completed ที่ settlement succeeded ตาม payments.completed_at (หลังส่วนลดก่อน Refund); Total Refunds = SUM(refunds.amount) succeeded ตาม refunds.completed_at; Net Sales = Gross Sales − Total Refunds; Settlement Amount = SUM(settlements.amount) succeeded ตาม settlements.completed_at (ยอดโอนก่อนคืนเงินภายหลัง ไม่ใช่เงินสุทธิหรือกำไร); Transaction Count = COUNT payment completed. ไม่รวม failed/reversed/group_repayments. Filter ช่วงเวลา Asia/Bangkok เริ่มรวมจบไม่รวม; aggregate แต่ละ source ก่อน JOIN. Net Sales อาจติดลบ ไม่ clamp.
Product Units Sold = SUM(sale_items.quantity) ของ completed sale ใช้วันที่ payments.completed_at; Returned Units = SUM(refund_approval_items.approved_return_quantity) เฉพาะ refunds succeeded ตามวันคืนสำเร็จ; Net Product Units = sold − returned; rank ตาม net units (อาจติดลบ, ไม่ clamp); amount-only ไม่ลดจำนวน. Unmatched Payments = payment completed ยังไม่มี sale เชื่อม แสดงยอด/จำนวนและความครบถ้วนสินค้า. Retrospective Matching ใช้วัน Payment เดิม; รายงานสินค้าย้อนหลังอาจเปลี่ยน แต่ Gross Sales ไม่เพิ่มซ้ำ. SR-09/16.
Queue: จำนวนรับตาม queue_tickets.requested_at; จำนวน completed/cancelled/no_show ตาม terminal event ใน queue_status_history (completed ใช้ completed_at ตรงกัน); queue_date ใช้จัดชุดรายวันไม่ใช่วันที่ผลบริการเสมอ. Average Service Time = AVG(completed_at − service_started_at) ของ completed มีเวลาครบตามวัน completed; ไม่มี sample = ไม่มีข้อมูล ไม่ใช่ 0. แยกคิวรับก่อนเที่ยงคืนและผลหลังเที่ยงคืน. ไม่ใช้จำนวนคิวแทนยอดขาย.
Group: ค่าใช้จ่ายยืนยันรวม confirmed/locked/completed (ไม่รวม draft/cancelled); ยอดจัดสรรต้นฉบับ = SUM allocated_amount; self_covered/no_payment_required ไม่เป็นยอดต้องชำระ; ยอดสำรองจ่ายตาม payer; ยอดรับจริง = SUM group_repayments.amount succeeded (ตาม completed_at สำหรับ period); waived = SUM allocated_amount ของ waived (ตาม waived_at สำหรับ period); outstanding = SUM allocated_amount ของ unpaid + pending ณ ปัจจุบัน แยก pending ได้; open dispute ไม่ลบหนี้; waived ไม่ใช่เงินรับจริง. ตรวจ user/group scope และแยก event flow กับ snapshot; ไม่สร้าง Ledger สำหรับ Waiver.
Admin Current Snapshot: สมาชิก verified, ร้าน active, กลุ่ม active, รายการ pending และข้อพิพาท open ณ เวลาเปิดรายงาน; ไม่เปลี่ยนตาม period filter โดยอัตโนมัติ. Period Metrics: เติมเงิน succeeded, ชำระร้าน completed, refund succeeded, repayment succeeded, queue completed ตามเวลาผลจริง. Executive เฉพาะ Aggregate ระดับมหาวิทยาลัย รายเดือนหรือทั้งโครงการ; ไม่มีตัวกรองบุคคล ร้านเฉพาะ หรือกลุ่มเล็ก; ซ่อน metric ที่เกี่ยวกับบุคคลน้อยกว่า 5 คนและค่าที่คำนวณย้อนกลับได้; ไม่รับรอง anonymity ทุกกรณี. Administration Dashboard ต้องมี permission แต่ละหมวดตาม SR-04; ไม่เพิ่ม report/snapshot table.
## 17.3 Audit Log & Accountability (CF-18 / SR-19)
Audit Event Catalog: suspend_user/reactivate_user; assign_role/revoke_role/change_role_permissions; approve_merchant/reject_merchant/suspend_merchant/reactivate_merchant; assign_merchant_staff/change_staff_permissions/revoke_merchant_staff; suspend_content/approve_revision/reject_revision; resolve_refund_dispute/request_refund_retry/terminate_refund; resolve_suspended_queue; propose_ownership_transfer/accept_ownership_transfer/reject_ownership_transfer/cancel_ownership_transfer; resolve_expense_dispute; request_waiver/grant_waiver_consent/revoke_waiver_consent/approve_waiver/reject_waiver; view_sensitive_transaction/view_audit_log. เก็บ actor, action, target, result, เวลา, reason ตามเงื่อนไข. ไม่บันทึกการอ่านข่าว/ค้นหาร้าน/ดู Wallet ตนเองทุกครั้ง.
old_values/new_values JSONB เฉพาะ allowlist: role/permission code, สถานะ, ID ธุรกรรม, ยอดที่เกี่ยวข้อง, ผลและเหตุผลพิจารณา, consent/revision. ห้าม password/hash, auth token/session secret, PAN/CVV, secret card token, เนื้อหาไฟล์หลักฐานทั้งหมด, PII ไม่จำเป็น. target_entity/target_id เป็น allowlisted polymorphic identifier/scope ไม่ใช่ FK. Append-only, view_audit_logs เท่านั้นอ่าน; sensitive reads บันทึก audit; succeeded กับการเปลี่ยนสำคัญ commit ร่วมกัน; failed/denied บันทึกแยกหลัง rollback สำหรับเหตุการณ์ที่ระบุตัวตนได้. performed_by_user_id NOT NULL = ผู้ใช้จริง; คำสั่งอัตโนมัติที่สืบจากผู้สั่งให้เก็บผู้สั่งจริง; simulator callback/technical event ไม่มี actor ใช้ source transaction/technical log ไม่สร้าง fake admin. ไม่เพิ่ม Entity/Attribute.
## 17.4 General Data Validation (CF-20 ส่วนที่เหลือ / SR-20)
Required text trim และไม่ว่าง: ชื่อผู้ใช้/ร้าน/สินค้า/กลุ่ม, title, content/terms ที่บังคับ, reason เมื่อกำหนด, รหัสและข้อความบังคับ; ใช้ความยาวตาม VARCHAR เดิม; optional ว่างให้ NULL เมื่อเหมาะสม; TEXT ไม่เพิ่ม cap โดยไม่มีเหตุผล; รหัสสมาชิก/เบอร์โทรเก็บข้อความรักษาเลขศูนย์นำหน้า; URL/evidence reference ตรวจรูปแบบและสิทธิ์ก่อนอ่าน (หนึ่งไฟล์ OI-16); Draft ต้องมีฟิลด์ NOT NULL ครบก่อนจัดเก็บ. Financial validation ใช้ SR-10 ไม่เปลี่ยน data type.
Card Identity: card_token จำลองอยู่ในขอบเขต bank_id; ห้าม active ซ้ำต่อ (user_id,bank_id,card_token); last_four_digits เป็นข้อมูลแสดงผลไม่ใช่ key. ยกเลิกผูกบัตรรักษา card_id และธุรกรรมเดิม; ผูกใหม่สร้างประวัติใหม่. Conditional Unique เป็น logical constraint ยังไม่แก้ SQL; token generation อยู่ implementation; P5-05: มี active cards หลายใบได้; active default ไม่เกินหนึ่งต่อ user; ห้าม active token ซ้ำตาม tuple เดิม
Conditional Nullability: verified ต้อง member_type/member_identifier/member_verified_at; merchant application approved/rejected ต้อง reviewed_by_user_id/reviewed_at และเหตุผลเมื่อปฏิเสธ; other promotion ต้อง custom_type_name; payment paid/completed/reversed ต้อง paid_at, completed ต้อง completed_at; terminated refund ต้อง terminated_at/termination_reason; group expense ไม่มี merchant_id ต้อง purchase_source_name ไม่ว่าง, locked_at คงหลัง attempt แรก; paid share ต้อง paid_at; waived ต้อง waived_at, waiver_approved_by_user_id, waiver_dispute_id, consent สองฝ่ายและหลักฐานตาม SR-15; current consent เก็บตามจริงและ reset เมื่อหมดผล. Transfer resolved_at NULL เมื่อ pending, ต้องมีเมื่อ terminal และ >= proposed_at. การตรวจข้ามตารางใช้ Lock/Backend ตาม SR เดิม; ไม่เปลี่ยน nullable baseline.
เวลา: created_at เวลาสร้าง; updated_at ล่าสุดที่ Backend อัปเดต (DEFAULT ไม่อัปเดตเอง); published_at ล่าสุด; daily_queues.opened_at ครั้งแรก, closed_at ครั้งล่าสุดและอาจมีค่าเมื่อ reopened (closed ต้องมีเวลา >= opened_at); queue_tickets.completed_at เมื่อบริการสำเร็จ, cancelled/no_show ใช้ history; requested_at เวลารับคำขอถูกต้องจากระบบ; read_at ครั้งแรก; transfer resolved_at เวลาสิ้นสุด. TIMESTAMPTZ/Asia/Bangkok ตามเดิม. กฎระดับแถว/ข้ามแถว: 8.2–8.5, SR-01–21; SQL CHECK/Unique/Trigger ต้องปรับและทดสอบแยก CF-22.
## 17.5 Normalization & Controlled Redundancy (CF-21 / SR-21)
FD Inventory 49 Entity; แยก PK, alternate candidate key ที่ unique nonnull ทั้ง relation, nullable unique, partial unique. refund_approval_id และ idempotency_key ของ refunds เป็น candidate key คนละชุด; sales.payment_id และ refund_approvals.refund_dispute_id nullable unique; group_members active/group_ownership_transfers pending เป็น conditional unique ไม่ใช่ candidate key ทุกแถว. transfer_id → all; proposed_by_member_id → group_id; proposed_to_member_id → group_id ภายใต้ SR-13 จึงไม่ strict 3NF/BCNF; คง group_id เพื่อ scope/หนึ่ง pending ต่อกลุ่มและตรวจ consistency. wallets.currency_code = THB เป็น constant dependency ในขอบเขต. คง NF-01–08 และเพิ่ม NF-09–10; snapshot/counter/ledger/repayment/QR/refund redundancy ตามเดิม. Derived 5 รายการยังเป็น FD แม้ generated. เป้าหมาย 3NF และ BCNF เมื่อ FD รองรับ; ตรวจ 2NF ทุก candidate key; ไม่อ้างพิสูจน์ทุก FD หรือเพิ่ม 4NF–6NF/ตารางซ้ำโดยไม่มีเหตุผล.
## 17.6 Documentation Synchronization (CF-19)
Logical Design V2: 233 FR, 281 BR, 49 Entities, 401 Attributes (312 NOT NULL, 89 nullable), 92 FK, 9 ERDs, 6 Roles, 40 Permissions; 5 derived. เพิ่ม FR-01-16 และคง FR-04-30/FR-05-43. เพิ่ม group_ownership_transfers ตาม SR-13 เท่านั้น: 7 attributes, 3 FK. Entity inventory, Source of Truth, PK/FK register, FD register, Mermaid source และ Data Dictionary ปรับตรง baseline. FK/cardinality V2: users→queue_status_history 1:0..N; queue_tickets→history 1:0..N ทาง FK แต่ business ≥1; expense_groups→group_members 1:0..N ทาง FK แต่ active ≥1; refund_approvals→refunds 1:0..1 ทาง FK แต่หลัง commit 1:1. Transfer group/member 1:0..N แยก proposer/recipient. คง 5 composite PK, XOR และวงจร sales/payment/QR ตามเดิม. ตรวจ 92 FK และ 401 Attribute จากไฟล์ V2; HTML/SVG/DOT 9 แผนภาพสร้างจาก Dictionary เดียวกัน; integrated 92 displayed, 01=45, 02=29, 03=8, 04=7, 05=26, 06=11, 07=5, 08=1.
Deliverables V2 แยกต้นฉบับ: Siam_EWallet_Logical_Design_V2.zip (HTML ERD, SVG/DOT 9, Data Dictionary HTML/CSV, Relationship Register CSV, README, VALIDATION), Siam_EWallet_Logical_ERD_V2.html, Siam_EWallet_Data_Dictionary_V2.csv/.html. Structural verification: 49 unique entity, 401 unique entity/attribute, 92 FK ที่ parent PK มีอยู่, 312 NOT NULL, 89 nullable; ตรวจ node/edge counts และ endpoint-pair multisets ของ SVG ทั้ง 9. ไม่อ้างว่าตรวจ visual layout ทุกเส้นหรือทดสอบ runtime. Physical SQL Baseline เดิม 48 tables/394 columns/89 FK, 139 CHECK, 29 UQ, 85 indexes, 28 triggers, 5 generated; SQL, seed, tests ไม่แก้. ไม่เริ่ม UX/UI/API/Implementation; files V2 แยกจากต้นฉบับ ไม่อ้างว่าอัปโหลด Drive แล้ว.
## 17.7 Correction Log & Pending Verification
26 พฤศจิกายน 2569 | Approved by ผู้จัดทำ | Correction Phase 4 CF-16–21 ส่วนที่เหลือ และ FR-01-16. Version 01 V1.3→V1.4, 02 V1.9→V1.10, 03 V1.4→V1.5, 04 V1.4→V1.5, 05 V1.6→V1.7, 06 V1.6→V1.7, 07 V1.5→V1.6. SR-17–21 ร่วม SR-01–16 เป็นข้อกำหนดล่าสุด; ประวัติ Phase 1–3 และ Integrated Design 1–8 เดิมเป็นประวัติของแต่ละ baseline. ครอบคลุม CF-01–21 (148/163 ตามทะเบียนเดิม; ยังไม่ปิด Findings รายข้อ); CF-22 อีก 15 แยก Database/Backend Implementation. รอ Correction Phase 5 Final Verification & UX Handoff. ยังไม่ยืนยัน rubric Google Classroom, PostgreSQL Runtime/Concurrency/Backend Authorization.
# 18. Final Design Correction | Phase 5 Verification & UX Handoff
## 18.1 Approved Clarifications P5-01–05
P5-01 (SR-02/03/04; FR-01-05/09/16, BR-01-05): manage_own_profile และ view_own_notifications ตามสถานะและ scope ตนเอง; submit_merchant_application เฉพาะบัญชี active ที่ผ่าน SR-03. ทั้งสามเป็นสิทธิ์พื้นฐานตาม eligibility แม้ไม่มี System Role; pending_verification/suspended ตามข้อยกเว้นเดิม SR-06. สิทธิ์อื่นยังต้องตรวจ Role/Permission และ scope; ไม่เพิ่ม Role/Permission และไม่ให้บริการสมาชิกหรือ Owner ก่อนผ่านเงื่อนไข.
P5-02 (SR-07, OI-07, FR-02-19/22, BR-02-23): Payment pending ก่อนหักยังไม่ freeze บัญชีปลายทาง; ตรวจและเลือกบัญชี active ล่าสุดของร้านภายใต้ Lock ณ Transaction ที่หัก Wallet, โพสต์ Ledger, ตั้ง paid, สร้าง Settlement pending พร้อม bank_account_id และ consume Dynamic QR เมื่อเข้าเงื่อนไข. หลังสร้าง Settlement ห้ามเปลี่ยนบัญชีปลายทาง; Settlement/Refund ใช้บัญชีเดิม; ไม่เพิ่ม Attribute/Status.
P5-03 (RV-03, SR-05/08): Refund ปกติพิจารณาโดยผู้มี review_refund_requests ของร้านคู่กรณีตาม permission/scope; Refund Dispute โดย Admin ที่มี resolve_refund_disputes และไม่มีส่วนได้เสีย; เงื่อนไขยอด/จำนวนและประวัติเดิมคงเดิม.
P5-04 (RV-02, 8.4, SR-13): เฉพาะ group active ต้องมี Owner membership active; account status แยกตาม SR-06. Group closed คง owner_user_id ในอดีต ไม่บังคับ membership active; ไม่เปลี่ยน FK/Cardinality เดิม.
P5-05 (8.2, SR-20, BR-02-09/10): active cards หลายใบได้; active default ไม่เกินหนึ่งต่อผู้ใช้; active (user_id,bank_id,card_token) ไม่ซ้ำ. ไม่เปลี่ยน Entity/Attribute และยังไม่แก้ SQL constraints.
## 18.2 Verification Scope & Handoff Boundary
อนุมัติ P5-01–05 เท่านั้น วันที่ 26 พฤศจิกายน 2569. Version 01 V1.4→V1.5; 02 V1.10→V1.11; 03 V1.5, 04 V1.5, 05 V1.7, 06 V1.7, 07 V1.6 คงเดิม; ปรับสถานะโครงการและคำอธิบายทะเบียนเฉพาะจุด. SR-01–21 คงจำนวนเดิม; P5 เป็น clarification ของกฎเดิม. Logical V2 คง 233 FR, 281 BR, 49 Entities, 401 Attributes, 92 FK, 9 ERD, 6 Roles, 40 Permissions, 312 NOT NULL, 89 nullable, 5 derived. ไม่เปลี่ยน ERD structure; Data Dictionary ปรับ note ของ 3 attributes ให้ตรง P5.
Conditional UX Handoff: มีหลักฐานข้อยุติระดับ CF-01–21 ซึ่งครอบคลุม 148/163 ตามทะเบียนเดิม แต่ไม่พบข้อความและ mapping ครบทั้ง 163 Findings ต้นฉบับ จึงไม่รับรองการปิดราย ID ทั้ง 148 หรือ 163; ไม่สร้าง ID ทดแทน. P5-01–05 เป็นข้อค้นพบใหม่ ไม่รวม 163. CF-22 อีก 15 แยก Database/Backend Implementation; รายการงานที่สังเคราะห์จาก Section 12.3–12.4 ไม่ใช่ mapping 15 ID ต้นฉบับ. Rubric Google Classroom ยังไม่ยืนยัน; บทที่ 1–2 ยังต้องตรวจ/ปรับให้ตรงการแยก 7 ระบบในงานรายงาน ไม่แก้ในรอบนี้.
ส่งต่อทีม UX/UI โดยใช้ Functional Specification 7 ระบบ, SR-01–21 + P5-01–05, Logical ERD V2, Data Dictionary และ Role/Permission/Status/Notification/Metric definitions. ทีม UX รับ user flow, screen inventory, navigation, wireframe, UI states และ prototype โดยใช้ mock data; ไม่ออกแบบแทนทีมในรอบนี้. ทีม Database/Backend รับ Physical SQL เดิม 48 tables/394 columns/89 FK ซึ่งยังไม่ตรง V2; ปรับ schema, constraints, seed/tests, auth, API, concurrency/idempotency/reconciliation และทดสอบ 17 cases + C01–C13 ภายหลังตามอนุมัติ. ไม่แก้ SQL/Seed/Test Script ไม่เริ่ม UX/UI หรือ Implementation. ไม่ถือว่า production-ready หรือส่งงานครบ rubric.
## 18.3 Post-Correction Verification & Handoff Package
ผลตรวจอ่านกลับ 26 พฤศจิกายน 2569: Google Docs 8/8 แท็บ Revision เดียวกัน; P5-01–05 อยู่ครบ; 233 FR, 281 BR ไม่มีรหัสซ้ำ, 21 SR, 49 Entity/FD, 401 Attributes, 312 NOT NULL, 89 nullable; Relationship Register และ Mermaid ตรง 92 FK ไม่มีรายการขาด/เกิน. Data Dictionary CSV ในชุด Handoff ตรง Google Docs (canonical checksum b8448d84), เปลี่ยน note 3 แถว; SVG/DOT ทั้ง 9 ไม่เปลี่ยนจาก Logical V2; ZIP ตรวจ CRC ผ่าน 27 ไฟล์. Conditional Pass สำหรับทีม UX/UI ใช้ mock data; ไม่ยืนยัน Findings เดิมราย ID ทั้ง 163 รายการ, rubric หรือ SQL runtime. ไฟล์ส่งมอบ: Siam_EWallet_UX_Handoff_Package_Phase5.zip — https://drive.google.com/file/d/1b4IM_sA6gKc8MFvqpHWj6QyApQETE_cn/view?usp=drivesdk อยู่ใน Folder รวม https://drive.google.com/drive/folders/163OXy54HtDs5bvyPAYlgBXvZGdGQmqW6 ; รักษา Review Bundle และไฟล์ต้นฉบับเดิม. เริ่มที่ 00_READ_ME_FIRST.md. ยังไม่แก้ SQL/Seed/Test Script หรือเริ่ม UX/UI/API/Implementation.

# 19. V5.1.1 Final Scope & Business Rules (14 ธันวาคม 2569)

ขอบเขต V5.1.1 ใช้ UI Freeze ตามที่หัวหน้าทีมกำหนด: คง 34 หน้าจอหลักและ 4 เมนูสมาชิก H01/T01/Q01/G01. ใช้ Exception-based Administration และ Permission, Data Scope, เหตุผลและข้อมูลขั้นต่ำตามกฎเดิม. Section 19 มีผลเหนือข้อความเดิมที่ขัดกันใน Section 14–18 และระบบ 01–07. แยกข้อกำหนดแบบระบบออกจากความสามารถที่ต้นแบบจำลองจริง. ไม่เพิ่ม Pre-order, Sale–Ticket link, รหัสรับสินค้า, fulfillment tracking, Timer หรือค่าปรับ No Show อัตโนมัติ.

SR-04/18/19: หน้า Admin เริ่มจากงานรอพิจารณาและรายการผิดปกติ ไม่โหลดประวัติธุรกรรมหรือคิวทั้งหมดโดยปริยาย; การสืบค้นย้อนหลังต้องมีสิทธิ์ เหตุผล และหมายเลขอ้างอิงหรือช่วงเวลา/ตัวกรองจำกัดผลลัพธ์ พร้อม pagination; เปิดเฉพาะข้อมูลจำเป็นและบันทึก sensitive access ตาม SR-19. ไม่เปิดรหัสผ่าน ข้อมูลบัตรลับ ยอด Wallet โดยทั่วไป หรือข้อมูลกลุ่มที่ไม่เกี่ยวข้อง. ร้านจัดการคิวปกติ; Admin ช่วยกรณี FR-04-30 เท่านั้นเมื่อร้านถูกระงับและไม่มีผู้ปฏิบัติงานที่ได้รับสิทธิ์. Executive ยังคง aggregate และเกณฑ์ขั้นต่ำเดิม

ระบบข่าวมหาวิทยาลัยพักจากขอบเขตบริการ V5.1: ไม่มีบัญชีทีมข่าว/หน้าข่าว/การจัดการข่าวในต้นแบบ; ร้านค้าและโปรโมชัน รวม moderation ของโปรโมชันยังคงเดิม. University Staff และ manage_news ไม่ได้รับหรือใช้เพื่อเผยแพร่ข่าวใน V5.1. เก็บ news_posts, FK, Role/Permission Catalog และข้อกำหนดข่าวเดิมเป็น legacy baseline เพื่อป้องกันกระทบความสัมพันธ์ร่วม; ยังไม่ลบจาก Logical V2/SQL. ผู้สมัครเปิดร้านค้าเป็นบัญชี active ตาม eligibility ไม่ใช่ System Role ใหม่

Baseline 233 FR, 281 BR, SR-01–21, 49 Entity, 401 Attribute, 92 FK, 6 Role และ 40 Permission. พัก 7 FR ข่าว (FR-03-01–06, FR-07-17); คง 226 FR ID สำหรับแบบระบบ ไม่ใช่จำนวนฟังก์ชันที่ต้นแบบทำได้ครบ. BR-03-01/03/04 เป็น legacy; BR ร่วมใช้เฉพาะส่วน active. คง Logical V2 รวม legacy และ ERD 9 ฉบับ ไม่เพิ่ม Entity/Attribute/FK หรือแก้ SQL. ต้นแบบไม่ใช่ production; RBAC จริง, Role/Permission editor, การยกเลิกคิวพิเศษโดย Admin, moderation โปรโมชัน, ถอน consent ยกหนี้ และคืนเงินหลายแถว/แบบผสมยังไม่จำลองครบ. ไม่อ้างผล static review เป็น runtime test.
