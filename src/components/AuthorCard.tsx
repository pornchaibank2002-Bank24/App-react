import { authorInitial } from '../lib/posts'

// การ์ดผู้เขียนข้างเนื้อหาในหน้าอ่านบทความ
// ชื่อมาจากฟิลด์ author ของบทความ
// คำอธิบายสั้นผูกกับชื่อคอลัมน์ของเว็บนี้ ไม่ได้มาจาก API

const bios: Record<string, string> = {
  กองบรรณาธิการ:
    'คอลัมน์ที่เรียงเรื่องจากรายได้และกระแสคนดู แล้วบอกว่าเรื่องไหนควรวางไว้ในสิบอันดับของปี',
  โน้ตเข้าฉาย: 'คอลัมน์ข่าวเข้าฉาย บอกวัน เดือน และเหตุผลที่เรื่องนั้นควรอยู่ในตารางของเดือนนั้น',
  บทวิจารณ์เทศกาล: 'คอลัมน์หนังที่ได้รางวัลใหญ่ของแต่ละปี แล้วชี้กลับไปที่หน้ารายปีของเรื่องนั้น',
}

function AuthorCard({ author }: { author: string }) {
  const initial = authorInitial(author)
  const bio = bios[author] || 'คอลัมน์ของเว็บหนังต่างประเทศปีนี้'

  return (
    <aside className="rounded-2xl bg-sand p-5">
      <div className="flex items-center gap-3">
        {/* วงกลมตัวอักษร ชื่อเต็มเขียนอยู่ข้าง ๆ แล้ว โปรแกรมอ่านหน้าจอจึงข้ามวงกลมนี้ */}
        <span
          aria-hidden="true"
          className="flex size-12 items-center justify-center rounded-full bg-stone text-sm font-semibold text-white"
        >
          {initial}
        </span>
        <div>
          <p className="text-xs tracking-[0.14em] text-mist">AUTHOR</p>
          <p className="mt-1 text-sm font-semibold text-ink">{author}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-ash">{bio}</p>
    </aside>
  )
}

export default AuthorCard
