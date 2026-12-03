# Siam University E-Wallet — UI Showcase

ต้นแบบ UI ภาษาไทยครบ 37 หน้าจอหลัก ใช้ React, TypeScript, Vite และ Lucide พร้อมฟอนต์ IBM Plex Sans Thai / Noto Sans Thai ที่เก็บในโครงการ เปิดใช้ข้อมูลสมมติของสมาชิก ก เป็นค่าเริ่มต้น

## เปิดใช้งาน

ใช้ Node.js 24 LTS (รุ่นที่ใช้ตรวจงาน) จากโฟลเดอร์นี้:

```bash
npm ci
npm run dev
```

เปิด `http://localhost:5173` ข้อมูลจำลองบันทึกใน localStorage ของเบราว์เซอร์เดียวกัน การเปลี่ยนบัญชีทำผ่าน **บัญชีของฉัน → ออกจากระบบ → เลือกบัญชีจำลอง → เข้าสู่ระบบ** ทุกบัญชีใช้รหัสผ่านจำลอง `Demo1234`

บัญชีตัวอย่าง: `a`, `b`, `c`, `owner`, `staff`, `admin`, `executive`, `news`, `applicant` ตามด้วย `@siam.demo` แต่ละบัญชีเห็นเฉพาะพื้นที่ตามบทบาท สมาชิก ก เริ่มด้วย Wallet ฿1,250.00, คิว 012 และหนี้กลุ่ม ฿120.00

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
npx playwright install chromium
npm run test:ui
```

หากใช้ Chromium ที่ติดตั้งในเครื่อง: `QA_CHROMIUM=/usr/bin/chromium npm run test:ui` ปรับ URL ด้วย `QA_BASE_URL` ได้ ชุดทดสอบครอบคลุม flow ข้ามบัญชี, viewport 320/390/768/1440 และ automated accessibility โดยไม่สร้าง screenshot deliverable เลือกตรวจเฉพาะส่วนด้วย `QA_TEST_FILTER`, `QA_SCREEN_IDS` และ `QA_SKIP_LAYOUT=1` ได้

## ตำแหน่งโค้ด

- `src/app.tsx`: registry ของ 37 Screen IDs, hash navigation และ shared state
- `src/model.ts`: fixtures และ transition จำลองที่ใช้ร่วมกัน
- `src/ui.tsx`, `src/styles.css`: components และ design tokens
- `src/screens/`: account, wallet, Siam Today/queue, groups, merchant และ admin/executive/news
- `tests/`: การตรวจข้อมูลจำลองและ browser flows

## ขอบเขตต้นแบบ

ไม่มี backend, API, authentication หรือธุรกรรมจริง ผลชำระเงินกำหนดผ่านตัวควบคุมจำลองในหน้ารายการ หลักฐานและภาพประกอบเก็บเพียงชื่อไฟล์ ไม่อัปโหลด ข้อมูลไม่ซิงก์ข้ามอุปกรณ์หรือ browser profile

Siam Café เป็นร้านตัวอย่างสำหรับ POS/คิว/คืนเงินครบ flow ผู้สมัครร้านใหม่ที่ได้รับอนุมัติเปิดพื้นที่ของตนเองแบบยังไม่มีรายการ โดยไม่เห็นข้อมูลของ Siam Café การคืนสินค้าตัวอย่างรองรับหนึ่งแถวสินค้าต่อคำขอ หรือคืนเฉพาะเงิน; ไม่ครอบคลุมคำขอแบบผสมหลายแถวและทุกข้อยกเว้นใน 233 FR / 281 BR

ไฟล์ทั้งหมดแยกอยู่ใน `ui-showcase/` ไม่แก้ Prototype V2 หรือเว็บไซต์เดิม และไม่มีการ deploy
