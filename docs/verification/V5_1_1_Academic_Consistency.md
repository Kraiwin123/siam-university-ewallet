# V5.1.1 — Academic consistency review (13 ธ.ค. 2569)
สถานะ In review; ไม่ใช่ใบรับรอง rubric หรือ production.

## Release evidence
PR #7 merged main c9b1aafaef35de14bc96b608292f858d4ae18a26; head f8a0bc3. CI [QA 49091379536](https://github.com/Kraiwin123/siam-university-ewallet/actions/runs/49091379536), [Screenshots 49091379584](https://github.com/Kraiwin123/siam-university-ewallet/actions/runs/49091379584) success.
หัวหน้าทีมยืนยันนำ ZIP ล่าสุดขึ้น Cloudflare Workers แล้ว; เปรียบเทียบ ZIP ที่ส่งกับ CI artifact 16667095729: ครบ 12 web files, CRC ทั้งสองผ่าน, 11 assets byte-identical, index.html ต่าง CR/LF เท่านั้น เนื้อหาและ asset references ตรงกัน. JS index-CW_ebNNP.js SHA-256 de586df858dc46c9563aa8b94008c789c64164f7a806644ff715cb01a39e1438; CSS index-m3yvvoDa.css SHA-256 538eb6ce7d86b005df40c246206ca42f4f4b05e5d3d819f61f5a48104799c722. ยังไม่ได้ดึง response live เพื่อเทียบ bytes; ไม่รับรอง physical iPhone/Safari.
ผล layout/popup matrix เป็น baseline ก่อน QR follow-up; latest targeted QR + CI ผ่าน ตาม [รายงาน QA](V5_1_Layout_QA.md).

## ERD / dictionary structural comparison
อ่าน CSV Dictionary และ Relationship Register จริง พร้อม DOT ทั้ง 9 แผนภาพ. 49 entities, 401 attribute rows, 92 unique FK entries. ไม่พบ field หรือ relationship ซ้ำ, FK ปลายทาง/ต้นทางที่ไม่พบใน Dictionary, node หรือ edge ที่ไม่อยู่ในทะเบียน. Integrated DOT มีครบ 49 nodes / 92 edges.
| DOT | Nodes | Edges |
|---|---:|---:|
| 00 Integrated | 49 | 92 |
| 01 User Access | 37 | 45 |
| 02 Wallet | 20 | 29 |
| 03 Siam Today | 7 | 8 |
| 04 Queue | 6 | 7 |
| 05 Group | 15 | 26 |
| 06 Merchant | 11 | 11 |
| 07 Admin | 5 | 5 |
| 08 Shared | 2 | 1 |
News legacy: users.user_id → news_posts.created_by_user_id; news_posts.news_post_id → content_moderation_events.news_post_id (optional parent). คงแบบ Logical V2 ตาม Section 19; ไม่ลบข่าวหรือ moderation FK เพราะอาจกระทบโปรโมชัน. จำนวน 49/401/92 เป็น baseline รวม legacy ไม่ใช่ active-only count.
ข้อจำกัด: เทียบโครงสร้างชื่อ node/edge/field เท่านั้น; ยังไม่ได้ตรวจภาพ SVG ความอ่านง่าย, PK/FK type/constraint/cardinality ทุกรายการหรือ PostgreSQL runtime. ไม่แก้ ERD/SQL/Dictionary. H03 In review ไม่ใช่ Done.

## สิ่งที่ต้องยืนยันก่อนส่ง
- หัวหน้าทีมตรวจ rubric, บทที่ต้องส่งและแบบ UML ที่อาจารย์ต้องการ; ไม่กำหนดชื่อสมาชิก/คะแนนหรือการแบ่งงานเอง.
- ตรวจอุปกรณ์จริง W02/G01/M03/W05, popup, keyboard, scroll, สถานะ denied และ role switching; บันทึกเครื่องและ browser จริง.
- ตรวจ draft บทออกแบบ/ผลทดสอบ, Use Case/Sequence, slide/script กับ Section 19 และรายงาน 1–2; ตรวจคำถามอาจารย์และสาธิตด้วยข้อมูลจำลอง.
- ตรวจ Overview build public allowlist และลิงก์ก่อน deploy แยก; ไม่เผยแพร่ draft ภายในโดยอัตโนมัติ.
- ทะเบียน Findings 163 รายการต้นฉบับยังไม่พร้อมตรวจ H05. DB01/02 และ BE01/02 อยู่ On hold; ไม่ถือเป็นงานส่งบังคับจนยืนยัน scope.
