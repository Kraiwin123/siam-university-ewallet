# V5.1.1 — Requirements Traceability Review (ร่างวิเคราะห์)
ฐาน: UI V5.1.1 / PR #7, main ณ การตรวจ 14 ธันวาคม 2569; Section 19 เป็นข้อกำหนดปัจจุบัน. **เอกสารเสนอเพื่อยืนยัน scope ไม่ใช่ข้อกำหนดใหม่**. จับคู่ FR เดิมครบ 233 ข้อจากไฟล์จริงทั้ง 7 ระบบ; ตรวจ source ของ account/wallet/services/groups/merchant/admin, model และ route registry; ไม่ได้ทดสอบราย FR จริง. Screen ID อาจรวม sheet/route mode. BR 281 ข้อและ SR 21 ข้อตรวจตามกลุ่มความเสี่ยงใน [ข้อเสนอ scope](V5_1_1_Scope_and_Risk_Review.md) ไม่ได้ตรวจรับรายข้อ. คงเลข ID เดิม ไม่เท่ากับจำนวนหน้าจอหรือจำนวน feature ใหม่

สถานะ: D = พบเส้นทาง/องค์ประกอบ UI จำลอง (ไม่รับรองทุก edge case); P = พบส่วนหนึ่งหรือยังมีข้อจำกัด; B = กฎเบื้องหลัง/บริการที่ไม่ต้องมีหน้าจอเฉพาะ (mock อาจแสดงผล แต่ไม่รับรอง runtime); G = ยังไม่พบ action ที่ครบจากการตรวจ source (เสนอพิจารณา); X = พักจาก active scope แล้ว. ข้อเสนอ: K = คงไว้, A = ปรับขอบเขตหรือความชัดเจน/เพิ่มมาตรการเฉพาะจุด, R = พักตาม Section 19 ไม่ลบประวัติ. ไม่มีการอนุมัติลบ security/control ตามสถานะ UI

สรุปสถานะ: P=95, D=74, G=21, B=36, X=7. ข้อเสนอ: K=178, A=48, R=7. ตัวเลขเป็นผลจำแนกครั้งนี้ ไม่ใช่คะแนน coverage หรือผลทดสอบ

## 01-user-access-management (16 FR)
[ข้อกำหนดต้นฉบับ](../requirements/01-user-access-management.md)

| FR | ความสามารถ | หน้าจอ/จุดที่เกี่ยวข้อง | สภาพต้นแบบ | ข้อเสนอ | หมายเหตุ |
|---|---|---|---|---|---|
| FR-01-01 | Register | A02 | P | K | สมัครสมาชิกและผู้สมัครร้าน; ยืนยันอีเมลจริงแยก |
| FR-01-02 | Verify Identity | A03 | P | K | ยืนยันสองขั้นจำลอง; ส่งตรวจซ้ำ |
| FR-01-03 | Login | A01 | P | K | เข้าสู่ระบบและตรวจสถานะจำลอง |
| FR-01-04 | Logout | A04 | D | K | ออกจากระบบ; session จริงเป็น backend |
| FR-01-05 | View Profile | A04 | D | K | ข้อมูลตนเอง |
| FR-01-06 | Edit Profile | A04 | D | K | sheet แก้ไขข้อมูล |
| FR-01-07 | Change Password | A04 | P | K | sheet เปลี่ยนรหัสผ่านจำลอง |
| FR-01-08 | Reset Password | A01 | P | K | sheet กู้คืน; token จริงแยก |
| FR-01-09 | Register Merchant | A06 | D | K | ยื่นคำขอร้าน |
| FR-01-10 | Review Merchant | D03 | P | K | อนุมัติ/ปฏิเสธ; transaction จริงแยก |
| FR-01-11 | Manage Role | D01 | G | A | ใช้บทบาทคงที่; มอบสิทธิ์เฉพาะผู้มีอำนาจ ไม่เปิด editor ทั่วไป |
| FR-01-12 | Manage Account Status | D01 | P | K | ระงับ/เปิดบัญชีพร้อมเหตุผล; wallet และ audit จริง |
| FR-01-13 | Manage Merchant Staff | M01 | P | K | sheet พนักงาน; ขอบเขตร้าน |
| FR-01-14 | Manage Staff Access | M01 | P | A | ใช้ชุดสิทธิ์จำเป็นตามหน้าที่ ไม่เพิ่ม editor ซับซ้อน |
| FR-01-15 | Create Wallet | A03/H01 | B | K | สร้าง Wallet ครั้งเดียว ไม่ต้องเพิ่มหน้า |
| FR-01-16 | View & Read Notifications | A05 | P | K | แจ้งเตือนและอ่าน; ตรวจสิทธิ์เมื่อเปิดลิงก์ |

