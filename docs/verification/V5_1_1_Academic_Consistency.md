# V5.1.1 — Academic consistency review (13 ธ.ค. 2569)
สถานะ In review; ไม่ใช่ใบรับรอง rubric หรือ production.

## Release evidence
PR #7 merged main c9b1aafaef35de14bc96b608292f858d4ae18a26; head f8a0bc3. CI [QA 49091379536](https://github.com/Kraiwin123/siam-university-ewallet/actions/runs/49091379536), [Screenshots 49091379584](https://github.com/Kraiwin123/siam-university-ewallet/actions/runs/49091379584) success.
หัวหน้าทีมยืนยันนำ ZIP ล่าสุดขึ้น Cloudflare Workers แล้ว; ZIP ที่ส่งตรวจ CRC และชื่อ asset ได้ ส่วน CI artifact 16667095729 มีหลักฐาน build สำเร็จ; การเปรียบเทียบ bytes ของ CI artifact และ live response ยังไม่ยืนยันซ้ำในรอบนี้. JS index-CW_ebNNP.js SHA-256 de586df858dc46c9563aa8b94008c789c64164f7a806644ff715cb01a39e1438; CSS index-m3yvvoDa.css SHA-256 538eb6ce7d86b005df40c246206ca42f4f4b05e5d3d819f61f5a48104799c722. ยังไม่ได้ดึง response live เพื่อเทียบ bytes; ไม่รับรอง physical iPhone/Safari.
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

## 14 ธ.ค. 2569 — Final scope consistency
อ้าง [Section 19](../requirements/00-overview.md) และ [Final Scope & Business Rules](V5_1_1_Final_Scope_and_Business_Rules.md) ฉบับ UI Freeze; canonical Google Docs และ snapshot 8 แท็บตรงกัน. ปรับ [Use Case/Sequence](../handoff/V5_1_1_Use_Case_and_Sequence.md) (1 overview, 9 sequence) และ [Screen Inventory](../handoff/V5_1_1_Screen_Inventory.md) เฉพาะคำอธิบาย flow; คง 34 screens. ตรวจ alias ของ PlantUML 39 รายการ ไม่มี association ไปยังชื่อที่ไม่ได้ประกาศ; ตรวจโครงสร้าง alt/opt/end และ lifeline ที่อ้างใน message ทั้ง 9 Mermaid blocks แล้วไม่พบข้อผิดพลาดจากการตรวจ static. ยังไม่ใช่ผล render ด้วย UML engine หรือ runtime test.
ตรวจ Dictionary CSV, Relationship Register CSV และ DOT จริงทั้ง 9 ฉบับอีกครั้ง: 49 entities, 401 attributes, 92 unique FK; integrated มีครบ 92 FK. ตรวจ 224 edge occurrences รวมการแสดงซ้ำข้ามแผนภาพ: cardinality ตรงทะเบียนทุกจุด; ไม่พบ FK อ้างฟิลด์หาย, PK/FK type/key-marker/nullability mismatch หรือ node/edge นอกทะเบียน.
| กฎล่าสุด | Entity/Attribute ที่ตรวจได้ (ตัวอย่าง) | ผลกระทบ |
|---|---|---|
| คิว/No Show SR-12 | queue_tickets.queue_status, called_at, completed_at; queue_status_history.previous_status, new_status, reason, performed_by_user_id | ใช้สถานะเดิม; ไม่เพิ่ม timer/penalty |
| เงินแยกจากการส่งมอบ SR-07 | payments.payment_status/completed_at, settlements.settlement_status, sales.payment_id/sale_status/completed_at | ไม่เพิ่ม handover status หรือ Sale–Ticket FK |
| คืนเงิน/ไม่ได้รับสินค้า SR-08/09 | refund_requests.reason/evidence_reference/requested_at, refund_disputes.dispute_type/dispute_status, refund_approvals, refunds, refund_attempts, refund_request_items/approval_items, wallet_transactions.refund_id | คงเส้นทาง 10 นาที/ยอดสำรอง/ผลจริง; ไม่เพิ่มประเภทข้อพิพาทใหม่ |
| โปรโมชัน SR-11 | promotions.publication_status/revision_no/starts_at/ends_at, content_moderation_events.promotion_id/news_post_id | คง moderation; news_posts เป็น legacy |
| Waiver SR-14/15 | expense_shares.waiver_dispute_id, payer_consented_at/debtor_consented_at, waived_at, waiver_approved_by_user_id; group_expenses.locked_at, group_repayments.repayment_status | ใช้ consent และสถานะเดิม |
| สิทธิ์/Audit/แจ้งเตือน SR-04/17/19 | users.account_status, role_permissions.permission_id, merchant_staff_permissions.permission_id, audit_logs.performed_by_user_id/action_type/reason/action_result, notifications.event_key | คง schema และ scope เดิม |

