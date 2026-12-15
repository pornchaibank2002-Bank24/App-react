import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { matchRoute, pageDescription, pageTitle } from './lib/route'

// กันข้อความจากข้อมูลหนังไปตัดแท็กใน <head>
// ชื่อเรื่องที่มี & < > หรือเครื่องหมายคำพูด ถ้าใส่ดิบ ๆ จะทำให้ HTML พัง
// ฟังก์ชันนี้แปลงอักขระเหล่านั้นก่อนเอาไปวางใน title และ meta
function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

// ฟังก์ชันนี้ถูกเรียกจาก server.js ทุกครั้งที่มีคนเปิดหน้า
// รับ url ของคำขอนั้น เช่น "/2026/07" หรือ "/year/2024"
// คืนสามอย่างให้ server.js ไปประกอบกับแม่แบบ index.html
//
// html  → ใส่แทน <!--app-html--> ใน <div id="root">
//         คือโครงหน้าที่ผู้ใช้เห็นก่อนสคริปต์ฝั่งเบราว์เซอร์จะทำงาน
// head  → ใส่แทน <!--app-head--> ใน <head>
//         คือชื่อแท็บและคำอธิบายตอนแชร์ลิงก์ เปลี่ยนตามหน้าที่เปิด
// status → 200 เมื่อเจอหน้า, 404 เมื่อ matchRoute ได้ not-found
//          server.js ส่งเลขนี้เป็นสถานะ HTTP ของคำตอบ
//
// ข้อมูลหนังไม่ได้ถูกดึงจากเครือข่ายในไฟล์นี้
// App อ่านไฟล์ใน src/data ตอนเรนเดอร์ แล้ว renderToString แปลงผลเป็นสตริง HTML
export function render(url: string) {
  // แปลงที่อยู่เป็นชนิดหน้า: home, month, year หรือ not-found
  // App เรียก matchRoute ซ้ำด้วย url เดียวกัน จึงได้หน้าเดียวกัน
  const route = matchRoute(url)
  // ข้อความบนแท็บและคำอธิบายสั้น คู่กับชนิดหน้าที่เพิ่งได้
  const title = escapeHtml(pageTitle(route))
  const description = escapeHtml(pageDescription(route))
  // วาด App ทั้งก้อนเป็น HTML โดยยังไม่มี event ของเบราว์เซอร์
  // entry-client.tsx จะมาเติมความสามารถกดและค้นทีหลัง
  const html = renderToString(
    <StrictMode>
      <App url={url} />
    </StrictMode>,
  )
  return {
    html,
    head: `<title>${title}</title><meta name="description" content="${description}" />`,
    status: route.name === 'not-found' ? 404 : 200,
  }
}