## 02-ewallet-payment (38 FR)
[ข้อกำหนดต้นฉบับ](../requirements/02-ewallet-payment.md)

| FR | ความสามารถ | หน้าจอ/จุดที่เกี่ยวข้อง | สภาพต้นแบบ | ข้อเสนอ | หมายเหตุ |
|---|---|---|---|---|---|
| FR-02-01 | Create Wallet | A03/H01 | B | K | สร้าง Wallet ร่วม FR-01-15 |
| FR-02-02 | View Wallet Balance | H01 | D | K | ยอดเงิน |
| FR-02-03 | View Wallet Status | H01 | P | K | แสดงสถานะตามสิทธิ์ |
| FR-02-04 | Select Top-Up Method | W02 | D | K | ช่องทางเติม |
| FR-02-05 | Initiate Top-Up | W02/W05 | P | K | เริ่ม pending และ reference; idempotency จริง |
| FR-02-06 | Verify Top-Up | W05 | P | K | ตรวจ reference เดิม |
| FR-02-07 | Credit Wallet | W05/H01 | B | K | เครดิตครั้งเดียวพร้อม Ledger |
| FR-02-08 | Retry Top-Up | W05/W02 | P | K | เริ่มใหม่เมื่อ failed แน่ชัด |
| FR-02-09 | Link Payment Card | H01/A04 | P | K | ผูกบัตรจำลอง |
| FR-02-10 | View Linked Cards | H01/A04 | D | K | รายการบัตร |
| FR-02-11 | Set Default Card | H01/A04 | D | K | ตั้งบัตรเริ่มต้น |
| FR-02-12 | Unlink Payment Card | H01/A04 | D | K | ยกเลิกบัตร |
| FR-02-13 | Generate Static QR | M03 | D | K | Static ผู้จ่ายกรอกยอด |
| FR-02-14 | Generate Dynamic QR | M02/M03 | D | K | Dynamic จากยอดขาย |
| FR-02-15 | Scan QR Code | W03 | P | K | เลือก QR จำลอง; ไม่อ้างกล้องจริง |
| FR-02-16 | Validate QR Code | W03/W04 | B | K | ตรวจ QR/expiry/revision และร้าน |
| FR-02-17 | Confirm Payment | W04 | D | K | ตรวจร้านและยอดก่อนยืนยัน |
| FR-02-18 | Validate Wallet Balance | W04 | B | K | ตรวจยอดภายใต้ lock |
| FR-02-19 | Process Payment | W04/W05 | B | K | หักยอดและ settlement snapshot แบบ atomic |
| FR-02-20 | View Payment Result | W05/M03 | P | K | แยกผลเงินกับการส่งมอบ |
| FR-02-21 | Link Merchant Bank Account | M01 | P | K | บัญชีรับเงินจำลอง; snapshot รายการเดิม |
| FR-02-22 | Process Settlement | W05/M01 | B | K | Settlement ไม่แก้บัญชีปลายทางเดิม |
| FR-02-23 | Verify Settlement Status | W05/M01 | P | K | ตรวจผลเดิม ไม่สร้างใหม่ขณะ pending |
| FR-02-24 | Reverse Failed Payment | W05 | B | K | Reversal ครั้งเดียว ไม่ใช้ Admin แก้ยอด |
| FR-02-25 | View Settlement History | M01 | P | K | ประวัติโอนและ Reversal |
| FR-02-26 | Request Refund | W07/W09 | P | A | เพิ่มเหตุผลไม่ได้รับสินค้า; ปรับ route ข้อพิพาทตามเวลา/ส่งมอบ |
| FR-02-27 | Submit Refund Evidence | W09 | P | K | เหตุผลและหลักฐาน; เก็บจริงอย่างปลอดภัย |
| FR-02-28 | Review Refund Request | M06 | P | K | ร้านพิจารณาเฉพาะร้านตน |
| FR-02-29 | Approve or Reject Refund | M06 | P | K | อนุมัติ/ปฏิเสธพร้อมเหตุผล |
| FR-02-30 | Validate Refund Amount | W09/M06/D05 | B | K | เพดานคืนเงินและจำนวนสินค้าภายใต้ lock |
| FR-02-31 | Process Refund | M06/D05 | B | K | คืนเมื่อเรียกคืนสำเร็จเท่านั้น |
| FR-02-32 | Track Refund Status | W07/M06 | P | K | แยก request/approval/attempt/result |
| FR-02-33 | Handle Refund Dispute | W07/D05 | P | A | เหตุไม่ได้รับสินค้าและหลักฐานส่งมอบ; Admin ไม่มีส่วนได้เสีย |
| FR-02-34 | View Transaction History | W06 | D | K | ประวัติตน |
| FR-02-35 | View Transaction Details | W07 | D | K | รายละเอียดรายการ |
| FR-02-36 | Filter Transactions | W06 | D | K | ประเภท วันที่ สถานะ |
| FR-02-37 | Notify Transaction Status | A05 | B | K | แจ้งผลที่ commit แล้ว |
| FR-02-38 | Monitor Transactions | D01 | P | A | exception-first และ reference พร้อมเหตุผล |

