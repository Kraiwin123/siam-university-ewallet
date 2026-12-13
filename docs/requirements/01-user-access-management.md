# 01 User & Access Management
Functional Design Specification | Version 1.5
สถานะปัจจุบัน V5.1.1 (14 ธันวาคม 2569): คง UI 34 หน้าจอและ Logical V2; ใช้ Integrated Design Section 19 และข้อชี้แจงท้ายแท็บนี้. ข้อกำหนดแบบระบบไม่เท่ากับฟังก์ชันที่ต้นแบบจำลองครบ; ไม่แก้ SQL/Backend. ประวัติ: Correction Phase 5 อนุมัติ P5-01–05; ใช้ Logical Design V2 และข้อชี้แจง Section 18 สำหรับ UX Handoff แบบมีเงื่อนไข; ปรับ Version ตามข้อกำหนดที่เกี่ยวข้อง; ยังไม่ปิด Findings ต้นฉบับราย ID ครบ ไม่ปรับ SQL/Backend และไม่ทดสอบ Runtime. ประวัติ: Correction Phase 4 (CF-16–21 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; Logical Design V2; รอ Final Verification & UX Handoff (Phase 5); Physical SQL/Runtime/Implementation ยังไม่ปรับหรือทดสอบ. ประวัติ: Correction Phase 1 (CF-01–06 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; อนุมัติให้บันทึก 24 พฤศจิกายน 2569 (ประวัติเดิม); รอ Correction Phase 2–5 และตรวจความสอดคล้องฉบับสุดท้าย.
# 1. System Objective
จัดการบัญชีผู้ใช้ การยืนยันตัวตน บทบาท สิทธิ์ และการลงทะเบียนร้านค้า เพื่อให้ผู้ใช้เข้าถึงระบบตามหน้าที่ และสร้างกระเป๋าเงินส่วนตัวโดยอัตโนมัติเมื่อสมาชิกได้รับการยืนยัน
# 2. Actors
University Member (Student, Lecturer, Staff): สมัครด้วยอีเมลมหาวิทยาลัย ยืนยันตัวตน จัดการบัญชี และใช้บริการสำหรับสมาชิก
Merchant Owner: ยื่นคำขอลงทะเบียนร้านค้าและจัดการพนักงานหลังได้รับอนุมัติ
Merchant Staff: ใช้งานฟังก์ชันของร้านค้าที่ได้รับสิทธิ์
Administrator: ตรวจสอบคำขอร้านค้า จัดการบทบาทและสถานะบัญชี
Executive: ตรวจสอบรายงานภาพรวมตามสิทธิ์ โดยรายละเอียดอยู่ในระบบ 07
Payment Service Provider: เป็นระบบภายนอกของระบบ 02 ไม่ใช่บัญชีผู้ใช้ของระบบนี้
# 3. Approved Design Decisions
D-01-01 | สมาชิกมหาวิทยาลัยสมัครด้วยอีเมลมหาวิทยาลัย
D-01-02 | หนึ่งบัญชีสามารถมีหลายบทบาท
D-01-03 | ร้านค้ายื่นคำขอเองและรอ Administrator อนุมัติ
D-01-04 | หนึ่งร้านค้ารองรับผู้ดูแลและพนักงานหลายบัญชี
D-01-05 | สร้างกระเป๋าเงินส่วนตัวอัตโนมัติเมื่อยืนยันบัญชีสมาชิกสำเร็จ
# 4. Functional Requirements
FR-01-01 | Register: สมัครบัญชีสมาชิกด้วยอีเมลมหาวิทยาลัย หรือบัญชีผู้สมัครร้านค้า/พนักงานด้วยอีเมลทั่วไปตาม Shared Rules SR-02
FR-01-02 | Verify Identity: ยืนยันการเป็นเจ้าของอีเมลแยกจากการตรวจสอบรหัสและข้อมูลสมาชิกมหาวิทยาลัยจำลอง; แก้ไขข้อมูลและส่งตรวจใหม่ได้หากถูกปฏิเสธ; แจ้งผลยืนยันสมาชิกตาม SR-17
FR-01-03 | Login: ตรวจสอบข้อมูลเข้าสู่ระบบ สถานะบัญชี และสิทธิ์ล่าสุด; บัญชีรอยืนยันเข้าถึงเฉพาะกระบวนการยืนยัน/กู้คืนที่เกี่ยวข้อง ส่วนบัญชี suspended เข้าถึงรายการเดิมอย่างจำกัดตาม SR-06
FR-01-04 | Logout: ออกจากระบบและยุติ Session ปัจจุบัน
FR-01-05 | View Profile: แสดงข้อมูลส่วนตัวของเจ้าของบัญชี; manage_own_profile ตามสถานะและขอบเขตตนเอง ไม่ต้องมี System Role ก่อน (P5-01)
FR-01-06 | Edit Profile: แก้ไขชื่อและข้อมูลติดต่อที่ได้รับอนุญาต; ไม่แก้ Role, Verification Status, Wallet Balance หรืออีเมลยืนยันโดยตรง
FR-01-07 | Change Password: เปลี่ยนรหัสผ่านหลังตรวจสอบตัวตนตามกระบวนการ Authentication
FR-01-08 | Reset Password: กู้คืนรหัสผ่านผ่านช่องทางยืนยันตัวตน; ไม่เปลี่ยนสถานะการระงับหรือคืนสิทธิ์ทั่วไป
FR-01-09 | Register Merchant: บัญชี active ยื่นคำขอลงทะเบียนร้านค้าได้โดยไม่ต้องเป็นสมาชิกมหาวิทยาลัย; ตรวจคำขอซ้ำตาม SR-03; ใช้ submit_merchant_application ตาม eligibility แม้บัญชี active ยังไม่มี System Role (P5-01)
FR-01-10 | Review Merchant: Admin ที่ได้รับสิทธิ์และไม่มีส่วนได้เสียตรวจสอบ อนุมัติหรือปฏิเสธคำขอผ่านระบบ 07; อนุมัติและสร้างร้านพร้อม Owner ใน Transaction เดียว; แจ้งผลผู้สมัครร้านตาม SR-17 และ Audit ตาม SR-19
FR-01-11 | Manage Role: เพิ่มหรือยกเลิกบทบาทโดย Admin ที่มีสิทธิ์ภายใน Allowlist และขอบเขตการมอบอำนาจตาม SR-04 คง Role/Permission และ guard ผู้ดูแลสิทธิ์คนสุดท้าย; ไม่เพิ่มหน้าจอแก้ Permission catalog.
FR-01-12 | Manage Account Status: ระงับหรือเปิดใช้งานบัญชีโดยผู้มีสิทธิ์พร้อมเหตุผลและ Audit Log; เปลี่ยน Wallet Status ตามบัญชีใน Transaction เดียวตาม SR-06; แจ้งผลสถานะบัญชีและบันทึก Audit ตาม SR-17/19
FR-01-13 | Manage Merchant Staff: Owner ของร้านเป้าหมายเพิ่มหรือยกเลิกการสังกัดพนักงาน Active ของร้านตาม SR-04; รักษาประวัติและสิทธิ์ร้านอื่น
FR-01-14 | Manage Staff Access: Owner ของร้านเป้าหมายกำหนดสิทธิ์พนักงานจาก Allowlist รายร้าน ไม่มอบสิทธิ์ Owner-only หรือสิทธิ์ Admin; แจ้งการเปลี่ยนสิทธิ์รายร้านและ Audit ตาม SR-17/19
FR-01-15 | Create Wallet: สร้าง Wallet หนึ่งใบยอดเริ่มต้นศูนย์เมื่อบัญชี active และยืนยันสมาชิกสำเร็จ; หากมี Wallet แล้วให้ใช้ใบเดิม โดยระบบ 02 ควบคุมยอดและ Ledger
FR-01-16 | View & Read Notifications: ผู้ใช้ตรวจการแจ้งเตือนของบัญชีตนและบันทึกเวลาอ่านครั้งแรกด้วย view_own_notifications; เปิดรายการเกี่ยวข้องเมื่อผ่าน Permission, Data Scope และสถานะปัจจุบันตาม SR-17 และ SR-06; สิทธิ์พื้นฐานตาม eligibility ไม่ต้องมี System Role ก่อน (P5-01)
# 5. Business Rules
BR-01-01 | ผู้สมัครสมาชิกมหาวิทยาลัยใช้อีเมลมหาวิทยาลัย; ผู้สมัครร้านค้าและพนักงานที่ไม่ใช่สมาชิกใช้อีเมลทั่วไปได้
BR-01-02 | อีเมลบัญชีไม่ซ้ำเมื่อเปรียบเทียบแบบไม่สนตัวพิมพ์และตัดช่องว่างขอบ; ใช้บัญชีเดิมสำหรับหลายบทบาท; ตรวจ nonempty, รูปแบบ และความยาวตาม SR-20
BR-01-03 | ฟังก์ชันสมาชิกสงวนให้บัญชี active ที่ member_verification_status = verified และมี Permission ที่เกี่ยวข้อง; ข้อยกเว้นสำหรับรายการเดิมตาม SR-06; verified ต้องมี member_type/member_identifier/member_verified_at; รหัสสมาชิกเป็นข้อความตาม SR-20
BR-01-04 | หนึ่งบัญชีสามารถได้รับหลายบทบาท
BR-01-05 | ตรวจ Account Status, Role, Permission, Data Scope และ Business Rules ทุกคำขอตาม SR-04 และ SR-06; สิทธิ์เปลี่ยนแปลงมีผลในการตรวจครั้งถัดไป; ใช้ view_own_notifications เฉพาะผู้รับและข้อยกเว้น SR-06; ตรวจสิทธิ์รายการที่อ้างถึงตาม SR-17; สิทธิ์พื้นฐานตาม P5-01/SR-04 ไม่ขึ้นกับ System Role; สิทธิ์อื่นต้องผ่าน Role/Permission ล่าสุดและ scope ตามเดิม
BR-01-06 | ร้านต้องอนุมัติพร้อม Owner ก่อนเปิดให้บริการ; การรับชำระใหม่ต้องผ่านเงื่อนไขบัญชีรับเงินและ QR ของระบบ 02
BR-01-07 | หนึ่งร้านรองรับ Owner และ Staff หลายบัญชี; Owner ที่ปฏิบัติงานได้ต้องมีอย่างน้อยหนึ่งคนเพื่อให้ร้านเปิดบริการ
BR-01-08 | ตรวจบทบาท การสังกัด active และ Permission ของร้านเป้าหมาย; ไม่ใช้สิทธิ์ Owner จากร้านอื่นและไม่มอบสิทธิ์สงวนแก่ Staff
BR-01-09 | บัญชี suspended ห้ามเริ่มธุรกรรมและปฏิบัติงานใหม่ แต่ตรวจข้อมูลตนเองและจัดการรายการเดิมเฉพาะข้อยกเว้น SR-06; Wallet suspension ทางเลือก A ผูกกับบัญชี
BR-01-10 | ระงับบัญชีหรือร้านต้องรักษายอดเงิน หนี้ ประวัติและสิทธิ์ที่ไม่ได้ถูกเพิกถอน; ไม่คืนสิทธิ์ที่ถูกถอนหรือเปิดรายการหมดอายุอัตโนมัติ
BR-01-11 | เก็บ Password Hash ไม่เก็บ Plain Text; การยืนยันอีเมล การกู้คืนรหัสผ่าน และ Session เป็นความรับผิดชอบของ Authentication Service ในขั้น Implementation
BR-01-12 | สร้าง Wallet เมื่อบัญชี active และ member_verification_status = verified โดยกำหนดบทบาทสมาชิกและสร้าง Wallet ให้สำเร็จร่วมกัน; บัญชีร้านอย่างเดียวไม่สร้าง Wallet
BR-01-13 | สมาชิกหนึ่งบัญชีมีกระเป๋าเงินส่วนตัวได้หนึ่งใบ
BR-01-14 | กระเป๋าเงินที่สร้างใหม่มียอดคงเหลือเริ่มต้น 0 บาท
BR-01-15 | การยืนยันบัญชีซ้ำต้องไม่ทำให้เกิดกระเป๋าเงินซ้ำ
## 5.1 Account Eligibility and Merchant Access
Account Eligibility (Correction Phase 1): บัญชีร้านค้าใช้อีเมลทั่วไปได้; ยืนยันอีเมลสำเร็จแล้วเป็น active แต่ยังไม่มีสิทธิ์สมาชิกหาก member_verification_status ไม่ใช่ verified. ผู้สมัครร้านยื่นคำขอได้เมื่อ active; ปฏิบัติงานร้านได้หลังได้รับอนุมัติหรือสังกัดร้านตามสิทธิ์. ใช้บัญชีเดิมหากเป็นสมาชิกด้วย. Admin, Executive และ University Staff ได้บทบาทผ่านผู้มีอำนาจ ไม่เลือกเอง. ดู SR-02–04 และ SR-06.
# 6. Business Processes
## 6.1 University Member Registration
สมัครด้วยอีเมลตามประเภท → ตรวจอีเมลซ้ำ → ยืนยันอีเมล → account_status = active; หากไม่ผ่านให้คง pending_verification. ผู้สมัครสมาชิกส่งข้อมูลสมาชิกจำลอง → ผ่าน: member_verification_status = verified, กำหนดบทบาทสมาชิกและสร้าง Wallet หากยังไม่มีใน Transaction เดียว; ไม่ผ่าน: rejected, ไม่สร้าง Wallet และส่งข้อมูลแก้ไขตรวจใหม่ได้. บัญชี active ที่ยังไม่ verified ใช้ได้เฉพาะฟังก์ชันที่ไม่สงวนให้สมาชิก.
OI-04: ตรวจสอบอีเมล รหัสนักศึกษา/บุคลากรและข้อมูลสมาชิกจำลอง; แยก member_verification_status, member_verified_at, member_identifier ใน users จาก account_status; Role ไม่แทนการยืนยันสมาชิก. ไม่เพิ่มตารางทะเบียนจริง.
## 6.2 Merchant Registration
บัญชี active ยื่นคำขอ → pending → Admin ที่ได้รับสิทธิ์และไม่มีส่วนได้เสียตรวจข้อมูลซ้ำ → approved: สร้าง Merchant, Owner Membership และบทบาทที่จำเป็นร่วมกันใน Transaction เดียว; rejected: บันทึกเหตุผลและยื่นใหม่เป็นแถวใหม่ได้. การรับชำระต้องผ่านเงื่อนไขระบบ 02; ใช้ submit_merchant_application ตาม eligibility แม้ยังไม่มี System Role; ไม่ให้ merchant_owner ก่อนอนุมัติ
OI-06: pending → approved/rejected; ปฏิเสธแล้วสมัครใหม่เป็นแถวใหม่; อนุมัติและสร้างร้านหนึ่งแห่งพร้อมกันใน transaction; ตรวจร้านซ้ำและ UNIQUE merchants.application_id (FK → merchant_applications).
## 6.3 Access Control
ยืนยันตัวตน → ตรวจสถานะบัญชีและข้อยกเว้น SR-06 → ตรวจสิทธิ์พื้นฐานตาม eligibility (P5-01) หรือบทบาทและ Permission ล่าสุดตาม SR-04 → ตรวจ Data Scope (บัญชีตนเอง/ร้านเป้าหมาย/กลุ่มหรือข้อพิพาทที่เกี่ยวข้อง/รายงานรวม) → ตรวจ Business Rules → อนุญาตหรือปฏิเสธ.
Correction Phase 1: คง 6 Role และ 40 Permission ตาม Overview Section 11.2 และ SR-04. ห้ามเพิ่มสิทธิ์ตนเองทางตรง/อ้อม ห้ามสูญเสีย Admin ผู้จัดการสิทธิ์คนสุดท้าย; การเปลี่ยนสิทธิ์มีผลครั้งถัดไป; Executive เห็นเฉพาะรายงานรวมตามบทบาท. บันทึก Audit Log ตามระบบ 07.
# 7. Data Requirements
บัญชีผู้ใช้: ตัวระบุบัญชี อีเมล Password Hash ชื่อ ข้อมูลติดต่อ สถานะบัญชี วันที่สร้างและแก้ไข
สมาชิกมหาวิทยาลัย: ประเภทสมาชิก รหัสนักศึกษาหรือบุคลากร สถานะและเวลายืนยันตัวตน
บทบาทและสิทธิ์: ชื่อบทบาท ชื่อสิทธิ์ ความสัมพันธ์ระหว่างบัญชีกับบทบาท และบทบาทกับสิทธิ์
ร้านค้าและคำขอ: ข้อมูลร้านค้า ผู้ยื่นคำขอ สถานะคำขอ ผู้ตรวจสอบ วันที่พิจารณา และผลการพิจารณา
พนักงานร้านค้า: บัญชีผู้ใช้ ร้านค้าที่สังกัด บทบาทภายในร้านและสถานะการเข้าถึง
กระเป๋าเงิน: เจ้าของกระเป๋าเงิน ยอดเริ่มต้น และสถานะ โดยรายละเอียดธุรกรรมจะกำหนดในระบบ 02
# 8. Candidate Entities & Relationships
ชื่อด้านล่างเป็นชื่อเชิงตรรกะสำหรับเตรียม Logical ERD และ Physical Database Schema ยังไม่ถือเป็นโครงสร้างตารางฉบับสุดท้าย
users: บัญชีและข้อมูลผู้ใช้ รวมข้อมูลส่วนตัวในเบื้องต้น
roles: ประเภทบทบาทระดับระบบ
user_roles: ตารางเชื่อมบัญชีและบทบาท
permissions: สิทธิ์การใช้งาน
role_permissions: ตารางเชื่อมบทบาทและสิทธิ์
merchants: ข้อมูลร้านค้าที่เข้าร่วม
merchant_staff: ตารางเชื่อมผู้ใช้กับร้านค้าและสิทธิ์ภายในร้าน
merchant_staff_permissions: merchant_staff_id (PK, FK → merchant_staff), permission_id (PK, FK → permissions), granted_by_user_id (FK → users), created_at. สิทธิ์ย่อยรายร้าน; merchant_staff (1) → merchant_staff_permissions (0..N); permissions (1) → merchant_staff_permissions (0..N).
merchant_applications: คำขอลงทะเบียนร้านค้าและผลพิจารณา
wallets: กระเป๋าเงินส่วนตัวของสมาชิก รายละเอียดอยู่ในระบบ 02
## 8.1 Preliminary Cardinality
users ↔ roles: M:N ผ่าน user_roles; แต่ละแถวอ้างถึงผู้ใช้หนึ่งรายและบทบาทหนึ่งรายการ
roles ↔ permissions: M:N ผ่าน role_permissions
merchants → merchant_staff: 1:N; users → merchant_staff: 1:N; ผู้ใช้ทำงานหลายร้านได้; UNIQUE (merchant_id,user_id) สำหรับสมาชิก active; บทบาทภายในร้านแยกตาม merchant_staff.
users → wallets: 1:0..1; สมาชิกที่ยืนยันแล้วต้องมีกระเป๋าเงินส่วนตัวหนึ่งใบ ส่วนบัญชีที่ไม่มีสิทธิ์อาจไม่มีกระเป๋าเงิน
users → merchant_applications: 1:N ผู้ยื่น; users (0..1) → merchant_applications (0..N) ผู้พิจารณา; merchant_applications (1) → merchants (0..1) ผ่าน merchants.application_id (FK,UQ,NOT NULL); approved ต้องสร้างร้านหนึ่งแห่ง.
# 9. Database Naming Conventions
มาตรฐานประจำโครงงานสำหรับ PostgreSQL: ใช้ภาษาอังกฤษ ตัวพิมพ์เล็กและ snake_case สำหรับชื่อตาราง คอลัมน์ และ constraint โดยเลือกคำนามพหูพจน์สำหรับตารางหลัก และชื่อที่สื่อความหมายสำหรับตารางเชื่อม ไม่ใช้คำนำหน้า tbl_ และหลีกเลี่ยงคำสงวน SQL
Table: users, roles, merchants, merchant_applications
Column: user_id, email, password_hash, account_status, created_at, updated_at
Primary key: user_id, role_id, merchant_id; foreign key ใช้ชื่อเดียวกับคีย์ที่อ้างถึง หรือระบุหน้าที่ เช่น reviewed_by_user_id
Junction table: user_roles และ role_permissions ใช้คู่คีย์ที่ไม่ซ้ำกัน; จะกำหนดวิธีใช้ Primary Key หรือ Unique Constraint ในขั้น Physical Design
Constraint / Index: pk_users, fk_user_roles_user_id, uq_users_email, ck_wallets_balance, idx_merchant_applications_status เป็นตัวอย่างรูปแบบการตั้งชื่อ ไม่ใช่รายการ constraint ที่อนุมัติแล้ว
ชื่อแผนภาพ: User & Access Management – Conceptual Data Model; User & Access Management – Logical ERD; Siam University E-Wallet – Integrated Logical ERD; Siam University E-Wallet – Physical Database Schema (PostgreSQL)
Conceptual Model แสดงแนวคิดธุรกิจ; Logical ERD แสดง Entity, Attribute, Key และ Cardinality; Physical Schema ระบุชื่อตารางและคอลัมน์จริง ชนิดข้อมูล Constraint และ Index
# 10. Dependencies and Design Notes
ระบบ 02 รับผิดชอบรายละเอียดกระเป๋าเงินและธุรกรรม ระบบ 06 ใช้ข้อมูลร้านค้าและสิทธิ์พนักงาน ระบบ 07 รับผิดชอบรายละเอียดการบริหารบัญชี การอนุมัติ และรายงานภาพรวม
นโยบายระงับและเปิดใช้งาน (Correction Phase 1): ใช้ SR-06 เป็นข้อกำหนดกลาง; Wallet Suspension ทางเลือก A, ระงับ/เปิด Wallet พร้อมบัญชี; จำกัดรายการใหม่และอนุญาตรายการเดิมเฉพาะข้อยกเว้น. ระบุเหตุผลและ Audit Log; คงประวัติ ไม่คืนสิทธิ์ที่ถูกถอนหรือรายการหมดอายุ; ตรวจ Owner ที่ปฏิบัติงานได้ของร้าน. ไม่เพิ่ม Entity.
Phase 2 Resolution (OI-04–06,12): ใช้สมาชิกจำลอง; Owner กำหนดสิทธิ์ย่อยรายร้านจากรายการที่อนุญาต เช่น manage_products, manage_sales, receive_payments, review_refund_requests, manage_queues, manage_promotions, view_merchant_reports; manage_merchant_staff สงวน Owner. Staff ไม่มีสิทธิ์รายงาน/อนุมัติคืนเงินโดยปริยาย; สิทธิ์ร้านไม่เพิ่มสิทธิ์ Admin. ป้องกันระงับผู้ดูแลสิทธิ์คนสุดท้ายภายใต้ transaction. Permission Catalog เต็มและ PK/FK ฉบับสุดท้ายสรุปขั้น Final Data Dictionary.
เอกสารต้นทาง: บทที่ 1 หัวข้อ 1.3 ขอบเขตโครงงาน และบทที่ 2 หัวข้อ 2.1 ผู้มีส่วนเกี่ยวข้อง รวมถึงข้อกำหนดที่ได้รับอนุมัติในวันที่ 24 พฤศจิกายน 2569

## V5.1 Access clarification (13 ธันวาคม 2569)

ใช้ Section 19 ของ Integrated Design: คง FR-01-01/09/10 และ eligibility SR-03/P5-01; ผู้สมัครเปิดร้านค้าไม่มีสิทธิ์ Owner ก่อนอนุมัติและไม่เพิ่ม System Role. ไม่เปิดบัญชีทีมข่าวหรือสิทธิ์เผยแพร่ข่าวใน V5.1; catalog เดิมเก็บเพื่ออ้างอิง legacy. การจัดการบัญชี/บทบาทยังต้องตรวจ permission, scope และสถานะล่าสุดตาม SR-04/06. V5.1.1 คงการตรวจตัวตน, scope, สถานะ, Owner/Staff และ Audit; การมอบ/ถอน Role และ RBAC จริงยังไม่จำลองครบ.
