# Siam University E-Wallet — UI Showcase

ต้นแบบ UI ภาษาไทย 34 หน้าจอหลักที่ใช้งาน (เดิม 37) ใช้ React, TypeScript, Vite และ Lucide พร้อมฟอนต์ IBM Plex Sans Thai / Noto Sans Thai ที่เก็บในโครงการ เปิดใช้ข้อมูลสมมติของสมาชิก ก เป็นค่าเริ่มต้น

สมาชิกทีม UX/UI ที่ไม่ต้องแก้โค้ดให้เริ่มจาก [คู่มือรับงานและแบบตรวจรับ](../docs/handoff/UX_START_HERE.md) ได้ทันที

## เปิดใช้งาน

ใช้ Node.js 24 LTS (รุ่นที่ใช้ตรวจงาน) จากโฟลเดอร์นี้:

```bash
npm ci
npm run dev
```

เปิด `http://localhost:5173` ข้อมูลจำลองบันทึกใน localStorage ของเบราว์เซอร์เดียวกัน การเปลี่ยนบัญชีทำผ่าน **บัญชีของฉัน → ออกจากระบบ → เลือกบัญชีจำลอง → เข้าสู่ระบบ** ทุกบัญชีใช้รหัสผ่านจำลอง `Demo1234`

บัญชีตัวอย่าง: `a`, `b`, `c`, `owner`, `staff`, `admin`, `executive`, `applicant` ตามด้วย `@siam.demo` แต่ละบัญชีเห็นเฉพาะพื้นที่ตามบทบาท สมาชิก ก เริ่มด้วย Wallet ฿1,250.00, คิว 012 และหนี้กลุ่ม ฿120.00

รีเซ็ตข้อมูล: **บัญชีของฉัน → ข้อมูลต้นแบบ → เริ่มข้อมูลจำลองใหม่** วันและเวลาในชุดข้อมูลตั้งไว้คงที่เป็นวันที่ 3 ธันวาคม 2569 เขตเวลา Asia/Bangkok

## Build และตรวจสอบ

```bash
npm run build
npm run preview
npm test
```

Production build อยู่ใน `dist/`; preview เปิดที่ `http://localhost:4173` ต้องเสิร์ฟผ่าน HTTP ไม่เปิด `index.html` ด้วย `file://`

Browser tests (เปิด dev server ไว้ก่อน):

```bash
npx playwright install chromium webkit
npm run test:ui
npm run test:layout
npm run test:popups
npm run test:scroll
npm run test:qr
```

`test:ui` รัน Chromium เป็นค่าเริ่มต้น; รัน WebKit บน PowerShell ด้วย `$env:QA_BROWSER='webkit'; npm run test:ui` แล้ว `Remove-Item Env:QA_BROWSER` เมื่อเสร็จ (Bash: `QA_BROWSER=webkit npm run test:ui`) ปรับ URL ด้วย `QA_BASE_URL` เช่น `http://127.0.0.1:4173` เพื่อทดสอบ production build ผ่าน preview

`test:layout` ตรวจ 34 หน้า × viewport 320/390/768/1440 × Chromium/WebKit พร้อมภาพเต็มหน้าและปลายหน้า; `test:popups` ตรวจ 32 สถานการณ์ popup ที่ 320/390/1440 รวม axe ที่ 390; `test:scroll` ตรวจ navigation/history, sticky header, ตัวอักษรขนาดใหญ่, safe area จำลอง, landscape, focus และ scroll lock รวม dialog ซ้อน ผล JSON และภาพอยู่ใน `delivery/layout/after/` (gitignored)

เก็บ baseline **ก่อนแก้ source** ด้วย `QA_PHASE=before` สำหรับชุดภาพ แล้วรันปกติหลังแก้ จากนั้น `npm run qa:gallery` สร้าง `delivery/layout/index.html` สำหรับเปรียบเทียบภาพจริง โหมด before บันทึกข้อผิดพลาดโดยไม่ fail process จึงใช้แทนผล regression ที่ผ่านไม่ได้ ภาพเต็มหน้าแสดง fixed navigation ณ ตำแหน่ง viewport ตอนถ่าย; ตรวจไฟล์ `-bottom.png` เพื่อยืนยันปลายหน้าไม่ถูกบัง

หากใช้ Chromium ที่ติดตั้งในเครื่อง: `QA_CHROMIUM=/usr/bin/chromium npm run test:ui` ชุดเดิมเลือกตรวจเฉพาะส่วนด้วย `QA_TEST_FILTER`, `QA_SCREEN_IDS` และ `QA_SKIP_LAYOUT=1` ได้ ชุดภาพเลือก `QA_BROWSER`, `QA_WIDTHS` และ `QA_SCREEN_IDS` (`test:layout`) หรือ `QA_CASES` (`test:popups`) ได้ ผล Playwright WebKit และ inset จำลองไม่ใช่การทดสอบ Safari บน iPhone จริง; ยังต้องตรวจ keyboard, browser toolbar และ VoiceOver บนอุปกรณ์