## 03-siam-today (32 FR)
[ข้อกำหนดต้นฉบับ](../requirements/03-siam-today.md)

| FR | ความสามารถ | หน้าจอ/จุดที่เกี่ยวข้อง | สภาพต้นแบบ | ข้อเสนอ | หมายเหตุ |
|---|---|---|---|---|---|
| FR-03-01 | Create News | - | X | R | ข่าวพักตาม Section 19 |
| FR-03-02 | Edit News | - | X | R | ข่าวพักตาม Section 19 |
| FR-03-03 | Publish News | - | X | R | ข่าวพักตาม Section 19 |
| FR-03-04 | Unpublish News | - | X | R | ข่าวพักตาม Section 19 |
| FR-03-05 | View News | - | X | R | ข่าวพักตาม Section 19 |
| FR-03-06 | View News Details | - | X | R | ข่าวพักตาม Section 19 |
| FR-03-07 | Create Promotion | M01 | P | K | sheet โปรโมชัน |
| FR-03-08 | Select Promotion Type | M01 | G | A | เสนอใช้ประเภทคงที่/ข้อความ ไม่ใช้คำนวณส่วนลด |
| FR-03-09 | Define Promotion Terms | M01 | P | A | เพิ่มเงื่อนไขชัดเจนใน sheet เดิม |
| FR-03-10 | Set Promotion Period | M01 | P | A | ช่วงเวลาแก้ได้ ไม่ใช้วันที่ fixture เป็นผลจริง |
| FR-03-11 | Edit Promotion | M01 | P | K | แก้ข้อมูลของร้าน |
| FR-03-12 | Publish Promotion | M01 | P | K | เผยแพร่ภายใต้สถานะร้าน/ข้อจำกัด moderation |
| FR-03-13 | Unpublish Promotion | M01 | D | K | ยกเลิกเผยแพร่ |
| FR-03-14 | View Promotions | T01 | D | K | แสดงโปรโมชัน |
| FR-03-15 | View Promotion Details | T01/T03 | D | K | sheet รายละเอียด |
| FR-03-16 | Manage Promotion Expiration | T01/T03 | B | K | ซ่อนเมื่อหมดอายุ; ใช้เวลาระบบ |
| FR-03-17 | View Promotion History | M01 | G | A | เก็บประวัติเดิมแบบย่อ; ไม่เพิ่มเมนูหลัก |
| FR-03-18 | View Merchants | T01 | D | K | รายชื่อร้าน |
| FR-03-19 | Search Merchants | T01 | D | K | ค้นร้าน |
| FR-03-20 | Filter by Category | T01 | P | K | หมวดหมู่ fixture; ไม่อ้างครบทุกหมวด |
| FR-03-21 | Search Promotions | T01 | D | K | ค้นโปรโมชัน |
| FR-03-22 | Filter Promotions | T01 | P | A | รวมตัวกรองที่จำเป็นในหน้าเดิม |
| FR-03-23 | View Merchant Details | T03 | D | K | รายละเอียดร้าน |
| FR-03-24 | Manage Categories | D01 | G | A | ใช้หมวดที่อนุมัติไว้; การดูแลรายการหมวดเป็นงานจำกัดสิทธิ์ |
| FR-03-25 | Assign Merchant Categories | D01/D03 | P | A | กำหนดหมวดเมื่ออนุมัติร้าน; ไม่เพิ่มหน้าหลัก |
| FR-03-26 | Review Content | D01 | G | A | ตรวจโปรโมชันเมื่อมีเหตุ/ร้องเรียน |
| FR-03-27 | Suspend Content | D01 | G | A | ระงับโปรโมชันพร้อมเหตุผล ไม่ระงับร้านทั้งร้านโดยไม่จำเป็น |
| FR-03-28 | Revise Suspended Content | M01 | G | A | แก้โปรโมชันที่ถูกระงับใน sheet เดิม |
| FR-03-29 | Submit for Review | M01 | G | A | ส่งแก้ไขให้ตรวจ ไม่เผยแพร่เองข้ามการระงับ |
| FR-03-30 | Approve or Reject Revision | D01 | G | A | พิจารณา revision ล่าสุดใน exception sheet |
| FR-03-31 | Notify Moderation Result | A05 | B | K | แจ้งผล moderation |
| FR-03-32 | View Moderation History | D01/M01 | G | A | ประวัติจำกัดตามสิทธิ์ |

