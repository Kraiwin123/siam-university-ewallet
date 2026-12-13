# Siam University E-Wallet · Project Overview

คู่มือทีมและคลังเอกสารสำหรับอ่านคู่กับ Interactive UI V5.1.1

## เปิดเว็บไซต์ที่เผยแพร่แล้ว

- [Project Overview Website](https://siam-ewallet.pages.dev/)
- [Interactive UI V5.1.1](https://siam-ewallet-ui.kraiwin2000.workers.dev/)
- [App Prototype V2 (ย้อนหลัง)](https://siam-ewallet.pages.dev/siam-wallet-v2-preview.html)

ทั้งสอง URL เปิดผ่าน Cloudflare Pages โดยไม่ต้อง Login ตามผลทดสอบของหัวหน้าทีม 27 พฤศจิกายน 2569 สำหรับสมาชิกให้เริ่มจาก [README](../README.md) และ [Planning](../PLANNING.md) หากต้องการอ่านงานที่ได้รับมอบหมาย

## เปิด Preview ในเครื่อง

จาก repository root ใช้ Node.js 22.12+ ในสาย 22 หรือ Node.js 24 ขึ้นไป และ Python 3

```sh
npm ci --prefix prototype
npm ci --prefix ui-showcase
cd ui-showcase
npx playwright install chromium
cd ..
npm --prefix overview run build
npm --prefix overview run preview
```

เปิด http://127.0.0.1:3000 บนเครื่องที่รันคำสั่ง สำหรับ Cloud ให้ใช้ HTTP Preview แบบจำกัดสิทธิ์ที่พอร์ต 3000 และรันจาก `overview/` ด้วย `python3 -m http.server 3000 --bind 0.0.0.0 --directory dist`

## โครงสร้าง

- `content.js` เก็บเนื้อหารายระบบ บทบาท ขั้นตอน และลิงก์เอกสารต้นฉบับ
- `config.js` เป็นจุดตั้ง URL ของ App Prototype ชี้ไปยัง Workers V5.1.1 ที่หัวหน้าทีมยืนยัน deploy; build ยังเก็บ V2 เดิมสำหรับ compatibility
- `assets/screens/` เก็บภาพย้อนหลังจาก Prototype V2 ที่ commit `191629d` โดยใช้บัญชีจำลอง
- `dist/assets/screens-current/` สร้างภาพจริงจาก current mock UI 8 หน้าในการ build (Chromium; 390 × 844)
- `dist/` เป็นผล build แบบ static ที่ย้ายไปวางใต้ subpath ได้ รวมเดโม ฟอนต์ Kanit และไฟล์อ้างอิงที่ใช้ในคู่มือ

Production เปิดสาธารณะแล้ว ส่วน Google Docs, Drive และ GitHub ใช้สิทธิ์ของผู้เปิดแยกกัน ไฟล์ static build รวมเอกสารอ้างอิงบางส่วน จึงต้องตรวจเนื้อหาและสิทธิ์การเผยแพร่ก่อน deploy รอบถัดไป ห้ามเผยแพร่ข้อมูลจริงหรือข้อมูลลับ และห้าม deploy โดยไม่ได้รับอนุมัติ

ลิงก์เว็บไซต์จริงด้านบนเป็นสถานะการเผยแพร่ source รอบนี้เปลี่ยน config ไปยัง V5.1.1 แล้ว แต่ Overview สาธารณะยังต้องผ่านการตรวจรับและ deploy แยก
