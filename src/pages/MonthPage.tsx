import MovieBrowser from '../components/MovieBrowser'
import SectionIntro from '../components/SectionIntro'
import StepLinks from '../components/StepLinks'
import { toCard } from '../data/catalog'
import { moviesInMonth } from '../data/movies'
import { monthById, monthPath } from '../data/months'

// หน้ารายเดือนของปี 2026 เปิดเมื่อ url เป็น /2026/01 ถึง /2026/12
// App.tsx ส่งเลขเดือนมาทาง prop month เช่น หน้า /2026/07 ได้ month={7}
//
// ข้อมูลเดินสามขั้น
// 1. monthById อ่านชื่อไทยและชื่อย่อจาก months.ts
// 2. moviesInMonth กรอง movies.ts เอาเฉพาะเรื่องที่ movie.month ตรงกับเลขนี้
// 3. toCard แปลงแต่ละเรื่องเป็นการ์ด แล้วประกอบ href เป็น /2026/07#รหัสเรื่อง
//    การ์ดชุดนั้นถูกส่งเข้า MovieBrowser เพื่อค้นและกรองแนวในหน้านี้
//
// อยากให้เรื่องโผล่ในเดือนหนึ่ง
// เพิ่มก้อนหนังใน movies.ts แล้วตั้ง month เป็นเลข 1–12 ของเดือนนั้น
// ไม่ต้องมาแก้ไฟล์หน้านี้ ลิงก์เมนูและหัวข้อจะตาม months.ts เอง
// เรื่องที่ใส่เฉพาะใน selections.ts จะไม่มาโผล่ที่นี่
function MonthPage({ month }: { month: number }) {
  // ชื่อเต็มอย่าง "กรกฎาคม" ถ้าเลขเดือนไม่มีใน months.ts จะได้ undefined
  const info = monthById(month)
  // รายการข้อมูลเต็มของเดือนนี้ ยังไม่ใช่การ์ด
  const list = moviesInMonth(month)
  // เดือนก่อนและเดือนถัดไป ใช้ทำปุ่มเดินหน้า
  // มกราคมไม่มีเดือนก่อน ธันวาคมไม่มีเดือนถัดไป
  const previous = month > 1 ? monthById(month - 1) : undefined
  const next = month < 12 ? monthById(month + 1) : undefined

  // route.ts ไม่ปล่อยเลขนอก 1–12 เข้ามา แต่กันไว้ถ้าข้อมูลเดือนหาย
  if (!info) return null

  return (
    <section className="mx-auto max-w-5xl bg-white px-4 py-8 sm:px-8 sm:py-10">
      {/* หัวข้อใช้ชื่อเดือนจาก months.ts จำนวนเรื่องนับจาก list ที่กรองได้ */}
      <SectionIntro
        eyebrow="2026"
        title={info.name}
        description={
          list.length > 0
            ? `${list.length} เรื่องที่อ้างอิงรอบเข้าฉายหรือรอบเทศกาลในเดือนนี้`
            : 'เดือนนี้ยังไม่มีเรื่องที่แหล่งข่าวระบุรอบไว้ชัดเจน รายการทั้งปียังอยู่ที่หน้าแรก'
        }
      />
      {/* ปุ่มที่มี href กดไปเดือนข้างเคียงได้
          เดือนที่ไม่มีข้างเคียงส่งแค่ label จึงเป็นข้อความกดไม่ได้
          home พากลับหน้าแรกซึ่งเป็น 10 อันดับ ไม่ใช่สารบัญเดือน */}
      <StepLinks
        previous={previous ? { href: monthPath(previous.id), label: previous.name } : { label: 'ต้นปี' }}
        next={next ? { href: monthPath(next.id), label: next.name } : { label: 'ปลายปี' }}
        home={{ href: '/', label: 'หน้าแรก' }}
      />

      <div className="mt-8">
        {list.length > 0 ? (
          // toCard หยิบฟิลด์ที่การ์ดต้องใช้ และผูกลิงก์กลับมาที่เดือนนี้
          <MovieBrowser movies={list.map((movie) => toCard(movie))} />
        ) : (
          // เดือนที่ยังไม่มีเรื่องใน movies.ts ยังเปิดหน้าได้ แต่ไม่มีช่องค้น
          <div className="rounded-xl border border-dashed border-line-strong px-6 py-12 text-center">
            <p className="font-serif text-xl text-stone">ยังไม่มีเรื่องในเดือน{info.name}</p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ash">
              หน้ารายเดือนเชื่อมถึงกันครบทั้งปี แต่จะใส่เฉพาะเรื่องที่มีรอบเข้าฉายหรือรอบเทศกาลรายงานไว้แล้ว
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default MonthPage
