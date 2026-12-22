import ArticleSection from '../components/ArticleSection'
import MovieBrowser from '../components/MovieBrowser'
import { topWatched2026 } from '../data/selections'
import type { PostList } from '../lib/posts'

// หน้าแรก เปิดเมื่อ url เป็น "/"
// App.tsx เป็นคนเลือกเรนเดอร์ไฟล์นี้ ไม่ได้รับ props
//
// ไฟล์นี้ไม่ได้อ่าน movies.ts ตรง ๆ
// มันขอรายการสำเร็จจาก topWatched2026() ใน selections.ts
// ฟังก์ชันนั้นเดินตามรหัสใน mostWatchedOrder แล้วประกอบเป็นการ์ดให้
//
// ข้อมูลแบ่งไปสามจุดบนหน้านี้
// 1. การ์ดอันดับ 1 (lead) โชว์เป็นบล็อกใหญ่ด้านบน พร้อมเรื่องย่อและเหตุผล
// 2. การ์ดทั้ง 10 ใบ ส่งเข้า MovieBrowser เพื่อให้เลือกแนวและค้นหาได้
// 3. ArticleSection ขอข่าว รางวัล และรายได้จาก /api/posts
//    initialList คือหกเรื่องแรกที่เซิร์ฟเวอร์เตรียมไว้แล้ว จะได้ไม่กระพริบตอนเปิดหน้า
//
// อยากให้เรื่องหนึ่งขึ้น 10 อันดับหน้าแรก
// - ถ้าเรื่องอยู่ใน movies.ts อยู่แล้ว ให้ใส่ id ของเรื่องนั้นใน mostWatchedOrder
//   ลำดับในอาร์เรย์คืออันดับที่โชว์ ตัวแรกคืออันดับ 1
// - ถ้าเรื่องไม่มีหน้ารายเดือน ให้เพิ่มการ์ดใน extraHits ของ selections.ts
//   แล้วใส่ id เดียวกันลงใน mostWatchedOrder
function HomePage({ initialList }: { initialList?: PostList }) {
  // การ์ด 10 ใบเรียงตามรายได้ แต่ละใบมี rank 1–10 และ href ไปหน้ารายเดือน
  const topTen = topWatched2026()
  // ตัวแรกของอาร์เรย์คือเรื่องที่โชว์ใหญ่ ถ้าไม่มีข้อมูลทั้งก้อน lead เป็น undefined
  const lead = topTen[0]

  return (
    <div className="bg-white">
      {/* ไม่มีอันดับ 1 จึงไม่วาดบล็อกนี้ กันหน้าแตกเวลาข้อมูลว่าง */}
      {lead ? (
        <section className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-10 md:grid-cols-[1fr_16rem_1fr] md:px-8 md:py-14">
          <div className="text-center md:text-right">
            <p className="text-xs tracking-[0.16em] text-mist">BOX OFFICE · 2026</p>
            <h1 className="mt-3 font-serif text-4xl leading-[1.15] font-semibold text-ink md:text-5xl">
              10 อันดับ
              <br />
              ที่คนดูมากที่สุด
              <br />
              ในปีนี้
            </h1>
            <p className="mx-auto mt-4 max-w-xs text-sm leading-6 text-mist md:ml-auto">
              เรียงจากรายได้ทั่วโลกถึงวันที่ 2 ธันวาคม 2026
            </p>
          </div>

          {/* กดโปสเตอร์แล้วไป href ของเรื่องนั้น
              เรื่องใน movies.ts ได้ลิงก์แบบ /2026/07#the-odyssey
              เรื่องใน extraHits ได้ลิงก์กลับมาที่หน้าแรก เช่น /#pegasus-3 */}
          <a
            href={lead.href}
            className="group mx-auto block w-full max-w-64 overflow-hidden rounded-2xl bg-sand shadow-sm ring-1 ring-black/5"
          >
            <img
              src={lead.poster}
              alt={`โปสเตอร์เรื่อง ${lead.title}`}
              fetchPriority="high"
              className="aspect-[2/3] w-full object-cover motion-safe:transition motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
            />
          </a>

          {/* ข้อความข้างโปสเตอร์มาจากการ์ดใบเดียวกัน ไม่ได้ดึงคนละแหล่ง */}
          <div className="text-sm leading-6 text-copy">
            <p className="text-xs text-mist">อันดับ {lead.rank}</p>
            <h2 className="mt-1 text-base font-semibold text-ink">{lead.title}</h2>
            <p className="mt-3">{lead.synopsis}</p>
            <p className="mt-3 text-sage">{lead.why}</p>
          </div>
        </section>
      ) : null}

      {/* ส่งทั้ง 10 ใบ รวมอันดับ 1 ให้ช่องค้นและปุ่มแนวกรองในหน้านี้
          MovieBrowser เก็บคำค้นไว้ในตัวเอง ไม่ได้ส่งกลับมาที่ HomePage */}
      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-8">
        <MovieBrowser movies={topTen} />
      </section>

      {/* ส่วนบทความอยู่ท้ายหน้า อันดับหนังด้านบนไม่ถูกแทนที่ */}
      <ArticleSection initialList={initialList} />
    </div>
  )
}

export default HomePage