## 04-queue-management (30 FR)
[ข้อกำหนดต้นฉบับ](../requirements/04-queue-management.md)

| FR | ความสามารถ | หน้าจอ/จุดที่เกี่ยวข้อง | สภาพต้นแบบ | ข้อเสนอ | หมายเหตุ |
|---|---|---|---|---|---|
| FR-04-01 | Configure Service Capacity | M04 | P | K | ตั้ง capacity วันถัดไป |
| FR-04-02 | Open Queue | M04 | D | K | เปิดรับ |
| FR-04-03 | Close Queue | M04 | D | K | ปิดรับ; คิวเดิมไม่หาย |
| FR-04-04 | Initialize Daily Queue | M04 | B | K | ชุดรายวันและ counter |
| FR-04-05 | View Available Queues | T03/Q01 | D | K | ร้านที่เปิดคิว |
| FR-04-06 | Request Queue | Q02 | D | K | รับคิว ไม่ใช่ order |
| FR-04-07 | Validate Queue Eligibility | Q02 | B | K | ตรวจ eligibility หนึ่งคิวต่อร้าน |
| FR-04-08 | Generate Queue Number | Q02 | B | K | ออกหมายเลขไม่ซ้ำ |
| FR-04-09 | Cancel Queue | Q03 | D | K | ยกเลิก waiting/called |
| FR-04-10 | View My Queues | Q01 | D | K | คิวของฉัน |
| FR-04-11 | View Queue Status | Q03 | D | K | สถานะ |
| FR-04-12 | View Queue Position | Q03 | D | K | ตำแหน่งคิว |
| FR-04-13 | View Current Service | Q03/M04 | P | K | current service; ข้อมูลส่วนบุคคลจำกัด |
| FR-04-14 | View Waiting List | M04 | D | K | รายการรอ |
| FR-04-15 | Validate Service Capacity | M04 | B | K | capacity ภายใต้ lock |
| FR-04-16 | Call Next Queue | M04 | D | K | FIFO |
| FR-04-17 | Start Service | M04 | P | A | ยืนยันว่ามาถึงก่อนเริ่มบริการ |
| FR-04-18 | Complete Service | M04 | P | A | สำเร็จเมื่อบริการจริง; แยกผลส่งมอบจากผลเงิน |
| FR-04-19 | Mark No Show | M04 | P | A | เพิ่มเวลารอหลังเรียก/ยืนยัน No Show โดยร้าน |
| FR-04-20 | Cancel Queue by Merchant | M04 | D | K | ยกเลิกพร้อมเหตุผล; serving กรณีพิเศษ |
| FR-04-21 | Manage Remaining Queues | M04 | P | K | จัดการคิวเก่าก่อนเปิดวันใหม่ |
| FR-04-22 | Notify Upcoming Queue | A05/Q03 | G | A | แจ้งใกล้ถึงคิวตามเกณฑ์และ event key |
| FR-04-23 | Notify Called Queue | A05/Q03 | D | K | แจ้งเมื่อเรียก |
| FR-04-24 | Notify Queue Cancellation | A05/Q03 | D | K | แจ้งยกเลิก |
| FR-04-25 | View Queue History | Q01/M04 | D | K | ประวัติคิว |
| FR-04-26 | View Queue Status History | Q03/M04 | P | A | แสดงเวลา/เหตุผลและ history ที่จำเป็น |
| FR-04-27 | Monitor Queue Operations | D01 | P | A | exception-only |
| FR-04-28 | Specify Service Request | Q02 | D | A | ข้อความไม่ใช่ order ไม่รับประกันเตรียมอาหาร |
| FR-04-29 | Edit Service Request | Q03 | D | K | แก้ได้เฉพาะ waiting |
| FR-04-30 | Resolve Suspended Merchant Queues | D01 | P | A | อ่านรายการแล้ว; เสนอ action ยกเลิกพร้อมเหตุผล/ประวัติเมื่อเข้าเงื่อนไข |

