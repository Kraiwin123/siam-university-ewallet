# Siam University E-Wallet · Project Overview

คู่มือทีมและคลังเอกสารสำหรับอ่านคู่กับ Clickable App Prototype V2

## เปิด Preview

จาก repository root ใช้ Node.js 22.12+ ในสาย 22 หรือ Node.js 24 ขึ้นไป และ Python 3

```sh
npm ci --prefix prototype
npm --prefix overview run build
npm --prefix overview run preview
```

เปิด http://127.0.0.1:3000 บนเครื่องที่รันคำสั่ง สำหรับ Cloud ให้ใช้ HTTP Preview แบบจำกัดสิทธิ์ที่พอร์ต 3000 และรันจาก `overview/` ด้วย `python3 -m http.server 3000 --bind 0.0.0.0 --directory dist`

## โครงสร้าง

- `content.js` เก็บเนื้อหารายระบบ บทบาท ขั้นตอน และลิงก์เอกสารต้นฉบับ
- `config.js` เป็นจุดตั้ง URL ของ App Prototype ปัจจุบันใช้เดโมที่ build จาก `../prototype/` และเปิดในแท็บแยกผ่าน Preview เดียวกัน
- `assets/screens/` เก็บภาพจาก Prototype V2 ที่ commit `191629d` โดยใช้บัญชีจำลอง
- `dist/` เป็นผล build แบบ static ที่ย้ายไปวางใต้ subpath ได้ รวมเดโม ฟอนต์ Kanit และไฟล์อ้างอิงที่ใช้ในคู่มือ

ยังไม่มี URL เผยแพร่สำหรับ Overview หรือ Demo ให้จำกัดการเข้าถึงไฟล์ build เพราะรวมเอกสารภายในทีม ลิงก์ Google Docs, Drive และ GitHub ใช้สิทธิ์ของผู้เปิด
