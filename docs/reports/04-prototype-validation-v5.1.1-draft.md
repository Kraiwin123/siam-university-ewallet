# บทที่ 4 ผลการพัฒนาต้นแบบและการทดสอบ (ร่าง)
ฉบับ V5.1.1; ไม่ยืนยันเลขบทตาม rubric จนกว่าหัวหน้าทีมตรวจ.

## 4.1 ผลงานต้นแบบ
ต้นแบบ Interactive UI 34 หน้าจอหลัก ใช้ข้อมูลสมมติและ localStorage สำหรับเปลี่ยนสถานะและสลับบัญชี. Source code merge PR #7 เข้า main c9b1aaf แล้ว; หัวหน้าทีมรายงาน deploy [Cloudflare Workers](https://siam-ewallet-ui.kraiwin2000.workers.dev/) และ ZIP ที่ส่งตรงกับ CI assets (ดู [หลักฐาน](../verification/V5_1_1_Academic_Consistency.md)). ไม่เชื่อมเงินจริง กล้อง ธนาคาร API หรือฐานข้อมูลจริง.

## 4.2 ผลทดสอบที่มีหลักฐาน
| รายการ | ผล / ขอบเขต |
|---|---|
| TypeScript + Vite | ผ่าน |
| Unit | 12/12 |
| Layout baseline | Chromium/WebKit 34 routes × 4 widths × 2 = 272 |
| Popup baseline | 192 cases |
| Scroll/focus baseline | 16 cases |
| axe baseline | 132 scans ไม่พบ violations |
| QR follow-up | 6 browser/viewport combinations, 32 route cases + 8 runtime checks, 10 axe scans ไม่พบ violations |
| CI บน f8a0bc3 | QA และ Screenshots success |
อ้าง [V5.1 QA report](../verification/V5_1_Layout_QA.md). full matrix เป็น baseline ก่อนแก้ QR เพิ่มเติม ไม่ใช่ full matrix ใหม่บน commit สุดท้าย. axe ไม่ใช่การรับรอง WCAG. Physical iPhone/Safari/VoiceOver ยังไม่ยืนยัน.

## 4.3 ข้อจำกัด
ข้อมูลจำลองแยกตาม browser, ไม่ upload หลักฐานจริง, ไม่ครอบคลุม FR/BR ทุกข้อ; Admin lookup และ audit เป็นการสาธิต client-side. Backend RBAC, server-side pagination, lock/idempotency, PostgreSQL runtime และ CF-22 ยังไม่ได้ตรวจจริง. แบบ Logical V2 คง legacy schema ของข่าวตาม scope. ไม่ใช้ข้อมูลส่วนบุคคลจริงในการทดสอบ.

## 4.4 ข้อเสนอสำหรับตรวจรับ
ให้ผู้ตรวจรับลองสมาชิก/ร้าน/ผู้สมัคร/Admin/Executive ตาม demo script, บันทึกผลจริง, ทบทวนความสอดคล้องกับ rubric และปรับเฉพาะ defect ที่กระทบการใช้งาน. ยังไม่อ้างผลความพึงพอใจหรือคะแนนที่ไม่ได้เก็บจริง.
