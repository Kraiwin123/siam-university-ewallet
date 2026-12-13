# UML สำหรับรูปเล่ม V5.1.1 (R01 / QA01 — In review)

ชุดแผนภาพวิชาการ 19 ภาพ จาก [Use Case & Sequence ต้นฉบับ](../handoff/V5_1_1_Use_Case_and_Sequence.md) และ [Section 19](../requirements/00-overview.md) ตาม [Final Scope](../verification/V5_1_1_Final_Scope_and_Business_Rules.md). ไม่เปลี่ยนข้อกำหนด, UI, SQL หรือ ERD. ใช้เป็นแบบระบบเชิงแนวคิด ไม่ใช่การยืนยัน API/DB หรือบริการธนาคารจริง.

## ไฟล์
- [PlantUML source](V5_1_1_Academic_UML.puml) — 19 blocks, แยกชื่อภาพ
- [Render script](render.py) — ตรวจ Syntax ด้วย PlantUML และสร้าง .puml/.svg/.png รายภาพ
- [GitHub Actions](../../.github/workflows/render-academic-uml.yml) — ใช้ PlantUML, Graphviz, Noto Sans Thai และ DejaVu Sans (Java SansSerif fallback); ไม่ส่ง source ไปบริการ render สาธารณะ

| รหัส | ชื่อภาพ |
|---|---|
| UC-00-overview | ภาพรวมระดับระบบสำหรับรูปเล่ม |
| UC-00-detail | ภาพรวมละเอียดเดิมสำหรับภาคผนวก / เปิดดูดิจิทัล |
| UC-01 | บัญชีและสิทธิ์ |
| UC-02 | Wallet และชำระเงิน |
| UC-03 | ร้านค้าและโปรโมชัน |
| UC-04 | ระบบคิว |
| UC-05 | ค่าใช้จ่ายกลุ่ม |
| UC-06 | ร้านค้า |
| UC-07 | ผู้ดูแลและผู้บริหาร |
| SD-01 | สมัครและอนุมัติร้าน |
| SD-02 | เติมเงิน QR |
| SD-03 | ออก QR และชำระ |
| SD-04 | คิวและ No Show |
| SD-05 | แบ่งรายจ่ายและชำระคืน |
| SD-06A | ขอคืนเงินและข้อพิพาท |
| SD-06B | ดำเนินการคืนเงินและตรวจผล |
| SD-07 | Admin กรณีผิดปกติ |
| SD-08 | Moderation โปรโมชัน |
| SD-09 | ข้อพิพาทกลุ่มและ Waiver |

Use Case แยกตามระบบจาก association/include เดิม (บาง Use Case ปรากฏข้ามระบบโดยเจตนา); ไม่แทน 226 FR ทั้งหมด. Actor เป็นบทบาทและต้องตรวจ permission/data scope ตาม SR-04. Payment Simulator เป็นขอบเขตเชิงแนวคิด.
Sequence ใช้ Boundary (Screen ID), Control (Service), Entity (กลุ่มข้อมูลเชิงแนวคิด ไม่ใช่ชื่อตารางเดียว), Activation Bar และ Return Message ในช่วงเรียกข้อมูล/Simulator. ข้อความ Return เป็นผลเชิงแนวคิด ไม่ใช่ API contract. การแจ้งเตือนและการเปลี่ยนสถานะยังต้องอ่านเงื่อนไขและหมายเหตุในต้นฉบับ; SD-06A/B แยกการอนุมัติจากผลเงิน. กฎ 10 นาที, idempotency, lock, scope, No Show ฟรี, และไม่มี Sale–Ticket link คงเดิม.

## สร้างไฟล์
บน Linux/WSL ติดตั้ง PlantUML, Graphviz, Noto Sans Thai แล้วรันจาก repo root:
```sh
sudo apt-get install graphviz fonts-noto-core fonts-dejavu-core
# ใช้ PlantUML 1.2025.4 จาก Maven Central ตาม workflow
python3 docs/uml/render.py
```
ผลอยู่ที่ `docs/uml/rendered/` (ไม่ต้อง commit output). GitHub Actions จะสร้าง artifact ชื่อ `siam-ewallet-v5.1.1-academic-uml` เมื่อ PR ที่แตะไฟล์ชุดนี้ทำงาน; ดาวน์โหลด ZIP จาก Actions > Run > Artifacts. หลัง merge สามารถใช้ Run workflow ได้. ใช้ SVG สำหรับเล่มที่รองรับ vector, PNG สำหรับ Google Docs หรือเครื่องมือที่ไม่รองรับ SVG.

## ตรวจรับก่อนใส่รูปเล่ม
- ตรวจผล CI ครบ 19 ภาพและไม่มี syntax error; CI ตรวจ format/จำนวน ไม่รับรอง layout
- เปิด SVG/PNG จริง ตรวจข้อความไทย, ลูกศร, เส้นซ้อน, ขนาดตัวอักษรบน A4 และความเข้าใจของผู้อ่าน
- ตรวจ notation ตาม rubric อาจารย์; ใช้ UC-00-overview ในเล่ม; UC-00-detail เป็นภาคผนวกดิจิทัล; ใช้ภาพรายระบบอ่านรายละเอียด
- ยังไม่ให้สถานะ Done จนตรวจภาพจริงและเกณฑ์อาจารย์. ไม่อ้างผ่าน runtime test หรือความครบ FR รายข้อ
