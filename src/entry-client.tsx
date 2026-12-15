import './index.css'
import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import App from './App'

// ไฟล์นี้ทำงานในเบราว์เซอร์เท่านั้น
// index.html โหลดมันด้วย <script type="module" src="/src/entry-client.tsx">
//
// ลำดับที่เกิดขึ้นเมื่อเปิดลิงก์ เช่น http://localhost:5173/2026/07
// 1. server.js เรียก render() ใน entry-server.tsx
// 2. เซิร์ฟเวอร์ได้ HTML ของหน้ากรกฎาคม แล้วใส่เข้าไปใน <div id="root">
// 3. เบราว์เซอร์วาด HTML นั้นให้เห็นทันที แม้ React ยังไม่ทำงาน
// 4. สคริปต์นี้รันต่อ แล้ว "เชื่อม" React เข้ากับ HTML ที่มีอยู่แล้ว
//
// hydrateRoot ต่างจาก createRoot ตรงที่ไม่ลบ HTML แล้ววาดใหม่
// มันจับปุ่ม ค้นหา และเมนูที่เซิร์ฟเวอร์วาดไว้ ให้กดและพิมพ์ได้
// ถ้าโครงสร้างที่ฝั่งนี้เรนเดอร์ไม่ตรงกับ HTML จากเซิร์ฟเวอร์ React จะเตือนในคอนโซล
//
// ส่ง window.location.pathname เช่น "/2026/07" เข้า App
// เพื่อให้ฝั่งเบราว์เซอร์เปิดหน้าเดียวกับที่เซิร์ฟเวอร์เพิ่งวาด
// ไม่ส่ง query (?q=) และ hash (#the-odyssey) เพราะ matchRoute ใช้แค่ชื่อหน้า
hydrateRoot(
  document.getElementById('root') as HTMLElement,
  <StrictMode>
    <App url={window.location.pathname} />
  </StrictMode>,
)