## 05-group-expense-management (43 FR)
[ข้อกำหนดต้นฉบับ](../requirements/05-group-expense-management.md)

| FR | ความสามารถ | หน้าจอ/จุดที่เกี่ยวข้อง | สภาพต้นแบบ | ข้อเสนอ | หมายเหตุ |
|---|---|---|---|---|---|
| FR-05-01 | Create Group | G01 | D | K | สร้างกลุ่ม |
| FR-05-02 | Edit Group | G02 | P | K | แก้รายละเอียด |
| FR-05-03 | Invite Member | G02 | D | K | เชิญสมาชิก |
| FR-05-04 | Respond to Invitation | G01 | D | K | ตอบคำเชิญ |
| FR-05-05 | View Group Members | G02 | D | K | ดูสมาชิก |
| FR-05-06 | Leave Group | G02 | P | K | ออกจากกลุ่มเมื่อไม่ติดภาระ |
| FR-05-07 | Validate Outstanding Balance | G02 | B | K | ตรวจหนี้และ pending |
| FR-05-08 | Close Group | G02 | P | K | ปิดกลุ่มเมื่อเข้าเงื่อนไข |
| FR-05-09 | Create Expense | G03 | D | K | สร้างรายจ่าย |
| FR-05-10 | Add Expense Items | G03 | D | K | เพิ่มรายการ |
| FR-05-11 | Specify Purchase Source | G03 | D | K | แหล่งซื้อ |
| FR-05-12 | Attach Purchase Evidence | G03 | P | K | หลักฐานหนึ่งไฟล์; ตอนนี้ชื่อไฟล์จำลอง |
| FR-05-13 | Edit Expense | G03/G05 | P | K | แก้ก่อนล็อกและ revision |
| FR-05-14 | Cancel Expense | G05 | P | K | ยกเลิกตามเงื่อนไข |
| FR-05-15 | Confirm Expense | G04 | D | K | ยืนยันรายจ่าย |
| FR-05-16 | View Expense Details | G05 | D | K | รายละเอียด |
| FR-05-17 | Select Split Method | G04 | D | K | เลือกวิธีแบ่ง |
| FR-05-18 | Select Participants | G04 | D | K | เลือกผู้ร่วม |
| FR-05-19 | Calculate Equal Split | G04 | B | K | หารเท่ากันและเศษสตางค์ |
| FR-05-20 | Assign Item Participants | G04 | D | K | ระบุผู้ร่วมแต่ละรายการ |
| FR-05-21 | Calculate Item-Based Split | G04 | B | K | คำนวณตามรายการ |
| FR-05-22 | Validate Allocation | G04 | B | K | ผลรวมส่วนแบ่งเท่ายอด |
| FR-05-23 | Calculate Repayment Amount | G05/G06 | B | K | คำนวณยอดจาก share/revision ล่าสุด |
| FR-05-24 | View Outstanding Debts | G01/G02/G05 | D | K | หนี้ค้าง |
| FR-05-25 | Select Payment Card | G06 | D | K | เลือกบัตร |
| FR-05-26 | Confirm Repayment | G06 | D | K | ยืนยัน |
| FR-05-27 | Process Card Payment | G06/W05 | B | K | ตัดบัตรจำลอง; ป้องกันซ้ำ |
| FR-05-28 | Credit Payer's Wallet | W05/G05 | B | K | เครดิตผู้สำรองจ่ายครั้งเดียว |
| FR-05-29 | Update Repayment Status | G05/W05 | P | K | สถานะและ pending |
| FR-05-30 | Retry Failed Repayment | G06/W05 | P | K | retry หลัง failed แน่ชัด |
| FR-05-31 | View Repayment History | G05/W06 | P | K | ประวัติชำระคืน |
| FR-05-32 | Report Expense Issue | G05 | D | K | แจ้งข้อพิพาท |
| FR-05-33 | Suspend Outstanding Collection | G05/G06 | B | K | ระงับเริ่มชำระใหม่; ตรวจผล pending เดิม |
| FR-05-34 | Resolve Expense Issue | G05/D05 | P | A | มี consent/approve; เพิ่มถอน consent และปฏิเสธตาม SR-15 |
| FR-05-35 | Resume Repayment | G05/D05 | P | K | เปิดให้ชำระเมื่อข้อพิพาทยุติจริง |
| FR-05-36 | View Group Expense Summary | G02 | D | K | สรุปรายจ่ายกลุ่ม |
| FR-05-37 | View Personal Expense Summary | G01 | P | K | สรุปส่วนบุคคล |
| FR-05-38 | View Receivables | G01/G05 | P | K | ยอดรับคืน |
| FR-05-39 | Notify New Expense | A05 | B | K | แจ้งรายจ่ายใหม่ |
| FR-05-40 | Notify Outstanding Debt | A05 | B | K | แจ้งหนี้ค้างตามกฎ |
| FR-05-41 | Notify Repayment Result | A05 | B | K | แจ้งผลชำระคืน |
| FR-05-42 | Monitor Group Transactions | D05 | P | A | เฉพาะข้อมูลข้อพิพาทที่จำเป็น |
| FR-05-43 | Transfer Group Ownership | G02 | P | K | โอนเจ้าของด้วยการยินยอมและตรวจหนี้ |

