import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { editorials, type EditorialCategory } from '../data/editorials'
import BlogCard from './BlogCard'
import SectionIntro from './SectionIntro'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'

// บทความท้ายหน้าแรก อยู่ใต้บล็อกอันดับหนังปี 2026
// ข้อมูลมาจาก data/editorials.ts ไม่ได้ดึงบทความแมวจากเซิร์ฟเวอร์แล้ว
// มีสามหมวด: ข่าวหนังที่กำลังเข้าฉาย, รางวัลของแต่ละปี, รายได้ของเรื่องที่คนดูมาก
//
// View more ทำงานยังไง
// เปิดหน้าโชว์ 6 เรื่องแรก
// กดปุ่มแล้วเพิ่มจำนวนที่โชว์อีก 6 โดยไม่ลบเรื่องที่อยู่บนจอ
// เรื่องที่เหลือในไฟล์จึงมาต่อท้าย จนครบแล้วปุ่มหาย

const PAGE_SIZE = 6

// ไฮไลต์ไม่ใช่หมวดในข้อมูล แปลว่าโชว์ทุกชนิดปนกัน
// สามชื่อที่เหลือต้องตรงกับฟิลด์ category ใน editorials.ts
const categories = ['ไฮไลต์', 'ข่าวหนัง', 'รางวัล', 'รายได้'] as const

function ArticleSection() {
  // หมวดที่เลือก เปิดมาที่ไฮไลต์ จึงเห็นข่าว รางวัล และรายได้ปนกัน
  const [category, setCategory] = useState<(typeof categories)[number]>('ไฮไลต์')
  const [query, setQuery] = useState('')
  // จำนวนการ์ดที่อนุญาตให้วาด เริ่มที่ 6
  // กด View more แล้วบวกทีละ 6 เรื่องเก่ายังอยู่ในช่วงนี้
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const keyword = query.trim().toLowerCase()

  // กรองก่อน แล้วค่อยตัดตาม visibleCount
  // เหตุผล: เปลี่ยนหมวดหรือคำค้นต้องนับหน้าใหม่จากชุดที่ตรง ไม่ใช่จากทั้งไฟล์
  const filtered = useMemo(() => {
    return editorials.filter((article) => {
      const matchesCategory = category === 'ไฮไลต์' || article.category === category
      const haystack = `${article.title} ${article.description} ${article.author}`.toLowerCase()
      return matchesCategory && (keyword === '' || haystack.includes(keyword))
    })
  }, [category, keyword])

  // slice ไม่ได้ทิ้งเรื่องต้นรายการ แค่เผยเพิ่มจากก้นอาร์เรย์
  const visible = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  function chooseCategory(name: (typeof categories)[number]) {
    setCategory(name)
    // หมวดใหม่เริ่มที่ 6 เรื่องแรกของหมวดนั้น
    setVisibleCount(PAGE_SIZE)
  }

  function changeQuery(value: string) {
    setQuery(value)
    setVisibleCount(PAGE_SIZE)
  }

  // เพิ่มเพดานการ์ด อาร์เรย์เดิมไม่ถูกล้าง จึงเห็นเรื่องเก่าค้างอยู่ด้านบน
  function handleLoadMore() {
    setVisibleCount((count) => count + PAGE_SIZE)
  }

  return (
    <section className="border-t border-line bg-paper">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-16">
        <SectionIntro
          eyebrow="ARTICLES"
          title="บทความจากกองบรรณาธิการ"
          titleAs="h2"
          description="ข่าวเข้าฉายปีนี้ หนังที่ได้รางวัลในแต่ละปี และเรื่องที่คนดูมากจนทำรายได้สูง"
        />

        <div className="mt-8 grid gap-3 md:hidden">
          <ArticleSearch query={query} onQuery={changeQuery} />
          <CategorySelect category={category} onCategory={chooseCategory} />
        </div>

        <div className="mt-8 hidden items-center justify-between gap-6 md:flex">
          <div className="flex min-w-0 flex-wrap gap-1 rounded-2xl bg-sand p-1.5" role="group" aria-label="หมวดบทความ">
            {categories.map((name) => {
              const active = category === name
              return (
                <button
                  key={name}
                  type="button"
                  disabled={active}
                  aria-pressed={active}
                  onClick={() => chooseCategory(name)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed ${
                    active
                      ? 'bg-stone text-white disabled:bg-stone disabled:text-white disabled:opacity-100'
                      : 'text-copy hover:bg-white'
                  }`}
                >
                  {name}
                </button>
              )
            })}
          </div>
          <ArticleSearch query={query} onQuery={changeQuery} className="w-64 shrink-0" />
        </div>

        {visible.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 items-stretch gap-x-8 gap-y-12 lg:grid-cols-2">
            {visible.map((article) => (
              <BlogCard
                key={article.id}
                image={article.image}
                category={article.category}
                title={article.title}
                description={article.description}
                author={article.author}
                date={article.date}
                href={article.href}
              />
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-xl border border-dashed border-line-strong px-6 py-10 text-center text-sm text-ash">
            ไม่พบบทความที่ตรงกับคำค้นในหมวดนี้
          </p>
        )}

        {/* ซ่อนเมื่อเรื่องที่กรองไว้ถูกโชว์ครบแล้ว */}
        {hasMore ? (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={handleLoadMore}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-stone bg-white px-8 text-sm font-medium text-stone transition-colors hover:bg-sand"
            >
              View more
            </button>
          </div>
        ) : null}
      </div>
    </section>
  )
}

function CategorySelect({
  category,
  onCategory,
}: {
  category: (typeof categories)[number]
  onCategory: (category: (typeof categories)[number]) => void
}) {
  return (
    <Select
      value={category}
      onValueChange={(value) => {
        if (value) onCategory(value as EditorialCategory | 'ไฮไลต์')
      }}
    >
      <SelectTrigger className="h-11 w-full rounded-full bg-white px-4" aria-label="หมวดบทความ">
        <SelectValue placeholder="เลือกหมวด" />
      </SelectTrigger>
      <SelectContent>
        {categories.map((name) => (
          <SelectItem key={name} value={name}>
            {name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function ArticleSearch({
  query,
  onQuery,
  className = '',
}: {
  query: string
  onQuery: (value: string) => void
  className?: string
}) {
  return (
    <div className={`relative ${className}`}>
      <Input
        value={query}
        placeholder="ค้นหาบทความ"
        aria-label="ค้นหาบทความ"
        onChange={(event) => onQuery(event.target.value)}
        className="h-11 rounded-full bg-white pr-10 pl-4 md:h-10"
      />
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-mist"
      />
    </div>
  )
}

export default ArticleSection
