# บทที่ 3 การวิเคราะห์และออกแบบระบบ (ร่างตาม V5.1.1)
ใช้ร่วมกับ [บทที่ 1](01-introduction.md), [บทที่ 2](02-current-system-analysis.md) และ [Functional Design](../requirements/00-overview.md) Section 19. โครงสร้างบทนี้เป็นข้อเสนอสำหรับตรวจ rubric ไม่ใช่รูปแบบที่อาจารย์ยืนยันแล้ว.

## 3.1 ขอบเขตระบบใหม่
ระบบต้นแบบ E-Wallet สำหรับสมาชิกมหาวิทยาลัยสยามใช้ข้อมูลจำลอง แบ่งการออกแบบเป็น 7 ระบบ: บัญชีและสิทธิ์, กระเป๋าเงินและชำระเงิน, ร้านค้าและโปรโมชัน, คิว, ค่าใช้จ่ายกลุ่ม, เครื่องมือร้านค้า และดูแลระบบ/รายงาน. ข่าวมหาวิทยาลัยพักใช้งานตาม Section 19; แบบข้อมูลเดิมเก็บไว้เป็น baseline. UI เป็น React/TypeScript/Vite บนเว็บที่ออกแบบสำหรับมือถือ ไม่ใช่แอป native Android/iOS ที่ติดตั้งจริง.

## 3.2 ผู้เกี่ยวข้องและสิทธิ์
สมาชิกใช้บริการและตรวจข้อมูลของตน; เจ้าของและพนักงานร้านใช้ข้อมูลร้านตามสิทธิ์; ผู้สมัครยังไม่มีสิทธิ์เจ้าของจนได้รับอนุมัติ; ผู้ดูแลพิจารณาคำขอและข้อพิพาท รวมถึงตรวจรายการผิดปกติตามวัตถุประสงค์และเหตุผล; ผู้บริหารอ่านข้อมูลรวมและซ่อนตัวชี้วัดที่เกี่ยวกับบุคคลต่ำกว่าเกณฑ์ 5 คน. ระบบจริงต้องตรวจสิทธิ์ที่ backend และบันทึก sensitive access. ต้นแบบสาธิต UI และ state ด้วย mock data เท่านั้น.

## 3.3 แบบกระบวนการ
[Use Case และ Sequence ฉบับ V5.1.1](../handoff/V5_1_1_Use_Case_and_Sequence.md) แสดงผู้กระทำและ system boundary รวมเส้นทางสมัครร้าน เติมเงิน QR ชำระเงินร้าน รับคิว ชำระคืนกลุ่ม คืนเงิน/ข้อพิพาท และ Admin ตรวจกรณีผิดปกติ. หลักสำคัญคือผล pending ไม่ถือว่าสำเร็จ การตรวจผลใช้ reference เดิม และการเพิ่มยอดคืนหรือเครดิตต้องเกิดเพียงครั้งเดียวเมื่อผลสำเร็จ. Diagram แสดง design intent ไม่ใช่หลักฐานบริการ backend ที่ติดตั้งแล้ว.

## 3.4 แบบข้อมูล
ใช้ [Integrated ERD](../erd/00_Integrated.svg) และ ERD รายระบบ/บริการร่วม 8 ฉบับ คู่กับ [Data Dictionary](../data-dictionary/Siam_EWallet_Data_Dictionary_V2.csv) และ [Relationship Register](../data-dictionary/Relationship_Register_V2.csv). Logical V2 baseline 49 entities, 401 attributes, 92 FK; ไม่ลบ news_posts ที่เชื่อม content_moderation_events เพราะเก็บเป็น legacy ตามข้อกำหนด. ผลตรวจ static [Academic consistency](../verification/V5_1_1_Academic_Consistency.md) ไม่เท่ากับผลทดสอบ SQL.

## 3.5 ออกแบบส่วนติดต่อ
[Screen Inventory และ User Flow](../handoff/V5_1_1_Screen_Inventory.md) ระบุ 34 หน้าหลัก เมนูสมาชิก 4 รายการ: หน้าหลัก ร้านค้า คิว กลุ่ม. ใช้สีเหลืองประจำแบรนด์กับน้ำเงินเข้มสำหรับการจัดลำดับข้อมูล, IBM Plex Sans Thai และ component ร่วม; ชุดสีสถานะใช้ตามความหมาย. รูปจริงอ้าง [Screenshot run ล่าสุด](https://github.com/Kraiwin123/siam-university-ewallet/actions/runs/49091379584). ให้ทีมเลือกภาพและหมายเลขภาพตามรูปแบบรายงานจริง ไม่ใช้ภาพ V2 แทนเวอร์ชันปัจจุบัน.
