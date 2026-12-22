import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { getPost, queryPosts } from './data/moviePosts.js'
import type { Boot } from './lib/boot'
import { matchRoute, pageDescription, pageTitle } from './lib/route'

// กันข้อความจากข้อมูลหนังไปตัดแท็กใน <head>
// ชื่อเรื่องที่มี & < > หรือเครื่องหมายคำพูด ถ้าใส่ดิบ ๆ จะทำให้ HTML พัง
// ฟังก์ชันนี้แปลงอักขระเหล่านั้นก่อนเอาไปวางใน title และ meta
function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

// กัน </script> ในเนื้อหาบทความไปตัดแท็กสคริปต์ที่ฝังข้อมูล
// JSON ของบทความถูกใส่ใน window.__BOOT__ ถ้ามี < ดิบ ๆ HTML อาจพัง
function serializeBoot(boot: Boot) {
  return JSON.stringify(boot).replaceAll('<', '\\u003c')
}

// ฟังก์ชันนี้ถูกเรียกจาก server.js ทุกครั้งที่มีคนเปิดหน้า
// รับ url ของคำขอนั้น เช่น "/2026/07" หรือ "/post/1"
// คืนสามอย่างให้ server.js ไปประกอบกับแม่แบบ index.html
//
// html  → ใส่แทน <!--app-html--> ใน <div id="root">
//         คือโครงหน้าที่ผู้ใช้เห็นก่อนสคริปต์ฝั่งเบราว์เซอร์จะทำงาน
// head  → ใส่แทน <!--app-head--> ใน <head>
//         คือชื่อแท็บ คำอธิบาย และข้อมูลบทความที่ฝังไว้ให้เบราว์เซอร์รับช่วง
// status → 200 เมื่อเจอหน้า, 404 เมื่อไม่พบหน้าหรือไม่พบบทความ
//          server.js ส่งเลขนี้เป็นสถานะ HTTP ของคำตอบ
export function render(url: string) {
  // แปลงที่อยู่เป็นชนิดหน้า: home, month, year, post หรือ not-found
  // App เรียก matchRoute ซ้ำด้วย url เดียวกัน จึงได้หน้าเดียวกัน
  const route = matchRoute(url)

  // เตรียมข้อมูลบทความให้หน้าแรกและหน้าอ่าน
  // หน้าอื่นไม่ต้องใช้ จึงเป็น kind none
  let boot: Boot = { kind: 'none' }
  let status = route.name === 'not-found' ? 404 : 200
  let title = pageTitle(route)
  let description = pageDescription(route)

  if (route.name === 'home') {
    // หน้าแรกโชว์หกเรื่องแรกของทุกหมวด ตรงกับค่าเริ่มต้นของช่องค้นและปุ่มไฮไลต์
    boot = { kind: 'home', list: queryPosts({ page: 1, limit: 6 }) }
  }

  if (route.name === 'post') {
    // หารหัสจากที่อยู่ แล้วส่งบทความไปวาดหน้าอ่าน
    const post = getPost(route.postId)
    boot = { kind: 'post', postId: route.postId, post }
    if (post) {
      title = `${post.title} · บทความหนัง`
      description = post.description
    } else {
      // ที่อยู่เป็น /post/999 แต่ไม่มีรหัสนี้ในข้อมูล
      status = 404
      title = 'ไม่พบบทความ · หนังต่างประเทศปี 2026'
      description = 'ไม่พบบทความรหัสนี้ในเว็บหนังต่างประเทศปี 2026'
    }
  }

  const safeTitle = escapeHtml(title)
  const safeDescription = escapeHtml(description)
  // วาด App ทั้งก้อนเป็น HTML โดยยังไม่มี event ของเบราว์เซอร์
  // entry-client.tsx จะมาเติมความสามารถกดและค้นทีหลัง
  const html = renderToString(
    <StrictMode>
      <App url={url} boot={boot} />
    </StrictMode>,
  )
  return {
    html,
    head: `<title>${safeTitle}</title><meta name="description" content="${safeDescription}" /><script>window.__BOOT__=${serializeBoot(boot)}</script>`,
    status,
  }
}