ผลตรวจและข้อจำกัดรอบ V5.1: [Layout QA report](../docs/verification/V5_1_Layout_QA.md)

`test:qr` ตรวจ workflow ร้านค้า (เลือกเมนู → คำนวณยอด → QR และ Static QR ที่ลูกค้ากรอกยอด) กับเติมเงิน QR (pending → ผลจำลอง, reload, ป้องกันซ้ำ, failed และช่องทางเดิม) ทั้ง Chromium/WebKit ที่ 320/390/1440px พร้อมภาพและ axe ที่ 390px ผลอยู่ใน `delivery/qr-review/after/` ตั้ง `QA_BASE_URL` เป็น preview ที่เปิดอยู่; ค่าเริ่มต้นของชุดนี้คือ `http://127.0.0.1:5175` โหมด `QA_PHASE=before` ถ่ายภาพเท่านั้น ไม่ใช่ผลทดสอบผ่าน

## ตำแหน่งโค้ด

- `src/app.tsx`: registry ของ Screen IDs (34 หน้าที่ใช้งาน + 3 legacy aliases), hash navigation และ shared state
- `src/model.ts`: fixtures และ transition จำลองที่ใช้ร่วมกัน
- `src/ui.tsx`, `src/styles.css`: components และ design tokens
- `src/screens/`: account, wallet, Siam Today/queue, groups, merchant และ admin/executive/news
- `tests/`: การตรวจข้อมูลจำลองและ browser flows

## UX และขอบเขต V5.1.1

- หน้าหลักรวม Wallet, รายการล่าสุด และการจัดการบัตร; W01 เดิมเปิดหน้าหลัก
- เมนูสมาชิก 4 รายการ: หน้าหลัก ร้านค้า คิว กลุ่ม; สแกนจ่ายและเติมเงินอยู่หน้าหลัก
- T01 เริ่มจากร้านค้าและคงโปรโมชันไว้; ข่าวทั่วไปและหน้าจัดการข่าวถูกพักจาก UI (T02 → T01, N02 → A04) โดยยังเก็บข้อมูลและโค้ดเดิมเพื่อรักษา baseline
- เมนูยังปรากฏในรายละเอียดกลุ่ม/รายจ่าย/คิว/ร้านค้า และประวัติ/รายละเอียดธุรกรรม; ไม่แสดงในขั้นตอนกรอกหรือยืนยันรายการ
- พื้นที่ร้านค้าคงเมนูหลักในหน้าจัดการคิว; การคืนเงิน สิทธิ์ และกฎธุรกรรมจำลองไม่เปลี่ยน
- Section 19 อนุมัติพักข่าวและบัญชีทีมข่าวจาก active scope แล้ว; Logical V2 เก็บ legacy schema; moderation โปรโมชันแบบเต็มยังไม่ครอบคลุมในต้นแบบ

## ขอบเขตต้นแบบ

ไม่มี backend, API, authentication หรือธุรกรรมจริง ผลชำระเงินกำหนดผ่านตัวควบคุมจำลองในหน้ารายการ หลักฐานและภาพประกอบเก็บเพียงชื่อไฟล์ ไม่อัปโหลด ข้อมูลไม่ซิงก์ข้ามอุปกรณ์หรือ browser profile

Siam Café เป็นร้านตัวอย่างสำหรับ POS/คิว/คืนเงินครบ flow ผู้สมัครร้านใหม่ที่ได้รับอนุมัติเปิดพื้นที่ของตนเองแบบยังไม่มีรายการ โดยไม่เห็นข้อมูลของ Siam Café การคืนสินค้าตัวอย่างรองรับหนึ่งแถวสินค้าต่อคำขอ หรือคืนเฉพาะเงิน; ไม่ครอบคลุมคำขอแบบผสมหลายแถวและทุกข้อยกเว้นใน 233 FR / 281 BR

V5.1.1 merge PR #7 เข้า main c9b1aaf แล้ว; หัวหน้าทีมยืนยัน deploy Build ล่าสุดบน [Cloudflare Workers](https://siam-ewallet-ui.kraiwin2000.workers.dev/). ตรวจ ZIP เทียบ CI ใน [Academic consistency](../docs/verification/V5_1_1_Academic_Consistency.md). Prototype V2 เป็น archive. รายการหน้าจอและ flow: [Screen Inventory](../docs/handoff/V5_1_1_Screen_Inventory.md).
