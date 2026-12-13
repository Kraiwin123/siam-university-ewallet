# 05 Group Expense Management
Functional & Logical Database Design | Version 1.7
สถานะปัจจุบัน V5.1.1 (14 ธันวาคม 2569): คง UI 34 หน้าจอและ Logical V2; ใช้ Integrated Design Section 19 และข้อชี้แจงท้ายแท็บนี้. ข้อกำหนดแบบระบบไม่เท่ากับฟังก์ชันที่ต้นแบบจำลองครบ; ไม่แก้ SQL/Backend. ประวัติ: Correction Phase 5 อนุมัติ P5-01–05; ใช้ Logical Design V2 และข้อชี้แจง Section 18 สำหรับ UX Handoff แบบมีเงื่อนไข; คง Version และข้อกำหนดระบบเดิม; ยังไม่ปิด Findings ต้นฉบับราย ID ครบ ไม่ปรับ SQL/Backend และไม่ทดสอบ Runtime. ประวัติ: Correction Phase 4 (CF-16–21 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; Logical Design V2; รอ Final Verification & UX Handoff (Phase 5); Physical SQL/Runtime/Implementation ยังไม่ปรับหรือทดสอบ. ประวัติ: Correction Phase 3 (CF-10–15 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; Correction Phase 2 (CF-07–09 และ CF-20 ส่วนการเงินที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; Correction Phase 1 (CF-01–06 ส่วนที่เกี่ยวข้อง) อนุมัติ 26 พฤศจิกายน 2569; อนุมัติให้บันทึก; Step 3 วิเคราะห์และเฉลยโดย AI ตามคำขอผู้จัดทำ; ข้ามแบบทดสอบ Step 5; Logical ERD เป็นฉบับแยกระบบก่อนรวมทั้งโครงงาน (ประวัติเดิม); รอ Correction Phase 4–5 และตรวจความสอดคล้องฉบับสุดท้าย. Logical Design เพิ่ม group_ownership_transfers; ERD และ Physical Schema เดิมรอ Synchronization.
# 1. System Objective
ช่วยสมาชิกมหาวิทยาลัยจัดการค่าใช้จ่ายร่วมกัน ทั้งภายในและภายนอกมหาวิทยาลัย เช่น ค่าอาหาร อุปกรณ์ทำงานกลุ่ม และการเดินทาง โดยมีผู้สำรองจ่ายหนึ่งคนต่อรายการ ระบบคำนวณส่วนแบ่งและติดตามเงินคืน
รองรับ Equal Split และ Item-Based Split โดยสินค้าแต่ละรายการเลือกสมาชิกที่รับผิดชอบร่วมกันได้. สมาชิกตรวจสอบและยืนยันชำระเต็มยอดส่วนแบ่งผ่านบัตรที่ผูกไว้แบบจำลอง จากนั้นเพิ่มยอดเข้า Wallet ผู้สำรองจ่ายเมื่อยืนยันผลสำเร็จ
# 2. Actors
Group Owner: สร้างกลุ่ม เชิญสมาชิก จัดการข้อมูลและปิดกลุ่มตามเงื่อนไข
Group Member: ตอบรับคำเชิญ บันทึกค่าใช้จ่ายที่ตนสำรองจ่าย ตรวจสอบส่วนแบ่งและแจ้งปัญหา
Payer: ผู้สำรองจ่ายและผู้รับเงินคืน; Debtor: ผู้มีส่วนแบ่งที่ต้องชำระคืน ทั้งสองเป็นบทบาทตามรายการ ไม่สร้าง Role ระบบ 01 เพิ่ม
Payment Service Simulator: จำลองการตัดบัตรและตรวจสอบผล
Administrator: ตรวจสอบธุรกรรมและช่วยจัดการข้อพิพาทตามสิทธิ์
# 3. Approved Design Decisions
D-05-01 | หนึ่งกลุ่มมีค่าใช้จ่ายหลายรายการ
D-05-02 | สมาชิกต้องตอบรับคำเชิญก่อนเข้าร่วม
D-05-03 | สมาชิกบันทึกค่าใช้จ่ายที่ตนสำรองจ่ายเองได้
D-05-04 | รองรับหารเท่ากันและแบ่งตามรายการสินค้า
D-05-05 | สินค้าหนึ่งรายการหารเท่ากันระหว่างสมาชิกหลายคนที่เลือกได้
D-05-06 | ชำระเต็มยอดส่วนแบ่งของแต่ละรายการค่าใช้จ่าย ไม่ทยอยชำระ
D-05-07 | แก้ไขหรือยกเลิกได้ก่อนเริ่มกระบวนการชำระคืนครั้งแรก หลังจากนั้นห้ามแก้ยอดเดิมโดยตรง
D-05-08 | ยืนยันตัดบัตรจำลองโดยตรงและเพิ่มยอดเข้า Wallet ผู้สำรองจ่าย
D-05-09 | สมาชิกตรวจสอบยอดและยืนยันตอนชำระเงิน พร้อมแจ้งผู้สำรองจ่ายหากข้อมูลผิด
D-05-10 | ต้องจัดการทั้งยอดต้องชำระและยอดที่ต้องได้รับคืนก่อนออกจากกลุ่ม
D-05-11 | เมื่อมีข้อพิพาท open ก่อนหรือหลังเริ่มชำระ ให้ระงับการเริ่ม Repayment ใหม่; ตรวจผล Pending เดิมตามจริง ไม่แก้ยอดที่ล็อกหรือคืนเงินอัตโนมัติ; Debt Waiver ทั้งส่วนแบ่ง unpaid ของ expense locked ตาม OI-11 และ SR-14/15.
# 4. Functional Requirements
## 4.1 Group Management
FR-05-01 | Create Group: สร้างกลุ่มค่าใช้จ่าย; สร้าง Owner เป็น active membership พร้อมกัน
FR-05-02 | Edit Group: แก้ไขข้อมูลกลุ่ม; Owner จัดการกลุ่มตาม SR-13; ไม่เปลี่ยน Owner โดยตรง
FR-05-03 | Invite Member: เชิญสมาชิกเข้าร่วมกลุ่ม; กลุ่ม/ผู้เชิญมีสิทธิ์และ active; ผู้เชิญหรือ Owner ยกเลิก pending ได้
FR-05-04 | Respond to Invitation: ตอบรับหรือปฏิเสธคำเชิญ; ตรวจกลุ่ม บัญชี และ active membership ล่าสุด; accepted สร้าง membership ใหม่หากยังไม่มี active
FR-05-05 | View Group Members: ตรวจสอบรายชื่อสมาชิก; จำกัดข้อมูลสมาชิกปัจจุบันและประวัติตาม SR-13/14
FR-05-06 | Leave Group: ออกจากกลุ่มตามเงื่อนไข; ตรวจหนี้/ยอดรับ/Draft/Pending/ข้อพิพาท; Owner โอนสิทธิ์หรือปิดก่อนออก
FR-05-07 | Validate Outstanding Balance: ตรวจสอบยอดค้างก่อนออกจากกลุ่ม; ตรวจทั้งยอดที่ต้องจ่ายและได้รับ รวม Draft/Pending/ข้อพิพาทที่เกี่ยวข้อง
FR-05-08 | Close Group: ปิดกลุ่มเมื่อไม่มีภาระค้างชำระ; Owner ปิดเมื่อไม่มีภาระและจัดการ Draft/ข้อพิพาท; ยกเลิก pending invitation/transfer
## 4.2 Expense Management
FR-05-09 | Create Expense: บันทึกรายการค่าใช้จ่าย; ผู้สำรองจ่ายบันทึกเองและต้องเป็นสมาชิกปัจจุบัน
FR-05-10 | Add Expense Items: เพิ่มรายการสินค้า จำนวน และราคา
FR-05-11 | Specify Purchase Source: ระบุแหล่งซื้อสินค้าทั้งในและนอกระบบ; ระบุ merchant_id หากร้านในระบบ หรือ purchase_source_name ไม่ว่างหากร้านภายนอก
FR-05-12 | Attach Purchase Evidence: แนบหลักฐานการซื้อ; หลักฐานหนึ่งไฟล์ไม่บังคับและตรวจสิทธิ์ก่อนอ่าน
FR-05-13 | Edit Expense: แก้ไขค่าใช้จ่ายก่อนเริ่มชำระคืน; แก้ก่อน attempt แรกและ locked_at ยัง NULL; คำนวณ/ยืนยัน revision ใหม่แบบ atomic
FR-05-14 | Cancel Expense: ยกเลิกค่าใช้จ่ายตามเงื่อนไข; ยกเลิก draft/confirmed ก่อนเริ่ม attempt ตาม SR-14; จัดการข้อพิพาทให้สิ้นสุด
FR-05-15 | Confirm Expense: ยืนยันรายการค่าใช้จ่ายและส่วนแบ่ง; ตรวจสมาชิกและผลรวมก่อนยืนยัน; เพิ่ม revision_no เมื่อแก้ข้อมูลที่ยืนยัน
FR-05-16 | View Expense Details: ตรวจสอบรายละเอียดค่าใช้จ่าย; ผู้เกี่ยวข้องดูข้อมูลและหลักฐานที่จำเป็นตามสิทธิ์
## 4.3 Expense Allocation
FR-05-17 | Select Split Method: เลือกวิธีแบ่งค่าใช้จ่าย
FR-05-18 | Select Participants: เลือกสมาชิกที่เกี่ยวข้อง; เลือก membership active ของกลุ่มและไม่ซ้ำ user_id
FR-05-19 | Calculate Equal Split: คำนวณส่วนแบ่งเท่ากัน
FR-05-20 | Assign Item Participants: กำหนดผู้รับผิดชอบสินค้าแต่ละรายการ; ผู้รับผิดชอบ Item ต้องอยู่ในชุดสมาชิกปัจจุบันที่เกี่ยวข้อง
FR-05-21 | Calculate Item-Based Split: คำนวณส่วนแบ่งตามรายการสินค้า
FR-05-22 | Validate Allocation: ตรวจสอบยอดแบ่งรวมให้ตรงกับค่าใช้จ่าย; ตรวจผลรวมและหนึ่ง share ต่อ user_id ใน expense
FR-05-23 | Calculate Repayment Amount: คำนวณยอดที่สมาชิกแต่ละคนต้องชำระคืน; ใช้หน่วยสตางค์และกฎจัดสรรเดิมตาม SR-10
## 4.4 Repayment Management
FR-05-24 | View Outstanding Debts: ตรวจสอบยอดที่ต้องชำระคืน; แยก unpaid/pending/paid/waived; ไม่ถือ pending เป็นเงินรับจริง
FR-05-25 | Select Payment Card: เลือกบัตรที่ผูกไว้จากระบบ 02
FR-05-26 | Confirm Repayment: ตรวจสอบยอดและยืนยันชำระคืน; ตรวจยอดตรงกับส่วนแบ่งล่าสุดที่ล็อกและบัตร active ก่อนเริ่ม ตาม SR-07/10; ตรวจ revision_no ล่าสุด, ไม่มีข้อพิพาท open และ share unpaid ก่อนเริ่ม
FR-05-27 | Process Card Payment: จำลองการตัดเงินจากบัตร
FR-05-28 | Credit Payer's Wallet: เพิ่มยอดเข้า Wallet ของผู้สำรองจ่าย
FR-05-29 | Update Repayment Status: อัปเดตสถานะการชำระคืน; แสดง pending เมื่อยังไม่ทราบผล; failed แน่ชัดคืน share เป็น unpaid
FR-05-30 | Retry Failed Repayment: ชำระใหม่เมื่อยืนยันว่ารายการเดิมล้มเหลว; Retry หลังยืนยัน failed และตรวจสิทธิ์/revision/ข้อพิพาทล่าสุด
FR-05-31 | View Repayment History: ตรวจสอบประวัติการชำระคืน; ประวัติเฉพาะรายการที่เกี่ยวข้องและตามสิทธิ์
## 4.5 Expense Dispute
FR-05-32 | Report Expense Issue: แจ้งปัญหาเกี่ยวกับรายการหรือส่วนแบ่งค่าใช้จ่าย; ผู้เกี่ยวข้องแจ้งข้อพิพาท confirmed/locked; ไม่เปิดใหม่ใน draft/completed/cancelled
FR-05-33 | Suspend Outstanding Collection: ระงับการชำระคืนส่วนที่ยังไม่ชำระ; ข้อพิพาท open ระงับการเริ่ม Repayment ใหม่ทั้ง expense แม้ก่อน attempt แรก; รายการ pending ตรวจผลเดิม
FR-05-34 | Resolve Expense Issue: บันทึกผลการจัดการปัญหา รวม Debt Waiver โดยบันทึกการยินยอมสองฝ่ายและการตรวจสอบของ Admin; ผู้แจ้งยืนยันข้อยุติหรือ Admin พิจารณา; ผู้สำรองจ่าย/ลูกหนี้ขอ ให้/ถอน consent และ Admin อนุมัติ/ปฏิเสธ Waiver ของ share unpaid ใน expense locked ตาม SR-15; แจ้งผล dispute/waiver และ consent ตาม SR-17; Audit ตาม SR-19
FR-05-35 | Resume Repayment: เปิดให้ชำระคืนอีกครั้งเมื่อจัดการปัญหาแล้ว; เปิดให้เริ่ม Repayment เมื่อไม่มีข้อพิพาท open ค้างและผ่านเงื่อนไขล่าสุด
## 4.6 Summary & Notification
FR-05-36 | View Group Expense Summary: สรุปค่าใช้จ่ายรายกลุ่ม; ใช้ SR-18; ไม่รวม draft/cancelled ในภาระยืนยัน; ยอดจริงและ waived แยกกัน; outstanding = unpaid + pending
FR-05-37 | View Personal Expense Summary: สรุปค่าใช้จ่ายรายบุคคล; ใช้ SR-18; ไม่รวม draft/cancelled ในภาระยืนยัน; ยอดจริงและ waived แยกกัน; outstanding = unpaid + pending
FR-05-38 | View Receivables: ตรวจสอบยอดที่ต้องได้รับคืน; ใช้ SR-18; ไม่รวม draft/cancelled ในภาระยืนยัน; ยอดจริงและ waived แยกกัน; outstanding = unpaid + pending
FR-05-39 | Notify New Expense: แจ้งรายการค่าใช้จ่ายใหม่หรือรายการที่แก้ไข; ใช้ SR-17 สำหรับผู้รับที่เกี่ยวข้อง เหตุการณ์และ Revision/Attempt ที่ตรงกัน
FR-05-40 | Notify Outstanding Debt: แจ้งเตือนยอดค้างชำระ; ใช้ SR-17 สำหรับผู้รับที่เกี่ยวข้อง เหตุการณ์และ Revision/Attempt ที่ตรงกัน
FR-05-41 | Notify Repayment Result: แจ้งผลการชำระคืน; ใช้ SR-17 สำหรับผู้รับที่เกี่ยวข้อง เหตุการณ์และ Revision/Attempt ที่ตรงกัน
FR-05-42 | Monitor Group Transactions: Admin ตรวจเฉพาะข้อพิพาทและข้อมูลจำเป็นตามสิทธิ์/เหตุผล; ไม่เปิดประวัติกลุ่มทั่วไป.
FR-05-43 | Transfer Group Ownership: Owner เสนอการโอนสิทธิ์ให้สมาชิก active คนอื่นในกลุ่มเดียวกันผ่าน group_ownership_transfers; ผู้รับโอนตอบรับหรือปฏิเสธภายหลังได้; เปลี่ยน Owner หลังตรวจความยินยอมและคุณสมบัติล่าสุด พร้อมบันทึกประวัติ; ผู้เสนอถอนข้อเสนอ pending ได้ตาม SR-13; ใช้ SR-17 สำหรับผู้รับที่เกี่ยวข้อง เหตุการณ์และ Revision/Attempt ที่ตรงกัน
# 5. Business Rules
## 5.1 Group Management Rules
BR-05-01 | เฉพาะสมาชิก active ที่ verified และมี Permission ตาม SR-04 จึงสร้างหรือเข้าร่วมกลุ่ม เพิ่มค่าใช้จ่าย และเริ่มชำระคืนใหม่ได้; บัญชี suspended ตรวจรายการเดิม แจ้งข้อพิพาท หรือจัดการความยินยอม Waiver เฉพาะตาม SR-06; ไม่คืนสิทธิ์ทั่วไป
BR-05-02 | สมาชิกหนึ่งคนสามารถเข้าร่วมหลายกลุ่มได้
BR-05-03 | หนึ่งกลุ่มสามารถมีสมาชิกหลายคน
BR-05-04 | สมาชิกต้องตอบรับคำเชิญก่อนเข้าร่วม; ยกเลิกคำเชิญ pending โดยผู้เชิญหรือ Owner; ปิดกลุ่มหรือผู้เชิญออกให้ยกเลิกคำเชิญที่เกี่ยวข้อง
BR-05-05 | สมาชิกต้องไม่เข้าร่วมกลุ่มเดียวกันซ้ำ ในเวลาเดียวกัน; กลับเข้ากลุ่มผ่านคำเชิญใหม่และเก็บประวัติใหม่; ค่าใช้จ่ายใหม่ใช้ membership active ล่าสุด; ห้าม share ซ้ำ user_id แม้ membership_id ต่างกัน
BR-05-06 | สมาชิกจัดการข้อมูลกลุ่มตามสิทธิ์; Owner active membership เป็นเจ้าของกลุ่ม active; Account suspended จำกัด action ตาม SR-06 ไม่โอนอัตโนมัติ; closed คง Owner ในอดีต
BR-05-07 | สมาชิกออกจากกลุ่มไม่ได้หากยังมียอดต้องชำระหรือยอดที่ต้องได้รับคืน หรือ Pending/ข้อพิพาทที่เกี่ยวข้อง; ตรวจ Draft ที่อาจก่อหนี้ใหม่; Owner โอนสิทธิ์แก่สมาชิก active ที่ยินยอมหรือปิดกลุ่มก่อนออก; การโอนตาม SR-13 ต้องให้ผู้รับโอนยินยอม; เมื่อโอนแล้วผู้เสนอจะออกได้ต่อเมื่อผ่านเงื่อนไขการออก
BR-05-08 | กลุ่มที่ยังมีภาระค้างชำระไม่สามารถปิดได้ หรือ Pending/ข้อพิพาทเปิด; Draft ต้องแก้ไขหรือยกเลิกก่อน; Owner ปิดกลุ่มเมื่อไม่มีภาระ; ยกเลิก pending invitation/transfer ทั้งหมดและไม่เปิด expense ใหม่
BR-05-09 | การออกจากกลุ่มต้องไม่ทำให้ประวัติค่าใช้จ่ายสูญหาย; สมาชิกที่ออกอ่านเฉพาะประวัติที่ตนเกี่ยวข้องตามสิทธิ์
## 5.2 Expense Management Rules
BR-05-10 | สมาชิกที่เข้าร่วมกลุ่มแล้วสามารถบันทึกค่าใช้จ่ายได้; สมาชิก active เท่านั้นสร้างค่าใช้จ่ายใหม่
BR-05-11 | หนึ่งรายการค่าใช้จ่ายมีผู้สำรองจ่ายหนึ่งคน
BR-05-12 | ผู้บันทึกรายการต้องเป็นผู้สำรองจ่ายเอง
BR-05-13 | ยอดค่าใช้จ่ายรวมต้องมากกว่า 0 บาท
BR-05-14 | รองรับค่าใช้จ่ายทั้งภายในและภายนอกมหาวิทยาลัย; ร้านในระบบใช้ merchant_id; ภายนอก merchant_id NULL และ purchase_source_name ไม่ว่าง; ต้องระบุอย่างน้อยแหล่งหนึ่ง; ไม่สร้าง Payment/Sale; ตรวจ nonempty เมื่อจำเป็นและความยาวตาม SR-20
BR-05-15 | สามารถแนบหลักฐานการซื้อได้; หลักฐานหนึ่งไฟล์ OI-16 และตรวจสิทธิ์ก่อนอ่าน
BR-05-16 | เลือกเฉพาะสมาชิกที่เกี่ยวข้องกับค่าใช้จ่ายได้; เลือก active membership กลุ่มเดียวกันและหนึ่ง user_id ต่อ expense
BR-05-17 | รายการที่ยังไม่ยืนยันต้องไม่เปิดให้ชำระคืน
BR-05-18 | แก้ไขหรือยกเลิกรายการได้ก่อนเริ่มกระบวนการชำระคืนครั้งแรก; ต้องไม่มี attempt แรกและ locked_at เป็น NULL; confirmed แก้และยืนยัน revision ใหม่พร้อมคำนวณ allocations/shares แบบ atomic; ไม่ปิดข้อพิพาทอัตโนมัติ
BR-05-19 | เมื่อเริ่มชำระคืนแล้ว ต้องล็อกยอดเงิน รายการสินค้า และส่วนแบ่งของค่าใช้จ่ายเดิม; locked_at บันทึกตั้งแต่ attempt แรก แม้ failed ภายหลัง ห้ามแก้ยอด/สินค้า/ส่วนแบ่งเดิม
BR-05-20 | หากแก้ไขค่าใช้จ่ายก่อนชำระ สมาชิกต้องได้รับข้อมูลยอดล่าสุดก่อนยืนยัน; เพิ่ม revision_no และแจ้งผู้เกี่ยวข้อง; ปฏิเสธการชำระจาก revision เก่า
## 5.3 Expense Allocation Rules
BR-05-21 | รองรับ Equal Split และ Item-Based Split
BR-05-22 | สมาชิกหนึ่งคนสามารถรับผิดชอบสินค้าหลายรายการได้
BR-05-23 | สินค้าหนึ่งรายการสามารถแบ่งให้สมาชิกหลายคนได้
BR-05-24 | สินค้าแต่ละรายการต้องมีผู้รับผิดชอบอย่างน้อยหนึ่งคนในรูปแบบ Item-Based Split
BR-05-25 | สินค้าที่รับผิดชอบร่วมกันให้หารเท่ากันระหว่างสมาชิกที่เลือก
BR-05-26 | ยอดแบ่งค่าใช้จ่ายรวมต้องเท่ากับยอดค่าใช้จ่ายทั้งหมด
BR-05-27 | ยอดแบ่งของสินค้าแต่ละรายการต้องรวมตรงกับราคาสินค้านั้น
BR-05-28 | เศษสตางค์ต้องถูกกระจายตามลำดับที่กำหนดอย่างแน่นอน; คำนวณเป็นจำนวนเต็มหน่วยสตางค์; เรียง user_id ตามกฎเดิมและผลรวมต้องตรงยอด
BR-05-29 | ผู้สำรองจ่ายไม่จำเป็นต้องมีส่วนแบ่งของตนเอง
BR-05-30 | ผู้สำรองจ่ายไม่ต้องชำระเงินให้ตนเอง; ส่วนแบ่ง 0 ใช้ no_payment_required ก่อน self_covered; ผู้สำรองจ่ายที่มีส่วนแบ่ง > 0 ใช้ self_covered
## 5.4 Repayment Rules
BR-05-31 | สมาชิกชำระคืนได้เฉพาะส่วนแบ่งของตนเอง; ต้องเป็น share unpaid ของตนและผ่าน revision/eligibility/ข้อพิพาทล่าสุด
BR-05-32 | ต้องชำระเต็มยอดส่วนแบ่งของแต่ละรายการค่าใช้จ่าย ไม่รองรับการทยอยชำระ; ยอด Repayment ต้อง finite และตรง allocated_amount ที่ล็อก ไม่แก้ยอดเอง
BR-05-33 | สมาชิกต้องเลือกบัตรที่ผูกไว้และอยู่ในสถานะใช้งาน
BR-05-34 | สมาชิกต้องยืนยันก่อนเริ่มจำลองการตัดบัตรทุกครั้ง
BR-05-35 | เงินคืนต้องเข้าสู่ Wallet ของผู้สำรองจ่าย
BR-05-36 | เพิ่มยอด Wallet ได้เฉพาะเมื่อยืนยันว่าตัดบัตรจำลองสำเร็จ
BR-05-37 | การตัดบัตรล้มเหลวต้องไม่ทำให้ยอดหนี้ลดลง
BR-05-38 | รายการ Pending ต้องได้รับการตรวจสอบก่อนอนุญาตให้ชำระใหม่; ตรวจ reference เดิม; Retry หลังยืนยัน failed เท่านั้น ไม่เปลี่ยนบัตร/ยอดของคำสั่งที่เริ่มแล้ว ตาม SR-07; ข้อพิพาท open ห้ามเริ่ม retry ใหม่ แต่ตรวจผล pending เดิมตามจริง
BR-05-39 | ส่วนแบ่งที่ชำระสำเร็จแล้วต้องไม่ถูกเรียกเก็บซ้ำ
BR-05-40 | ไม่คิดดอกเบี้ย ค่าปรับ หรือค่าธรรมเนียม
BR-05-41 | ไม่หักกลบหนี้ระหว่างสมาชิกโดยอัตโนมัติ
## 5.5 Expense Dispute Rules
BR-05-42 | ผู้เกี่ยวข้องแจ้งข้อพิพาทใน expense confirmed หรือ locked ได้; draft ให้แก้ข้อมูลก่อน; completed/cancelled ไม่เปิดข้อพิพาทใหม่; อ่านประวัติตามสิทธิ์
BR-05-43 | เมื่อมี expense_disputes.open ให้ระงับการเริ่ม Repayment ใหม่ทุกส่วนแบ่งของ expense ทั้งก่อนและหลังล็อก; Pending เดิมตรวจผลจริง ไม่ยกเลิกหรือคืนเงินอัตโนมัติ
BR-05-44 | การแจ้งปัญหาต้องไม่เปลี่ยนยอดที่ชำระสำเร็จแล้ว
BR-05-45 | ระบบไม่คืนเงินที่ชำระสำเร็จแล้วโดยอัตโนมัติ
BR-05-46 | ต้องจัดการปัญหาก่อนเปิดให้ชำระคืนอีกครั้ง; ผู้แจ้งยืนยันข้อยุติหรือ Admin ที่มีสิทธิ์และไม่เป็นคู่กรณีบันทึกผล resolved/rejected พร้อมเหตุผล; ผู้สำรองจ่ายไม่ปิดข้อพิพาทผู้อื่นฝ่ายเดียว; ไม่มี open จึงกลับมาชำระได้
BR-05-47 | รายการที่ถูกระงับยังคงเป็นภาระค้างชำระจนกว่าจะได้รับการจัดการ; ยกเว้นทั้งส่วนแบ่ง unpaid ได้เมื่อทั้งสองฝ่ายยินยอมและ Admin ตรวจสอบ; ห้าม pending/paid และไม่สร้าง Ledger; Waiver เฉพาะ locked expense, share unpaid ยอด > 0 และ dispute open ของ expense เดียวกัน; ทั้งสองฝ่ายยืนยัน share/amount/dispute เดียวกัน; ตรวจ/ถอน/ปฏิเสธ/อนุมัติตาม SR-15; ไม่แก้ allocated_amount
## 5.6 Transaction Integrity Rules
BR-05-48 | การเพิ่มยอด Wallet บันทึก Ledger และอัปเดตผลชำระคืนต้องสำเร็จร่วมกันในฐานข้อมูล
BR-05-49 | การส่งคำขอเดิมซ้ำต้องไม่ทำให้เกิดผลทางการเงินซ้ำ
BR-05-50 | ระบบต้องป้องกันการชำระส่วนแบ่งเดียวกันพร้อมกันหลายรายการ; ใช้ Lock Expense/Share เดียวกันสำหรับ Repayment, Waiver, consent/revoke และตรวจผลล่าสุด
BR-05-51 | ต้องเก็บประวัติรายการสำเร็จ ล้มเหลว และ Pending
BR-05-52 | ค่าใช้จ่าย completed เมื่อทุกส่วนแบ่งที่ต้องชำระสิ้นสุดด้วย paid หรือ waived และไม่มี Pending/ข้อพิพาทเปิด; แสดงยอด waived แยกจาก paid; confirmed ที่ไม่มีส่วนแบ่งต้องชำระสามารถ completed เมื่อยืนยันและไม่มี open; locked completed เมื่อ paid/waived/self_covered/no_payment_required ตามกฎ; cancelled/completed ไม่เปิดใหม่
BR-05-53 | การคำนวณจำนวนเงินต้องใช้ทศนิยมที่แม่นยำ; ใช้ NUMERIC(14,2) หรือหน่วยสตางค์ในการคำนวณ; รับเงินไม่เกินสองตำแหน่ง ปฏิเสธ NaN/Infinity และค่าผิดช่วง ตาม SR-10
# 6. Business Processes
## 6.1 Group & Membership
สร้างกลุ่มและบันทึกเจ้าของเป็นสมาชิก → เชิญสมาชิก → ตอบรับหรือปฏิเสธ → ผู้ตอบรับเป็นสมาชิก active; ไม่สร้างสมาชิกซ้ำ; ผู้เชิญหรือ Owner ยกเลิก pending ได้; เมื่อผู้เชิญออกยกเลิกคำเชิญที่ตนส่ง; ปิดกลุ่มยกเลิก pending ทั้งหมด. กลับผ่านคำเชิญใหม่และ membership แถวใหม่. โอน Owner: สร้าง group_ownership_transfers pending หนึ่งรายการต่อกลุ่ม → ผู้รับโอนตอบรับ/ปฏิเสธ หรือผู้เสนอถอน/ยกเลิกเมื่อหมดคุณสมบัติ → หาก accepted เปลี่ยน owner_user_id และบันทึก Audit ใน Transaction เดียว; ตรวจทั้งสองบัญชีและ membership active กับ Owner ล่าสุด.
ก่อนออกจากกลุ่มหรือปิดกลุ่ม ตรวจสอบยอดต้องชำระ ยอดต้องได้รับคืน และธุรกรรมที่ยังไม่สิ้นสุด; คงประวัติสมาชิกและรายการเดิม; ตรวจ Draft, ข้อพิพาท open และ Pending ด้วย; Owner ต้องโอนหรือปิดก่อนออก. กลุ่ม active มี Owner membership active; Account suspended จำกัด Owner action ตาม SR-06 ไม่โอนอัตโนมัติ; closed คง Owner ในอดีต.
## 6.2 Expense Creation & Allocation
ผู้สำรองจ่ายบันทึกค่าใช้จ่าย แหล่งซื้อ สินค้า และหลักฐาน → เลือกวิธีหารและสมาชิกที่เกี่ยวข้อง → คำนวณส่วนแบ่ง → ตรวจสอบยอดรวม → ยืนยันและแจ้งสมาชิก; ตรวจแหล่งซื้อ merchant_id หรือชื่อภายนอก และเลือก active membership ไม่ซ้ำ user_id; หลักฐานหนึ่งไฟล์ไม่บังคับ.
Equal Split: เลือกสมาชิกที่เกี่ยวข้องแล้วหารยอดรวม; Item-Based Split: เลือกผู้รับผิดชอบแต่ละรายการ หารราคาของรายการนั้นเท่ากัน แล้วรวมยอดทุกสินค้าของสมาชิกเป็นส่วนแบ่งเดียวต่อค่าใช้จ่าย
ผู้สำรองจ่ายไม่ต้องชำระส่วนของตนเอง และอาจไม่มีส่วนแบ่งของตน; ค่าใช้จ่ายภายนอกระบบบันทึกชื่อแหล่งซื้อได้ ไม่บังคับ FK ร้านค้า
## 6.3 Exact Allocation & Rounding
แปลงยอดเงินเป็นจำนวนเต็มหน่วยสตางค์ T และจำนวนผู้ร่วมรับผิดชอบ n > 0; คำนวณ q = floor(T/n), r = T mod n. เรียงผู้ร่วมรับผิดชอบตาม user_id ด้วยลำดับที่แน่นอน; สมาชิก r คนแรกได้รับ q+1 สตางค์ ที่เหลือได้รับ q สตางค์
ตัวอย่าง 10 บาท = 1,000 สตางค์ หาร 3 ได้ q = 333, r = 1 จึงแบ่งเป็น 3.34, 3.33, 3.33 บาท รวม 10.00 บาท ไม่ปัดทุกคนเป็น 3.33 บาท
สำหรับ Item-Based Split ใช้ขั้นตอนเดียวกันต่อสินค้าแต่ละรายการก่อนรวมส่วนแบ่งรายบุคคล; ตรวจยอดรวมของสินค้าและค่าใช้จ่ายทั้งหมด. ส่วนแบ่ง 0 บาทใช้ no_payment_required; แสดงยอดจริงก่อนยืนยันและไม่เรียกเก็บจากผู้สำรองจ่ายเอง
## 6.4 Repayment
สมาชิกตรวจสอบส่วนแบ่งล่าสุด เลือกบัตรที่ใช้งานได้และยืนยัน → ตรวจสอบสิทธิ์ ข้อพิพาท สถานะและจำนวนเงิน → ล็อกข้อมูลค่าใช้จ่ายเมื่อเริ่มการชำระครั้งแรกและสร้าง attempt pending → จำลองตัดบัตร; ตรวจยอดตาม SR-10 และรักษา card_id, amount, recipient_wallet_id ของคำสั่งเดิม; ถ้าบัตรถูกยกเลิกหลังเริ่ม ให้ตรวจผลเดิมก่อนเริ่มใหม่ ตาม SR-07.
สำเร็จ: เพิ่มยอด Wallet ของผู้สำรองจ่าย บันทึก wallet_transactions และเปลี่ยน repayment เป็น succeeded กับ share เป็น paid ใน Database Transaction เดียวกัน; ล้มเหลวที่ยืนยันแล้ว: บันทึก failed คืน share เป็น unpaid ไม่เพิ่มยอด; ยังไม่ทราบผล: คง pending และตรวจสอบผลเดิมก่อน retry
ตัวอย่างหนี้ 100 บาท: attempt แรก failed, attempt ที่สอง succeeded; มีสองแถวใน group_repayments แต่มี Ledger เครดิต +100 บาทเพียงหนึ่งแถว. ไม่หัก Wallet ของผู้ชำระ เพราะใช้บัตรโดยตรง
## 6.5 Expense Disputes & Correction
ก่อนเริ่มชำระครั้งแรก ผู้สำรองจ่ายแก้ไขหรือยกเลิกได้ และแจ้งยอดล่าสุดแก่สมาชิก; หลังเริ่มชำระ ห้ามแก้ยอด รายการสินค้า หรือส่วนแบ่งเดิมโดยตรง; ตรวจไม่มี attempt และ locked_at NULL; confirmed แก้/ยืนยันใหม่แบบ atomic, เพิ่ม revision_no และแจ้งยอดล่าสุด; การแก้ไม่ปิดข้อพิพาทอัตโนมัติ.
เมื่อสมาชิกแจ้งปัญหาใน confirmed หรือ locked ให้สร้างข้อพิพาท open และระงับการเริ่มชำระส่วนที่ยังไม่ชำระ. รายการ pending ที่เริ่มไปแล้วต้องตรวจสอบผลตามจริง ไม่ถือว่าถูกยกเลิกหรือคืนเงินโดยอัตโนมัติ ระงับการเริ่ม Repayment ใหม่ทั้ง expense แม้ก่อน attempt แรก; draft/completed/cancelled ไม่เปิดข้อพิพาทใหม่.
หารือกับผู้สำรองจ่ายก่อน; ผู้แจ้งยืนยันว่าจัดการแล้วหรือ Admin มีข้อยุติตามสิทธิ์ จึงเปิดให้ชำระต่อเมื่อไม่มีข้อพิพาท open ค้างอยู่. ผู้สำรองจ่ายไม่ปลดการระงับฝ่ายเดียว
ตัวอย่าง 600 บาท หาร 4 คน คนละ 150 บาท: ผู้สำรองจ่ายรับผิดชอบเอง 150 บาท; สมาชิกคนแรกชำระสำเร็จ 150 บาทแล้ว อีกสองคนค้าง 300 บาท. เมื่อมีข้อพิพาท เงินที่รับแล้วคงเดิมและระงับการเริ่มชำระส่วนที่เหลือ หากพลอยและต้นยินยอมยกเว้น 150 บาท และ Admin ตรวจสอบแล้ว พลอยเป็น waived; นนท์ paid 150 บาท, เมย์ค้าง 150 บาท, ต้น self_covered 150 บาท; ยอดเงินรับจริงยัง 150 บาท ไม่มี Ledger จาก Waiver. เมื่อเมย์ชำระหรือได้รับยกเว้นอย่างถูกต้องและข้อพิพาทสิ้นสุด จึง completed.
Debt Waiver (OI-11, เลือก B): ผู้สำรองจ่ายและลูกหนี้ยืนยันแยกกันให้ยกเว้นทั้งส่วนแบ่ง unpaid โดยอ้างข้อพิพาท open ของ expense เดียวกันและยอดเดิม. Admin ที่มีสิทธิ์และไม่เป็นคู่กรณีตรวจหลักฐานและผล attempt ก่อนเปลี่ยน unpaid → waived ภายใต้ lock expense/share. ห้าม waived หาก attempt pending/succeeded; ไม่แก้ allocated_amount, Wallet หรือประวัติ; ไม่สร้าง Ledger. ถอนความยินยอมก่อนอนุมัติได้โดยบันทึก audit และล้าง consent ที่ใช้ดำเนินการ; หลังอนุมัติเป็นผลสุดท้าย. ปิดข้อพิพาทเมื่อยุติจริง; หากยังไม่ยุติคง open. ไม่รองรับคืนเงินที่ชำระแล้วหรือลดหนี้บางส่วนในระบบ; ข้อตกลงนอกระบบไม่ถือเป็นผลการเงินที่ยืนยัน. ใช้เฉพาะ expense locked และ unpaid > 0. หนึ่ง share มีข้อเสนอที่มีผลหนึ่งรายการ; ผู้สำรองจ่ายหรือลูกหนี้เริ่มและยืนยันแยกกัน โดยจับคู่ share/dispute/amount เดียวกัน. เมื่อถอน consent เปลี่ยนข้อพิพาท ข้อพิพาทสิ้นสุด หรือ Admin ปฏิเสธ ให้ยกเลิกชุด consent ที่ใช้ดำเนินการและเก็บเหตุผล/ประวัติ Audit; หากเริ่มใหม่ต้องยืนยันใหม่. บัญชี suspended จัดการ consent เดิมตาม SR-06. ตรวจผล Repayment และความยินยอมล่าสุดร่วม Lock ก่อนอนุมัติ. ดู SR-15.
## 6.6 Summary & Notification
แสดงยอดค่าใช้จ่ายกลุ่ม ส่วนแบ่งรายบุคคล ยอดที่สำรองจ่าย ยอดชำระคืนสำเร็จ ยอดที่ต้องได้รับคืนและยอดค้าง โดยไม่รวมความพยายามชำระที่ล้มเหลวเป็นเงินรับจริง. แจ้งค่าใช้จ่ายใหม่/แก้ไข ยอดค้าง และผลชำระคืน; ไม่นับเงินคืนกลุ่มเป็นยอดขายร้านค้า; ใช้ SR-18: ยอดรับจริงจาก succeeded เท่านั้น; waived ไม่ใช่เงินรับ, outstanding รวม unpaid/pending, ข้อพิพาท open ไม่ลบหนี้; กรองตามนิยาม metric ไม่รวม draft/cancelled
# 7. Logical Data Model & Preliminary Data Dictionary
นำ users, merchants, linked_cards, wallets, wallet_transactions จากระบบเดิมมาใช้; เพิ่ม Entity ใหม่ 10 รายการ. PK = Primary Key; FK = Foreign Key; UQ = Unique; ? = Nullable; ยังไม่ใช่ Physical Schema (Correction Phase 3 เพิ่ม group_ownership_transfers; ERD/Physical SQL เดิมรอปรับ).
## expense_groups
ข้อมูลกลุ่มค่าใช้จ่าย
group_id (PK), owner_user_id (FK → users), group_name, description (?), group_status, created_at, updated_at
## group_members
ข้อมูลสมาชิกและประวัติการเข้าร่วม
group_member_id (PK), group_id (FK → expense_groups), user_id (FK → users), membership_status, joined_at, left_at (?)
## group_invitations
คำเชิญและการตอบรับ
invitation_id (PK), group_id (FK → expense_groups), invited_by_user_id (FK → users), invited_user_id (FK → users), invitation_status, invited_at, responded_at (?)
## group_ownership_transfers
ข้อมูลคำขอโอนเจ้าของกลุ่มและการตอบรับ (Correction Phase 3 / SR-13; เพิ่มใน Logical Design)
transfer_id (PK), group_id (FK → expense_groups), proposed_by_member_id (FK → group_members), proposed_to_member_id (FK → group_members), transfer_status, proposed_at, resolved_at (?)
สถานะ pending/accepted/rejected/cancelled; หนึ่ง pending ต่อ group; ทั้งสอง membership อยู่กลุ่มเดียวกันและเป็นคนละ user; ตรวจ Owner/consent ล่าสุด; terminal immutable; ดู Section 16.3 สำหรับ 7 Attributes/3 FK และ Cardinality. ERD/Data Dictionary/SQL ต้นฉบับรอปรับตาม Phase 4/งานฐานข้อมูล.
## group_expenses
รายการค่าใช้จ่ายและผู้สำรองจ่ายหนึ่งคน
expense_id (PK), group_id (FK → expense_groups), payer_member_id (FK → group_members), merchant_id (FK → merchants, ?), purchase_source_name (?), expense_title, description (?), total_amount, split_method, evidence_reference (?), expense_status, revision_no, expense_date, confirmed_at (?), locked_at (?), created_at, updated_at
## expense_items
สินค้าและรายละเอียดค่าใช้จ่ายรายรายการ
expense_item_id (PK), expense_id (FK → group_expenses), item_name, quantity, unit_price, item_total (derived), created_at
## expense_shares
ส่วนแบ่งรวมต่อสมาชิกต่อค่าใช้จ่าย
expense_share_id (PK), expense_id (FK → group_expenses), group_member_id (FK → group_members), allocated_amount, share_status, created_at, paid_at (?), waiver_dispute_id (FK → expense_disputes, ?), payer_consented_at (?), debtor_consented_at (?), waiver_approved_by_user_id (FK → users, ?), waived_at (?), waiver_evidence_reference (?), updated_at
## expense_item_allocations
ตารางเชื่อมสินค้าและส่วนแบ่งรายบุคคล
expense_item_id (PK, FK → expense_items), expense_share_id (PK, FK → expense_shares), allocated_amount
## group_repayments
ความพยายามชำระคืนแต่ละครั้ง
repayment_id (PK), expense_share_id (FK → expense_shares), card_id (FK → linked_cards), recipient_wallet_id (FK → wallets), amount, repayment_status, provider_reference (?), idempotency_key (UQ), failure_reason (?), created_at, completed_at (?)
## expense_disputes
ข้อมูลการแจ้งปัญหาและผลการจัดการ
dispute_id (PK), expense_id (FK → group_expenses), reported_by_member_id (FK → group_members), reason, evidence_reference (?), dispute_status, resolved_by_user_id (FK → users, ?), resolution_note (?), created_at, resolved_at (?)
# 8. Group Expense Management: Logical ERD
Relationship specification (Crow’s Foot): 1 = หนึ่ง; 0..1 = อาจไม่มีหรือหนึ่ง; 0..N = อาจไม่มีหรือหลาย; 1..N = อย่างน้อยหนึ่ง
users (1) → expense_groups (0..N) : owns
users (1) → group_members (0..N) : joins
expense_groups (1) → group_members (1..N) : contains
expense_groups (1) → group_invitations (0..N) : has
users (1) → group_invitations (0..N) : sends
users (1) → group_invitations (0..N) : receives
expense_groups (1) → group_expenses (0..N) : records
group_members (1) → group_expenses (0..N) : advances
merchants (0..1) → group_expenses (0..N) : purchase_source
group_expenses (1) → expense_items (0..N) : contains
group_expenses (1) → expense_shares (0..N) : divides_into
group_members (1) → expense_shares (0..N) : owes_or_covers
expense_items (1) → expense_item_allocations (0..N) : allocates
expense_shares (1) → expense_item_allocations (0..N) : receives
expense_shares (1) → group_repayments (0..N) : settles
linked_cards (1) → group_repayments (0..N) : funds
wallets (1) → group_repayments (0..N) : receives
group_repayments (0..1) ↔ wallet_transactions (0..1) : credits; succeeded ต้องมี Ledger หนึ่งแถว
group_expenses (1) → expense_disputes (0..N) : has
group_members (1) → expense_disputes (0..N) : reports
users (0..1) → expense_disputes (0..N) : resolves
ผู้ใช้กับกลุ่มเป็น M:N ผ่าน group_members; สินค้ากับสมาชิกที่รับผิดชอบเป็น M:N ผ่าน expense_item_allocations ซึ่งอ้าง expense_shares ของสมาชิกในค่าใช้จ่ายเดียวกัน. หนี้หนึ่งรายการมี attempts หลายครั้งได้ แต่ชำระสำเร็จได้เพียงครั้งเดียว
## 8.1 Sample Records
E001 ค่าอาหาร 380 บาท ต้นสำรองจ่าย; I001 ข้าวผัดหมู 50 (ต้น), I002 กะเพราไก่ 55 (นนท์), I003 ข้าวมันไก่ 60 (พลอย), I004 สุกี้น้ำ 65 (เมย์), I005 น้ำอัดลม 60 (ทั้งสี่คน คนละ 15), I006 เฟรนช์ฟรายส์ 90 (นนท์ พลอย เมย์ คนละ 30)
expense_item_allocations: เก็บหนึ่งแถวต่อคู่สินค้าและส่วนแบ่ง เช่น I005–S001, I005–S002, I005–S003, I005–S004 คนละ 15 บาท
expense_shares: S001 ต้น 65 self_covered; S002 นนท์ 100 paid; S003 พลอย 105 unpaid; S004 เมย์ 110 unpaid. รวม 380 บาท; ยอดต้องได้รับคืน 315 บาท
group_repayments: R001 → S002 100 failed; R002 → S002 100 succeeded; Ledger เครดิต R002 +100 บาทเท่านั้น; ยอดรับคืนแล้ว 100 บาท ยอดค้าง 215 บาท
# 9. Status Management, Constraints & Normalization
## 9.1 Status & Lifecycle
expense_groups: active, closed; group_members: active, left; group_invitations: pending, accepted, rejected, cancelled
group_expenses: draft, confirmed, locked, completed, cancelled; draft → confirmed → locked → completed; ยกเลิกก่อนเริ่มชำระตามเงื่อนไข. locked_at คงอยู่หลังล็อก แม้ attempt แรกล้มเหลว Phase 4: confirmed → completed ได้ทันทีเมื่อไม่มีส่วนแบ่งต้องชำระคืน ตรวจยอดครบและไม่มี Pending/ข้อพิพาทเปิด; ไม่สร้าง repayment ปลอมหรือบังคับ locked.
expense_shares: unpaid, pending, paid, self_covered, no_payment_required, waived; group_repayments: pending, succeeded, failed; expense_disputes: open, resolved, rejected
Disputed เป็นสถานะที่คำนวณจากข้อพิพาท open ไม่เขียนทับ expense_status หรือทำให้ locked_at สูญหาย. เมื่อไม่มีส่วนแบ่งที่ต้องชำระ เช่น ทุกส่วนเป็น self_covered หรือ no_payment_required ให้ประเมิน completion ตาม BR-05-52 โดยไม่สร้างธุรกรรมศูนย์บาท
## 9.2 Constraints & Integrity
PK/FK/NOT NULL ตามความจำเป็น; Partial Unique Index (group_id, user_id) WHERE membership_status = 'active'; UNIQUE (expense_id, group_member_id) ใน expense_shares; Composite PK (expense_item_id, expense_share_id) ใน expense_item_allocations
CHECK total_amount > 0, quantity > 0, unit_price และ item_total ไม่ติดลบ, allocated_amount >= 0, repayment amount > 0; CHECK สถานะและ split_method (equal_split, item_based_split); ใช้ NUMERIC(14,2) สำหรับยอดเงินตามระบบ 02 และคำนวณส่วนแบ่งในหน่วยสตางค์
Partial Unique Index (expense_share_id) WHERE repayment_status IN ('pending','succeeded') จำกัด attempt ที่ยังดำเนินการหรือสำเร็จไม่เกินหนึ่งรายการต่อส่วนแบ่ง; UNIQUE idempotency_key; provider reference ใช้ตรวจสอบผลเดิมและควบคุมไม่ให้ผลสำเร็จถูกบันทึกซ้ำ
Cross-Table Validation: ผู้สำรองจ่ายและผู้รับผิดชอบต้องเป็นสมาชิกกลุ่มเดียวกัน; สินค้าและ expense_share ที่เชื่อมกันต้องอยู่ในค่าใช้จ่ายเดียวกัน; จำนวนเงิน attempt ต้องตรงกับส่วนแบ่ง; บัตรต้องเป็นของผู้ชำระและ Wallet ปลายทางเป็นของผู้สำรองจ่าย
ตรวจยอดรวมและ allocation ก่อนยืนยัน; สำหรับ Item-Based Split ผลรวม allocation ต่อสินค้า = item_total และต่อ share = allocated_amount; หากมีรายการสินค้า ผลรวม item_total ต้องตรงกับ total_amount; สำหรับ Equal Split คำนวณจากยอดรวมไม่บังคับ item allocation
Database Transaction + Row-Level Locking: ตรวจสถานะล่าสุดและล็อก expense/share ก่อนเริ่มชำระ แก้ไข หรือระงับ; ตรวจยอดที่ผู้ใช้ยืนยันให้ตรงกับข้อมูลล่าสุดก่อนตัดบัตร. การออกจากกลุ่มและปิดกลุ่มต้องตรวจภาระค้างภายใต้การควบคุม concurrency
เมื่อผลตัดบัตรสำเร็จที่ยืนยันแล้ว ให้ล็อก Wallet และอัปเดตยอด, Ledger, attempt และ share ร่วมกัน; ตรวจ completion ภายในขอบเขตธุรกรรม. การตรวจสอบผลที่ยังไม่ทราบต้องใช้ reference เดิม ไม่สร้าง attempt ใหม่ก่อนยืนยัน failed
## 9.3 Normalization
แยกกลุ่ม สมาชิก คำเชิญ ค่าใช้จ่าย สินค้า ส่วนแบ่ง Allocation attempts และข้อพิพาทตามหน้าที่; ไม่เก็บรายชื่อหลายคนในคอลัมน์เดียว. แยกหนี้ออกจาก attempts เพื่อรักษาประวัติและไม่ทำให้หนี้ซ้ำ
Phase 5: expense_items.item_total เป็น Derived Attribute = quantity × unit_price; คง expense_shares.allocated_amount และ group_expenses.total_amount ที่ยืนยันแล้วและตรวจผลรวมก่อนล็อก. คง group_repayments.amount/recipient_wallet_id เป็น Controlled Denormalization ตรวจตรงส่วนแบ่งและ Wallet ผู้สำรองจ่ายก่อนเริ่ม; ไม่อ้าง strict 3NF/BCNF ของ relation นี้ภายใต้ FD expense_share_id → amount, recipient_wallet_id.
# 10. Cross-System Dependencies, Ledger Extension & Open Items
## 10.1 System 02: Wallet Ledger Extension
เพิ่ม repayment_id (FK → group_repayments, Nullable) ใน wallet_transactions; เพิ่ม transaction_type = group_repayment เป็นเครดิตเข้า Wallet ของผู้สำรองจ่าย; ไม่สร้าง payment สำหรับร้านค้าหรือ top_up แยกจากการชำระคืน
Ledger อ้างอิงต้นทางเพียงหนึ่งใน top_up_id, payment_id, refund_id, repayment_id; group_repayment ต้องมี repayment_id เท่านั้นและ Wallet ตรงกับ recipient_wallet_id, amount ตรงกับ attempt ที่ succeeded, balance_after = balance_before + amount; UNIQUE repayment_id เมื่อไม่เป็น NULL
Failed และ Pending คงอยู่ใน group_repayments ไม่สร้าง Ledger; การชำระจากบัตรไม่หักยอด Wallet ผู้ชำระ. ปรับเอกสารแท็บ 02 เป็น Version 1.1 เฉพาะ Ledger และจุดเชื่อมที่เกี่ยวข้องตามการอนุมัติระบบ 05
## 10.2 Other Dependencies
01 User & Access Management: ใช้บัญชีสมาชิกและ Wallet เดิม; 03 Siam Today และ 04 Queue Management: ไม่มีการพึ่งพาโดยตรง
06 Merchant Dashboard: การชำระคืนระหว่างสมาชิกไม่ใช่ยอดขายร้านค้า; รายการซื้อที่บันทึกใน group_expenses ไม่ใช่หลักฐานยอดขายของระบบ 06
07 Administration: ตรวจสอบปัญหา ธุรกรรมและข้อพิพาทตามสิทธิ์ ไม่แก้ยอดการเงินโดยตรง
## 10.3 Assumptions & Open Items
ข้อกำหนดที่อนุมัติ: กระจายเศษตาม user_id, แยกสถานะข้อพิพาทจาก expense_status, เก็บประวัติการพยายามชำระทุกครั้ง, ล็อกข้อมูลเมื่อเริ่มชำระครั้งแรก
Phase 2 Resolution (OI-11,14–16,21): waived คง allocated_amount เดิม; บันทึก consent/revoke ของผู้สำรองจ่ายและลูกหนี้ใน audit_logs (actor, share_id, amount, dispute_id, time), ตรวจ consent ทั้งสองและหลักฐานก่อน Admin อนุมัติ; waiver_dispute_id ต้องเป็นข้อพิพาท expense เดียวกัน; waived ต้องมีผู้อนุมัติ เวลาและหลักฐาน. expense_disputes (0..1) → expense_shares (0..N); users (0..1) → expense_shares (0..N) ผู้อนุมัติ. ตรวจ Draft, หนี้, Pending และข้อพิพาทก่อนออก/ปิดกลุ่ม; Owner โอนสิทธิ์ด้วยการยินยอม; กลับผ่าน invitation และสมาชิกแถวใหม่. หลักฐานหนึ่งไฟล์ต่อรายการ; notifications ส่วนกลาง; revision_no เพิ่มเมื่อข้อมูลเปลี่ยนและตรวจฉบับล่าสุดก่อนชำระ.
Physical Design: ลงรายละเอียด lock order, revision_no, consent/revoke แบบ append-only, waiver แข่งกับ repayment และ reconciliation; ยังไม่ผ่านการทดสอบจริง.
นอกขอบเขต: ตัดเงินจริง, ผ่อนชำระ, หักกลบหนี้, ดอกเบี้ย/ค่าปรับ/ค่าธรรมเนียม, ตัดบัตรอัตโนมัติ, ผู้สำรองจ่ายหลายคนในใบเสร็จเดียว, ระบบปรับยอดหรือคืนเงินระหว่างบุคคลอัตโนมัติ
แหล่งข้อมูล: บทที่ 1 หัวข้อ 2.4 ระบบ 01–02 และการตัดสินใจ Step 1–4 ของระบบ 05

## V5.1 Dispute data scope (13 ธันวาคม 2569)

Admin เปิดเฉพาะข้อมูลของข้อพิพาทที่ตนมีสิทธิ์พิจารณาและหลักฐานจำเป็น; ไม่เปิดประวัติกลุ่มทั่วไป. SR-05/14/15 และเงื่อนไข Waiver เดิมคงเดิม; บันทึกการเข้าถึงข้อมูลสำคัญตาม SR-19 และ Section 19. V5.1.1 คง SR-14/15 รวมถอน consent ก่อนอนุมัติและข้อห้ามสร้าง Ledger จาก Waiver; G05/D05 มี consent และ approve จำลอง แต่ถอน consent/เงื่อนไขบางส่วนยังไม่ครบ.