## 06-merchant-dashboard (34 FR)
[ข้อกำหนดต้นฉบับ](../requirements/06-merchant-dashboard.md)

| FR | ความสามารถ | หน้าจอ/จุดที่เกี่ยวข้อง | สภาพต้นแบบ | ข้อเสนอ | หมายเหตุ |
|---|---|---|---|---|---|
| FR-06-01 | Create Product | M01 | D | K | เพิ่มสินค้า |
| FR-06-02 | Edit Product | M01 | D | K | แก้สินค้า |
| FR-06-03 | Set Product Price | M01 | D | K | ราคา |
| FR-06-04 | Manage Product Availability | M01 | D | K | พร้อมขาย |
| FR-06-05 | View Product List | M01 | D | K | รายการ |
| FR-06-06 | Search Products | M02 | D | K | ค้นสินค้า |
| FR-06-07 | Create Sale | M02 | D | K | สร้าง draft |
| FR-06-08 | Select Products | M02 | D | K | เลือกสินค้า |
| FR-06-09 | Manage Sale Quantity | M02 | D | K | จำนวน |
| FR-06-10 | Calculate Subtotal | M02 | B | K | คำนวณ subtotal เป็นสตางค์ |
| FR-06-11 | Apply Manual Discount | M02 | D | K | ส่วนลดด้วยมือ |
| FR-06-12 | Calculate Total Amount | M02 | B | K | ตรวจยอดสุทธิ |
| FR-06-13 | Generate Dynamic QR | M02/M03 | P | K | QR จาก revision ล่าสุด |
| FR-06-14 | View Payment Status | M03/M01 | P | K | สถานะการเงินแยกส่งมอบ |
| FR-06-15 | Complete Sale | M01/M03 | B | K | completed ด้านการเงิน ไม่ใช่หลักฐานรับอาหาร |
| FR-06-16 | Cancel Pending Sale | M02/M03 | P | K | ยกเลิกเมื่อผลเดิมสิ้นสุด |
| FR-06-17 | Match Unlinked QR Payment | M03 | P | K | จับคู่ย้อนหลัง ไม่เพิ่มยอดซ้ำ |
| FR-06-18 | Validate Sale Amount | M02/M03 | B | K | ตรวจยอดและ snapshot |
| FR-06-19 | View Sale Details | M01/M03 | P | K | รายละเอียดการขาย |
| FR-06-20 | View Payment History | M01 | D | K | ประวัติรับชำระ |
| FR-06-21 | View Settlement Status | M01 | P | K | สถานะโอน |
| FR-06-22 | View Refund History | M01/M06 | P | K | ประวัติคืน |
| FR-06-23 | Specify Returned Items | M06/W09 | P | K | คืนสินค้า; ตัวอย่างหนึ่งแถว ไม่ครอบคลุมหลายแถว |
| FR-06-24 | Specify Amount-Only Refund | M06/W09 | P | K | คืนเฉพาะเงิน |
| FR-06-25 | Validate Refund Details | M06/D05 | B | K | เพดานเงิน/จำนวนและ reserve |
| FR-06-26 | View Sales Summary | M01 | D | K | ยอดขายรวม |
| FR-06-27 | View Net Sales | M01 | D | K | ยอดสุทธิ |
| FR-06-28 | View Settlement Summary | M01 | P | K | ยอดโอน |
| FR-06-29 | View Best-Selling Products | M01 | P | K | สินค้าขายดี |
| FR-06-30 | View Sales Trends | M01 | P | K | แนวโน้ม |
| FR-06-31 | Filter Report Period | M01 | P | K | ช่วงรายงาน |
| FR-06-32 | View Unmatched Payments | M01/M03 | P | K | รายการยังไม่จับคู่ |
| FR-06-33 | View Queue Summary | M01/M04 | D | K | สถิติคิว |
| FR-06-34 | Calculate Average Service Time | M01 | B | K | เวลาเฉลี่ยเฉพาะ completed มีเวลาครบ |

