# 07 Administration
Functional & Logical Database Design | Version 1.6
สถานะปัจจุบัน V5.1.1 (14 ธันวาคม 2569): คง UI 34 หน้าจอและ Logical V2; ใช้ Integrated Design Section 19 และข้อชี้แจงท้ายแท็บนี้. ข้อกำหนดแบบระบบไม่เท่ากับฟังก์ชันที่ต้นแบบจำลองครบ; ไม่แก้ SQL/Backend. ประวัติ: Correction Phase 5 อนุมัติ P5-01–05; ใช้ Logical Design V2 และข้อชี้แจง Section 18 สำหรับ UX Handoff แบบมีเงื่อนไข; คง Version และข้อกำหนดระบบเดิม; ยังไม่ปิด Findings ต้นฉบับราย ID ครบ ไม่ปรับ SQL/Backend และไม่ทดสอบ Runtime. ประวัติ: Correction Phase 4 (CF-16–21 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; Logical Design V2; รอ Final Verification & UX Handoff (Phase 5); Physical SQL/Runtime/Implementation ยังไม่ปรับหรือทดสอบ. ประวัติ: Correction Phase 3 (CF-10–15 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; Correction Phase 2 (CF-07–09 และ CF-20 ส่วนการเงินที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; Correction Phase 1 (CF-01–06 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; อนุมัติให้บันทึก; Step 3 วิเคราะห์โดย AI และข้ามแบบทดสอบ Step 5 ตามคำขอผู้จัดทำ; Logical ERD เป็นฉบับแยกระบบก่อนรวมทั้งโครงงาน (ประวัติเดิม); รอ Correction Phase 4–5 และตรวจความสอดคล้องฉบับสุดท้าย.
# 1. System Objective
ให้ผู้ดูแลบริหารบัญชีสมาชิก ร้านค้า บทบาทและสิทธิ์ โปรโมชัน ตรวจกรณีผิดปกติและข้อพิพาทตามขอบเขต และให้ผู้บริหารอ่านข้อมูลภาพรวมตามสิทธิ์. ไม่เปิดระบบข่าว.
ใช้ข้อมูลและกระบวนการทางธุรกิจจากระบบ 01–06 ไม่สร้างข้อมูลหลักหรือธุรกรรมซ้ำ; กำหนดขอบเขตอำนาจและบันทึกการดำเนินการเพื่อให้ตรวจสอบย้อนหลังได้; ธุรกรรมทางการเงินทั้งหมดเป็นการจำลอง
# 2. Actors
Administrator: บริหารจัดการและตรวจสอบระบบตาม Permission ที่ได้รับ; ไม่ถือว่าทุก Admin มีอำนาจทั้งหมด
Executive: อ่านรายงานภาพรวมมหาวิทยาลัยเท่านั้นผ่านบทบาท Executive
[พักใช้งาน V5.1.1 / Legacy] Authorized University Staff: จัดการข่าวสารและข้อมูลที่ได้รับมอบหมายตามระบบ 03
University Member: ผู้ใช้บริการและผู้ได้รับผลจากการบริหารจัดการ สามารถแจ้งข้อพิพาทตามเงื่อนไข
Merchant Owner: ผู้ยื่นคำขอร้านค้า ผู้ได้รับผลจากการอนุมัติหรือระงับ และคู่กรณีในการพิจารณาคืนเงิน
# 3. Approved Design Decisions
D-07-01 | ใช้ Role ที่กำหนดไว้ล่วงหน้า ไม่เปิดให้สร้าง Role ใหม่จากหน้าจอ Admin
D-07-02 | Admin ที่ได้รับสิทธิ์สามารถกำหนด Permission ที่ระบบรองรับให้ Role ได้ โดยป้องกันการเพิ่มสิทธิ์ตนเอง
D-07-03 | ผู้บริหารดูรายงานภาพรวมเท่านั้น ไม่เห็นข้อมูลธุรกรรมรายบุคคล
D-07-04 | Admin ที่ได้รับสิทธิ์ตัดสินข้อพิพาทและอนุมัติคืนเงินผ่านกระบวนการเดิมของระบบ 02 ได้
D-07-05 | ระงับการเริ่มรายการใหม่ แต่จัดการรายการเดิมให้สิ้นสุดภายใต้การควบคุมของระบบ
D-07-06 | ห้าม Admin แก้ไขยอด Wallet หรือผลธุรกรรมโดยตรง
D-07-07 | บันทึก Audit Log ของการใช้อำนาจและการเข้าถึงข้อมูลสำคัญ
# 4. Functional Requirements
ข้อกำหนดเป็นมุมมอง Administration; ฟังก์ชันที่มีในระบบ 01–06 เรียกใช้กระบวนการเดิม ไม่พัฒนา Business Logic ซ้ำ
## 4.1 User & Access Administration
FR-07-01 | View User List: แสดงรายชื่อบัญชีผู้ใช้
FR-07-02 | Search & Filter Users: ค้นหาและกรองบัญชี
FR-07-03 | View User Details: ตรวจสอบข้อมูลบัญชีตามสิทธิ์
FR-07-04 | Suspend User: ระงับบัญชีพร้อมเหตุผลและ Audit Log; Wallet เปลี่ยนพร้อมบัญชีตาม SR-06 A; ตรวจผู้จัดการสิทธิ์คนสุดท้ายและผลกระทบ Owner รายร้าน
FR-07-05 | Reactivate User: เปิดใช้งานบัญชีพร้อมเหตุผลและ Audit Log; คืน Wallet ตาม SR-06 โดยไม่คืนสิทธิ์ที่ถูกถอนหรือเปิดร้านอัตโนมัติ
FR-07-06 | View User Roles: ตรวจสอบบทบาทของผู้ใช้
FR-07-07 | Assign Role: กำหนด Role ที่มีอยู่ภายใน Allowlist และขอบเขตการมอบสิทธิ์ SR-04
FR-07-08 | Revoke Role: เพิกถอนบทบาทโดยไม่ทำให้สูญเสียผู้ดูแลสิทธิ์คนสุดท้ายหรือข้ามเงื่อนไขการจัดการร้าน
FR-07-09 | Manage Role Permissions: กำหนด Permission ที่อยู่ใน Allowlist ของ Role และขอบเขตอำนาจผู้ดำเนินการตาม SR-04 คงการควบคุม Permission ในแบบระบบ; ไม่เพิ่ม editor ราย Permission ใน UI.
## 4.2 Merchant Administration
FR-07-10 | View Merchant Applications: ตรวจสอบคำขอลงทะเบียนร้านค้า
FR-07-11 | Review Merchant Application: ตรวจสอบรายละเอียดคำขอ
FR-07-12 | Approve Merchant: ผู้มี review_merchant_applications ที่ไม่มีส่วนได้เสียอนุมัติคำขอ และสร้าง Merchant พร้อม Owner ผ่านระบบ 01 ใน Transaction เดียว; แจ้งผลผู้สมัครและ Audit ตาม SR-17/19
FR-07-13 | Reject Merchant Application: ผู้มี review_merchant_applications ที่ไม่มีส่วนได้เสียปฏิเสธคำขอพร้อมเหตุผล; แจ้งผลผู้สมัครและ Audit ตาม SR-17/19
FR-07-14 | View Merchant Details: ตรวจสอบข้อมูลร้านค้า
FR-07-15 | Suspend Merchant: ระงับร้านพร้อมเหตุผลและ Audit Log; ห้ามบริการใหม่และจัดการรายการเดิมตาม SR-06
FR-07-16 | Reactivate Merchant: เปิดร้านพร้อมเหตุผลและ Audit Log เมื่อมี Owner ที่ปฏิบัติงานได้; ตรวจเงื่อนไขบริการตาม SR-06
## 4.3 Content Administration
FR-07-17 | [พักใช้งาน V5.1.1 / Legacy] Manage News: จัดการข่าวสารมหาวิทยาลัย
FR-07-18 | Manage Merchant Categories: จัดการหมวดหมู่ร้านค้า
FR-07-19 | Review Content: ตรวจสอบโปรโมชันตาม moderate_content และขอบเขต SR-11; ข่าวพักใช้งาน.
FR-07-20 | Suspend Content: ระงับเนื้อหาพร้อมเหตุผล; ระงับ published และบันทึกเหตุผล/revision/event
FR-07-21 | Review Revised Content: พิจารณาเนื้อหาที่ส่งแก้ไข; ตรวจ pending_review และ revision_no ตรงก่อนตัดสินตาม SR-11
FR-07-22 | View Moderation History: ตรวจสอบประวัติการจัดการเนื้อหา; อ่านเหตุการณ์ตามสิทธิ์และ Revision ที่เกี่ยวข้อง
## 4.4 Transaction & Dispute Administration
FR-07-23 | Monitor Transactions: ตรวจรายการผิดปกติและข้อมูลจำเป็นตามสิทธิ์/เหตุผล; ไม่โหลดทั้งหมดเป็นค่าเริ่มต้น.
FR-07-24 | Search & Filter Transactions: ค้น reference หรือช่วงเวลา/ประเภท/สถานะที่จำกัดผล พร้อมเหตุผล สิทธิ์ และ pagination ตาม Section 19; ต้นแบบมี reference lookup.
FR-07-25 | View Transaction Details: ตรวจสอบรายละเอียดและความสัมพันธ์ของธุรกรรม
FR-07-26 | Investigate Pending Transactions: ตรวจสอบรายการที่ยังไม่ทราบผล; ผู้มี monitor_transactions ตรวจผลรายการเดิมและร้องขอตรวจ reference เดิมซ้ำได้ แต่ไม่กำหนดผลสำเร็จเอง ตาม SR-07
FR-07-27 | Receive Refund Dispute: รับเรื่องข้อพิพาทและกรณีขอคืนเงินพิเศษ; อ้างคำขอ/Payment เดิมและเส้นทาง merchant_rejection หรือ late_refund_request; ไม่สร้างเรื่องซ้ำตาม SR-08
FR-07-28 | Review Refund Dispute: ตรวจสอบหลักฐานและคำขอเดิม; ตรวจ SR-05, คำขอเดิม ผลพิจารณา และเพดาน SR-09 ภายใต้ Lock
FR-07-29 | Resolve Refund Dispute: ตัดสินข้อพิพาท อนุมัติหรือปฏิเสธคืนเงินตามสิทธิ์; บันทึกข้อยุติสุดท้าย พร้อม Approval/Refund/Audit Log เมื่ออนุมัติใน Transaction เดียว; Retry/Termination ตาม SR-08
FR-07-30 | Monitor Group Expense Disputes: ตรวจสอบข้อพิพาทค่าใช้จ่ายกลุ่ม; ตรวจข้อพิพาท ค่าใช้จ่าย และหลักฐานที่จำเป็น รวม consent ล่าสุดตาม SR-14/15
FR-07-31 | Resolve Group Expense Dispute: บันทึกข้อยุติตามเงื่อนไขระบบ 05; ผู้มี resolve_expense_disputes ที่ไม่มีส่วนได้เสียตัดสินข้อพิพาทหรืออนุมัติ/ปฏิเสธ Waiver ตาม SR-15
## 4.5 Monitoring & Executive Reports
FR-07-32 | Monitor Queue Operations: ตรวจสอบการใช้งานระบบคิว; แยก monitor_queues สำหรับอ่าน และ resolve_suspended_queues สำหรับยกเลิกคิวเดิมร้าน suspended ที่ไม่มีผู้มีสิทธิ์ตาม FR-04-30/OI-13 ไม่เฝ้าคิวปกติหรือจัดการแทนร้านทั่วไป.
FR-07-33 | Monitor Merchant Sales: ตรวจยอดขายเฉพาะกรณีจำเป็นตาม monitor_merchant_sales, scope และเหตุผล.
FR-07-34 | View Administration Dashboard: แสดงสถานะและงานที่ต้องดำเนินการเฉพาะหมวดที่ผู้ดูแลมี Permission เข้าถึงข้อมูลนั้น; ใช้ SR-18; Current Snapshot แยกจาก Period Metrics; Executive เฉพาะรายงานรวมตามเกณฑ์ privacy
FR-07-35 | View Executive Dashboard: แสดงรายงาน Aggregate เท่านั้นตาม view_executive_reports; ไม่เปิดรายละเอียดธุรกรรมรายบุคคลผ่านบทบาท Executive; ใช้ SR-18; Current Snapshot แยกจาก Period Metrics; Executive เฉพาะรายงานรวมตามเกณฑ์ privacy
FR-07-36 | Filter Report Period: กรองรายงานตามช่วงเวลา; ใช้ SR-18; Current Snapshot แยกจาก Period Metrics; Executive เฉพาะรายงานรวมตามเกณฑ์ privacy
## 4.6 Audit Management
FR-07-37 | Record Administrative Action: บันทึกประวัติการใช้อำนาจ; ใช้ Audit Event Catalog, actor และ snapshot allowlist ตาม SR-19; อ่าน Audit ต้องมี view_audit_logs
FR-07-38 | Record Sensitive Data Access: บันทึกการเข้าถึงข้อมูลสำคัญ; ใช้ Audit Event Catalog, actor และ snapshot allowlist ตาม SR-19; อ่าน Audit ต้องมี view_audit_logs
FR-07-39 | View Audit Logs: ตรวจสอบประวัติการดำเนินงาน; ใช้ Audit Event Catalog, actor และ snapshot allowlist ตาม SR-19; อ่าน Audit ต้องมี view_audit_logs
FR-07-40 | Search & Filter Audit Logs: ค้นหาประวัติตามผู้ดำเนินการ กิจกรรม และวันเวลา; ใช้ Audit Event Catalog, actor และ snapshot allowlist ตาม SR-19; อ่าน Audit ต้องมี view_audit_logs
# 5. Business Rules
## 5.1 Access Control
BR-07-01 | เฉพาะบัญชีที่ได้รับบทบาทและสิทธิ์ที่เกี่ยวข้องสามารถใช้งาน Administration ได้
BR-07-02 | ระบบใช้ Role ที่กำหนดไว้ล่วงหน้า
BR-07-03 | Permission ต้องเป็นรายการที่ระบบรองรับและอยู่ใน Role-Permission Allowlist SR-04
BR-07-04 | เฉพาะ Admin ที่มี manage_role_permissions สามารถเปลี่ยนสิทธิ์ Role ภายใน Allowlist และขอบเขตการมอบสิทธิ์ตาม SR-04
BR-07-05 | ห้าม Admin เพิ่มสิทธิ์ตนเองทางตรงหรืออ้อมหรือใช้บัญชีอื่นเลี่ยงข้อจำกัด; ตรวจผลสิทธิ์จริงก่อนและหลังการเปลี่ยน Role/Permission
BR-07-06 | หลังระงับบัญชีหรือเพิกถอน Role/Permission ต้องเหลือ Administrator active ที่จัดการ Role และ Permission ได้อย่างน้อยหนึ่งคน; ตรวจร่วมกับการเปลี่ยนแปลงภายใน Transaction
BR-07-07 | Executive เข้าถึงเฉพาะรายงาน Aggregate ผ่านบทบาท Executive; บทบาทอื่นในบัญชีเดียวกันไม่ทำให้ Executive View เปิดข้อมูลรายบุคคล
BR-07-08 | ตรวจ Data Scope ทุกครั้ง; สิทธิ์เปิด Administration Dashboard ไม่ให้สิทธิ์อ่านข้อมูลทุกหมวด; ร้านค้าตรวจสิทธิ์รายร้านตาม SR-04
BR-07-09 | การเปลี่ยนบทบาทหรือสิทธิ์ต้องมีผลต่อการตรวจสอบสิทธิ์ครั้งถัดไป
## 5.2 Account & Merchant Management
BR-07-10 | ร้านต้องอนุมัติและสร้าง Owner พร้อมกันก่อนเปิดให้บริการ; ผู้พิจารณาต้องไม่มีส่วนได้เสียตาม SR-05
BR-07-11 | ปฏิเสธคำขอร้านค้าต้องระบุเหตุผล; ยื่นใหม่เป็นแถวใหม่ตาม SR-03
BR-07-12 | การระงับ/เปิดบัญชีหรือร้านต้องมีเหตุผลและ Audit Log; ตรวจสถานะและสิทธิ์ตาม SR-06
BR-07-13 | บัญชี suspended ห้ามเริ่มธุรกรรมใหม่หรือปฏิบัติงานร้าน/บริหารระบบ; เข้าถึงข้อมูลตนเองและรายการเดิมเฉพาะข้อยกเว้น SR-06; Wallet เปลี่ยนสถานะร่วมกับบัญชี
BR-07-14 | ร้าน suspended ห้ามรับชำระ ออกคิว สร้าง QR/โปรโมชัน/รายการขายใหม่; จัดการรายการเดิมตาม SR-06; ร้านที่ไม่มี Owner ปฏิบัติงานได้ให้ระงับ
BR-07-15 | ธุรกรรมที่เริ่มแล้วต้องตรวจสอบผลเดิมและบันทึกให้สิ้นสุดตามจริง รวม Settlement, Reversal, Refund และ Group Repayment; ไม่ย้อนผลภายนอกด้วยการระงับ
BR-07-16 | การระงับไม่ลบยอดเงิน หนี้ ประวัติธุรกรรมหรือสมาชิกกลุ่ม; เครดิตจากรายการเดิมที่สำเร็จยังบันทึกได้
BR-07-17 | รายการเดิมจัดการได้เฉพาะผู้มีสิทธิ์และข้อยกเว้น SR-06; ไม่เปิดสิทธิ์ทั่วไปชั่วคราวและไม่แก้ Wallet โดยตรง
BR-07-18 | เปิดใช้งานอีกครั้งไม่คืนสิทธิ์ที่ถูกถอน ไม่เปิดรายการหมดอายุ/ยกเลิก/สิ้นสุด; QR และโปรโมชันตรวจเงื่อนไขปัจจุบัน, ร้านเปิดรับคิวใหม่ตามระบบ 04 และมี Owner ที่ปฏิบัติงานได้ก่อนเปิดร้าน
## 5.3 Content Administration
BR-07-19 | การจัดการโปรโมชันเป็นไปตามสิทธิ์ในระบบ 03, SR-11 และ SR-04; ข่าวเป็น legacy.
BR-07-20 | ร้านค้าที่เปิดใช้งานสามารถเผยแพร่โปรโมชันเองได้ตามเงื่อนไขเดิม
BR-07-21 | การระงับเนื้อหาต้องระบุเหตุผล
BR-07-22 | เนื้อหาที่ถูกระงับต้องได้รับการพิจารณาก่อนเผยแพร่ใหม่; ตรวจ revision และห้ามข้าม pending_review
BR-07-23 | การเปลี่ยนสถานะเนื้อหาต้องบันทึกประวัติในระบบ 03; เก็บ moderation event พร้อม revision_no และเหตุผลตาม action
## 5.4 Transaction & Dispute Management
BR-07-24 | Admin ไม่สามารถแก้ไขยอด Wallet โดยตรง
BR-07-25 | Admin ไม่สามารถกำหนดให้ธุรกรรมสำเร็จโดยไม่มีผลการตรวจสอบจากกระบวนการชำระเงิน
BR-07-26 | ธุรกรรม Pending ต้องตรวจสอบผลเดิมก่อนดำเนินการเพิ่มเติม; ตรวจ reference เดิม ไม่สั่งรายการใหม่หรือกำหนดผลเอง
BR-07-27 | ข้อพิพาทเกี่ยวกับการคืนเงินต้องอ้างอิงคำขอคืนเงินและ Payment ต้นฉบับ; ไม่เปิดข้อพิพาทใหม่หากคำขอเดิมมี open/under_review หรือ Admin ตัดสินแล้ว
BR-07-28 | เฉพาะ Admin ที่ได้รับสิทธิ์สามารถตัดสินข้อพิพาทการคืนเงินได้; ใช้ resolve_refund_disputes และ SR-05; Retry/Termination ภายในขอบเขตคำอนุมัติ
BR-07-29 | Admin สามารถพิจารณากรณีขอคืนเงินเกิน 10 นาทีเป็นกรณีพิเศษได้; ใช้เวลาจาก payments.completed_at และ refund_requests.requested_at ตาม SR-08
BR-07-30 | การอนุมัติหรือปฏิเสธข้อพิพาทต้องระบุเหตุผล; คำตัดสิน Admin เป็นข้อยุติของข้อพิพาทนั้น ไม่ยื่นซ้ำเพื่อเลี่ยงผลเดิม; ขอส่วนอื่นที่ยังไม่พิจารณาได้ตามเงื่อนไข
BR-07-31 | การอนุมัติของ Admin ต้องไม่ข้ามข้อจำกัดด้านยอดเงินและจำนวนสินค้าที่คืนได้; ใช้สูตร SR-09 เดียวกับร้าน ตรวจยอด/จำนวนสำเร็จและสำรองภายใต้ Payment Lock
BR-07-32 | เงินคืนต้องเข้าสู่ Wallet เดิมผ่านกระบวนการ Refund ของระบบ 02; ใช้ Settlement ต้นฉบับและ Approval เดิม
BR-07-33 | การอนุมัติคืนเงินไม่เท่ากับการคืนเงินสำเร็จ; คงผลเดิมและแสดง Refund/Attempt ตามจริง; failed สำรองต่อจน succeeded/terminated
BR-07-34 | การจัดการข้อพิพาทค่าใช้จ่ายกลุ่มต้องไม่แก้ยอดที่ล็อกหรือคืนเงินอัตโนมัติ; Admin ตรวจสอบ Debt Waiver ทั้งส่วนแบ่ง unpaid ที่สองฝ่ายยินยอมตามระบบ 05 ไม่สร้าง Ledger; Waiver เฉพาะ locked expense, unpaid > 0, open dispute เดียวกัน; ตรวจ consent สองฝ่าย/หลักฐาน/Attempt ล่าสุด; ปฏิเสธพร้อมเหตุผลและล้าง consent ที่ใช้ดำเนินการ; ตาม SR-15
BR-07-35 | Admin ต้องไม่มีส่วนได้เสียในการอนุมัติ/ปฏิเสธคำขอร้านค้าและการตัดสิน Refund Dispute, Group Expense Dispute หรือ Debt Waiver ตาม SR-05; หากไม่มีผู้พิจารณาที่เป็นกลางให้คงรอพิจารณา
## 5.5 Monitoring & Reporting
BR-07-36 | รายงานทางการเงินต้องคำนวณจากธุรกรรมที่เข้าเงื่อนไขจริง; ใช้ SR-18; Executive ไม่ drill down หรือกรองรายบุคคล/ร้านเฉพาะ/กลุ่มเล็ก
BR-07-37 | ต้องแยกยอดเติมเงิน ยอดชำระร้านค้า ยอดคืนเงิน และยอดชำระคืนค่าใช้จ่ายกลุ่ม; ใช้ SR-18; Executive ไม่ drill down หรือกรองรายบุคคล/ร้านเฉพาะ/กลุ่มเล็ก
BR-07-38 | ยอดชำระคืนค่าใช้จ่ายกลุ่มไม่นับเป็นยอดขายร้านค้า; ใช้ SR-18; Executive ไม่ drill down หรือกรองรายบุคคล/ร้านเฉพาะ/กลุ่มเล็ก
BR-07-39 | Executive ต้องไม่เห็นรายละเอียดธุรกรรมหรือข้อมูลส่วนบุคคลผ่านรายงานภาพรวม; ใช้ SR-18; Executive ไม่ drill down หรือกรองรายบุคคล/ร้านเฉพาะ/กลุ่มเล็ก
BR-07-40 | Admin ตรวจสอบระบบคิวได้ แต่ไม่ต้องอนุมัติ Service Capacity ของร้านค้า; Admin ที่มี resolve_suspended_queues ยกเลิกคิวเดิมเฉพาะกรณี OI-13; เหตุผลและประวัติครบ ไม่บันทึก completed เท็จ; ใช้ SR-18; Executive ไม่ drill down หรือกรองรายบุคคล/ร้านเฉพาะ/กลุ่มเล็ก
BR-07-41 | รายงานต้องระบุช่วงเวลาและนิยามของตัวชี้วัดอย่างชัดเจน; ใช้ SR-18; Executive ไม่ drill down หรือกรองรายบุคคล/ร้านเฉพาะ/กลุ่มเล็ก
## 5.6 Audit & Data Integrity
BR-07-42 | การใช้อำนาจที่เปลี่ยนแปลงข้อมูลสำคัญต้องบันทึก Audit Log; ใช้ SR-19; ผู้ดำเนินการจริง, allowlist, append-only; succeeded ร่วม Transaction; failed/denied บันทึกแยกหลัง rollback
BR-07-43 | การเข้าถึงข้อมูลธุรกรรมส่วนบุคคลและข้อมูลสำคัญต้องบันทึกประวัติ; ใช้ SR-19; ผู้ดำเนินการจริง, allowlist, append-only; succeeded ร่วม Transaction; failed/denied บันทึกแยกหลัง rollback
BR-07-44 | Audit Log ต้องระบุผู้ดำเนินการ กิจกรรม ข้อมูลที่เกี่ยวข้อง ผลการดำเนินการ และวันเวลา; ใช้ SR-19; ผู้ดำเนินการจริง, allowlist, append-only; succeeded ร่วม Transaction; failed/denied บันทึกแยกหลัง rollback
BR-07-45 | การดำเนินการที่เปลี่ยนสถานะสำคัญและการบันทึก Audit Log ต้องสำเร็จร่วมกันในฐานข้อมูล; ใช้ SR-19; ผู้ดำเนินการจริง, allowlist, append-only; succeeded ร่วม Transaction; failed/denied บันทึกแยกหลัง rollback
BR-07-46 | ผู้ดูแลระบบทั่วไปไม่สามารถแก้ไขหรือลบ Audit Log; ใช้ SR-19; ผู้ดำเนินการจริง, allowlist, append-only; succeeded ร่วม Transaction; failed/denied บันทึกแยกหลัง rollback
BR-07-47 | Audit Log ต้องไม่เก็บรหัสผ่าน ข้อมูลบัตรลับ หรือข้อมูลยืนยันตัวตนที่เป็นความลับ; ใช้ SR-19; ผู้ดำเนินการจริง, allowlist, append-only; succeeded ร่วม Transaction; failed/denied บันทึกแยกหลัง rollback
BR-07-48 | เฉพาะผู้ได้รับสิทธิ์ตรวจสอบเท่านั้นที่สามารถอ่าน Audit Log ได้; ใช้ SR-19; ผู้ดำเนินการจริง, allowlist, append-only; succeeded ร่วม Transaction; failed/denied บันทึกแยกหลัง rollback
# 6. Business Processes
## 6.1 Role & Permission Management
ใช้ RBAC ของระบบ 01: users → user_roles → roles → role_permissions → permissions. ตัวอย่าง Role ที่กำหนดไว้ล่วงหน้า ได้แก่ University Member, Merchant Owner, Merchant Staff, Administrator, Executive และ Authorized University Staff; รายการ Role/Permission Catalog ฉบับเต็มอยู่ใน Integrated Design
Admin ที่ได้รับสิทธิ์เลือก Role และ Permission ที่ระบบรองรับ → ตรวจสิทธิ์ผู้ดำเนินการ ขอบเขต Role และผลต่อสิทธิ์ของตนเอง → ตรวจว่ามี Admin ที่ใช้งานได้และจัดการสิทธิ์ได้เหลืออยู่ → บันทึกการเปลี่ยนแปลงและ Audit Log ร่วมกัน → ตรวจสิทธิ์ล่าสุดเมื่อมีคำขอครั้งถัดไป
ตัวอย่าง Permission: manage_users, review_merchant_applications, manage_role_permissions, resolve_refund_disputes, view_executive_reports, view_audit_logs; ไม่ใช่รายการสิทธิ์ฉบับสมบูรณ์. ป้องกันการเพิ่มสิทธิ์ตนเองผ่าน user_roles หรือแก้ role_permissions ที่ส่งผลให้ตนได้รับสิทธิ์เพิ่ม; การบังคับใช้สิทธิ์ต้องอยู่ที่ Backend ไม่ใช่เพียงซ่อนเมนู
Executive ใช้รายงานรวมเท่านั้น; ไม่ให้ Permission อ่านธุรกรรมรายบุคคลผ่านบทบาทนี้. ผู้ที่มีหลาย Role ให้ตรวจสิทธิ์ของแต่ละการดำเนินการตามหน้าที่และขอบเขตที่ได้รับจริง; merchant_staff ยังคงควบคุมขอบเขตร้านค้า
## 6.2 Merchant Application & Content Administration
Admin ตรวจคำขอร้านค้า → อนุมัติหรือปฏิเสธพร้อมเหตุผลตามเงื่อนไข → บันทึกผลใน merchant_applications และสถานะร้านค้าตามระบบ 01 พร้อม Audit Log
ใช้กระบวนการข่าวสาร หมวดหมู่ และ Content Moderation ของระบบ 03; ร้านค้าเผยแพร่โปรโมชันเองได้ตามเงื่อนไขเดิม; ระงับพร้อมเหตุผลและบันทึก content_moderation_events; เนื้อหาที่แก้หลังระงับต้องได้รับอนุมัติก่อนเผยแพร่ใหม่; ใช้ SR-11 ตรวจ revision_no และสิทธิ์ก่อนอนุมัติ; ไม่ข้ามการระงับ.
## 6.3 Suspension & Reactivation
ผู้มีสิทธิ์ระบุเหตุผล → ตรวจขอบเขตการระงับและรายการที่กำลังดำเนินการ → เปลี่ยนสถานะบัญชีหรือร้านค้าและบันทึก Audit Log → ปิดการเริ่มรายการใหม่ทันทีผ่านการตรวจสถานะที่ Backend → จัดการรายการเดิมตามผลจริง
ไม่อนุญาตเติมเงินใหม่ ชำระเงินใหม่ สร้าง QR รับชำระใหม่สำหรับร้านที่ถูกระงับ หรือรับคิวใหม่; QR เดิมต้องไม่ใช้เริ่ม Payment ใหม่ขณะร้านถูกระงับ. ร้านที่ถูกระงับไม่แสดงในผลค้นหาตามระบบ 03
Payment/Top-Up/Group Repayment ที่เริ่มแล้วและยังไม่ทราบผล ให้ตรวจสอบผลเดิม; Settlement, Automatic Reversal และ Refund ที่เกี่ยวกับธุรกรรมเดิม ให้ดำเนินการตามเงื่อนไขและสิทธิ์ผ่านระบบที่รับผิดชอบ. การคืนเงินเดิมเข้ากระเป๋าเงินไม่ใช่การอนุญาตให้บัญชีใช้เงินใหม่
หนี้กลุ่มที่ยังไม่เริ่มชำระต้องคงอยู่ ไม่ล้างหนี้หรือเริ่มตัดบัตรใหม่ขณะไม่มีสิทธิ์. คิวเดิมให้บริการต่อหรือยกเลิกพร้อมเหตุผลตาม Queue Lifecycle โดยผู้ได้รับอนุญาต; ไม่บังคับเปลี่ยนสถานะที่ไม่ตรงกับเหตุการณ์จริง
การจัดการรายการเดิมใช้ System Service หรือผู้มีสิทธิ์ตามขอบเขต ไม่คืนสิทธิ์ใช้งานทั่วไปแก่บัญชีที่ถูกระงับ. เมื่อเปิดใช้งานอีกครั้ง ต้องระบุเหตุผล ตรวจสิทธิ์ใหม่ และไม่เปิดใช้รายการที่หมดอายุหรือถูกยกเลิกอัตโนมัติ
## 6.4 Refund Dispute
ผู้ซื้อแจ้งข้อพิพาทจาก refund_request เดิมที่ร้านค้าปฏิเสธ หรือยื่นคำขอกรณีพิเศษเมื่อเกิน 10 นาทีโดยอ้าง Payment ต้นฉบับ → สร้าง refund_disputes → Admin ที่มีสิทธิ์และไม่เป็นคู่กรณีตรวจหลักฐาน → ตัดสิน approved หรือ rejected พร้อมเหตุผล; ตรวจ SR-05/08 และไม่สร้างข้อพิพาทซ้ำ; open → under_review → approved/rejected เป็นข้อยุติสุดท้าย.
เก็บคำตัดสินและรายละเอียดคำขอเดิมของร้านค้าไว้; ใช้คำตัดสิน Admin ใน refund_disputes เป็นหลักฐานอนุมัติกรณีพิเศษเพื่อให้คำขอเดิมเข้าสู่ Refund Process โดยไม่สร้าง Payment หรือธุรกรรมคืนเงินซ้ำ. ต้องตรวจยอดเงินที่ยังคืนได้ จำนวนสินค้าที่คืนได้ คำขอค้าง และสถานะ Refund เดิมก่อนดำเนินการ ใช้ SR-09 ตรวจและสำรองยอด/จำนวนเดียวกับร้าน; Approval/Refund/คำตัดสิน/Audit Log ร่วม Transaction.
หาก Admin อนุมัติ: ระบบ 02 จำลองเรียกคืนเงินจากร้านค้า; เมื่อยืนยันสำเร็จจึงเพิ่มยอด Wallet เดิมของผู้ซื้อและบันทึก Ledger. หากล้มเหลวหรือยังไม่ทราบผล ให้ใช้สถานะ Refund ตามจริง. การอนุมัติของ Admin ไม่ใช่การรับรองว่าเงินคืนสำเร็จ
หาก Admin ปฏิเสธ ไม่เกิดการเคลื่อนไหวของเงิน. กรณีขอคืนเงินเกินเวลาไม่เปิดดำเนิน Refund จนกว่า Admin จะอนุมัติ; ข้อยกเว้นเวลาไม่ยกเว้นเพดานคืนเงินหรือข้อจำกัดอื่น. Automatic Reversal ไม่อยู่ในกฎ 10 นาที ไม่อุทธรณ์เรื่องเดิมซ้ำ; หากอนุมัติแล้ว Refund failed ให้ Retry เดิมตาม SR-08 ไม่ออกคำอนุมัติใหม่.
ตัวอย่าง: ลูกค้าขอคืน 100 บาท ร้านค้าปฏิเสธ → refund_disputes approved → refunds succeeded → wallet_transactions +100 บาทหนึ่งรายการ. หากการเรียกคืนเงินล้มเหลว จะไม่มีเครดิต Ledger แม้ข้อพิพาท approved
บันทึก refund_approvals/refund_approval_items อ้าง refund_dispute_id ใน transaction เดียวกับคำตัดสิน Admin และ Audit Log; คงคำขอและผลร้านค้าเดิม; refunds อ้างคำอนุมัติหนึ่งรายการต่อคำขอ; ตรวจเพดานและสิทธิ์ ไม่อนุมัติซ้ำ.
## 6.5 Group Expense Dispute & Queue Monitoring
ใช้ expense_disputes ของระบบ 05; ผู้สำรองจ่ายและลูกหนี้ยืนยันยกเว้นหนี้ทั้งส่วนแบ่ง unpaid, Admin ที่มีสิทธิ์และไม่เป็นคู่กรณีตรวจและอนุมัติ waived โดยไม่แก้ยอดหรือสร้าง Ledger; บันทึกหลักฐาน/Audit; ปิดข้อพิพาทเมื่อยุติจริง; ไม่คืนเงินระหว่างบุคคลหรือปรับยอดบางส่วน. ใช้ SR-14/15 ตรวจ locked expense, unpaid > 0, consent ล่าสุดตรง share/dispute/amount, ไม่มี pending/succeeded; ปฏิเสธพร้อมเหตุผลและยกเลิก consent; ปิดข้อพิพาทเมื่อยุติจริง.
Admin ตรวจประวัติคิวและความผิดปกติจาก queue_tickets, queue_status_history; ไม่ต้องอนุมัติ Service Capacity 1–3 คิวรายร้าน; ไม่เปลี่ยนสถานะคิวเพื่อทำให้สถิติผิดจากเหตุการณ์จริง; กรณีร้าน suspended ไม่มีผู้ได้รับอนุญาตจัดการคิวเดิม ให้ Admin ที่มี resolve_suspended_queues ยกเลิกตาม FR-04-30 พร้อมเหตุผลและ queue_status_history ตาม SR-12.
## 6.6 Administrative Monitoring & Audit
Admin ตรวจสอบบัญชี ร้านค้า รายการรอดำเนินการ ธุรกรรม Pending ข้อพิพาท และรายงานตาม Permission. แยกการอ่านข้อมูลสำคัญจากสิทธิ์แก้ไข; การตรวจสอบ Pending ไม่ใช่การกำหนดผลทางการเงินเอง
บันทึกผู้ดำเนินการ กิจกรรม เป้าหมาย เหตุผล ผลลัพธ์ วันเวลา และ Snapshot เฉพาะข้อมูลที่อนุญาต. การเปลี่ยนแปลงสำคัญและ Audit Log ที่บันทึกผลสำเร็จต้อง commit ร่วมกัน; การบันทึกผล failed/denied ต้องไม่สูญหายจาก rollback ของการดำเนินการที่ไม่สำเร็จ โดยกำหนดกลไกแยกใน Physical Design
ตัวอย่าง: suspend_user → users/U025; approve_merchant → merchant_applications/MA012; suspend_content → promotions/P018; resolve_dispute → refund_disputes/RD003. ไม่เก็บรหัสผ่าน Token ลับ หรือข้อมูลบัตรลับใน Snapshot
# 7. Logical Data Model & Preliminary Data Dictionary
เพิ่ม Entity ใหม่ 2 รายการ; ใช้ users, roles, user_roles, permissions, role_permissions, merchants, merchant_applications และข้อมูลธุรกรรม/ประวัติเดิมร่วมกัน. PK = Primary Key; FK = Foreign Key; ? = Nullable; ยังไม่ใช่ Physical Schema
## audit_logs
บันทึกประวัติการใช้อำนาจและการเข้าถึงข้อมูลสำคัญ โดยไม่แทนที่ประวัติทางธุรกิจของแต่ละระบบ
audit_log_id (PK), performed_by_user_id (FK → users), action_type, target_entity, target_id, old_values (JSONB, ?), new_values (JSONB, ?), reason (?), action_result, created_at
target_entity + target_id เป็น Polymorphic Reference ไม่ใช่ Foreign Key ปกติ; ต้องใช้รายการประเภทเป้าหมายที่อนุญาตและตรวจสอบผ่าน Business Logic; กิจกรรมที่เป็นรายงานหรือการค้นหาให้ใช้ตัวระบุขอบเขตกิจกรรมที่กำหนดโดยระบบ
ตัวอย่าง old_values = {"account_status":"active"}; new_values = {"account_status":"suspended"}. JSONB ใช้สำหรับ Snapshot ที่เลือกเฉพาะฟิลด์อนุญาต ไม่ใช้แทนข้อมูลในตารางหลัก
## refund_disputes
บันทึกข้อพิพาทการคืนเงินและผลพิจารณาของ Admin แยกจากคำขอคืนเงินและการดำเนินธุรกรรม
refund_dispute_id (PK), refund_request_id (FK → refund_requests), submitted_by_user_id (FK → users), dispute_type, reason, evidence_reference (?), dispute_status, resolved_by_user_id (FK → users, ?), resolution_note (?), created_at, resolved_at (?)
ไม่เก็บ payment_id ซ้ำ เพราะเข้าถึง Payment ต้นฉบับผ่าน refund_requests; ไม่เก็บผลสำเร็จทางการเงินในข้อพิพาท ใช้ refunds และ wallet_transactions เดิม
ไม่สร้าง admins, executives, admin_permissions, admin_dashboard, merchant_approvals, group_expense_disputes หรือ transaction_monitoring แยก เนื่องจากมีข้อมูลต้นทางและระบบจัดการอยู่แล้ว
# 8. Administration: Logical ERD
Relationship specification (Crow’s Foot): 1 = หนึ่ง; 0..1 = อาจไม่มีหรือหนึ่ง; 0..N = อาจไม่มีหรือหลาย. แสดงความสัมพันธ์ที่เกี่ยวข้องกับ Administration; ไม่ใช่ Integrated ERD ทั้งโครงงาน
users (1) → user_roles (0..N) : assigned
roles (1) → user_roles (0..N) : contains
roles (1) → role_permissions (0..N) : grants
permissions (1) → role_permissions (0..N) : defines
users (1) → audit_logs (0..N) : performs
users (1) → merchant_applications (0..N) : submits
users (0..1) → merchant_applications (0..N) : reviews
payments (1) → refund_requests (0..N) : has
refund_requests (1) → refund_disputes (0..N) : disputed_by
users (1) → refund_disputes (0..N) : submits
users (0..1) → refund_disputes (0..N) : resolves
refund_requests (1) → refund_approvals (0..1); refund_disputes (0..1) → refund_approvals (0..1); refund_approvals (1) → refunds (1) หลัง commit; refunds (1) → refund_attempts (0..N).
refunds (0..1) ↔ wallet_transactions (0..1) : credits
users (0..1) → expense_disputes (0..N) : resolves
users (1) → content_moderation_events (0..N) : performs
คำขอคืนเงินหนึ่งรายการมีประวัติข้อพิพาทหลายรายการได้ แต่มี open หรือ under_review รวมกันไม่เกินหนึ่งรายการ ณ เวลาเดียวกัน; การอ้างอิงเป้าหมายแบบ Polymorphic ของ audit_logs ไม่วาดเป็น FK ไปทุกตาราง
# 9. Status, Reporting, Constraints & Normalization
## 9.1 Refund Dispute Lifecycle
dispute_type: merchant_rejection, late_refund_request; dispute_status: open, under_review, approved, rejected; action_result ของ Audit Log: succeeded, failed, denied
open → under_review → approved หรือ rejected; การตัดสินสุดท้ายบันทึกผู้พิจารณา เหตุผล และเวลา. approved เปิดทางเข้าสู่ Refund Process หลังตรวจเงื่อนไข; rejected สิ้นสุดการพิจารณาโดยไม่เกิดธุรกรรมเงิน
หาก Refund pending ให้ตรวจผลเดิม; failed ที่ยัง retry ได้ให้สร้าง refund_attempts ใหม่หลังยืนยัน failed แน่ชัด; terminated เมื่อยุติและไม่มีผลค้างจริง; ไม่สร้างผลเงินจาก dispute_status.
## 9.2 Administration & Executive Dashboard
Administration Dashboard: จำนวนบัญชีและร้านค้า งานรออนุมัติร้านค้า เนื้อหารอตรวจ ธุรกรรมไม่ทราบผล ข้อพิพาทคืนเงินและค่าใช้จ่ายกลุ่ม; ดูรายละเอียดได้ตาม Permission และบันทึกการเข้าถึงข้อมูลสำคัญ
Executive Dashboard: ข้อมูล Aggregate เท่านั้น ไม่แสดงชื่อสมาชิก หมายเลขบัตร หรือธุรกรรมรายบุคคล และไม่เปิดช่องทางเจาะดูข้อมูลส่วนบุคคลผ่านบทบาท Executive; ตัวกรองและสิทธิ์รายงานต้องป้องกันการเปิดเผยข้อมูลรายบุคคลโดยอ้อม; รายงานรวมระดับมหาวิทยาลัยรายเดือนหรือทั้งโครงการ; ซ่อน metric ที่เกี่ยวกับบุคคลน้อยกว่า 5 คนและค่าที่คำนวณย้อนกลับได้; ไม่รับรอง anonymity ทุกกรณี
ตัวชี้วัด: จำนวนสมาชิกที่ยืนยันแล้ว (users), จำนวนร้านค้าเปิดใช้งาน (merchants), ยอดเติมเงิน (top_ups), ยอดชำระร้านค้าสำเร็จ (payments), ยอดโอนเงินร้านค้า (settlements), ยอดคืนเงินสำเร็จ (refunds), ยอดชำระคืนกลุ่มสำเร็จ (group_repayments), จำนวนกลุ่ม (expense_groups), สถิติคิว (queue_tickets), จำนวนข้อพิพาท (refund_disputes, expense_disputes)
ใช้สถานะและเวลาที่เกิดเหตุการณ์สำเร็จตามระบบต้นทาง; แสดงยอดแต่ละประเภทแยกกัน ไม่บวกยอดเติมเงิน การชำระ และ Settlement แล้วเรียกว่าเงินที่มหาวิทยาลัยได้รับ. Net Sales ใช้นิยามระบบ 06; ไม่ใช่กำไรหรือรายได้ของมหาวิทยาลัย
ตัวอย่างข้อมูลสมมติรายเดือน: สมาชิกยืนยัน 2,450 คน ร้านค้าเปิดใช้งาน 48 ร้าน ยอดชำระร้านค้า 842,500 บาท ยอดคืน 12,500 บาท ยอดสุทธิหลังคืน 830,000 บาท ยอดชำระคืนกลุ่ม 96,200 บาท คิว completed 8,420 คิว กลุ่ม active 328 กลุ่ม ธุรกรรมชำระร้านค้าสำเร็จ 12,840 รายการ; ไม่ใช่ข้อมูลจริง
## 9.3 Constraints & Integrity
PRIMARY KEY, FOREIGN KEY, NOT NULL ตามความจำเป็น; CHECK dispute_type, dispute_status และ action_result ตามค่าที่กำหนด; เมื่อข้อพิพาทสิ้นสุดต้องมี resolved_by_user_id, resolution_note และ resolved_at; เหตุผลบังคับในกิจกรรมที่ BR กำหนด
Partial Unique Index (refund_request_id) WHERE dispute_status IN ('open','under_review') ป้องกันข้อพิพาทเปิดพร้อมกันซ้ำ; ล็อก refund_request และข้อมูล Payment/Refund ที่เกี่ยวข้องก่อนตัดสินและตรวจสิทธิ์ เพดานยอด จำนวนสินค้า และผลเดิม. จำกัดการประมวลผล Refund และ Ledger ตามกฎ idempotency ของระบบ 02
Database Transaction + Row-Level Locking: เปลี่ยนสถานะสำคัญพร้อม Audit Log ที่บันทึกผลสำเร็จ; ควบคุมการเปลี่ยน Role/Permission และการระงับบัญชีพร้อมกัน เพื่อป้องกันการเพิ่มสิทธิ์ตนเองหรือสูญเสียผู้ดูแลสิทธิ์คนสุดท้าย; ตรวจสิทธิ์ล่าสุดทุกคำขอ
Audit Log ใช้ Append-Only สำหรับการใช้งานตามปกติ: จำกัดสิทธิ์ INSERT/SELECT ตามหน้าที่ ไม่อนุญาต UPDATE/DELETE ผ่านหน้าจอหรือบริการปกติ; กำหนด allowlist ของ target_entity, action_type และฟิลด์ Snapshot; ตรวจเป้าหมายผ่าน Business Logic; การอ่าน Audit Log และข้อมูลสำคัญต้องอยู่ภายใต้การควบคุมสิทธิ์
ระบบ Audit ไม่แทน queue_status_history, content_moderation_events, wallet_transactions หรือประวัติธุรกิจเดิม. ไม่อ้างว่า Append-Only ป้องกันผู้มีสิทธิ์สูงสุดระดับฐานข้อมูลได้สมบูรณ์; นโยบาย retention และการควบคุมระดับฐานข้อมูลอยู่ใน Physical/Implementation Design สำหรับ OI-11 ให้ audit_logs บันทึก consent/revoke ของสมาชิกตาม endpoint เฉพาะ โดยผู้ดำเนินการเป็นผู้ยืนยันจริง; ไม่ให้สมาชิกอ่านหรือเขียน Audit Log โดยตรง.
## 9.4 Normalization
แยกประวัติ Audit จากข้อมูลปัจจุบัน แยกข้อพิพาทจากคำขอและผลคืนเงินจริงในระบบจำลอง; ใช้ Role/Permission เดิม; คำนวณ Dashboard จาก Entity ต้นทาง ไม่เก็บยอดสรุปซ้ำโดยไม่จำเป็น
JSONB เป็น Snapshot เพื่อการตรวจสอบ ไม่ใช้แทนข้อมูลสัมพันธ์หลัก; Polymorphic Reference เป็นข้อแลกเปลี่ยนในการตรวจสอบ FK; ยังไม่รับรอง 3NF ทั้งโครงงานจนกว่าจะตรวจ Functional Dependencies และความสัมพันธ์ครบ
# 10. Cross-System Impact, Assumptions & Open Items
## 10.1 Approved Extensions
01 User & Access Management: Version 1.2 กำหนด Role/Permission ล่วงหน้า เพิ่ม merchant_staff_permissions ตาม Phase 2 ตรวจสมาชิกจำลองและคำขอร้านค้า; ป้องกันเพิ่มสิทธิ์ตนเองและระงับผู้ดูแลสิทธิ์คนสุดท้าย.
02 E-Wallet & Payment: Version 1.4 ใช้ refund_approvals, refund_attempts และ refund_disputes; คง Payment/Settlement/Reversal/Ledger เดิมและนโยบายระงับ.
03 Siam Today: Version 1.1 ใช้ Content Moderation, revision validation และ notifications ส่วนกลาง; ไม่เพิ่ม Entity เฉพาะระบบ.
04 Queue Management: Version 1.2 แยก daily_queue_status, ใช้ Asia/Bangkok และจัดการคิวเดิมโดยผู้มีสิทธิ์; คง FIFO และ Capacity 1–3.
05 Group Expense Management: Version 1.1 ใช้ expense_disputes เดิมและรองรับ Debt Waiver; 06 Merchant Dashboard: Version 1.1 เพิ่ม refund_approval_items และเชื่อม QR อิสระย้อนหลัง.
## 10.2 Assumptions & Open Items
ข้อออกแบบที่อนุมัติ: Polymorphic Reference และ JSONB ใน Audit Log; แยกสถานะข้อพิพาทออกจากสถานะ Refund; ป้องกัน Admin พิจารณาข้อพิพาทที่เป็นคู่กรณี; จำกัดข้อพิพาทที่เปิดต่อคำขอหนึ่งรายการ
Phase 2 Resolution (OI-01–03,05–06,11–13,16–17,19–21): ใช้ permission รายร้านและ Role ล่วงหน้า; ห้ามระงับผู้ดูแลสิทธิ์คนสุดท้าย; คำตัดสิน Admin เชื่อม refund_approvals และ retry ผ่าน refund_attempts. Debt Waiver ระบบ 05; Admin ที่ได้รับสิทธิ์ยกเลิกคิวเดิมเมื่อไม่มีพนักงานพร้อมเหตุผลและประวัติ. Executive เฉพาะรายงานรวมตามช่วงเวลาที่กำหนด ไม่เปิดตัวกรองรายบุคคล; aggregate ก่อน JOIN. Audit Log เก็บตลอดโครงการต้นแบบ; ไม่เปิดลบ/แก้ผ่านระบบปกติ; ใช้ข้อมูลจำลอง ไม่เก็บข้อมูลลับ; หลักฐานหนึ่งไฟล์ต่อรายการ. Retention Production นอกขอบเขต; Permission Catalog เต็มและ concurrency/rollback mechanism อยู่ใน Final Data Dictionary/Physical Design.
นอกขอบเขต: สร้าง Role หรือ Permission ที่ไม่มีฟังก์ชันรองรับผ่านหน้าจอ, แก้ยอด Wallet หรือผลธุรกรรมโดยตรง, เปิดข้อมูลรายบุคคลแก่ Executive, ระบบบัญชีหรือการชำระเงินจริง
แหล่งข้อมูล: บทที่ 1 หัวข้อ 2.6 บทที่ 2 แนวทางแก้ไข ระบบ 01–06 และการตัดสินใจ Step 1–4 ของระบบ 07

## V5.1 Exception-based Administration (13 ธันวาคม 2569)

FR-07-23–26: หน้าเริ่มต้นแสดงงานผิดปกติและสถานะที่จำเป็น; ค้นย้อนหลังด้วย reference หรือช่วงเวลา/ตัวกรองที่จำกัดผลลัพธ์ พร้อม pagination; เปิดรายละเอียดเมื่อมี permission, scope และเหตุผลที่บันทึกใน Audit. ไม่เปิดยอด Wallet ทั้งหมด ข้อมูลบัตรลับ หรือประวัติส่วนบุคคลเกินจำเป็น; ไม่กำหนดผลธุรกรรมเอง

FR-07-32–34: ร้านดำเนินคิวปกติ; Admin ตรวจกรณีผิดปกติและ FR-04-30 ตามเงื่อนไขเดิม, ตรวจยอดขายเมื่อมีเหตุจำเป็น; Dashboard แยกงานรอพิจารณาออกจากการจัดการระบบ ไม่แสดงรายการทั้งหมดโดยปริยาย. คง FR-07-27–31 และการอนุมัติร้าน/จัดการบัญชีตามสิทธิ์. FR-07-17 พักจากขอบเขต active; FR-07-19–22 ใช้กับโปรโมชันเท่านั้นใน V5.1

BR-07-08/24–26/40/43 และ SR-04/18/19 ใช้ตาม Section 19; สิทธิ์เข้าถึงข้อมูลส่วนบุคคลไม่ได้มาจากบทบาท Admin โดยอัตโนมัติ. ต้นแบบมี Admin จำลองเพียงบทบาทเดียวและแบ่งหน้าฝั่ง client, ค้นหา reference และบันทึกเหตุผลจำลอง; ไม่ใช่ RBAC/audit จริง. การจัดการ Role/Permission, ค้นตามช่วงเวลา และยกเลิกคิวกรณีพิเศษด้วย history เป็นงาน Backend/flow ที่ยังต้องตรวจรับแยก. V5.1.1 คง Admin exception-first, refund/dispute รวมไม่ได้รับสินค้า, moderation และ Audit จริงในแบบระบบ. ไม่เพิ่ม UI; moderation, Role/Permission editor, filter ตามเวลา และ special queue cancellation ยังไม่จำลองครบ.
