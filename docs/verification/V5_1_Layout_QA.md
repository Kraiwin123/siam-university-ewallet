# V5.1 Layout QA — review candidate

มี follow-up เฉพาะ QR ร้านค้าและ QR เติมเงินวันที่เดียวกัน ดูหัวข้อท้ายรายงาน ผลตรวจทั้งระบบและ ZIP layout เดิมด้านล่างเป็น baseline ก่อน follow-up; build ล่าสุดแยกชื่อ `siam-ewallet-v5.1-qr-build.zip`

ผู้ใช้ทดลองแล้วแจ้งผ่าน และอนุญาต commit/push พร้อมอัปเดต PR #7 วันที่ 13 ธันวาคม 2569 โดยยังไม่ Merge หรือ Deploy ข้อความสถานะ working tree และ ZIP ด้านล่างบันทึก ณ เวลาสร้างหลักฐานก่อนส่ง PR ไม่ใช่สถานะ Git ล่าสุด การตรวจรับนี้ไม่ทดแทนการทดสอบ iPhone จริง

ภาพตัวแทนที่ติดตามใน Git สำหรับ PR (ภาพเต็มและผลทั้งหมดอยู่ใน delivery ZIP):

| List inset ก่อน / หลัง | QR เติมเงินก่อน / หลัง |
| --- | --- |
| [ก่อนแก้](assets/v5-1-layout/list-before.png) / [หลังแก้](assets/v5-1-layout/list-after.png) | [ก่อนแก้](assets/v5-1-layout/topup-before.png) / [หลังแก้](assets/v5-1-layout/topup-after.png) |