ตรวจฟิลด์จริง 54 รายการใน 6 กลุ่มข้างต้น ไม่มีฟิลด์ที่ขาด. สรุปไม่มี schema delta จากขอบเขตล่าสุด; ไม่แก้ ERD/Dictionary/Register/SQL และไม่ลบ news_posts หรือ FK legacy. ข้อกำหนดเช่น lock, idempotency, authorization, refund cap, append-only และ conditional constraint ต้อง enforce เมื่อ Implementation; static comparison ไม่พิสูจน์ว่า PostgreSQL หรือ UI จำลองทุกเงื่อนไขได้. SVG/HTML ไม่ได้ตรวจภาพ render ใหม่; ไม่ถือว่า H03 หรือ CF-22 Done.

## 14 ธ.ค. 2569 — รายงานและ README
รายงานบทที่ 1–2 แก้ต้นฉบับ Google Docs 13 และ 4 ตำแหน่งตามลำดับ; readback ตรง snapshot ทั้ง 162/80 ย่อหน้า. คงชื่อโครงงานเดิมและงบประมาณสมมติ 16,000 บาท แต่แก้เทคโนโลยีให้เป็น React/TypeScript/Vite เว็บต้นแบบ ไม่ใช่ native หรือ Backend ที่พัฒนาแล้ว; แยก 7 ระบบตาม Functional Design และกฎคิว/คืนเงินตาม Section 19. บท 3–4 และร่างสไลด์อ้าง 9 Sequence, UI Freeze และข้อจำกัดตรงกัน. README รวมลิงก์เอกสารสำหรับสมาชิก ไม่มอบหมายงาน. วันส่ง 23 ธ.ค. 2569; วัน Present แยกยังไม่ยืนยัน. ไม่ได้จัดหน้าเล่ม/ตรวจภาพ native Docs หรือแก้ Canva; ไม่อ้าง rubric ผ่าน.

## สิ่งที่ต้องยืนยันก่อนส่ง
- หัวหน้าทีมตรวจ rubric, บทที่ต้องส่งและแบบ UML ที่อาจารย์ต้องการ; ไม่กำหนดชื่อสมาชิก/คะแนนหรือการแบ่งงานเอง.
- ตรวจอุปกรณ์จริง W02/G01/M03/W05, popup, keyboard, scroll, สถานะ denied และ role switching; บันทึกเครื่องและ browser จริง.
- ตรวจ draft บทออกแบบ/ผลทดสอบ, Use Case/Sequence, slide/script กับ Section 19 และรายงาน 1–2; ตรวจคำถามอาจารย์และสาธิตด้วยข้อมูลจำลอง.
- ตรวจ Overview build public allowlist และลิงก์ก่อน deploy แยก; ไม่เผยแพร่ draft ภายในโดยอัตโนมัติ.
- ทะเบียน Findings 163 รายการต้นฉบับยังไม่พร้อมตรวจ H05. DB01/02 และ BE01/02 อยู่ On hold; ไม่ถือเป็นงานส่งบังคับจนยืนยัน scope.
