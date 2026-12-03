import MovieBrowser from '../components/MovieBrowser'
import { toCard } from '../data/catalog'
import { moviesInMonth } from '../data/movies'
import { monthById, monthPath } from '../data/months'

function MonthPage({ month }: { month: number }) {
  const info = monthById(month)
  const list = moviesInMonth(month)
  const previous = month > 1 ? monthById(month - 1) : undefined
  const next = month < 12 ? monthById(month + 1) : undefined

  if (!info) return null

  return (
    <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
      <p className="text-xs tracking-[0.16em] text-[#8a847c]">2026</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#24211f]">{info.name}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6f6a64]">
        {list.length > 0
          ? `${list.length} เรื่องที่อ้างอิงรอบเข้าฉายหรือรอบเทศกาลในเดือนนี้`
          : 'เดือนนี้ยังไม่มีเรื่องที่แหล่งข่าวระบุรอบไว้ชัดเจน รายการทั้งปียังอยู่ที่หน้าแรก'}
      </p>

      <div className="mt-6 flex gap-2 text-xs">
        {previous ? (
          <a href={monthPath(previous.id)} className="rounded-full border border-[#bdb9b2] px-4 py-1.5 text-[#292722]">
            ← {previous.name}
          </a>
        ) : (
          <span className="rounded-full border border-[#e8e6e2] px-4 py-1.5 text-[#bdb9b2]">ต้นปี</span>
        )}
        {next ? (
          <a href={monthPath(next.id)} className="rounded-full bg-[#292722] px-4 py-1.5 text-white">
            {next.name} →
          </a>
        ) : (
          <span className="rounded-full bg-[#efece7] px-4 py-1.5 text-[#bdb9b2]">ปลายปี</span>
        )}
        <a href="/" className="rounded-full px-4 py-1.5 text-[#5c574f] underline-offset-2 hover:underline">
          หน้าแรก
        </a>
      </div>

      <div className="mt-8">
        {list.length > 0 ? (
          <MovieBrowser movies={list.map((movie) => toCard(movie))} />
        ) : (
          <div className="rounded-xl border border-dashed border-[#d5d0c8] px-6 py-12 text-center">
            <p className="font-serif text-xl text-[#292722]">ยังไม่มีเรื่องในเดือน{info.name}</p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#6f6a64]">
              หน้ารายเดือนเชื่อมถึงกันครบทั้งปี แต่จะใส่เฉพาะเรื่องที่มีรอบเข้าฉายหรือรอบเทศกาลรายงานไว้แล้ว
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default MonthPage
