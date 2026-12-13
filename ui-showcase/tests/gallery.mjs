import { readdir, writeFile } from "node:fs/promises";
const before = await readdir("delivery/layout/before");
const after = await readdir("delivery/layout/after");
const files = after.filter(n => n.endsWith(".png")).sort();
const pairs = files.map(file => ({ file, before: before.includes(file) }));
await writeFile("delivery/layout/index.html", `<!doctype html>
<html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>V5.1 Layout — Before / After</title>
<style>body{font:16px/1.6 system-ui;margin:24px;background:#eef1f5;color:#1a2b4c}header{position:sticky;top:0;background:#eef1f5;padding:12px 0;z-index:1}select{font:inherit;max-width:100%;padding:8px}main{display:grid;grid-template-columns:1fr 1fr;gap:24px}figure{margin:0;min-width:0}img{display:block;max-width:100%;height:auto;margin:auto;border:1px solid #ccd3dd}figcaption{font-weight:600;margin:12px 0}a{color:inherit}p{max-width:1000px}</style>
<header><h1>V5.1 Layout — Before / After</h1><label>ภาพที่ตรวจ <select id="select"></select></label></header>
<p>Chromium / WebKit; ข้อมูลจำลองเท่านั้น ภาพเต็มหน้าอาจแสดง fixed navigation กลางภาพตามตำแหน่ง viewport ตอนถ่าย ให้ดูภาพ <b>-bottom</b> สำหรับการตรวจปลายหน้า ภาพ safe-area เป็นการจำลอง inset ไม่ใช่ภาพจาก iPhone จริง</p>
<main><figure><figcaption>Before</figcaption><a id="oldLink"><img id="old" alt="ก่อนแก้"></a><p id="missing" hidden>ไม่มีภาพ baseline สำหรับ scenario เพิ่มเติมนี้</p></figure><figure><figcaption>After</figcaption><a id="newLink"><img id="new" alt="หลังแก้"></a></figure></main>
<script>const pairs=${JSON.stringify(pairs)};const select=document.querySelector('#select');for(const p of pairs){const o=document.createElement('option');o.value=p.file;o.textContent=p.file;select.append(o)}function show(){const p=pairs.find(p=>p.file===select.value);document.querySelector('#old').hidden=!p.before;document.querySelector('#missing').hidden=p.before;for(const [id,dir]of [['old','before'],['new','after']]){const url=dir+'/'+encodeURIComponent(p.file);document.querySelector('#'+id).src=url;document.querySelector('#'+id+'Link').href=url}}select.value=pairs.some(p=>p.file==='webkit-390-W02.png')?'webkit-390-W02.png':pairs[0].file;select.onchange=show;show()</script></html>`);
console.log(`Gallery: delivery/layout/index.html (${pairs.length} after images, ${pairs.filter(p => p.before).length} pairs)`);
