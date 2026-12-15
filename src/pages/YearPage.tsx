import MovieBrowser from '../components/MovieBrowser'
import SectionIntro from '../components/SectionIntro'
import StepLinks from '../components/StepLinks'
import { picksForYear } from '../data/selections'
import { filmYears, yearPath } from '../data/years'

// หน้ารายปี เปิดเมื่อ url เป็น /year/ ตามด้วยปีที่อยู่ใน filmYears
// App.tsx ส่งเลขปีมาทาง prop year เช่น หน้า /year/2024 ได้ year={2024}
// หน้านี้คือรายการที่กองบรรณาธิการเลือก ไม่ใช่หนังทุกเรื่องที่เข้าฉายในปีนั้น
//
// picksForYear เป็นคนตัดสินว่าอ่านข้อมูลจากไหน
// - ปี 2026 เดินตามรหัสใน worthWatching2026 แล้วไปหยิบเรื่องจาก movies.ts
// - ปี 2016–2025 อ่านการ์ดสำเร็จจาก archiveByYear ใน archive.ts
// - ปีที่ไม่มีในคลังได้รายการว่าง MovieBrowser จึงขึ้นว่าไม่พบเรื่อง
//
// อยากเพิ่มเรื่องในหน้าปี
// - ปี 2026: ใส่ id ใน worthWatching2026 ที่ selections.ts
//   และต้องมีเรื่อง id นั้นอยู่ใน movies.ts ไม่งั้นรายการจะข้ามรหัสนั้น
// - ปีเก่า: เพิ่ม film(...) ในอาร์เรย์ของปีนั้นที่ archive.ts
//   ไม่ต้องแก้ไฟล์หน้านี้
//
// อยากเพิ่มทั้งปีใหม่: ใส่เลขปีใน filmYears ที่ years.ts
// ปุ่มเมนู เส้นทาง และปุ่มเดือนก่อนหลังจะตามรายการนั้น
function YearPage({ year }: { year: number }) {
  // การ์ดพร้อมโชว์ของปีนี้ รวม href ที่กดแล้วยังอยู่หน้ารายปีหรือไปหน้ารายเดือน
  const list = picksForYear(year)
  // หาตำแหน่งของปีนี้ใน filmYears เพื่อรู้ว่าปีก่อนหน้าและปีถัดไปคือเลขไหน
  // index เป็น -1 เมื่อปีไม่อยู่ในรายการ ปุ่มจะไม่ชี้ไปปีข้างเคียง
  const index = filmYears.indexOf(year)
  const previous = index > 0 ? filmYears[index - 1] : undefined
  const next = index >= 0 && index < filmYears.length - 1 ? filmYears[index + 1] : undefined
  // ปีแรกและปีสุดท้ายใช้เป็นข้อความกดไม่ได้ เมื่อไม่มีปีให้เดินต่อ
  const first = filmYears[0]
  const last = filmYears[filmYears.length - 1]

  return (
    <section className="mx-auto max-w-5xl bg-white px-4 py-8 sm:px-8 sm:py-10">
      {/* จำนวนเรื่องมาจากความยาว list ที่ picksForYear คืนมา */}
      <SectionIntro
        eyebrow="WORTH WATCHING"
        title={`หนังน่าดูปี ${year}`}
        description={`${list.length} เรื่องที่คนดูและนักวิจารณ์พูดถึงในปี ${year} เลือกแนวเพื่อกรองรายการนี้`}
      />
      {/* yearPath ประกอบ href เป็น /year/2016
          ปี 2016 ไม่มีปุ่มก่อนหน้า ปี 2026 ไม่มีปุ่มถัดไป จึงเหลือแค่ป้ายปี */}
      <StepLinks
        previous={previous ? { href: yearPath(previous), label: String(previous) } : { label: String(first) }}
        next={next ? { href: yearPath(next), label: String(next) } : { label: String(last) }}
        home={{ href: '/', label: '10 อันดับปีนี้' }}
      />

      {/* ส่งการ์ดทั้งปีเข้าตัวกรองชุดเดียวกับหน้าแรกและหน้ารายเดือน */}
      <div className="mt-8">
        <MovieBrowser movies={list} />
      </div>
    </section>
  )
}

export default YearPage
