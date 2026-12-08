import ArticleSection from '../components/ArticleSection'
import MovieBrowser from '../components/MovieBrowser'
import { topWatched2026 } from '../data/selections'

function HomePage() {
  const topTen = topWatched2026()
  const lead = topTen[0]

  return (
    <div className="bg-white">
      {lead ? (
        <section className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-10 md:grid-cols-[1fr_16rem_1fr] md:px-8 md:py-14">
          <div className="text-center md:text-right">
            <p className="text-xs tracking-[0.16em] text-[#8a847c]">BOX OFFICE · 2026</p>
            <h1 className="mt-3 font-serif text-4xl leading-[1.15] font-semibold text-[#1c1b19] md:text-5xl">
              10 อันดับ
              <br />
              ที่คนดูมากที่สุด
              <br />
              ในปีนี้
            </h1>
            <p className="mx-auto mt-4 max-w-xs text-sm leading-6 text-[#8a847c] md:ml-auto">
              เรียงจากรายได้ทั่วโลกถึงวันที่ 2 ธันวาคม 2026
            </p>
          </div>

          <a href={lead.href} className="mx-auto block w-full max-w-64 overflow-hidden rounded-2xl bg-[#f3f1ee]">
            <img
              src={lead.poster}
              alt={`โปสเตอร์เรื่อง ${lead.title}`}
              className="aspect-[2/3] w-full object-cover"
            />
          </a>

          <div className="text-sm leading-6 text-[#3a3632]">
            <p className="text-xs text-[#8a847c]">อันดับ {lead.rank}</p>
            <h2 className="mt-1 text-base font-semibold text-[#1c1b19]">{lead.title}</h2>
            <p className="mt-3">{lead.synopsis}</p>
            <p className="mt-3 text-[#5c674f]">{lead.why}</p>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-8">
        <MovieBrowser movies={topTen} />
      </section>

      <section className="border-t border-[#eceae6] bg-[#faf9f7]">
        <ArticleSection />
      </section>
    </div>
  )
}

export default HomePage
