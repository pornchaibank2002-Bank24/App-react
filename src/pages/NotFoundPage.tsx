import SectionIntro from '../components/SectionIntro'

// หน้าที่เหลือ เมื่อ matchRoute ใน route.ts จับ url ไม่ได้
// ตัวอย่างที่มาถึงนี่: /about, /2026/1, /year/1999
// /2026/1 ไม่ผ่านเพราะเดือนต้องเขียนสองหลัก เช่น /2026/01
// /year/1999 ไม่ผ่านเพราะ 1999 ไม่อยู่ใน filmYears
//
// App.tsx เลือกเรนเดอร์ไฟล์นี้เมื่อ route.name เป็น 'not-found'
// พร้อมกันนั้น entry-server.tsx ส่งสถานะ HTTP 404 ให้ server.js
// ผู้ใช้ยังเห็นแถบเมนูและท้ายหน้า เพราะสองส่วนนั้นอยู่รอบนอกใน App
//
// หน้านี้ไม่มีรายการหนังให้เพิ่ม
// ถ้าต้องการให้ลิงก์หนึ่งเปิดได้ ให้เพิ่มรูปแบบใน matchRoute ไม่ใช่แก้ไฟล์นี้
function NotFoundPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-16">
      {/* บอกช่วงลิงก์ที่ใช้ได้ เพื่อให้คนที่พิมพ์ผิดกลับไปถูกทาง */}
      <SectionIntro eyebrow="404" title="ไม่พบหน้านี้" description="หน้ารายเดือนอยู่ในเส้นทาง /2026/01 ถึง /2026/12" />
      <a
        href="/"
        className="mt-6 inline-flex min-h-11 items-center rounded-full bg-stone px-5 text-xs text-white transition-colors hover:bg-ink"
      >
        กลับหน้าแรก
      </a>
    </section>
  )
}

export default NotFoundPage
