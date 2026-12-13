# 06 Merchant Dashboard
Functional & Logical Database Design | Version 1.7
สถานะปัจจุบัน V5.1.1 (14 ธันวาคม 2569): คง UI 34 หน้าจอและ Logical V2; ใช้ Integrated Design Section 19 และข้อชี้แจงท้ายแท็บนี้. ข้อกำหนดแบบระบบไม่เท่ากับฟังก์ชันที่ต้นแบบจำลองครบ; ไม่แก้ SQL/Backend. ประวัติ: Correction Phase 5 อนุมัติ P5-01–05; ใช้ Logical Design V2 และข้อชี้แจง Section 18 สำหรับ UX Handoff แบบมีเงื่อนไข; คง Version และข้อกำหนดระบบเดิม; ยังไม่ปิด Findings ต้นฉบับราย ID ครบ ไม่ปรับ SQL/Backend และไม่ทดสอบ Runtime. ประวัติ: Correction Phase 4 (CF-16–21 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; Logical Design V2; รอ Final Verification & UX Handoff (Phase 5); Physical SQL/Runtime/Implementation ยังไม่ปรับหรือทดสอบ. ประวัติ: Correction Phase 3 (CF-10–15 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; Correction Phase 2 (CF-07–09 และ CF-20 ส่วนการเงินที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; Correction Phase 1 (CF-01–06 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; อนุมัติให้บันทึก; Step 3 วิเคราะห์โดย AI และข้ามแบบทดสอบ Step 5 ตามคำขอผู้จัดทำ; Logical ERD เป็นฉบับแยกระบบก่อนรวมทั้งโครงงาน (ประวัติเดิม); รอ Correction Phase 4–5 และตรวจความสอดคล้องฉบับสุดท้าย.
# 1. System Objective
ให้ร้านค้าที่เข้าร่วมระบบจัดการสินค้าและเมนู บันทึกรายการขายผ่าน Mini POS รับชำระผ่าน E-Wallet ตรวจสอบการรับเงินและคืนเงิน และสรุปยอดขาย สินค้าที่ขาย และสถิติการให้บริการคิว
รองรับ Dynamic QR ที่สร้างจากรายการขายและ Static QR ที่รับชำระก่อนเชื่อมรายละเอียดสินค้า ไม่รวมเงินสดหรือช่องทางภายนอก ไม่จัดการสต็อก ต้นทุน หรือกำไร
# 2. Actors
Merchant Owner: จัดการสินค้า ตรวจสอบยอดขายและรายงานทางการเงินตามสิทธิ์
Merchant Staff: บันทึกรายการขาย รับชำระ และจัดการสินค้าตามสิทธิ์
University Member: ซื้อสินค้า ยืนยันชำระเงิน ตรวจสอบรายละเอียด และขอคืนเงินตามระบบ 02
Administrator: ตรวจสอบรายการขายและธุรกรรมตามสิทธิ์
# 3. Approved Design Decisions
D-06-01 | รองรับ Dynamic QR และ Static QR
D-06-02 | Dashboard รวมเฉพาะการชำระผ่าน E-Wallet ของระบบ
D-06-03 | จัดการชื่อสินค้า ราคา และสถานะพร้อมขาย
D-06-04 | ไม่จัดการหรือตัดสต็อก
D-06-05 | รองรับคืนสินค้ารายรายการและคืนเฉพาะเงิน
D-06-06 | แสดงสถิติการให้บริการคิว ได้แก่ Completed, Cancelled, No Show และระยะเวลาให้บริการเฉลี่ย
D-06-07 | Mini POS: เลือกเมนูและจำนวน ระบุส่วนลดเอง แล้วสร้าง Dynamic QR จากยอดขาย
D-06-08 | บันทึกยอดขายสำเร็จเข้าสู่ Dashboard โดยอัตโนมัติ
# 4. Functional Requirements
## 4.1 Product Management
FR-06-01 | Create Product: เพิ่มสินค้าและเมนูอาหาร
FR-06-02 | Edit Product: แก้ไขข้อมูลสินค้า; ไม่แก้ Snapshot ของ Sale completed
FR-06-03 | Set Product Price: กำหนดราคาขาย; ใช้ SR-10; ราคาใหม่ใช้กับรายการใหม่หรือ draft ที่ยืนยันใหม่
FR-06-04 | Manage Product Availability: เปิดหรือปิดการขายสินค้า; ปิดขายห้ามเลือกสำหรับขายใหม่; ย้อนหลังตาม SR-16
FR-06-05 | View Product List: แสดงรายการสินค้า
FR-06-06 | Search Products: ค้นหาสินค้าและเมนู
## 4.2 Mini POS & Sales Management
FR-06-07 | Create Sale: สร้างรายการขาย; สร้าง draft ด้วยชื่อ/ราคาปัจจุบันของสินค้า active ตามร้าน
FR-06-08 | Select Products: เลือกสินค้าที่ลูกค้าซื้อ; ตรวจ product_id ของร้านและ is_available สำหรับขายใหม่
FR-06-09 | Manage Sale Quantity: กำหนดหรือแก้ไขจำนวนสินค้า; ตรวจจำนวนตาม SR-10 และข้อมูลล่าสุด
FR-06-10 | Calculate Subtotal: คำนวณราคารวมสินค้า; คำนวณ quantity × unit_price และผลรวมด้วย Decimal/หน่วยสตางค์
FR-06-11 | Apply Manual Discount: ระบุส่วนลดด้วยตนเอง; จัดสรรส่วนลดตามสัดส่วนและเศษมากที่สุด SR-09
FR-06-12 | Calculate Total Amount: คำนวณยอดที่ต้องชำระ; ตรวจผลรวม Item และ Sale; ยอด Sale ที่จะชำระ > 0
FR-06-13 | Generate Dynamic QR: สร้าง QR จากยอดขาย; ล็อก Sale/Revision และตรวจ QR เดิม/ผล Payment เดิมตาม SR-07; เปรียบเทียบชื่อ/ราคา/availability ล่าสุดกับ draft snapshot; หากเปลี่ยนให้ร้านยืนยันใหม่และคำนวณยอดใหม่ก่อนล็อก QR
FR-06-14 | View Payment Status: ตรวจสอบสถานะการชำระ; แสดงสถานะ Payment/Settlement/Reversal แยกจาก Sale ตาม SR-07
FR-06-15 | Complete Sale: บันทึกรายการขายสำเร็จ; completed เมื่อ Payment completed และ Settlement succeeded เท่านั้น ไม่สร้างยอดซ้ำ completed เป็นผลการเงิน ไม่ใช่หลักฐานส่งมอบสินค้า.
FR-06-16 | Cancel Pending Sale: ยกเลิกรายการที่ยังไม่ชำระตามเงื่อนไข; ยกเลิกหรือคืนเป็น draft เพื่อแก้ไขได้เมื่อไม่มี QR ที่ยังชำระได้หรือผล Payment ที่ยังไม่สิ้นสุด; เพิ่ม revision_no เมื่อข้อมูลยืนยันเปลี่ยน
FR-06-17 | Match Unlinked QR Payment: เชื่อมรายการขายย้อนหลังกับ Static QR หรือ Dynamic QR อิสระที่ชำระสำเร็จและยังไม่มี Order; ตรวจร้านเดียวกัน ยังไม่ถูกเชื่อม และใช้ยอด Payment เดิมก่อน Refund; ห้ามเปลี่ยน Amount-Only เดิม; กรอกชื่อ/ราคาที่ขายจริงย้อนหลัง เลือกสินค้าปิดขายได้เฉพาะ matching; หากไม่มี Product Master ให้ผู้มี manage_products สร้างก่อน
FR-06-18 | Validate Sale Amount: ตรวจสอบยอดรายการขายกับยอดชำระ; ยอด Sale ต้องเท่ากับ Payment.amount ต้นฉบับก่อน Refund; ตรวจ snapshot, จำนวนและส่วนลดจริงตาม SR-16/09
FR-06-19 | View Sale Details: แสดงรายละเอียดรายการขาย
## 4.3 Transaction & Refund Management
FR-06-20 | View Payment History: ตรวจสอบประวัติการรับชำระ
FR-06-21 | View Settlement Status: ตรวจสอบสถานะการโอนเงินร้านค้า
FR-06-22 | View Refund History: ตรวจสอบประวัติคืนเงิน
FR-06-23 | Specify Returned Items: ระบุสินค้าและจำนวนที่คืน; ระบุจำนวนและยอดตามหน่วยที่ยังคืนได้ SR-09
FR-06-24 | Specify Amount-Only Refund: ระบุการคืนเงินที่ไม่เกี่ยวกับการคืนสินค้า; รองรับยอดเฉพาะเงินแยกจากรายการสินค้า; ไม่ลดจำนวนสินค้า
FR-06-25 | Validate Refund Details: ตรวจสอบยอดเงินและจำนวนสินค้าที่คืนได้; ตรวจคำขอ ยอดและจำนวนที่คืนสำเร็จและสำรอง รวมเศษสตางค์ภายใต้ Payment Lock SR-09
## 4.4 Sales Analytics
FR-06-26 | View Sales Summary: แสดงยอดขายรวม; ใช้ Source of Truth, เวลาเหตุการณ์ และนิยาม SR-18
FR-06-27 | View Net Sales: แสดงยอดขายหลังหักคืนเงิน; ใช้ Source of Truth, เวลาเหตุการณ์ และนิยาม SR-18
FR-06-28 | View Settlement Summary: แสดงยอดโอนเงินเข้าบัญชีร้านค้า; ใช้ Source of Truth, เวลาเหตุการณ์ และนิยาม SR-18
FR-06-29 | View Best-Selling Products: แสดงสินค้าขายดี; ใช้ Source of Truth, เวลาเหตุการณ์ และนิยาม SR-18
FR-06-30 | View Sales Trends: แสดงแนวโน้มยอดขายตามเวลา; ใช้ Source of Truth, เวลาเหตุการณ์ และนิยาม SR-18
FR-06-31 | Filter Report Period: กรองรายงานตามช่วงเวลา; ใช้ Source of Truth, เวลาเหตุการณ์ และนิยาม SR-18
FR-06-32 | View Unmatched Payments: แสดงยอดชำระที่ยังไม่มีรายละเอียดสินค้า; ใช้ Source of Truth, เวลาเหตุการณ์ และนิยาม SR-18
## 4.5 Queue Analytics
FR-06-33 | View Queue Summary: แสดงจำนวนคิวและสถานะ; ใช้ Source of Truth, เวลาเหตุการณ์ และนิยาม SR-18
FR-06-34 | Calculate Average Service Time: คำนวณระยะเวลาให้บริการเฉลี่ย; ใช้ Source of Truth, เวลาเหตุการณ์ และนิยาม SR-18
การพิจารณาคำขอและดำเนินการคืนเงินจำลองยังเป็นหน้าที่ของระบบ 02; ระบบ 06 เพิ่มรายละเอียดสินค้าและการตรวจสอบ ไม่สร้างกระบวนการคืนเงินซ้ำ
# 5. Business Rules
## 5.1 Product Management
BR-06-01 | ร้านต้องได้รับอนุมัติและ active ก่อนเปิดใช้ Mini POS และสร้างรายการใหม่; ร้าน suspended จัดการเฉพาะรายการเดิมที่ SR-06 อนุญาต
BR-06-02 | จัดการสินค้าของร้านเป้าหมายด้วย manage_products; จัดการ Sale ใช้ manage_sales; สร้าง QR จาก Mini POS ใช้ manage_sales และ receive_payments ร่วมกัน ตาม SR-04
BR-06-03 | สินค้าต้องมีชื่อและราคาขาย; ชื่อไม่ว่างหลัง trim; ความยาวตาม SR-20
BR-06-04 | ราคาขายสินค้าต้องมากกว่า 0 บาท; finite ไม่เกินช่วง NUMERIC(14,2) และไม่เกิน 2 ตำแหน่งทศนิยมตาม SR-10
BR-06-05 | สินค้าที่ปิดการขายต้องไม่สามารถเลือกในรายการขายใหม่; สินค้าปิดขายเลือกได้เฉพาะบันทึกย้อนหลังตาม SR-16
BR-06-06 | การเปลี่ยนราคาหรือชื่อสินค้าต้องไม่กระทบประวัติการขาย; draft ต้องตรวจการเปลี่ยนแปลงก่อน QR; QR ที่ล็อกแล้วและ completed คง snapshot
BR-06-07 | สินค้าที่มีประวัติการขายต้องไม่ถูกลบจนทำให้ข้อมูลเดิมสูญหาย; หากไม่เคยมี Product Master ต้องสร้างด้วย manage_products ก่อน matching; product_id ยังคงบังคับ
BR-06-08 | ระบบไม่จัดการจำนวนสต็อกสินค้า
## 5.2 Sales Management
BR-06-09 | หนึ่งรายการขายเป็นของร้านค้าหนึ่งแห่ง
BR-06-10 | หนึ่งรายการขายมีสินค้าได้หลายรายการ
BR-06-11 | จำนวนสินค้าที่ขายต้องเป็นจำนวนเต็มบวก; ตรวจจำนวนและผลคูณไม่เกินช่วงจัดเก็บ
BR-06-12 | ต้องบันทึกราคาขายและชื่อสินค้า ณ เวลาที่ขาย; ย้อนหลังให้ผู้มี manage_sales ยืนยันชื่อ/ราคาจริง ไม่ใช้ราคาปัจจุบันอัตโนมัติ
BR-06-13 | ยอดรวมก่อนส่วนลดต้องตรงกับผลรวมราคาสินค้า; ผลรวมส่วนลดรายแถวตรงกับส่วนลดรวม และยอดสุทธิแถวรวมตรงหัวรายการ
BR-06-14 | ส่วนลดไม่ติดลบและไม่เกิน subtotal; ยอดสุทธิ Sale Item >= 0 และยอดสุทธิ Sale ที่จะสร้าง QR/ชำระต้อง > 0; จัดสรรส่วนลดในหน่วยสตางค์ตาม SR-09
BR-06-15 | ร้านค้ากำหนดส่วนลดเองโดยไม่คำนวณจาก Siam Today อัตโนมัติ
BR-06-16 | ยอด Dynamic QR ต้องตรงกับยอดสุทธิของรายการขาย; ตรวจยอดและ Revision ก่อนหัก; ก่อนสร้าง QR ตรวจราคา ชื่อ และ availability ล่าสุด; หากเปลี่ยนให้ยืนยัน/แก้ draft ใหม่
BR-06-17 | เมื่อสร้าง Dynamic QR ต้องล็อกสินค้า จำนวน ราคา และส่วนลดของรายการนั้น; ตรวจ revision_no และ QR/Payment ก่อนคืนเป็น draft; ปิด QR ที่ยังใช้ได้ก่อนแก้ไข; เมื่อ QR ล็อกแล้วไม่เปลี่ยน Snapshot อัตโนมัติแม้ Product Master เปลี่ยน
BR-06-18 | รายการขายที่ชำระและ Settlement สำเร็จแล้วห้ามแก้ไขข้อมูลการขายเดิม; Refund ไม่เปลี่ยนข้อมูลขายเดิมหรือ sale_status completed
BR-06-19 | การซื้อสินค้าไม่จำเป็นต้องมีหมายเลขคิว คิวกับ Sale/Payment แยกกัน; ร้านยืนยันรายการกับลูกค้าก่อนเตรียม. ไม่เพิ่ม Sale–Ticket FK หรือรหัสรับสินค้า.
## 5.3 Payment Integration
BR-06-20 | Dashboard รวมเฉพาะการชำระผ่าน E-Wallet ของระบบ
BR-06-21 | รายการขายสำเร็จต้องเชื่อมกับ Payment ที่ชำระและ Settlement สำเร็จ; ใช้ payment_status completed และ settlement_status succeeded ไม่ใช้ completed แทนการได้รับสินค้าจริง; หากไม่ได้รับสินค้าใช้ refund/dispute ตาม SR-08.
BR-06-22 | รายการขายหนึ่งรายการมี Payment สำเร็จได้ไม่เกินหนึ่งรายการ; ห้ามเริ่มใหม่จนทราบผลเดิม; หลัง reversed สร้าง QR ใหม่ใน Sale เดิมได้
BR-06-23 | Payment หนึ่งรายการเชื่อมกับรายการขายได้ไม่เกินหนึ่งรายการ; ตรวจและ Lock Sale/Payment ตาม SR-07
BR-06-24 | Static QR สามารถรับชำระก่อนบันทึกรายละเอียดสินค้าได้
BR-06-25 | การเชื่อม Static QR ต้องตรวจสอบร้านค้า ยอดชำระเดิม และการเชื่อมซ้ำ; ใช้กับ Dynamic QR อิสระที่ไม่มี sale_id ด้วย; ใช้ยอด Payment ก่อน Refund; ตรวจใต้ Lock เดียวกับการคืนเงิน (Sale ก่อน Payment หากมีทั้งคู่); ไม่จัดสรร Amount-Only เดิมไปยังสินค้า; บันทึก Historical Snapshot ตาม SR-16; ตรวจ merchant scope, product_id และยอดต้นฉบับ
BR-06-26 | การเพิ่มรายละเอียดสินค้าภายหลังต้องไม่เพิ่มยอดรับชำระซ้ำ; Gross Sales ใช้ Payment เดิมเพียงครั้งเดียว
BR-06-27 | ห้ามยกเลิกหรือสร้างคำขอชำระใหม่หากยังมีธุรกรรมเดิมที่ไม่ทราบผล; รวม paid ที่รอ Settlement หรือ Reversal; แก้/ยกเลิกได้เมื่อไม่มี QR หรือคำสั่งเดิมที่ยังอาจสำเร็จ
BR-06-28 | Payment ที่ล้มเหลวหรือถูก Reversal ไม่ถือเป็นยอดขายสำเร็จ; reversed คืนยอดแล้วไม่ถือเป็นยอดขาย; paid ที่ยังรอผลไม่ใช่ completed
## 5.4 Refund Management
BR-06-29 | รองรับคืนเต็มจำนวนและบางส่วนตามระบบ 02; รองรับ Item-Based, Amount-Only และ Mixed ตาม SR-09
BR-06-30 | จำนวนสินค้าที่คืนสะสมต้องไม่เกินจำนวนที่ขาย; ตรวจจำนวนสำเร็จสะสม + จำนวนสำรอง + จำนวนอนุมัติใหม่ ไม่เกิน quantity ต้นฉบับ
BR-06-31 | ยอดคืนเงินสะสมต้องไม่เกินยอดชำระเดิม; ตรวจเพดานเงินหลังหักยอดสำเร็จ/สำรองและยอดคำขอ
BR-06-32 | ยอดคืนสินค้าต้องคำนวณจากราคาขายเดิมหลังจัดสรรส่วนลด; ใช้มูลค่าหน่วยตาม q/r และลำดับหน่วยต่อจากจำนวนคืนสำเร็จ; ยอดอนุมัติรายแถวต้องเท่ากับผลรวมหน่วยที่อนุมัติ ไม่เกินยอด/จำนวนที่ร้องขอหรือเพดานคงเหลือ
BR-06-33 | การคืนเงินโดยไม่คืนสินค้าต้องไม่ลดจำนวนสินค้าที่ขาย; ยอด Amount-Only ที่เคยคืนก่อนเชื่อมรายการขายยังคงเดิม; ไม่ลดมูลค่าหน่วยย้อนหลัง
BR-06-34 | ต้องควบคุมคำขอคืนเงินที่กำลังดำเนินการเพื่อป้องกันคืนเกินยอดและจำนวนสินค้า; อนุญาตคำอนุมัติค้างครั้งละหนึ่งต่อ Payment; สำรองยอด/จำนวนของ Refund pending/failed จน succeeded หรือ terminated แน่ชัด
BR-06-35 | นับยอดคืนและจำนวนสินค้าที่คืนเมื่อดำเนินการคืนเงินสำเร็จเท่านั้น; ใช้ refund_approval_items ที่ Refund succeeded ไม่ใช้จำนวนร้องขอ; ยอดคืนรายแถวเป็นศูนย์ได้เฉพาะรวมกับ Refund ที่ยอดรวม > 0; ไม่สร้าง Refund ศูนย์แยก
BR-06-36 | ไม่แก้ไขหรือลบรายการขายเดิมเพื่อบันทึกการคืนเงิน; ไม่เปลี่ยนคำขอ/Approval เดิมหรือแปลง Amount-Only เป็นคืนสินค้าอัตโนมัติ
## 5.5 Dashboard & Access Control
BR-06-37 | รายงานยอดรับชำระต้องมาจาก Payment ที่เข้าเงื่อนไขสำเร็จ; ใช้ SR-18; aggregate แยกก่อน JOIN และตรวจสิทธิ์รายร้าน
BR-06-38 | สินค้าขายดีต้องคำนวณจากรายการสินค้าที่เชื่อมกับการขายสำเร็จ; ใช้ SR-18; aggregate แยกก่อน JOIN และตรวจสิทธิ์รายร้าน
BR-06-39 | ยอดเงินที่โอนเข้าบัญชีร้านค้าต้องตรวจสอบจาก Settlement; ใช้ SR-18; aggregate แยกก่อน JOIN และตรวจสิทธิ์รายร้าน
BR-06-40 | ยอดชำระคืนค่าใช้จ่ายกลุ่มต้องไม่นับเป็นยอดขายร้านค้า; ใช้ SR-18; aggregate แยกก่อน JOIN และตรวจสิทธิ์รายร้าน
BR-06-41 | สถิติคิวต้องมาจากข้อมูล Queue Management ของร้านค้า; ใช้ SR-18; aggregate แยกก่อน JOIN และตรวจสิทธิ์รายร้าน
BR-06-42 | ระยะเวลาให้บริการเฉลี่ยคำนวณจากคิวที่ Completed และมีเวลาเริ่มกับสิ้นสุดครบ; ใช้ SR-18; aggregate แยกก่อน JOIN และตรวจสิทธิ์รายร้าน
BR-06-43 | เจ้าของและพนักงานเห็นรายงานเมื่อมี view_merchant_reports ของร้านเป้าหมาย; สิทธิ์ปฏิบัติงานหน้าร้านไม่ให้สิทธิ์รายงานการเงินทั้งหมดโดยอัตโนมัติ; ร้าน suspended ดูประวัติเดิมได้ตามสิทธิ์ SR-06; ใช้ SR-18; aggregate แยกก่อน JOIN และตรวจสิทธิ์รายร้าน
BR-06-44 | รายงานต้องไม่ใช้ยอดขายสุทธิแทนกำไรของร้านค้า; ใช้ SR-18; aggregate แยกก่อน JOIN และตรวจสิทธิ์รายร้าน
# 6. Business Processes
## 6.1 Product Management & Mini POS
ร้านค้าสร้างเมนูและราคา กำหนดสถานะพร้อมขาย → เลือกสินค้าและจำนวน → คำนวณยอดก่อนส่วนลด → ระบุส่วนลดด้วยตนเอง → ตรวจยอดสุทธิ → สร้างรายการขายและ Dynamic QR → สมาชิกตรวจสอบและยืนยันชำระจาก Wallet → ระบบ 02 ดำเนินการ Payment และ Settlement → เมื่อทั้งสองสำเร็จ เชื่อม Payment และบันทึก sales เป็น completed → Dashboard แสดงยอดและสินค้าโดยอัตโนมัติ; ใช้ SR-07/09/10 ตรวจยอดและ revision, ล็อกก่อน QR, ห้ามชำระซ้ำขณะ pending/paid หรือ Reversal ยังไม่เสร็จ; หาก reversed แล้วสร้าง QR ใหม่ใน Sale เดิมได้; คืน draft ได้เมื่อปิด QR เดิมและยืนยันผลเดิมสิ้นสุด.
ตัวอย่าง Mini POS: ข้าวกะเพราไก่ 50 บาท ไข่ดาว 10 บาท น้ำดื่ม 10 บาท รวม 70 บาทก่อนส่วนลด. ไม่มีขั้นตอนบันทึกยอดขายซ้ำหลังชำระสำเร็จ
หาก QR หมดอายุหรือยกเลิก ให้ตรวจผลธุรกรรมเดิมก่อนสร้าง QR ใหม่หรือปลดล็อกกลับไปแก้ไขรายการ. ห้ามทำให้ Order เดียวถูกชำระสำเร็จซ้ำ
## 6.2 Static QR & Retrospective Matching
สมาชิกสแกน Static QR ของร้านและระบุยอด → Payment และ Settlement สำเร็จ → แสดงยอดรับชำระใน Dashboard ทันทีโดยไม่ต้องมี sales → ร้านค้าระบุสินค้าที่ขายภายหลัง → ตรวจร้านค้า ยอดชำระเดิม และยังไม่ถูกเชื่อม → บันทึกและเชื่อมรายการขายหนึ่งรายการกับ Payment เดิม; รวม Dynamic QR อิสระที่ไม่มี sale_id; ยอดเชื่อมเท่ากับ Payment.amount ก่อน Refund, ภายใต้ Lock ร่วมกับการอนุมัติ Refund; Amount-Only เดิมไม่ถูกจัดสรรให้สินค้า.
ยอดรวมทางการเงินมาจาก Payment ไม่ใช่ผลรวม Payment บวก sales; การเชื่อมรายละเอียดสินค้าไม่สร้างยอดรับชำระใหม่. ก่อนเชื่อม ไม่นับในจำนวนสินค้าขายดี; แสดงเป็น Unmatched Payment
Static QR และ Dynamic QR ที่ไม่ได้สร้างจาก Mini POS ยังทำงานตามระบบ 02 เดิม. ข้อมูลการขายย้อนหลังต้องสะท้อนชื่อ ราคา และจำนวน ณ เวลาขายจริง ไม่ใช้ราคาปัจจุบันโดยอัตโนมัติเมื่อไม่ตรงกับประวัติ; สินค้าปิดขายเลือกเฉพาะย้อนหลัง; ถ้าไม่มี Product Master ให้ผู้มี manage_products สร้างก่อน; manage_sales ใช้กรอก snapshot ที่ขายจริงและเชื่อม Payment ตาม SR-16/09.
## 6.3 Price Snapshot & Manual Discount
merchant_products เก็บชื่อและราคาปัจจุบัน; sale_items เก็บชื่อและราคาที่ขายจริงเป็น snapshot. ตัวอย่าง ราคาปัจจุบันเปลี่ยนจาก 50 เป็น 60 บาท แต่รายการขายเดิมยังคง 50 บาท; ก่อนสร้าง QR จาก draft ตรวจชื่อ ราคา และ availability ล่าสุด; หากเปลี่ยนให้ร้านยืนยัน/คำนวณใหม่ หากปิดขายให้แก้รายการก่อน; หลัง QR ล็อกคง snapshot ตาม SR-07.
Order discount เป็นส่วนลดที่ร้านระบุเอง ไม่เชื่อมกับ promotions ของระบบ 03 โดยอัตโนมัติ. subtotal_amount = ผลรวม unit_price × quantity; total_amount = subtotal_amount − discount_amount; ยอดสุทธิต้องมากกว่า 0
## 6.4 Discount Allocation & Rounding
กระจายส่วนลดรวมตามสัดส่วน subtotal ของสินค้าแต่ละรายการ ในหน่วยสตางค์: คำนวณส่วนลดตามสัดส่วนแบบแม่นยำ ปัดลงทุกแถว แล้วแจกเศษสตางค์ที่เหลือตามเศษทศนิยมจากมากไปน้อย ใช้ sale_item_id เป็นตัวตัดสินเมื่อเศษเท่ากัน. ผลรวมส่วนลดทุกแถวต้องตรงกับส่วนลดรวม
ตัวอย่างสินค้า 50, 40, 10 บาท รวม 100 บาท ส่วนลด 10 บาท → ส่วนลดรายแถว 5, 4, 1 บาท → ราคาสุทธิ 45, 36, 9 บาท รวม 90 บาท; หากคืนสินค้าราคาเดิม 40 บาท เพดานจากราคาสุทธิคือ 36 บาท และต้องไม่เกินยอดคืนที่เหลือ
กรณีแถวขายหลายหน่วย: ยอดสุทธิ T สตางค์ หาร n ได้ q=floor(T/n), r=T mod n; หน่วย 1..r มีมูลค่า q+1 ที่เหลือ q. ครั้งถัดไปใช้ช่วงหน่วยหลังจำนวนคืนสำเร็จสะสม; ต่อ Payment มีคำอนุมัติค้างครั้งละหนึ่งรายการ จองยอด/จำนวนจน succeeded หรือ terminated แน่ชัด. ยอดอนุมัติไม่เกินคำขอ/เพดานคงเหลือ; ไม่อนุมัติหากยอดคืนสินค้าเกินเพดานหลัง amount-only. ยอดอนุมัติรายแถวเท่ากับผลรวมหน่วยที่อนุมัติจริงตามลำดับ; หากเพดานไม่พอให้ลดจำนวนที่อนุมัติเมื่อทำได้ตามคำขอ หรือปฏิเสธพร้อมเหตุผล ไม่ลดราคาต่อหน่วยย้อนหลัง. ยอดแถวศูนย์รวมกับ Refund ที่ยอดรวม > 0 เท่านั้น. ตาม SR-09.
## 6.5 Refund Details
ใช้ refund_requests และ refunds ของระบบ 02: ตรวจสิทธิ์และเงื่อนไขเดิม → ระบุรายละเอียดคืนสินค้าและจำนวน หรือยอดคืนเฉพาะเงิน → ตรวจยอดและจำนวนที่คืนสะสมรวมรายการที่กำลังดำเนินการ → พิจารณาและสร้างคำอนุมัติ/รายละเอียดอนุมัติ/Refund ภายใต้ lock Payment → เรียกคืนเงินจำลองผ่าน refund_attempts → เมื่อสำเร็จอัปเดตยอด Wallet และ Ledger ตามระบบ 02; ใช้สูตรยอดคำขอ/อนุมัติ SR-09 เดียวกันทั้งร้านและ Admin; ไม่แก้คำขอต้นฉบับ; นับยอดและจำนวนจริงเมื่อ succeeded.
ยอดคำขอคืนรวม = SUM(refund_request_items.refund_amount) + amount_only_refund; การคืนสินค้าใช้ราคาสุทธิเดิมและควบคุมเพดานจำนวนและยอด. การคืนเฉพาะเงิน เช่น ชดเชยอาหารล่าช้า 10 บาท ไม่ลดจำนวนสินค้าที่ขาย
ใช้ refund_approvals และ refund_approval_items โดยคงคำขอเดิม; ดำเนินคืนผ่าน refunds/refund_attempts. รายงานจำนวนคืนจาก approval items เฉพาะ Refund succeeded; ไม่แก้ sales/sale_items เดิม.
หากยังไม่มี sale_items เช่น Static QR ที่ยังไม่เชื่อมรายละเอียด ให้รองรับการคืนตามจำนวนเงินของระบบ 02; ไม่อนุมานจำนวนสินค้าที่คืนย้อนหลังโดยอัตโนมัติ
# 7. Logical Data Model & Preliminary Data Dictionary
นำ merchants, users, merchant_staff, merchant_qr_codes, payments, settlements, refund_requests, refunds และข้อมูลคิวจากระบบเดิมมาใช้; เพิ่ม Entity ใหม่ 5 รายการ. PK = Primary Key; FK = Foreign Key; UQ = Unique; ? = Nullable; ยังไม่ใช่ Physical Schema
## merchant_products
ข้อมูลสินค้าและเมนูปัจจุบันของร้านค้า
product_id (PK), merchant_id (FK → merchants), product_name, unit_price, is_available, created_at, updated_at
## sales
ข้อมูลหัวรายการขายหรือ Order
sale_id (PK), merchant_id (FK → merchants), created_by_user_id (FK → users), payment_id (FK → payments, UQ, ?), subtotal_amount, discount_amount, total_amount (derived), sale_status, revision_no, created_at, completed_at (?), updated_at
## sale_items
รายละเอียดสินค้าและราคาที่ขายจริง
sale_item_id (PK), sale_id (FK → sales), product_id (FK → merchant_products), product_name_snapshot, unit_price, quantity, subtotal_amount (derived), discount_amount, total_amount (derived)
## refund_request_items
รายละเอียดสินค้าและจำนวนในคำขอคืนเงิน
refund_request_item_id (PK), refund_request_id (FK → refund_requests), sale_item_id (FK → sale_items), return_quantity, refund_amount, created_at
refund_approval_items
refund_approval_item_id (PK), refund_approval_id (FK → refund_approvals), refund_request_item_id (FK → refund_request_items), approved_return_quantity, approved_refund_amount, created_at; UNIQUE (refund_request_item_id). ต้องอยู่ในคำขอเดียวกันและไม่เกินจำนวน/ยอดคำขอ; อ่าน sale_item_id ผ่าน refund_request_items.
ขยาย Entity เดิมในระบบ 02: merchant_qr_codes.sale_id (FK → sales, Nullable), refund_requests.amount_only_refund (จำนวนเงินคืนที่ไม่เกี่ยวกับสินค้า). ไม่สร้าง Payment, Settlement, Refund หรือ Dashboard Entity ซ้ำ
# 8. Merchant Dashboard: Logical ERD
Relationship specification (Crow’s Foot): 1 = หนึ่ง; 0..1 = อาจไม่มีหรือหนึ่ง; 0..N = อาจไม่มีหรือหลาย
merchants (1) → merchant_products (0..N) : owns
merchants (1) → sales (0..N) : records
users (1) → sales (0..N) : creates
sales (1) → sale_items (0..N) : contains
merchant_products (1) → sale_items (0..N) : sold_as
sales (0..1) ↔ payments (0..1) : paid_by; completed ต้องเชื่อม Payment สำเร็จหนึ่งรายการ
sales (0..1) → merchant_qr_codes (0..N) : generates
merchant_qr_codes (1) → payments (0..N) : receives
payments (1) → settlements (0..1) : settles
payments (1) → refund_requests (0..N) : has
refund_requests (1) → refund_approvals (0..1); refund_approvals (1) → refunds (1) หลัง commit; refund_approvals (1) → refund_approval_items (0..N); refund_request_items (1) → refund_approval_items (0..1).
refund_requests (1) → refund_request_items (0..N) : includes
sale_items (1) → refund_request_items (0..N) : returns
สินค้ากับรายการขายเป็น M:N ผ่าน sale_items ซึ่งเก็บจำนวน ราคา และชื่อ snapshot; รายการขายที่ยังเป็น draft อาจยังไม่มีสินค้า แต่ก่อนสร้าง Dynamic QR หรือบันทึกการเชื่อม Static QR ต้องมีรายละเอียดตามกฎที่อนุมัติ
Order หนึ่งอาจสร้าง Dynamic QR หลายครั้ง แต่มี Payment สำเร็จได้ไม่เกินหนึ่งรายการ; QR ที่เชื่อม sale_id ต้องเป็น Dynamic QR. Payment ที่ไม่เชื่อม sale_id ผ่าน QR เช่น Static QR ยังรับชำระได้ตามเดิม
# 9. Sale Lifecycle, Metrics, Constraints & Normalization
## 9.1 Sale Status & Lifecycle
draft: กำลังเลือกสินค้า; awaiting_payment: สร้าง QR และรอผลชำระ; completed: Payment และ Settlement สำเร็จ; cancelled: ยกเลิกรายการขาย
draft → awaiting_payment → completed; draft หรือ awaiting_payment → cancelled ตามเงื่อนไข. awaiting_payment → draft ได้เมื่อ QR เดิมและธุรกรรมที่เกี่ยวข้องสิ้นสุดและไม่สามารถทำให้เกิดผลสำเร็จภายหลังได้แล้ว
การคืนเงินไม่เปลี่ยน completed กลับเป็น draft/cancelled; แสดงผลคืนจาก refunds. การสร้างรายการขายเพื่อเชื่อม Static QR ที่สำเร็จแล้วให้ตรวจสอบและบันทึก completed โดยไม่สร้างธุรกรรมชำระใหม่
## 9.2 Dashboard Metrics
Gross Sales: ผลรวมยอด Payment ที่ชำระและ Settlement สำเร็จ ก่อนหักคืนเงิน แต่หลังส่วนลดแล้ว; ไม่รวม failed/reversed หรือ group_repayments
Total Refunds: ผลรวมยอด Refund ที่สำเร็จ; Net Sales = Gross Sales − Total Refunds; Settlement Amount: ผลรวม Settlement ที่สำเร็จ (ยอดโอนเข้าร้านก่อนหักการคืนเงินภายหลัง); Transaction Count: จำนวน Payment ที่เข้าเงื่อนไขสำเร็จ
Product Units Sold: ผลรวม sale_items.quantity จากการขายสำเร็จ; Net Product Units = จำนวนขาย − ผลรวม refund_approval_items.approved_return_quantity ที่ Refund สำเร็จ; Best-Selling Products: จัดอันดับจำนวนขายสุทธิ; ไม่ใช้ amount-only refund ลดจำนวนสินค้า
Unmatched Payments: Payment สำเร็จที่ยังไม่มีรายละเอียดขายเชื่อม; แสดงจำนวนและยอดเงิน แยกจากความครบถ้วนของรายงานสินค้า. ตัวอย่างยอดขายรวม 5,000 บาท คืนเงิน 200 บาท สุทธิ 4,800 บาท; หากยังไม่ระบุสินค้า 500 บาท ยอดที่มีรายละเอียดสินค้า 4,500 บาท การเชื่อมไม่เปลี่ยนยอดขายรวม
Queue Metrics: จำนวน completed, cancelled, no_show จาก queue_tickets ของร้านค้า; Average Service Time = ค่าเฉลี่ย completed_at − service_started_at ของคิว completed ที่มีเวลาครบ. ไม่ใช้จำนวนคิวแทนจำนวนรายการขาย
Period Filter: ใช้เวลาที่ Payment เสร็จสมบูรณ์, Refund สำเร็จ และ Settlement สำเร็จตามเหตุการณ์แต่ละประเภท; ยอดขายสุทธิรายวันอาจติดลบจากคืนเงินของวันก่อน. รายงานจำนวนคืนสินค้าให้ใช้เหตุการณ์คืนสำเร็จเช่นเดียวกัน; ระบุช่วงเวลาและความครบถ้วนของข้อมูลสินค้าให้ชัดเจน; ใช้ payment.completed_at เป็นวันที่ขายย้อนหลัง; Net Units อาจติดลบ; คิวรับตาม requested_at และ terminal ตาม history, ค่าเฉลี่ยใช้ completed_at; ไม่มีตัวอย่างให้แสดงไม่มีข้อมูล
ใช้ Asia/Bangkok; รายการขายที่เชื่อมย้อนหลังนับตาม payments.completed_at เดิม; Aggregate แยกก่อน JOIN ป้องกันยอดซ้ำ.
Dashboard คำนวณจากแหล่งข้อมูลจริง ไม่จำเป็นต้องมีตาราง dashboard; ใช้สิทธิ์ของร้านค้าและพนักงานจากระบบ 01
## 9.3 Constraints & Integrity
PK/FK/NOT NULL ตามความจำเป็น; UNIQUE sales.payment_id เมื่อไม่เป็น NULL; UNIQUE (refund_request_id, sale_item_id) ใน refund_request_items; CHECK quantity > 0 และเป็นจำนวนเต็ม, unit_price > 0, return_quantity > 0 และเป็นจำนวนเต็ม, discount_amount >= 0, total_amount > 0 ใน sales; ยอดคืนและยอดสุทธิรายแถวต้องไม่ติดลบ
ตรวจยอด subtotal และส่วนลดของ header เท่ากับผลรวมรายละเอียด; ตรวจ sale_items.total_amount = subtotal_amount − discount_amount; ตรวจราคาขายเดิมและสถานะสินค้าเมื่อสร้างรายการใหม่. ใช้ NUMERIC(14,2) ตามระบบ 02 และคำนวณการจัดสรรเศษด้วยหน่วยสตางค์
Cross-Table Validation: สินค้า รายการขาย QR และ Payment ต้องเป็นของร้านเดียวกัน; ยอดสุทธิ sales ตรงกับ Payment; refund_request_items ต้องอ้าง sale_items ของ Payment ต้นทาง; ตรวจยอดคืนรวมและจำนวนที่คืน รวมรายการที่กำลังดำเนินการ
Database Transaction + Row-Level Locking: ล็อก sales ก่อนเริ่ม Payment ผ่าน QR ที่เชื่อม Order และตรวจธุรกรรมเดิมของ QR ทุกใบที่เกี่ยวข้อง; ตรวจและป้องกันการชำระซ้ำทั้งระดับ Order และ QR. ไม่อาศัย UNIQUE sales.payment_id เพียงอย่างเดียว
เชื่อม Payment ที่สำเร็จและอัปเดต sale_status ร่วมกันภายใต้การควบคุม concurrency; ตรวจ Static QR ไม่ถูกเชื่อมซ้ำ; ล็อก Payment และรายการสินค้าที่เกี่ยวข้องก่อนสำรองยอด/จำนวนคืน; ยังคง Idempotency, Ledger และกฎ Settlement/Reversal เดิมจากระบบ 02
การดำเนินการคืนเงินใช้ยอดที่อนุมัติจริงและบันทึกผลสำเร็จเพียงครั้งเดียว. ห้ามเริ่มคำขอใหม่ที่เสี่ยงให้เงินคืนหรือจำนวนคืนเกินเพดาน
## 9.4 Normalization
แยก Master Data (merchant_products), Transaction Header (sales), Transaction Detail (sale_items) และรายละเอียดคืนสินค้า (refund_request_items). ไม่เก็บรายชื่อสินค้าหลายรายการในคอลัมน์เดียว
Phase 5: คง product_name_snapshot, unit_price และส่วนลดที่จัดสรร ณ เวลาขาย; sale_items.subtotal_amount = quantity × unit_price; sale_items.total_amount = quantity × unit_price − discount_amount; sales.total_amount = subtotal_amount − discount_amount เป็น Derived Attributes. คง header subtotal/discount ที่ยืนยันแล้ว ตรวจผลรวมรายละเอียดก่อนล็อกและสร้าง QR. เลือก generated column หรือ query ใน Physical Design; ไม่อ้างว่า generated column ทำให้ FD หายไป.
# 10. Cross-System Dependencies, Extensions & Open Items
## 10.1 System 02: Payment Integration Extension
เพิ่ม merchant_qr_codes.sale_id (Nullable FK → sales) สำหรับ Dynamic QR ของ Mini POS; Static QR และ Dynamic QR อิสระคงค่า NULL. เพิ่ม refund_requests.amount_only_refund เพื่อแยกยอดที่คืนโดยไม่คืนสินค้า; คำขอเดิมที่ไม่ระบุสินค้าใช้ยอดคืนเฉพาะเงิน
เพิ่มความสัมพันธ์ sales ↔ payments และ sales → merchant_qr_codes, refund_requests → refund_request_items. คงกฎการชำระจาก Wallet, Settlement, Automatic Reversal, กรอบเวลาคืนเงิน และ wallet_transactions.group_repayment จาก V1.1
ปรับแท็บ 02 เป็น Version 1.2 เฉพาะ QR, Refund Details และการเชื่อม Order ตามการอนุมัติระบบ 06; ไม่เพิ่ม Entity ใหม่ซ้ำในระบบ 02 Phase 2 ปัจจุบัน 02 V1.4 เพิ่ม refund_approvals และ refund_attempts; 06 V1.1 เพิ่ม refund_approval_items.
## 10.2 Other Dependencies
01 User & Access Management: ใช้ร้านค้า พนักงาน และสิทธิ์เดิม; 03 Siam Today: โปรโมชันเป็นข้อมูลประชาสัมพันธ์ ไม่เชื่อมสินค้า/คำนวณส่วนลดอัตโนมัติ
04 Queue Management: อ่านข้อมูลสถิติคิวเดิม ไม่เพิ่ม queue_ticket_id ใน sales เพราะไม่ได้กำหนดให้คิวหนึ่งคิวเท่ากับ Order หนึ่งรายการ; การซื้อโดยไม่รับคิวยังคงทำได้
05 Group Expense Management: ไม่นับ group_repayments หรือข้อมูล group_expenses เป็นยอดขายร้านค้า; 07 Administration: ตรวจสอบรายการขายและธุรกรรมตามสิทธิ์
## 10.3 Assumptions & Open Items
ข้อออกแบบที่อนุมัติ: Mini POS เป็นกระบวนการหลัก, Static QR เชื่อมสินค้าภายหลัง, snapshot ชื่อ/ราคา, ส่วนลดจัดสรรตามสัดส่วนและเศษสตางค์, ล็อกข้อมูลหลังสร้าง QR, แยกคืนสินค้าและคืนเฉพาะเงิน, ใช้เวลาตามเหตุการณ์ในรายงาน
Phase 2 Resolution (OI-01,03,05,09–10,18–19,21): คำอนุมัติ/รายละเอียดอนุมัติแยกคำขอ; เศษสตางค์ตามลำดับและเพดานสะสม; เงินคืนก่อนเชื่อมสินค้าคง amount-only. เชื่อม Static/Dynamic QR อิสระสำเร็จของร้านเดียวกัน ยังไม่เชื่อม ยอดตรง Payment ก่อน Refund; Mini POS ใช้ Order เดิม. Staff อ่านรายงานตาม permission รายร้าน. ตรวจ revision_no ของ sales ก่อนชำระ; รายงานใช้เวลาธุรกรรมเดิมและ aggregate แยกก่อน JOIN.
ข้อจำกัด: รายงานสินค้าไม่ครบหากยังมี Payment ที่ไม่ระบุรายการขาย; ยอดขายสุทธิไม่ใช่กำไร; ไม่สามารถระบุผลโปรโมชันโดยอัตโนมัติหรืออนุมานจำนวนขายจากข้อความคิว
นอกขอบเขต: สต็อก ต้นทุน กำไร ภาษี บัญชีเต็มรูปแบบ การจัดซื้อวัตถุดิบ การขายเงินสดหรือช่องทางภายนอก และการตัดเงินจริง
แหล่งข้อมูล: บทที่ 1 หัวข้อ 2.5 บทที่ 2 แนวทางแก้ไข ระบบ 01–05 และการตัดสินใจ Step 1–4 ของระบบ 06

## V5.1 Merchant oversight clarification (13 ธันวาคม 2569)

ร้านรับผิดชอบการขาย รับชำระและคิวของตนเอง. Admin ตรวจข้อมูลการขายเฉพาะกรณีจำเป็นตาม monitor_merchant_sales และ scope/เหตุผล; ไม่โหลดรายการขายทุกร้านโดยปริยาย. คง Owner/Staff และ Business Rules เดิม; ดู Section 19. V5.1.1 ตรวจผลเงินจากระบบ ไม่ใช้สลิปเพียงอย่างเดียว; คง Mini POS/QR/Refund เดิม. ไม่เพิ่ม fulfillment tracking/Pre-order; ข้อพิพาทใช้ reference และหลักฐานเดิม.