วันที่ 13 ธันวาคม 2569 · งาน UX03 / UX04 และ QA01 เฉพาะ UI layout ที่ได้รับมอบหมายในแชต · branch `ux-v5-design` · [PR #7](https://github.com/Kraiwin123/siam-university-ewallet/pull/7) · baseline `b29ccf89c453f2279e15097deff73f02a8409d0c`

แก้ component กลางและ app shell; คง V5 palette, typography families, mock financial transitions, eligibility และ V5.1 scope ไม่มีการแก้ `model.ts`, screen business logic, FR/BR, ERD, Data Dictionary หรือ SQL ไม่ merge/deploy และไม่เปลี่ยน Planning เป็น Done ผลนี้เป็นหลักฐานสำหรับหัวหน้าทีมตรวจรับ ไม่ใช่การอนุมัติผลงานโดย AI

อ่าน AGENTS, README, PLANNING, SOURCE_OF_TRUTH และ Overview sections 14–19 ก่อนแก้ ตรวจ Google Docs ต้นฉบับแล้ว revision ตรงกับ SOURCE_OF_TRUTH (`AHj4eMSyavQFDXPWrzmyv2bhkmPKYpNM7CJ5pU8mu5Jn5ilQSBEWT0KBFH2ITDW1RpLe8LcLK6Nm-or8vdTjlX8r86UDM6JKjwUlna2O0g`) ใช้ Section 19 เป็น scope active รวม exception-based administration และการพักข่าวมหาวิทยาลัย ไม่สร้าง FR/BR ใหม่

## Root causes และการแก้

| ปัญหาที่พบ | ต้นเหตุ | การแก้กลาง / หลักฐาน |
| --- | --- | --- |
| ข้อความ/ไอคอน/radio/checkbox/ปุ่มคิวชิดขอบ card | `.list` มีกรอบและ clipping แต่ inset ใช้เฉพาะ `.row`; `radio-row`, `card-row`, `check-row`, `queue-operation` ไม่ได้ inset เดียวกัน | ใช้ token `--list-inset` 12px / 8px ที่หน้าจอแคบ ครอบคลุมรายการทุกชนิด; ล้าง margin native controls และป้องกัน checkbox หด ตรวจ W02, G04, G06, M04 และ cards popup |
| ช่องกรอกถูก sticky header บังเมื่อเลื่อนไปหา | `scroll-padding` อยู่บน `.screen` ซึ่งไม่ใช่ scroll container | ย้ายไป `html` และคำนวณจาก header/nav จริง; ภาพ `*-scroll-control.png` ก่อนแก้ช่องจำนวนเงินอยู่หลัง header หลังแก้อยู่ใต้ header |
| ย้อนหน้าหรือเปลี่ยน route แล้วตำแหน่งเลื่อนไม่แน่นอน | reset scroll ก่อน destination DOM commit พร้อม browser history restoration/focus ที่เปลี่ยน scroll ซ้ำ | reset ใน `useLayoutEffect` หลัง route commit, ใช้ manual restoration และ focus แบบ `preventScroll`; regression history Chromium ก่อนแก้พบ scrollY 235 แทน 0 |
| ขยายตัวอักษรแล้ว title ล้น header และท้ายเนื้อหาถูก nav บัง | header height และ bottom reservation เป็นค่าคงที่ | header ใช้ min-height; ResizeObserver วัด border box รวม padding/safe area; screen, document scroll padding และ toast ใช้ค่าความสูงจริง |
| safe area ไม่ครอบคลุม shell/หน้าไม่มี nav/popup อย่างสม่ำเสมอ | คำนวณแยกหลายจุด ไม่มี inset ด้านข้าง และ footer บางหน้าเผื่อ bottom ต่างกัน | safe-area tokens 4 ด้าน, page gutter กลาง, screen รับผิดชอบ bottom inset ครั้งเดียว; popup ใช้ visual viewport height/offset และพื้นที่ปลอดภัย |
| ฟอร์มบางช่องเสี่ยง iPhone focus zoom | `.demo-control .field` ใช้ 14px แล้ว input/select สืบทอดตาม | กำหนด text inputs/select/textarea เป็น 16px; money input คง 24px และ file control คงรูปแบบเดิม ไม่ปิด pinch zoom |
| หน้าด้านหลัง popup เลื่อนได้ และหัวข้อ/ปุ่มปิดหายเมื่อเลื่อน popup ยาว | native `showModal()` ไม่ได้ล็อก document scroll; header อยู่ใน flow ปกติ | fixed body lock พร้อมเก็บ/คืนตำแหน่ง, sticky sheet header, dialog overflow/overscroll และ close button 48px ที่ไม่หด |
| Escape ใน popup ซ้อนปิดทั้งแม่และลูก; focus บน WebKit ไม่กลับปุ่มเปิด | cancel event bubble ถึง parent; Safari ไม่ focus ปุ่มจาก click และคืน focus ก่อน dialog ปิดเสร็จ | หยุด cancel propagation, reference-counted page lock, focus opener ก่อน handler และคืนหลัง modal unmount โดยไม่เลื่อนหน้า |

## ไฟล์ที่เปลี่ยน

- `ui-showcase/src/styles.css`: inset, controls, header/nav, scroll padding, safe areas และ sheet layout โดยรักษาสี V5
- `ui-showcase/src/main.tsx`: วัด header/nav และจัด focus opener ให้ Safari
- `ui-showcase/src/app.tsx`: route scroll/focus lifecycle
- `ui-showcase/src/ui.tsx`: modal scroll lock, nested cancel, focus restoration และ visual viewport
- `ui-showcase/tests/browser.mjs`: รองรับ WebKit และรอ fixture persistence ให้เสร็จก่อนแทน localStorage
- `ui-showcase/tests/layout-fixtures.mjs`, `layout.mjs`, `popups.mjs`, `scroll.mjs`, `gallery.mjs`: fixtures, regression, screenshots, JSON และแกลเลอรี
- `ui-showcase/package.json`, `ui-showcase/README.md` และรายงานนี้: คำสั่งตรวจและหลักฐานส่งมอบ ไม่เพิ่ม dependencies และไม่เปลี่ยน lockfile

## Build

TypeScript `tsc --noEmit` และ Vite production build ผ่าน ใช้ Node 24.24.0, Vite 7.3.8, Playwright 1.65.2 บน Windows; Chromium 159 / WebKit 27.2 ตาม browser runtime ที่ติดตั้ง

ตรวจ `dist/` พบ 12 ไฟล์: HTML 1, JavaScript 1, CSS 1 และ WOFF2 9 ไม่มี requirements, source map, source files, test evidence หรือเอกสารภายในรวมในเว็บ build ผล build smoke ผ่าน 34 routes × 2 engines ที่ 390px บน `http://127.0.0.1:4173` โดยไม่ deploy

ส่ง build ZIP พร้อม `preview.mjs` (ใช้ Node โดยไม่ติดตั้ง dependencies), font licenses และ manifest SHA-256 ทดสอบตัวเสิร์ฟในแพ็กที่ port 4174 แล้ว: เปิด W02/บัตร/ปิด popup ได้ ไม่มี runtime errors และไม่เสิร์ฟไฟล์นอก dist (`packaged-preview.log`) รายละเอียดการเปิดบนคอมพิวเตอร์และ iPhone ใน LAN อยู่ใน README ของ ZIP

## Unit tests

12/12 ผ่าน (`tests/model.test.ts`) ครอบคลุมการคำนวณ/transition จำลองเดิม ไม่มีการเปลี่ยน business logic หลักฐาน `ui-showcase/delivery/unit.log`

## Browser / layout tests

| ชุดตรวจ | ผล |
| --- | --- |
| Browser flows เดิม + V5/V5.1 safeguards | 14 scenario groups ต่อ engine ผ่านทั้ง Chromium และ WebKit รวมการเงินข้ามบัญชี, กลุ่ม, คิว, POS, onboarding, permission/demo และ admin reason/pagination |
| Primary route layout | 34 × 4 widths (320, 390, 768, 1440; height 844) × 2 engines = 272 route cases ผ่าน; อีก 8 runtime-error checks ผ่าน |
| Popup layout/scroll/Escape | 32 × 3 widths (320, 390, 1440) × 2 engines = 192 cases ผ่านบน production preview |
| Scroll/focus regression | 8 × 2 engines = 16 cases ผ่าน รวมกลับหน้า, control visibility, enlarged text, inset จำลอง, landscape 844×390, long labels, focus restoration และ navigate จาก popup |
| Production build smoke | 68 route cases + 2 runtime checks ผ่าน |

32 popup scenarios ครอบคลุม recovery, profile, password, logout, cards, nested confirmation, queue edit/cancel, group create/members, expense dispute, merchant products/promotion/reports/bank/staff/queue settings, product editor, admin users/merchants/transactions/queues/audit, refund approve/reject, top-up confirm, promotion detail, POS review, merchant special cancellation, application approve/reject และ dispute decision ไม่รวม UI ข่าวที่พักจาก V5.1

พบ fixture race บน WebKit ใน baseline แรก (G04 กลายเป็น permission denied) จึงแก้ชุดทดสอบให้รอ initial persistence ก่อนแทน localStorage และถ่ายใหม่ ไม่ถือเป็น layout defect หรือผลผ่านของหน้าที่เข้าไม่ถึง

## Accessibility

axe `wcag2a`, `wcag2aa`, `wcag21aa`: 34 primary pages × 2 engines และ 32 popup scenarios × 2 engines ที่ 390px ไม่พบ violations ในชุดที่ตรวจ รวม 132 scans ทดสอบ touch targets ของ primary routes ที่ทั้ง 4 widths และทดสอบ Escape/focus restore ด้วย browser automation ผลนี้ไม่ใช่ WCAG conformance certification และยังไม่ทดสอบ VoiceOver จริง

## ภาพ Before / After และ Visual QA

เปิดดู screenshot จริงก่อนแก้: primary routes ครบ 34 หน้าที่ Chromium 390 และ WebKit 320 พร้อม popup samples; หลังแก้ตรวจครบ 34 หน้าที่ WebKit 390, Chromium 320 และ desktop 1440 รวมภาพ popup และภาพ regression เฉพาะจุด ตรวจ padding, margin, alignment, spacing, Thai typography, list/card/radio/checkbox/select/badge/form และ header/nav ไม่ใช้ automated pass เป็นหลักฐานเพียงอย่างเดียว

แกลเลอรีที่สร้างในเครื่อง: `ui-showcase/delivery/layout/index.html` มี selector เลือกภาพก่อน/หลังและเปิด PNG เต็ม ภาพและ JSON อยู่ใต้ `before/`, `after/`, `build/` (generated evidence, gitignored; ส่งใน evidence ZIP แยกจากเว็บ build)

ภาพหลักสำหรับตรวจรับ:

| เรื่อง | ชื่อ PNG ใน before/ และ after/ |
| --- | --- |
| Padding/radio/card | `webkit-390-W02.png` |
| Popup บัตร | `webkit-390-popup-cards.png` |
| Popup ยาวยังปิดได้ | `webkit-390-popup-admin-2-bottom.png` |
| ช่องกรอกไม่ถูก sticky header บัง | `chromium-scroll-control.png` |
| Header/nav เมื่อขยายตัวอักษร | `chromium-large-text.png` |
| Landscape popup | `webkit-landscape-popup.png` |

ภาพ `*-safe-area.png` หลังแก้ใช้ inset จำลอง top 47 / bottom 34px; landscape ใช้ side 44 / bottom 21px ภาพ full-page อาจเห็น fixed navigation อยู่กลางภาพเพราะยึด viewport ตอนถ่าย ให้ใช้ `*-bottom.png` ตรวจปลายหน้า ไม่ตีความตำแหน่งใน full-page screenshot ว่าเป็นการบังเนื้อหาถาวร

## ข้อจำกัดและตรวจรับบน iPhone จริง

ยังไม่ได้ทดสอบอุปกรณ์ iPhone/Safari จริง และไม่ได้รับภาพแนบต้นทางในแชตนี้ จึงไม่รับรองว่าปิดอาการเฉพาะอุปกรณ์ของผู้รายงานครบ WebKit บน Windows ไม่ใช่ iOS Safari; safe area เป็นการ inject CSS tokens และ viewport สั้นไม่จำลองคีย์บอร์ด/browser toolbar ทุกพฤติกรรม Mobile WebKit ของ Playwright ไม่รองรับ mouse wheel ชุด popup ใช้ programmatic scroll attempt สำหรับ mobile WebKit ส่วน Chromium และ desktop ใช้ wheel

ควรตรวจ build นี้บน iPhone แนวตั้ง/แนวนอน: เปิด W02/G06 เลือกบัตรและกรอกจำนวนเงิน, เลื่อนหน้า H01/M04 ถึงท้าย, เปิด popup บัตรและ confirmation ซ้อน, เปิด admin transaction popup แล้วเลื่อนถึงล่าง, เปิดคีย์บอร์ดในฟอร์ม, ซ่อน/แสดง Safari toolbar และสลับกลับหน้า ตรวจ pinch zoom, text size และ VoiceOver เพิ่มเติมก่อนผู้ตรวจรับยืนยัน ไม่มี backend, payment จริง หรือ production authorization อยู่ในผลตรวจนี้

ผลงานอยู่ใน working tree ของ branch ที่ระบุ ยังไม่ commit/push หรือเปลี่ยน PR #7; ไม่มี merge/deploy

## Follow-up: Workflow QR ร้านค้าและ QR เติมเงิน

ขอบเขตเพิ่มเติมที่ผู้ใช้มอบหมาย 13 ธันวาคม 2569: แก้เฉพาะสองจุดจากภาพแนบ โดยผู้ใช้ให้วิเคราะห์ workflow เดิมว่าใครควรระบุยอด ไม่ได้อนุมัติให้เปลี่ยน Static QR เป็นร้านกรอกยอด

**QR ร้านค้า:** D-06-07 / FR-06-13 กำหนดร้านเลือกเมนูและจำนวน คำนวณยอดสุทธิก่อนสร้าง Dynamic QR; BR-02-15 กำหนด Static QR ให้ผู้ซื้อกรอกยอด และ BR-02-16 กำหนด Dynamic QR ให้ร้านระบุยอด ผู้ซื้อแก้ไม่ได้ การที่หน้าอยู่ในบัญชีเจ้าของร้านหมายถึงร้านแสดง QR ให้ลูกค้าสแกน ไม่ใช่ผู้กรอกยอดทุกชนิด ปรับแท็บเป็น “จากรายการขาย” / “ลูกค้ากรอกยอด” พร้อมคำอธิบายและคำศัพท์ canonical เดิม เอา fallback `POS-102` ออกเพื่อไม่แสดงยอดตัวอย่าง ฿65 ก่อนเลือก sale; เพิ่มปุ่มเลือกเมนู และแสดงสินค้า/ส่วนลดที่มาของยอดเมื่อมี sale ไม่เพิ่มช่องกรอกยอดอิสระหรือเปลี่ยน model

**QR เติมเงิน:** เดิม W02 ส่งผล completed เริ่มต้นเข้า transition จึงข้ามหน้ารอ QR และเพิ่มยอดทันที เปลี่ยนเฉพาะช่องทาง QR ให้เริ่ม pending ผ่าน `perform` เดิม แล้ว W05 แสดง QR จำลอง ยอด และ reference; ใช้ `resolveTransaction` เดิมยืนยันผลสำเร็จ/ล้มเหลว เพิ่มยอดเฉพาะผลสำเร็จตาม BR-02-06–08 รีโหลดและเปิดกลับใช้ reference เดิม; ระหว่าง pending ป้องกันรายการใหม่ บัตร/ธนาคารคง flow เดิม ไม่สร้าง QR ที่จ่ายเงินจริงได้

ไฟล์เพิ่มเติมจากรอบ layout: `src/screens/merchant.tsx`, `src/screens/wallet.tsx`, `tests/qr-flows.mjs`; ปรับ assertions ใน `tests/browser.mjs`, script ใน `package.json`, README และรายงานนี้ ไม่แก้ model, requirements, ERD, Data Dictionary, lockfile หรือ dependencies

### Build / Unit

TypeScript และ Vite build ผ่าน; unit 12/12 ผ่าน Build ล่าสุด JS `index-CW_ebNNP.js` / CSS `index-m3yvvoDa.css` ทดสอบ production preview ก่อนแพ็ก มี 12 web assets พร้อม font licenses และ manifest SHA-256 ใน ZIP

### Browser / Regression

- `test:qr`: ผ่านทั้ง 6 browser/viewport combinations (Chromium/WebKit × 320/390/1440) ครอบคลุม sale calculation, Static/Dynamic ฝั่งลูกค้า, pending ไม่เพิ่มยอดหรือ ledger, reload/reference เดิม, block duplicate, unknown รอต่อ, success เครดิตหนึ่งครั้ง, failed ไม่เครดิต, ปิด confirmation ไม่สร้างรายการ และช่องทาง card/bank เดิม
- ชุด browser เดิมที่เกี่ยวข้อง 4 scenario groups ต่อ engine ผ่าน: purchase/refund ข้ามบัญชี, unknown payment, POS snapshot/permission และ Thai QR labels ไม่มี runtime errors
- Layout 4 routes M02/M03/W02/W05 × 4 widths × 2 engines = 32 route cases + 8 runtime checks ผ่าน
- รอบนี้ไม่รัน full matrix 34 หน้าหรือ popup 32 scenarios ซ้ำ เพราะแก้เฉพาะสอง flow; ผล full matrix ก่อนหน้ายังแยกเป็น baseline

### Accessibility / Visual

axe tags wcag2a/wcag2aa/wcag21aa ของ 5 states × 2 engines ที่ 390px = 10 scans ไม่พบ violations ภาพ Before 18 ภาพ / After 30 ภาพใน `delivery/qr-review/`; เปิดดูภาพจริงของ merchant start/sale/static และ topup pending/success รวม WebKit mobile และ Chromium desktop แล้ว แกลเลอรี Before/After ที่ `delivery/qr-review/index.html` ใช้ build เดิมเป็น baseline ไม่ใช้ภาพคนละขั้นตอนอ้างเป็นผล layout เดียวกัน

หลักฐาน: `delivery/qr-*.log`, `delivery/qr-review/after/results.json`, `delivery/layout/qr-followup/results.json` ส่งใน `siam-ewallet-v5.1-qr-evidence.zip` คู่กับ `siam-ewallet-v5.1-qr-build.zip` ข้อจำกัด iPhone/Safari จริงและ VoiceOver ยังคงเดิม ไม่มี merge/deploy หรือ commit/push