## 07-administration (40 FR)
[ข้อกำหนดต้นฉบับ](../requirements/07-administration.md)

| FR | ความสามารถ | หน้าจอ/จุดที่เกี่ยวข้อง | สภาพต้นแบบ | ข้อเสนอ | หมายเหตุ |
|---|---|---|---|---|---|
| FR-07-01 | View User List | D01 | P | A | ค้นก่อนแสดง ไม่โหลดรายชื่อทั้งหมด |
| FR-07-02 | Search & Filter Users | D01 | P | A | ค้นและกรองขั้นต่ำ |
| FR-07-03 | View User Details | D01 | P | K | รายละเอียดเท่าที่จำเป็น |
| FR-07-04 | Suspend User | D01 | P | K | ระงับพร้อมเหตุผลและประวัติ |
| FR-07-05 | Reactivate User | D01 | P | K | เปิดใหม่ไม่คืนสิทธิ์อัตโนมัติ |
| FR-07-06 | View User Roles | D01 | P | K | แสดงบทบาทตามสิทธิ์ |
| FR-07-07 | Assign Role | D01 | G | A | มอบบทบาทชุดคงที่ผ่านผู้มีอำนาจ |
| FR-07-08 | Revoke Role | D01 | G | A | ถอนบทบาทอย่างปลอดภัย |
| FR-07-09 | Manage Role Permissions | D01 | G | A | เสนอพักหน้าจอ editor ราย permission; คง allowlist |
| FR-07-10 | View Merchant Applications | D03 | D | K | รายการคำขอ |
| FR-07-11 | Review Merchant Application | D03 | D | K | รายละเอียด |
| FR-07-12 | Approve Merchant | D03 | P | K | อนุมัติพร้อม Owner ใน transaction |
| FR-07-13 | Reject Merchant Application | D03 | D | K | ปฏิเสธพร้อมเหตุผล |
| FR-07-14 | View Merchant Details | D01 | P | K | รายละเอียดร้าน |
| FR-07-15 | Suspend Merchant | D01 | P | K | ระงับร้าน |
| FR-07-16 | Reactivate Merchant | D01 | P | K | เปิดใหม่ตาม eligibility |
| FR-07-17 | Manage News | - | X | R | ข่าวพักตาม Section 19 |
| FR-07-18 | Manage Merchant Categories | D01 | G | A | หมวดคงที่/ดูแลแบบจำกัด |
| FR-07-19 | Review Content | D01 | G | A | moderation โปรโมชันเมื่อมีเหตุ |
| FR-07-20 | Suspend Content | D01 | G | A | ระงับโปรโมชันพร้อมเหตุผล |
| FR-07-21 | Review Revised Content | D01 | G | A | พิจารณาฉบับแก้ไข |
| FR-07-22 | View Moderation History | D01 | G | A | ประวัติ moderation |
| FR-07-23 | Monitor Transactions | D01 | P | A | exception-first |
| FR-07-24 | Search & Filter Transactions | D01 | P | A | reference + เหตุผลมีแล้ว; ช่วงเวลา/ประเภท/สถานะจำกัดผล |
| FR-07-25 | View Transaction Details | D01 | P | A | แสดงข้อมูลขั้นต่ำและหลักฐานเมื่อมีสิทธิ์ |
| FR-07-26 | Investigate Pending Transactions | D01 | P | A | ตรวจผลเดิมผ่านระบบ ไม่กำหนดผลเอง |
| FR-07-27 | Receive Refund Dispute | D05 | P | A | รับเหตุไม่ได้รับสินค้าด้วย request เดิม |
| FR-07-28 | Review Refund Dispute | D05 | P | A | พิจารณาหลักฐานทั้งสองฝ่าย/ส่งมอบ |
| FR-07-29 | Resolve Refund Dispute | D05 | P | K | ข้อยุติผ่าน refund เดิม ไม่แก้ Wallet ตรง |
| FR-07-30 | Monitor Group Expense Disputes | D05 | P | K | เฉพาะข้อพิพาทกลุ่ม |
| FR-07-31 | Resolve Group Expense Dispute | D05 | P | A | consent/revoke และผลตัดสินตาม SR-15 |
| FR-07-32 | Monitor Queue Operations | D01 | P | A | คิวกรณีพิเศษเท่านั้น |
| FR-07-33 | Monitor Merchant Sales | D01 | G | A | ยอดขายเมื่อมีเหตุจำเป็น ไม่เฝ้าทุกร้าน |
| FR-07-34 | View Administration Dashboard | D01 | D | K | dashboard งานค้าง/ผิดปกติ |
| FR-07-35 | View Executive Dashboard | E01 | P | K | aggregate/เกณฑ์ขั้นต่ำ |
| FR-07-36 | Filter Report Period | E01 | D | K | ช่วงรายงาน |
| FR-07-37 | Record Administrative Action | D01/D03/D05 | B | K | audit append-only จริง |
| FR-07-38 | Record Sensitive Data Access | D01 | B | K | sensitive access audit จริง |
| FR-07-39 | View Audit Logs | D01 | P | K | ประวัติจำลองและ pagination |
| FR-07-40 | Search & Filter Audit Logs | D01 | G | A | กรอง audit เฉพาะเมื่อจำเป็น |
