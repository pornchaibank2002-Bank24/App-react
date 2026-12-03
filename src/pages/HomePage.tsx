import MovieBrowser from '../components/MovieBrowser'
import { topWatched2026 } from '../data/selections'

function HomePage() {
  const topTen = topWatched2026()

  return (
    <section className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-8">
      <p className="text-xs tracking-[0.16em] text-[#8a847c]">BOX OFFICE · 2026</p>
      <h1 className="mt-2 font-serif text-3xl leading-tight font-semibold text-[#24211f] sm:text-4xl">
        10 อันดับหนังที่คนดูมากที่สุดในปีนี้
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6f6a64]">
        เรียงจากรายได้ทั่วโลกถึงวันที่ 2 ธันวาคม 2026 เลือกแนวด้านล่างเพื่อเหลือเฉพาะเรื่องที่สนใจ
      </p>
      <div className="mt-6">
        <MovieBrowser movies={topTen} />
      </div>
    </section>
  )
}

export default HomePage
