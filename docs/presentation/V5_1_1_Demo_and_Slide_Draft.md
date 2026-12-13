# V5.1.1 — ร่างสไลด์และบทสาธิต
สำหรับทีมตรวจ rubric / เวลานำเสนอจริงก่อนจัดทำไฟล์สไลด์ ไม่ใช่ deck ที่อนุมัติแล้ว. ใช้ข้อมูลจำลองเท่านั้น.

| สไลด์ | เนื้อหา | แนวพูด |
|---|---|---|
| 1 | Siam University E-Wallet / ชื่อสมาชิกตามจริง | โครงงานต้นแบบวิชา System and Database Analysis and Design |
| 2 | ปัญหาและวัตถุประสงค์ | จ่ายเงินหลายช่องทาง รอคิว ติดตามยอด และหารค่าใช้จ่าย; รวมข้อมูลที่จำเป็นในแอป |
| 3 | Scope / 7 ระบบ | บัญชี Wallet ร้านค้าและโปรโมชัน คิว กลุ่ม ร้านค้า Admin/Executive; พักข่าวตาม Section 19 |
| 4 | Use Case และบทบาท | สมาชิก ร้านค้า ผู้สมัคร Admin และผู้บริหาร; permission ตามหน้าที่ |
| 5 | Sequence ชำระเงินและเติมเงิน | QR ร้านระบุยอดจาก POS หรือผู้จ่ายกรอกยอด; เติมเงิน pending ไม่เครดิตก่อนยืนยัน |
| 6 | Logical ERD | 49 entities / 401 attributes / 92 FK / 9 ERD baseline; ใช้ ERD รายระบบช่วยอ่าน |
| 7 | UI & navigation | 34 screens, 4 เมนูสมาชิก; ภาพ V5.1.1 ล่าสุด |
| 8 | Demo | เปิดเว็บ Workers; ใช้ mock account; แสดง flow ที่ซ้อมแล้ว |
| 9 | Admin และ privacy | ไม่เฝ้าดูทุกคิว; exception list, reference + เหตุผล, audit จำลอง, executive aggregate |
| 10 | ผลทดสอบและข้อจำกัด | CI ผ่าน, Chromium/WebKit ตามรายงาน; ไม่อ้างว่าเป็น production หรือ WCAG certified |

## ลำดับสาธิต (เลือกตามเวลาจริง)
1. เริ่มข้อมูลจำลองใหม่ใน A04; สมาชิก a เริ่มยอด ฿1,250 ตาม fixture; แสดง H01 และ 4 เมนู.
2. เติม QR W02 → ยืนยัน → W05 แสดง QR pending/reference เดิม; ตรวจผลสำเร็จและยอดเพิ่ม; ไม่ใช้เงินจริง.
3. ออกจากระบบ → owner; M02 เลือกสินค้าและจำนวน → สร้าง QR ใน M03; แสดงแท็บ "จากรายการขาย" / "ลูกค้ากรอกยอด"; สลับสมาชิกและเลือก QR ตัวอย่าง → ยืนยัน/ผล.
4. คิว: เลือกร้านและรับคิวของตน; หาก fixture มีคิวเดิมให้แสดงคิวเดิมหรือรีเซ็ตตาม scenario; ร้านเรียก/ให้บริการ.
5. กลุ่ม: แสดงคำเชิญ รายจ่าย ส่วนแบ่ง และชำระคืนผ่านบัตรจำลอง.
6. Admin: D01 งานรอพิจารณา → รายการผิดปกติ/ค้น reference พร้อมเหตุผล; ไม่แสดงประวัติทุกคน. แสดงว่าคิวปกติไม่มีงาน Admin; Executive E01 แสดงเฉพาะ aggregate.
7. ปิดด้วย ERD/กฎธุรกิจและข้อจำกัด.

## คำถามที่ควรซ้อมตอบ
- ทำไมแยก static/dynamic QR? ใครกำหนดยอด? ผล pending ต่างจาก failed อย่างไร?
- ทำไม Admin ไม่เห็นทุกคิวและทุกธุรกรรม? ตรวจกรณีผิดปกติอย่างไร? ต้นแบบต่างจากระบบจริงอย่างไร?
- ทำไมยังมี news_posts ใน ERD? Section 19 พักข่าวแต่คง legacy schema และความสัมพันธ์ moderation.
- FK เชื่อม Wallet / Payment / Ledger / Queue / Group อย่างไร? ใช้ ERD รายระบบอธิบาย.
- ถ้าเปิดใหม่หรือสลับอุปกรณ์ข้อมูลเปลี่ยนไหม? mock localStorage อยู่ browser เดียว ไม่ใช่ backend จริง.

เอกสารอ้างอิง: [Screen Inventory](../handoff/V5_1_1_Screen_Inventory.md), [Use Case/Sequence](../handoff/V5_1_1_Use_Case_and_Sequence.md), [QA](../verification/V5_1_Layout_QA.md), [Academic consistency](../verification/V5_1_1_Academic_Consistency.md). ยังไม่ได้ซ้อมจริง, ไม่กำหนดผู้พูด/เวลาโดยพลการ, ไม่ได้แก้ Canva เดิม.
