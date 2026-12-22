import { CircleAlert } from 'lucide-react'

// หน้าที่เหลือ เมื่อ matchRoute ใน route.ts จับ url ไม่ได้
// ตัวอย่างที่มาถึงนี่: /about, /2026/1, /year/1999, /post/abc
// /2026/1 ไม่ผ่านเพราะเดือนต้องเขียนสองหลัก เช่น /2026/01
// /year/1999 ไม่ผ่านเพราะ 1999 ไม่อยู่ใน filmYears
// /post/abc ไม่ผ่านเพราะรหัสบทความต้องเป็นเลขจำนวนเต็มบวก
//
// App.tsx เลือกเรนเดอร์ไฟล์นี้เมื่อ route.name เป็น 'not-found'
// พร้อมกันนั้น entry-server.tsx ส่งสถานะ HTTP 404 ให้ server.js
// ผู้ใช้ยังเห็นแถบเมนูและท้ายหน้า เพราะสองส่วนนั้นอยู่รอบนอกใน App
//
// หน้านี้ไม่มีรายการหนังให้เพิ่ม
// ถ้าต้องการให้ลิงก์หนึ่งเปิดได้ ให้เพิ่มรูปแบบใน matchRoute ไม่ใช่แก้ไฟล์นี้
function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[28rem] max-w-5xl flex-col items-center justify-center px-4 py-16 text-center sm:px-8">
      {/* ไอคอนวงกลมเครื่องหมายตกใจ บอกว่าที่อยู่นี้ไม่มีหน้าให้เปิด */}
      <CircleAlert aria-hidden="true" className="size-14 text-stone" strokeWidth={1.5} />
      <p className="mt-5 text-xs tracking-[0.16em] text-mist">404</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">ไม่พบหน้านี้</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-ash">
        ที่อยู่นี้ไม่มีในเว็บหนัง หน้ารายเดือนอยู่ในเส้นทาง /2026/01 ถึง /2026/12 และบทความอยู่ในเส้นทาง /post/1
      </p>
      <a
        href="/"
        className="mt-6 inline-flex min-h-11 items-center rounded-full bg-stone px-6 text-sm text-white transition-colors hover:bg-ink"
      >
        กลับหน้าแรก
      </a>
    </section>
  )
}

export default NotFoundPage
