# 02 E-Wallet & Payment
Functional & Logical Database Design | Version 1.11
สถานะปัจจุบัน V5.1.1 (14 ธันวาคม 2569): คง UI 34 หน้าจอและ Logical V2; ใช้ Integrated Design Section 19 และข้อชี้แจงท้ายแท็บนี้. ข้อกำหนดแบบระบบไม่เท่ากับฟังก์ชันที่ต้นแบบจำลองครบ; ไม่แก้ SQL/Backend. ประวัติ: Correction Phase 5 อนุมัติ P5-01–05; ใช้ Logical Design V2 และข้อชี้แจง Section 18 สำหรับ UX Handoff แบบมีเงื่อนไข; ปรับ Version ตามข้อกำหนดที่เกี่ยวข้อง; ยังไม่ปิด Findings ต้นฉบับราย ID ครบ ไม่ปรับ SQL/Backend และไม่ทดสอบ Runtime. ประวัติ: Correction Phase 4 (CF-16–21 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; Logical Design V2; รอ Final Verification & UX Handoff (Phase 5); Physical SQL/Runtime/Implementation ยังไม่ปรับหรือทดสอบ. ประวัติ: Correction Phase 2 (CF-07–09 และ CF-20 ส่วนการเงินที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; Correction Phase 1 (CF-01–06 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; อนุมัติให้บันทึก; ข้ามแบบทดสอบ Step 5 ตามคำขอของผู้จัดทำ; Logical ERD ยังเป็นฉบับแยกระบบก่อนรวมทั้งโครงการ (ประวัติเดิม); รอ Correction Phase 3–5 และตรวจความสอดคล้องฉบับสุดท้าย.
# 1. System Objective
ระบบต้นแบบสำหรับสมาชิกมหาวิทยาลัยสยาม เพื่อจัดการกระเป๋าเงิน เติมเงิน ผูกบัตร ชำระเงินผ่าน QR ของร้านค้าที่เข้าร่วม ตรวจสอบประวัติ โอนเงินให้ร้านค้าและคืนเงินแบบจำลอง โดยควบคุมความถูกต้องของยอดเงิน ไม่รับฝากเงินจริงหรือถอนเงินจริง
# 2. Actors
University Member: เติมเงิน จัดการบัตร ชำระเงิน ดูประวัติและยื่นขอคืนเงิน
Merchant Owner / Merchant Staff: สร้าง QR รับชำระเงิน ตรวจสอบรายการและคืนเงินตามสิทธิ์
Administrator: ตรวจสอบธุรกรรมและช่วยจัดการกรณีพิพาท
Payment Service Simulator: จำลองการเติมเงิน การโอนเงินและการเรียกคืนเงินจากร้านค้า
# 3. Approved Design Decisions
D-02-01 | เติมเงินผ่านบัตร QR Payment และการโอนเงินจำลอง
D-02-02 | จ่ายร้านค้าผ่าน Wallet เท่านั้น
D-02-03 | ผูกบัตรหลายใบและเลือกบัตรเริ่มต้นได้
D-02-04 | รองรับ Static และ Dynamic QR
D-02-05 | จำลองโอนเข้าบัญชีธนาคารร้านค้าโดยตรง ไม่มีกระเป๋าเงินธุรกิจ
D-02-06 | คืนเงินเต็มจำนวนและบางส่วน
D-02-07 | Automatic Reversal เมื่อยืนยัน Settlement ล้มเหลว
D-02-08 | คืนเข้า Wallet เดิมเท่านั้น
D-02-09 | ร้านค้าอนุมัติ Refund ปกติ; Admin ที่ได้รับสิทธิ์ตัดสินข้อพิพาทและอนุมัติคืนเงินกรณีพิเศษผ่านกระบวนการเดิมตามระบบ 07 (Version 1.3)
D-02-10 | ยื่นคำขอคืนเงินปกติภายใน 10 นาทีตาม BR-02-47 ถึง BR-02-50
# 4. Functional Requirements
## 4.1 Wallet Management
FR-02-01 | Create Wallet: สร้าง Wallet อัตโนมัติเมื่อยืนยันบัญชีสมาชิก (เชื่อม FR-01-15)
FR-02-02 | View Wallet Balance: ตรวจสอบยอดคงเหลือ
FR-02-03 | View Wallet Status: ตรวจสอบสถานะ
## 4.2 Top-Up Management
FR-02-04 | Select Top-Up Method: เลือกช่องทางเติมเงิน
FR-02-05 | Initiate Top-Up: ระบุยอดและเริ่มรายการ; ตรวจจำนวนเงินตาม SR-10 และสิทธิ์ตาม SR-04/06; บันทึกคำสั่ง pending และ idempotency_key ก่อนเรียก Simulator
FR-02-06 | Verify Top-Up: ตรวจสอบผลจาก Payment Service Simulator; ตรวจผลคำสั่งเดิมด้วย reference เดิม; ไม่ทราบผลให้คง pending
FR-02-07 | Credit Wallet: เพิ่มยอดเมื่อยืนยันสำเร็จ; บันทึก succeeded, Ledger เครดิต และ Wallet ร่วม Transaction เพียงครั้งเดียว
FR-02-08 | Retry Top-Up: เริ่มรายการใหม่เมื่อรายการเดิมล้มเหลวแน่ชัด; ใช้คำสั่งใหม่เมื่อยืนยัน failed เท่านั้น ไม่ retry เมื่อ pending
## 4.3 Payment Method Management
FR-02-09 | Link Payment Card: ผูกบัตรเครดิตหรือเดบิตจำลอง
FR-02-10 | View Linked Cards: แสดงรายการบัตร
FR-02-11 | Set Default Card: กำหนดบัตรเริ่มต้น
FR-02-12 | Unlink Payment Card: ยกเลิกผูกบัตร
## 4.4 QR Payment
FR-02-13 | Generate Static QR: สร้าง QR ไม่ระบุยอด
FR-02-14 | Generate Dynamic QR: สร้าง QR สำหรับรายการและยอดที่กำหนด
FR-02-15 | Scan QR Code: สแกน QR ร้านค้า
FR-02-16 | Validate QR Code: ตรวจสอบ QR และสถานะร้านค้า; ตรวจ QR type/status/expiry, ร้าน, ยอด, Sale/Revision และผลรายการก่อนหน้า ตาม SR-07
FR-02-17 | Confirm Payment: แสดงร้านค้าและยอดก่อนยืนยัน; ยืนยันยอดและร้านที่ตรวจล่าสุด; หาก Sale Revision เปลี่ยนให้ยืนยันใหม่
FR-02-18 | Validate Wallet Balance: ตรวจสอบยอดก่อนชำระ; ตรวจยอดและสถานะภายใต้ Lock ก่อนหัก
FR-02-19 | Process Payment: หักยอดและบันทึกการชำระ; บันทึก payment paid, Ledger เดบิต, Settlement pending ที่ระบุบัญชี active ล่าสุด ณ Transaction หักยอดตาม P5-02 และ Dynamic QR consumed ร่วม Transaction
FR-02-20 | View Payment Result: แสดงผลแก่ผู้ซื้อและร้านค้า; แยก pending, failed, paid รอโอน, paid รอ Reversal, completed และ reversed ตาม SR-07
## 4.5 Merchant Settlement
FR-02-21 | Link Merchant Bank Account: ผูกบัญชีธนาคารจำลองร้านค้า
FR-02-22 | Process Settlement: จำลองโอนเงินเข้าบัญชีร้านค้า; ใช้ bank_account_id ที่บันทึกไว้เมื่อหักยอดและสร้าง Settlement ตาม P5-02; ไม่เปลี่ยนปลายทางตามบัญชีใหม่
FR-02-23 | Verify Settlement Status: ตรวจสอบสถานะโอน; ตรวจผลเดิมด้วย reference เดิม; Settlement pending ไม่ใช่ failed
FR-02-24 | Reverse Failed Payment: คืนยอดเข้า Wallet เมื่อยืนยัน Settlement ล้มเหลว; คืน Wallet เดิมครั้งเดียว; payment_status = reversed เมื่อคืนยอดสำเร็จจริง
FR-02-25 | View Settlement History: ตรวจสอบประวัติโอนเงิน; แสดงผลโอนและผล Reversal แยกจาก Payment
## 4.6 Refund Management
FR-02-26 | Request Refund: ผู้ซื้อยื่นคำขออ้างอิงรายการเดิม; เฉพาะ Payment completed ของตน; แยกคำขอปกติภายใน 10 นาทีและกรณีพิเศษตาม SR-08 เหตุไม่ได้รับสินค้า ได้รับไม่ครบ หรือสินค้าไม่ตรง ใช้คำขอเดิม; ผลยังไม่ทราบตรวจ reference เดิมก่อน.
FR-02-27 | Submit Refund Evidence: ระบุเหตุผลและหลักฐานตามความจำเป็น; เหตุผลและหลักฐานหนึ่งไฟล์ตามความจำเป็น OI-16; เก็บคำขอต้นฉบับ ใช้หลักฐานการรับ/ไม่รับสินค้าประกอบเมื่อมี; ไม่บังคับมีคิวหรือภาพเป็นเงื่อนไขอัตโนมัติ.
FR-02-28 | Review Refund Request: ร้านค้าตรวจสอบคำขอและสินค้า; เฉพาะคำขอปกติของร้านเป้าหมายและ review_refund_requests; ตรวจเพดาน SR-09
FR-02-29 | Approve or Reject Refund: ร้านค้าอนุมัติหรือปฏิเสธ; อนุมัติเต็ม/บางส่วนหรือปฏิเสธพร้อมเหตุผล; เก็บ Approval และ Refund แยกจากคำขอ
FR-02-30 | Validate Refund Amount: ตรวจสอบยอดที่คืนได้; ตรวจยอด/จำนวนสินค้าที่คืนสำเร็จรวมยอดสำรอง และยอดที่ร้องขอ ภายใต้ Payment Lock ตาม SR-09
FR-02-31 | Process Refund: จำลองเรียกคืนเงินจากร้านค้าและคืนเข้า Wallet; ใช้ Settlement เดิมและ Approval เดิม; ตรวจผล Attempt, Retry หลัง failed แน่ชัด หรือ Termination ตามสิทธิ์ SR-08
FR-02-32 | Track Refund Status: ติดตามคำขอและคืนเงิน; แสดง Request, Dispute, Approval, Refund และ Attempt แยกตามความหมายจริง; ไม่แสดงว่าได้เงินคืนก่อน succeeded
FR-02-33 | Handle Refund Dispute: Admin ที่ได้รับสิทธิ์ตรวจสอบและตัดสินข้อพิพาท รวมถึงอนุมัติหรือปฏิเสธคืนเงินผ่านกระบวนการ Refund เดิม; ใช้ resolve_refund_disputes และ SR-05; ข้อยุติ Admin เป็นผลสุดท้าย ไม่ทับผลเดิมหรือออก Approval ซ้ำ พิจารณาข้อมูลและคำชี้แจงทั้งสองฝ่ายตามที่มี; completed ด้านการเงินไม่ใช่หลักฐานส่งมอบ.
## 4.7 Transaction History & Monitoring
FR-02-34 | View Transaction History: ตรวจสอบประวัติธุรกรรม
FR-02-35 | View Transaction Details: แสดงรายละเอียด
FR-02-36 | Filter Transactions: กรองประเภท วันที่ สถานะ
FR-02-37 | Notify Transaction Status: แจ้งผลธุรกรรม; ใช้ Event Catalog SR-17; แจ้งผลที่ commit แล้ว ไม่แจ้งสำเร็จก่อนผลจริง
FR-02-38 | Monitor Transactions: Admin ตรวจเฉพาะกรณีผิดปกติหรือมีเหตุจำเป็นและสิทธิ์ตาม Section 19; ใช้ข้อมูลขั้นต่ำและ Audit ไม่เฝ้าดูธุรกรรมทั้งหมด.
# 5. Business Rules
## 5.1 Wallet & Top-Up
BR-02-01 | สมาชิกที่ยืนยันแล้วต้องมีกระเป๋าเงินส่วนตัวหนึ่งใบ
BR-02-02 | ยอดเริ่มต้น 0 บาท
BR-02-03 | ยอดคงเหลือไม่ติดลบ; ยอดต้องเป็นค่าตัวเลขจำกัดตาม SR-10
BR-02-04 | จำนวนเงินธุรกรรมมากกว่า 0 บาท; จำนวนเงินธุรกรรมรวมต้อง finite และอยู่ในขอบเขต NUMERIC(14,2); ส่วนประกอบที่อนุญาตศูนย์ตาม SR-09/10
BR-02-05 | ใช้สกุลเงินบาท THB; คำนวณด้วย Decimal ที่แม่นยำหรือหน่วยสตางค์
BR-02-06 | เพิ่มยอดเฉพาะเมื่อยืนยันเติมเงินสำเร็จ
BR-02-07 | เติมเงินล้มเหลวไม่เปลี่ยนยอด
BR-02-08 | ผลยืนยันเดิมซ้ำต้องไม่เพิ่มยอดซ้ำ
## 5.2 Payment Method
BR-02-09 | สมาชิกผูกบัตรได้หลายใบ; ห้ามบัตร active ซ้ำต่อ (user_id,bank_id,card_token) ตาม SR-20; ผูกใหม่รักษาประวัติ card_id เดิม; อนุญาต active หลายใบตาม P5-05
BR-02-10 | บัตร active ที่ is_default=true ไม่เกินหนึ่งใบต่อผู้ใช้ในเวลาเดียวกัน; มี active cards หลายใบได้ตาม P5-05
BR-02-11 | จัดการเฉพาะบัตรของตน
BR-02-12 | เก็บข้อมูลอ้างอิงบัตรจำลอง ไม่เก็บหมายเลขบัตรเต็มหรือ CVV; card_token จำลองเป็นข้อมูลลับในขอบเขตธนาคารจำลอง; last_four_digits ไม่ใช่ identifier
BR-02-13 | ยกเลิกผูกบัตรไม่ทำให้ประวัติเดิมสูญหาย
## 5.3 QR Payment
BR-02-14 | ร้านค้าต้องอนุมัติแล้วและเปิดใช้งาน
BR-02-15 | Static QR ใช้ซ้ำได้ ผู้ซื้อระบุยอด
BR-02-16 | Dynamic QR ร้านค้ากำหนดยอด ผู้ซื้อแก้ไม่ได้
BR-02-17 | Dynamic QR ชำระสำเร็จได้เพียงครั้งเดียว; QR เป็น consumed เมื่อหักยอดสำเร็จแม้ Settlement ล้มเหลว; สร้างใหม่หลัง Reversal สำเร็จ; ห้ามคืน consumed เป็น active; ห้ามเริ่มใหม่หากรายการเดิมไม่ทราบผลหรือ Reversal ยังไม่สำเร็จ
BR-02-18 | Dynamic QR หมดอายุหรือถูกยกเลิกใช้ไม่ได้; ตรวจเวลาฝั่งระบบ ณ จุดอนุญาตหักเงินจริงและ revision ของ Sale ก่อนหัก
BR-02-19 | ผู้ซื้อตรวจสอบและยืนยันยอดก่อนชำระ
BR-02-20 | จ่ายร้านค้าจาก Wallet เท่านั้น
BR-02-21 | ยอดไม่พอให้ปฏิเสธ ไม่สร้างหนี้
BR-02-22 | บัญชีหรือ Wallet suspended ห้ามเริ่มเติมเงิน ชำระเงิน หรือเพิ่มบัตรใหม่; Wallet Status ผูกกับบัญชี (SR-06 ทางเลือก A). ร้าน suspended ห้ามรับ Payment/สร้าง QR ใหม่แม้ QR เดิมยังไม่หมดอายุ; ผลรายการเดิมและเครดิตตามจริงยังบันทึกได้. Refund จาก Payment เดิมตามสิทธิ์และเงื่อนไขระบบ 02/07
## 5.4 Settlement
BR-02-23 | ร้านค้าต้องมีบัญชีรับเงินผ่านการตรวจสอบจำลอง; บัญชี active หนึ่งต่อร้านตาม OI-07; เลือกบัญชี active ล่าสุดของร้านภายใต้ Lock ณ Transaction หักยอดและสร้าง Settlement พร้อมบันทึก bank_account_id; Payment pending ก่อนหักยังไม่ผูกปลายทางถาวร (P5-02) และรักษาไว้ตลอด Settlement/Refund
BR-02-24 | แยกสถานะ Payment และ Settlement; payment_status pending = ยังไม่หัก, paid = หักสำเร็จแต่ยังไม่ completed/reversed, completed = Settlement สำเร็จ, failed = ไม่หักสำเร็จแน่ชัด, reversed = คืนยอดสำเร็จหลัง Settlement failed; settlement_status pending/succeeded/failed แยกกัน
BR-02-25 | การชำระหนึ่งรายการต้องไม่โอนให้ร้านค้าซ้ำ; หนึ่ง Payment มี Settlement หนึ่งรายการหลังหักสำเร็จ; ไม่ส่งคำสั่งใหม่เมื่อผลเดิมไม่ทราบ
BR-02-26 | เมื่อยืนยัน Settlement ล้มเหลวให้ Automatic Reversal; Payment คง paid จน Reversal สำเร็จ; ใช้ Settlement failed ที่ยืนยันแล้วเท่านั้น
BR-02-27 | หากไม่ทราบผลให้ Pending และตรวจสอบก่อนคืนเงิน; ถ้า Settlement ยังไม่ทราบผล ให้ Settlement pending และ Payment paid; ไม่คืนยอดหรือเริ่มชำระซ้ำ
BR-02-28 | Reversal คืนเข้า Wallet เดิมและอ้างอิง Payment ต้นฉบับ; คืนยอดที่เคยเดบิตเต็มจำนวน พร้อม Ledger และ payment_status = reversed ใน Transaction เดียว
BR-02-29 | ห้าม Reversal ซ้ำ; ใช้ต้นทางเดิมและ Ledger หนึ่งรายการสำหรับ Reversal; QR เดิมยัง consumed
## 5.5 Refund
BR-02-30 | ผู้ซื้อขอคืนได้เฉพาะรายการของตน; ตรวจสิทธิ์เจ้าของ Payment และข้อยกเว้นบัญชี suspended ตาม SR-06
BR-02-31 | รายการที่ขอคืนต้องชำระและ Settlement สำเร็จ; ต้องเป็น completed และมี Settlement succeeded
BR-02-32 | ร้านค้าพิจารณาเฉพาะคำขอของร้านตน; ตรวจ merchant scope และ review_refund_requests; เฉพาะคำขอปกติ
BR-02-33 | รองรับคืนเต็มจำนวนและบางส่วน; รองรับ Item-Based, Amount-Only และ Mixed ตาม SR-09; Refund รวมต้อง > 0
BR-02-34 | ยอดคืนสะสมไม่เกินยอดชำระเดิม; เพดานเงิน = Payment.amount − ยอด Refund succeeded − ยอดสำรองของ Refund pending/failed; ไม่เกินคำขอเดิม
BR-02-35 | ควบคุมยอดที่กำลังดำเนินการเพื่อป้องกันคืนเกินยอดจากคำขอพร้อมกัน; ต่อ Payment มีคำอนุมัติที่ยังไม่สิ้นสุดได้ครั้งละหนึ่งรายการ โดยล็อก Payment ก่อนอนุมัติและสำรองยอด/จำนวน; สำรองยอดและจำนวนที่อนุมัติจน succeeded หรือ terminated แน่ชัด; failed ที่ retry ได้ยังสำรอง; ตรวจจำนวนสะสมและเศษสตางค์ตาม SR-09
BR-02-36 | คืนเข้า Wallet เดิมเท่านั้น; Refund ใช้ Settlement และบัญชีรับเงินต้นฉบับในการเรียกคืนจำลอง ไม่เปลี่ยนปลายทางเครดิต
BR-02-37 | เพิ่มยอดคืนเมื่อยืนยันเรียกคืนเงินจำลองจากร้านค้าสำเร็จ; อัปเดต Attempt, Refund, Wallet และ Ledger ใน Transaction เดียว; สำเร็จได้ครั้งเดียว
BR-02-38 | คำขอที่ถูกปฏิเสธไม่เปลี่ยนยอด; การอนุมัติภายหลังผ่านข้อพิพาทไม่ทับผลปฏิเสธเดิม; หนึ่งคำขอมีคำอนุมัติที่มีผลไม่เกินหนึ่ง; คำตัดสิน Admin เป็นข้อยุติของข้อพิพาทนั้นตาม SR-08
BR-02-39 | Refund อ้างอิง Payment เดิม; ใช้ Approval/Refund เดิมเมื่อ Retry; ห้าม Retry succeeded/terminated
BR-02-40 | Admin ที่มี resolve_refund_disputes และไม่มีส่วนได้เสียตาม SR-05 พิจารณาข้อพิพาทผ่านระบบ 07 พร้อมเหตุผล; ไม่ข้ามเพดานเงิน/จำนวนสินค้าคืนหรือแก้ยอด Wallet โดยตรง; Retry/Termination ภายในสิทธิ์และขอบเขตคำอนุมัติ; Termination ต้องยืนยันไม่มี Attempt pending/succeeded ระบุเหตุผลและ Audit Log
## 5.6 Transaction Integrity
BR-02-41 | การแก้ยอดและบันทึกการเคลื่อนไหวของเงินในฐานข้อมูลต้องสำเร็จหรือยกเลิกร่วมกัน; ห้ามแก้ Wallet balance โดยตรง; ใช้ Ledger Posting ตาม Section 12.3 และ SR-07; rollback ฐานข้อมูลไม่ย้อนผลจำลองภายนอก
BR-02-42 | ควบคุมธุรกรรมพร้อมกันไม่ให้ใช้เงินเกินยอด; ใช้ Lock Order เดิม; ตรวจ account/merchant, sale ก่อน payment ถ้ามีทั้งคู่, QR/child และ wallet ก่อนดำเนินการ
BR-02-43 | คำขอเดิมซ้ำไม่สร้างผลทางการเงินซ้ำ (Idempotency); Key เดิมและข้อมูลสำคัญเดิมคืนผลรายการเดิม; Key เดิมข้อมูลต่างปฏิเสธ; ผลยืนยันซ้ำไม่สร้าง Ledger ซ้ำ
BR-02-44 | ตรวจสอบรายการสำเร็จ ล้มเหลว และ Pending ย้อนหลังได้; คง Pending เมื่อผลไม่ทราบ ตรวจ reference เดิม; บัตรหรือบัญชีรับเงินที่เปลี่ยนภายหลังไม่เปลี่ยนคำสั่งเดิม
BR-02-45 | ไม่แก้ไขหรือลบประวัติทางการเงินโดยตรงเพื่อเปลี่ยนยอดย้อนหลัง; รักษา Snapshot ต้นทาง/ปลายทางและผลเดิม
BR-02-46 | ใช้ทศนิยมที่แม่นยำในการจัดเก็บเงิน; รับเงินที่ผู้ใช้กรอกไม่เกิน 2 ตำแหน่งทศนิยม ปฏิเสธ NaN/Infinity ค่านอกช่วงหรือผิดรูปแบบ ไม่ปัด Input โดยอัตโนมัติ; คำนวณเศษตาม SR-09/10
## 5.7 Refund Time Policy
BR-02-47 | ยื่นคำขอปกติภายใน 10 นาที (รวมเวลาครบกำหนด) จาก payments.completed_at เมื่อ Payment และ Settlement สำเร็จสมบูรณ์; ใช้เวลาฝั่งระบบเมื่อรับคำขอที่ถูกต้อง ไม่ใช้เวลาจากโทรศัพท์หรือเวลาเริ่ม Transaction แทนเหตุการณ์จริง
BR-02-48 | คำขอที่ยื่นทันเวลายังคงพิจารณาได้หลังครบกำหนด
BR-02-49 | กรณีเกินเวลาให้ยื่นคำขอกรณีพิเศษที่อ้าง Payment เดิมและส่งข้อพิพาทให้ Admin ที่มีสิทธิ์พิจารณา; ห้ามดำเนิน Refund จนได้รับอนุมัติ; request_status = pending_exception; สร้างข้อพิพาท late_refund_request; Admin ใช้เพดานเดียวกัน เกิน 10 นาทีไม่ใช่การตัดสิทธิ์; ใช้กับกรณีไม่ได้รับสินค้าด้วย.
BR-02-50 | ข้อจำกัด 10 นาทีไม่ใช้กับ Automatic Reversal
# 6. Business Processes
## 6.1 Wallet & Top-Up
ยืนยันสมาชิก → สร้าง Wallet ยอด 0 → เลือกช่องทางและยอด → สร้าง Top-Up Pending → รับผลจำลอง → สำเร็จ: เพิ่มยอดและบันทึก Ledger ใน Database Transaction เดียวกัน; ล้มเหลว: เก็บประวัติ Failed ไม่เพิ่มยอด; ไม่ทราบผล: คง Pending และตรวจสอบผล; ใช้ SR-02/06/07/10: ตรวจจำนวนและสิทธิ์ก่อนเริ่ม, คง card_id และ reference เดิมหากบัตรถูกยกเลิกหลังเริ่ม, retry เฉพาะ failed แน่ชัดด้วยคำสั่งใหม่.
## 6.2 Card & QR Payment
สมาชิกจัดการบัตรจำลองของตน; ร้านค้าสร้าง Static/Dynamic QR (Dynamic QR จาก Mini POS อ้าง sale_id และยอดสุทธิ) → สมาชิกสแกน ตรวจสอบร้านค้าและยอด ยืนยัน → ตรวจสอบสิทธิ์ QR และยอดเงินแบบควบคุม concurrency รวมถึงล็อก Order และตรวจธุรกรรมเดิมเมื่อมี sale_id → หักยอดและบันทึก Payment กับ Ledger ในธุรกรรมฐานข้อมูลเดียวกัน; ตรวจ Sale revision, expiry และ eligibility ล่าสุด; หัก Ledger/ตั้ง paid/สร้าง Settlement ที่ระบุบัญชี active ล่าสุดที่ตรวจ/เลือกภายใต้ Lock ณ Transaction หักยอด (P5-02)/consume Dynamic QR ร่วม Transaction; Static QR ไม่ consumed. ตาม SR-07.
## 6.3 Settlement & Reversal
หลังหักยอด ส่งคำขอโอนเงินจำลองอ้างอิง Payment เดิม → สำเร็จ: บันทึก Settlement และแสดงรายการเสร็จสมบูรณ์ → ไม่ทราบผล: คง Pending ตรวจสอบผลด้วย reference เดิม → ยืนยันล้มเหลว: บันทึก Reversal คืนยอดเข้า Wallet และปรับสถานะโดยไม่ลบประวัติเดิม; paid + pending = รอตรวจผลเดิม, paid + failed = รอ Reversal; succeeded ทำ Payment completed และ Sale completed (เมื่อมี Sale) ร่วมกัน; reversed เมื่อคืน Ledger สำเร็จเท่านั้น. ไม่ค้าง Lock ระหว่าง simulated external call. ตาม SR-07.
## 6.4 Refund
ผู้ซื้อยื่นคำขออ้าง Payment เดิมพร้อมยอดและเหตุผล (รายละเอียดสินค้าและยอดคืนเฉพาะเงินตามระบบ 06) → ตรวจสอบสิทธิ์และเวลา → ร้านค้าตรวจสอบ/อนุมัติหรือปฏิเสธ → ล็อก Payment และตรวจยอด/จำนวนคงเหลือ → สร้าง refund_approvals, refund_approval_items (ถ้ามี) และ refunds ใน transaction เดียวกับการอนุมัติ (approved_amount > 0; จองยอดทันที) → จำลองเรียกคืนเงินจากร้านค้าผ่าน refund_attempts → เมื่อสำเร็จ เพิ่มยอด Wallet และบันทึก Ledger → แจ้งสถานะ; แยก pending กับ pending_exception ตาม requested_at; ตรวจยอดและจำนวนรวมที่สำรองด้วย SR-09; เมื่อร้านอนุมัติให้เก็บ request_status ตามผลเดิมและสร้าง Approval/Refund; ไม่ทราบผล Attempt คง pending, failed แน่ชัดจึง Retry หรือ Termination ตาม SR-08.
กรณีร้านค้าปฏิเสธหรือขอคืนเกินเวลา: Admin ตัดสินใน refund_disputes พร้อมเหตุผลและ Audit Log; เมื่ออนุมัติให้ล็อก Payment ตรวจสิทธิ์และยอด/จำนวนคงเหลือ แล้วสร้าง refund_approvals ที่อ้างข้อพิพาท, refund_approval_items (ถ้ามี) และ refunds พร้อมจองยอดใน transaction เดียวกับคำตัดสินและ Audit Log โดยคงผลพิจารณาร้านค้าเดิม. Refund อ้างคำอนุมัติที่มีผล ไม่ใช้ request_status ของร้านค้าแทน; ตรวจสิทธิ์ เพดานยอด/จำนวนและผลเดิมก่อนดำเนินการ. อนุมัติไม่ใช่คืนเงินสำเร็จ.; ใช้ SR-05/08/09; Admin ตัดสินสุดท้าย, ไม่ยื่นซ้ำเพื่อเลี่ยงผลเดิม; หากอนุมัติแล้วล้มเหลวใช้ Refund เดิม; terminated เมื่อไม่มีผล pending/succeeded และระบุเหตุผล/Audit Log เท่านั้น.
# 7. Logical Data Model & Preliminary Data Dictionary
Hybrid Design: แยกข้อมูลกระบวนการแต่ละประเภทและใช้ wallet_transactions เป็น Wallet Ledger สำหรับการเคลื่อนไหวของเงินที่เกิดขึ้นแล้ว ไม่ใช้เก็บคำขอที่ยังไม่เกิดการเคลื่อนไหว; Version 1.1 เพิ่ม group_repayments จากระบบ 05 โดยไม่เพิ่ม Entity ใหม่ในระบบ 02
ใช้ users, merchants, merchant_staff และ wallets จากระบบ 01; เพิ่ม Candidate Entities 12 รายการ ยังไม่ใช่จำนวนตารางสุดท้าย
PK = Primary Key; FK = Foreign Key; UQ = Unique; ? = Nullable; Attribute เบื้องต้น ยังไม่ใช่ Physical Schema
## wallets
กระเป๋าเงินส่วนตัว
wallet_id (PK), user_id (FK, UQ), balance, currency_code, wallet_status, created_at, updated_at
## banks
ข้อมูลธนาคาร
bank_id (PK), bank_code (UQ), bank_name, is_active
## linked_cards
บัตรที่สมาชิกผูก
card_id (PK), user_id (FK), bank_id (FK), card_token, card_type, last_four_digits, is_default, card_status, created_at
## merchant_bank_accounts
บัญชีรับเงินจำลอง
bank_account_id (PK), merchant_id (FK), bank_id (FK), account_reference, masked_account_number, account_holder_name, account_status, created_at
## merchant_qr_codes
QR รับชำระ
qr_code_id (PK), merchant_id (FK), sale_id (FK → sales, ?), qr_type, qr_token (UQ), amount (?), qr_status, expires_at (?), created_at
## top_ups
รายการเติมเงินทุกสถานะ
top_up_id (PK), wallet_id (FK), card_id (FK, ?), amount, top_up_method, top_up_status, provider_reference (?), idempotency_key (UQ), created_at, completed_at (?)
## payments
รายการจ่ายร้านค้า
payment_id (PK), wallet_id (FK), qr_code_id (FK), amount, payment_status, idempotency_key (UQ), created_at, paid_at (?), completed_at (?)
## settlements
รายการโอนเงินร้านค้า
settlement_id (PK), payment_id (FK, UQ), bank_account_id (FK), amount, settlement_status, provider_reference (?), idempotency_key (UQ), created_at, completed_at (?)
## refund_requests
คำขอและการพิจารณา
refund_request_id (PK), payment_id (FK), requested_amount, amount_only_refund, reason, evidence_reference (?), request_status, reviewed_by_user_id (FK, ?), review_note (?), requested_at, reviewed_at (?)
## refunds
การดำเนินการคืนเงินจำลอง
refund_id (PK), refund_approval_id (FK → refund_approvals, UQ), amount, refund_status, idempotency_key (UQ), created_at, completed_at (?), terminated_at (?), termination_reason (?)
refund_approvals
คำอนุมัติที่มีผลหนึ่งรายการต่อคำขอ: refund_approval_id (PK), refund_request_id (FK → refund_requests, UQ), approved_by_user_id (FK → users), refund_dispute_id (FK → refund_disputes, UQ, ?), approval_source, approved_amount, approved_amount_only, approval_note, approved_at. merchant ไม่มี dispute_id; admin ต้องอ้างข้อพิพาท approved ของคำขอเดียวกัน. ห้ามอนุมัติเกินคำขอ/เพดานคงเหลือ; ไม่ออกคำอนุมัติซ้ำเมื่อ retry.
refund_attempts
refund_attempt_id (PK), refund_id (FK → refunds), attempt_status, idempotency_key (UQ), provider_reference (?), failure_reason (?), created_at, completed_at (?). pending/succeeded/failed; Partial Unique Index (refund_id) WHERE attempt_status IN ('pending','succeeded'). Refund หลัก pending/failed/succeeded/terminated; failed ที่ยัง retry ได้คงยอดสำรอง; terminated เมื่อยืนยันไม่มีผลสำเร็จหรือ pending และยุติพร้อมเหตุผลเท่านั้น. Retry สร้าง attempt ใหม่หลัง failed แน่ชัด; pending ตรวจ reference เดิม. เมื่อสำเร็จ อัปเดต attempt/refund, Wallet, Ledger พร้อมกัน; UNIQUE ledger.refund_id.
## wallet_transactions
ประวัติการเคลื่อนไหวของยอด
wallet_transaction_id (PK), wallet_id (FK), top_up_id (FK, ?), payment_id (FK, ?), refund_id (FK, ?), repayment_id (FK → group_repayments, ?), wallet_sequence_no, transaction_type, amount, balance_before, balance_after (derived), created_at
# 8. E-Wallet & Payment: Logical ERD
Relationship specification (Crow’s Foot): 1 = หนึ่ง, 0..1 = อาจไม่มีหรือหนึ่ง, 0..N = อาจไม่มีหรือหลาย. FK ที่บังคับต้องอ้างถึง Parent หนึ่งรายการ
users (1) → wallets (0..1)
users (1) → linked_cards (0..N)
banks (1) → linked_cards (0..N)
banks (1) → merchant_bank_accounts (0..N)
merchants (1) → merchant_bank_accounts (0..N)
merchants (1) → merchant_qr_codes (0..N)
sales (0..1) → merchant_qr_codes (0..N) สำหรับ Dynamic QR ที่สร้างจาก Mini POS; Static QR และ Dynamic QR อิสระมี sale_id เป็น NULL
wallets (1) → top_ups (0..N)
linked_cards (0..1) → top_ups (0..N)
wallets (1) → payments (0..N)
merchant_qr_codes (1) → payments (0..N)
payments (1) → settlements (0..1)
merchant_bank_accounts (1) → settlements (0..N)
payments (1) → refund_requests (0..N)
sales (0..1) ↔ payments (0..1) ผ่าน sales.payment_id; Order completed ต้องมี Payment สำเร็จหนึ่งรายการ
refund_requests (1) → refund_request_items (0..N) สำหรับรายละเอียดสินค้าที่ขอคืนในระบบ 06
refund_requests (1) → refund_approvals (0..1); refund_approvals (1) → refunds (1) หลัง commit; refunds (1) → refund_attempts (0..N); users (1) → refund_approvals (0..N); refund_disputes (0..1) → refund_approvals (0..1). คำขอกับ Refund เป็น 1:0..1 ทางอ้อม.
users (0..1) → refund_requests (0..N) ในบทบาทผู้พิจารณา
refund_requests (1) → refund_disputes (0..N) ในระบบ 07; ไม่เกินหนึ่งข้อพิพาท open/under_review ต่อคำขอ ณ เวลาเดียวกัน; ผลตัดสิน Admin เก็บใน refund_disputes
wallets (1) → wallet_transactions (0..N)
top_ups (0..1) ↔ wallet_transactions (0..1) สำหรับการเติมเงินสำเร็จ
payments (0..1) → wallet_transactions (0..2) สำหรับการหักยอดและ Reversal; ไม่เกินหนึ่งรายการต่อประเภท
refunds (0..1) ↔ wallet_transactions (0..1) สำหรับการคืนเงินสำเร็จ
group_repayments (0..1) ↔ wallet_transactions (0..1) สำหรับการชำระคืนกลุ่มสำเร็จ; attempt succeeded ต้องมีเครดิต Ledger หนึ่งแถว
Static QR ใช้หลาย Payment; Dynamic QR ต้องควบคุมไม่ให้มีการหักยอดสำเร็จเกินหนึ่งครั้ง. Mini POS ต้องควบคุมไม่ให้ Order เดียวถูกชำระสำเร็จซ้ำแม้สร้าง QR หลายใบ โดยล็อก sales ตรวจ QR/Payment เดิม และยอดสุทธิให้ตรงกันก่อนตัดเงิน. ห้ามเริ่มรายการใหม่หรือยกเลิกเมื่อยังไม่ทราบผลเดิม. Payment → Settlement เป็นหนึ่ง logical operation; Refund Request → Approval → Refund เป็นหนึ่ง logical operation ต่อคำขอ แต่มีหลาย attempts. ตรวจผลด้วย reference เดิม
# 9. Wallet Ledger, Constraints & Normalization
## 9.1 Ledger Design
transaction_type: top_up, payment, reversal, refund, group_repayment; amount เป็นค่าบวกเสมอ ใช้ชนิดรายการกำหนดทิศทาง. Reversal อ้าง payment_id ไม่สร้าง reversals แยกในฉบับนี้; group_repayment เป็นเครดิตจาก group_repayments เข้าสู่ Wallet ของผู้สำรองจ่าย
ตัวอย่าง: เริ่ม 0 → top_up +500 = 500 → payment −150 = 350 → payment −200 = 150 → reversal +200 = 350 → refund +50 = 400 → group_repayment +100 = 500 บาท
wallets.balance เป็นยอดปัจจุบัน เก็บควบคู่ Ledger และแก้ไขร่วมกันใน Database Transaction
## 9.2 Constraints & Integrity
PK/FK/NOT NULL ตามความจำเป็น; UNIQUE wallets.user_id; CHECK balance >= 0 และ amount > 0; เสนอ NUMERIC(14,2) สำหรับเงินใน Physical Design
Partial Unique Index: บัตรเริ่มต้นที่เปิดใช้งานไม่เกินหนึ่งใบต่อผู้ใช้; ป้องกันผลทางการเงินซ้ำตาม top_up_id, refund_id, repayment_id หรือคู่ payment_id + transaction_type; UNIQUE repayment_id เมื่อไม่เป็น NULL
Ledger อ้างอิงต้นทางเพียงหนึ่งใน top_up_id, payment_id, refund_id, repayment_id ต่อแถว; ตรวจสอบชนิดรายการ Wallet และ before/after ให้ตรงต้นทาง. group_repayment ต้องมี repayment_id เท่านั้น, attempt succeeded, wallet_id = recipient_wallet_id, amount ตรง attempt และ balance_after = balance_before + amount. ใช้ FK/CHECK สำหรับกฎในแถวเดียว และ transaction/locking/validation สำหรับกฎข้ามแถว
UNIQUE (wallet_id,wallet_sequence_no); จัดลำดับภายใต้ lock Wallet พร้อมอัปเดตยอด; balance_before ตรง balance_after แถวก่อนหน้า.
ควบคุมตัดยอดด้วย row-level locking หรือ conditional update; ใช้ idempotency key และ provider reference ตรวจผลซ้ำ. เก็บ Failed/Pending ในตารางต้นทาง แยกจาก Ledger
Refund ใช้ transaction และล็อก Payment เดิมขณะตรวจยอดคืนสำเร็จและยอดที่อนุมัติ/กำลังดำเนินการ เพื่อป้องกันคืนเกินยอดหรือคืนซ้ำ
ผลภายนอกไม่สามารถ rollback ด้วยฐานข้อมูลภายในได้โดยตรง; ใช้สถานะ Pending และ Reversal เมื่อยืนยันล้มเหลว
## 9.3 Normalization
Phase 5: คง wallets.balance และ ledger.balance_before เป็นยอดสะสม/Snapshot; balance_after เป็น Derived Attribute จาก balance_before ± amount ตาม transaction_type. ตรวจลำดับ Ledger และยอด Wallet ภายใต้ transaction/lock; คง refunds.amount และตรวจตรง approved_amount. ยังไม่รับรอง BCNF/3NF ทั้งโครงงาน; เลือก generated column หรือ query ใน Physical Design.
# 10. Dependencies, Assumptions & Open Items
01: บัญชี สิทธิ์ สถานะร้านค้า การสร้าง Wallet อัตโนมัติ
05: อนุมัติการขยาย Ledger ใน Version 1.1 แล้ว; ตัดบัตรจำลองโดยตรง ไม่หัก Wallet ผู้ชำระ ไม่สร้าง top_up หรือ payment ร้านค้า; เมื่อยืนยันผลสำเร็จ ให้เพิ่มยอด Wallet ผู้สำรองจ่าย บันทึก Ledger และอัปเดต repayment/share ร่วมกันใน Database Transaction. Failed/Pending อยู่ใน group_repayments เท่านั้น. ดูรายละเอียด FR/BR และ Entity ในแท็บ 05; ไม่ใช้กฎจ่ายร้านค้าผ่าน Wallet กับการชำระคืนกลุ่ม
06: อนุมัติ Mini POS ใน Version 1.2; merchant_qr_codes.sale_id เป็น Nullable FK สำหรับ Dynamic QR จาก Order; sales.payment_id เชื่อม Payment สำเร็จแบบไม่ซ้ำ. Static QR รับเงินก่อนได้ แล้วเชื่อมรายละเอียดขายย้อนหลังโดยไม่เพิ่มยอดรับชำระซ้ำ. ยืนยัน Payment และ Settlement สำเร็จก่อนบันทึก sales completed; ตรวจยอดและร้านค้าให้ตรงกัน Phase 2 (V1.4) ให้เชื่อม Dynamic QR อิสระย้อนหลังได้ด้วยเงื่อนไขเดียวกับ Static QR; Mini POS ใช้ Order เดิมและตรวจ revision_no ก่อนตัดเงิน.
Refund Details: requested_amount = amount_only_refund + SUM(refund_request_items.refund_amount); approved_amount = approved_amount_only + SUM(refund_approval_items.approved_refund_amount). คงคำขอเดิม; จำนวนและยอดอนุมัติไม่เกินคำขอและเพดานคงเหลือ. Refund.amount เท่ากับ approved_amount; Ledger ใช้ผลสำเร็จจริง. เงินคืนก่อนเชื่อมสินค้าเป็น amount-only; รายละเอียดการจัดสรรตามระบบ 06 V1.1.
07: Version 1.3 เพิ่มสิทธิ์ตัดสินข้อพิพาทและอนุมัติคืนเงินกรณีพิเศษผ่านกระบวนการเดิม; อ้าง refund_disputes และ audit_logs ในระบบ 07. การระงับบัญชีหรือร้านค้าห้ามเริ่ม Top-Up/Payment ใหม่ แต่รายการที่เริ่มแล้วต้องตรวจสอบผลเดิม และดำเนิน Settlement, Automatic Reversal และ Refund เดิมตามสิทธิ์และผลจริง; Group Repayment Pending ใช้ระบบ 05. ห้ามแก้ยอด Wallet หรือกำหนดผลสำเร็จเอง; ยอดเงินและ Ledger ยังคงเดิมจนเกิดผลที่ยืนยันแล้ว. Phase 2 (V1.4) เพิ่ม refund_approvals และ refund_attempts เพื่อดำเนินการตามคำตัดสิน
Phase 2 Resolution (OI-01–03,07–10,12,15–16,18–19,21): บัญชีรับเงิน active หนึ่งบัญชีต่อร้าน (Partial Unique Index); สร้าง Settlement ระบุ bank_account_id ณ Transaction หักยอดตาม P5-02; Refund อ้าง Settlement เดิม. QR active/consumed/cancelled; expired คำนวณจาก expires_at. สร้าง QR ใหม่หลัง Reversal สำเร็จ; 10 นาทีจาก payments.completed_at. หลักฐานหนึ่งไฟล์ต่อรายการ; notifications ส่วนกลาง. ตรวจสถานะและสิทธิ์ภายใต้ lock ร่วมกับการระงับ; รายงาน Asia/Bangkok. Refund สำรองยอดจน succeeded หรือ terminated ที่ยืนยันไม่มีผลทางการเงิน. Physical Design ระบุ lock order, reconciliation, timestamptz.
นโยบาย 10 นาทีเป็นเงื่อนไขยื่นคำขอปกติในต้นแบบ ไม่ตัดสิทธิผู้บริโภคในระบบจริง; ข้อยกเว้นให้ Admin พิจารณา
Production นอกขอบเขต: Payment Gateway/ธนาคารจริง มาตรฐานความปลอดภัยข้อมูลการชำระเงิน การทำบัญชี double-entry และการกำกับดูแลตามกฎหมาย; ใช้ข้อมูลจำลองเท่านั้น
แหล่งข้อมูล: บทที่ 1 ขอบเขตโครงงาน บทที่ 2 แนวทางแก้ไข ระบบ 01 และการตัดสินใจ Step 1–4 ของระบบ 02

## V5.1 Transaction access clarification (13 ธันวาคม 2569)

FR-02-38: Admin ตรวจสอบธุรกรรมเฉพาะกรณีผิดปกติหรือเหตุผลการตรวจสอบที่ได้รับอนุญาตตาม Section 19; เริ่มจากสถานะ/หมายเลขอ้างอิง ไม่แสดงประวัติส่วนบุคคลหรือยอดกระเป๋าทั้งหมด. สืบค้นย้อนหลังแบบจำกัดผลลัพธ์และบันทึก sensitive access; FR-02-33, SR-07–09 และการห้ามแก้ยอด/ผลเองคงเดิม. คำศัพท์ UI: QR ระบุยอดเงิน (Dynamic), QR ให้ผู้จ่ายกรอกยอด (Static). V5.1.1 คงเส้นทางคืนเงิน 10 นาที, เพดาน SR-09, idempotency/reversal ตาม SR-07; ไม่เพิ่ม flow รับสินค้า. UI คืนหนึ่งแถวหรือเฉพาะเงิน ยังไม่ครอบคลุม mixed/multi-line; คงกฎแบบระบบ.
