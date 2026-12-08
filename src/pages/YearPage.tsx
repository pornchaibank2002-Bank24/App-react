import MovieBrowser from '../components/MovieBrowser'
import { picksForYear } from '../data/selections'
import { filmYears, yearPath } from '../data/years'

function YearPage({ year }: { year: number }) {
  const list = picksForYear(year)
  const index = filmYears.indexOf(year)
  const previous = index > 0 ? filmYears[index - 1] : undefined
  const next = index >= 0 && index < filmYears.length - 1 ? filmYears[index + 1] : undefined

  return (
    <section className="mx-auto max-w-5xl bg-white px-4 py-8 sm:px-8 sm:py-10">
      <p className="text-xs tracking-[0.16em] text-[#8a847c]">WORTH WATCHING</p>
      <h1 className="mt-2 font-serif text-3xl leading-tight font-semibold text-[#24211f] sm:text-4xl">หนังน่าดูปี {year}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6f6a64]">
        {list.length} เรื่องที่คนดูและนักวิจารณ์พูดถึงในปี {year} เลือกแนวเพื่อกรองรายการนี้
      </p>

      <div className="mt-6 flex flex-wrap gap-2 text-xs">
        {previous ? (
          <a href={yearPath(previous)} className="inline-flex min-h-11 items-center rounded-full border border-[#bdb9b2] px-4 text-[#292722]">
            ← {previous}
          </a>
        ) : (
          <span className="inline-flex min-h-11 items-center rounded-full border border-[#e8e6e2] px-4 text-[#bdb9b2]">2016</span>
        )}
        {next ? (
          <a href={yearPath(next)} className="inline-flex min-h-11 items-center rounded-full bg-[#292722] px-4 text-white">
            {next} →
          </a>
        ) : (
          <span className="inline-flex min-h-11 items-center rounded-full bg-[#efece7] px-4 text-[#bdb9b2]">2026</span>
        )}
        <a href="/" className="inline-flex min-h-11 items-center rounded-full px-4 text-[#5c574f] underline-offset-2 hover:underline">
          10 อันดับปีนี้
        </a>
      </div>

      <div className="mt-8">
        <MovieBrowser movies={list} />
      </div>
    </section>
  )
}

export default YearPage
