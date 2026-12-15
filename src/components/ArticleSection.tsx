import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { editorials } from '../data/editorials'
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

// กี่เรื่องต่อการเปิดหนึ่งครั้ง ทั้งตอนเข้าหน้าและตอนกด View more
const PAGE_SIZE = 6

// ปุ่มหมวด ใช้ทั้งจอกว้างและจอแคบ เพื่อไม่ให้สองจอมีชื่อไม่ตรงกัน
// as const ทำให้ชนิดของแต่ละชื่อแคบลง เป็น "ไฮไลต์" | "ข่าวหนัง" | "รางวัล" | "รายได้"
// ไฮไลต์ไม่มีในข้อมูลบทความ มันแปลว่าไม่กรองหมวด
const categories = ['ไฮไลต์', 'ข่าวหนัง', 'รางวัล', 'รายได้'] as const
type ArticleCategory = (typeof categories)[number]

// รายการดึงลงของ shadcn ส่งชื่อกลับมาเป็น string ทั่วไป
// ฟังก์ชันนี้ตรวจว่าชื่อนั้นเป็นหนึ่งในสี่ปุ่มจริง ก่อนจะเก็บลง state
// กันค่าแปลก ๆ ที่ไม่ใช่หมวดของเว็บนี้หลุดเข้าไปกรอง แล้วได้รายการว่างโดยไม่รู้สาเหตุ
function isArticleCategory(value: string): value is ArticleCategory {
  return categories.some((name) => name === value)
}

function ArticleSection() {
  // หมวดที่เลือก เปิดมาที่ไฮไลต์ จึงเห็นข่าว รางวัล และรายได้ปนกันตามลำดับในไฟล์
  const [category, setCategory] = useState<ArticleCategory>('ไฮไลต์')
  // ข้อความดิบในช่องค้น ยังมีช่องว่างและตัวพิมพ์ใหญ่เล็กตามที่ผู้ใช้พิมพ์
  const [query, setQuery] = useState('')
  // เพดานจำนวนการ์ดที่วาดได้ เริ่มที่ 6
  // ไม่ได้เก็บรายการคนละก้อนเวลาโหลดเพิ่ม แค่ขยายเพดานนี้
  // เรื่องที่โชว์อยู่จึงไม่หาย เพราะมันยังเป็นช่วงต้นของรายการเดิม
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  // ตัดช่องว่างหัวท้าย แล้วเทียบแบบตัวพิมพ์เล็ก
  // หัวข้อมีทั้งไทยและอังกฤษ "spider" จึงเจอ "Spider-Man"
  const keyword = query.trim().toLowerCase()

  // กรองทั้งหมวดและคำค้นก่อน แล้วค่อยไปตัดจำนวนด้านล่าง
  // useMemo คำนวณใหม่เฉพาะตอน category หรือ keyword เปลี่ยน
  // กด View more เปลี่ยนแค่ visibleCount จึงไม่กรองอาร์เรย์ทั้งก้อนซ้ำ
  const filtered = useMemo(() => {
    return editorials.filter((article) => {
      // ไฮไลต์ผ่านทุกเรื่อง หมวดอื่นต้องชื่อตรงกับปุ่ม
      const matchesCategory = category === 'ไฮไลต์' || article.category === category
      // รวมหัวข้อ คำโปรย และชื่อคอลัมน์ เป็นกองข้อความเดียวสำหรับค้น
      const haystack = `${article.title} ${article.description} ${article.author}`.toLowerCase()
      // คำค้นว่างแปลว่าไม่จำกัดคำ ใส่คำแล้วต้องพบคำนั้นในกองข้อความ
      return matchesCategory && (keyword === '' || haystack.includes(keyword))
    })
  }, [category, keyword])

  // slice(0, 6) คือเรื่องที่ 1 ถึง 6, slice(0, 12) คือเรื่องที่ 1 ถึง 12
  // จุดเริ่มยังเป็น 0 ทุกครั้ง เรื่องเดิมจึงค้างอยู่ และเรื่องถัดไปโผล่ต่อท้าย
  const visible = filtered.slice(0, visibleCount)
  // เพดานยังน้อยกว่ารายการที่กรองได้ แสดงว่ายังมีเรื่องให้กดดูต่อ
  const hasMore = visibleCount < filtered.length

  // เปลี่ยนหมวดแล้วกลับไปโชว์ 6 เรื่องแรกของหมวดนั้น
  // ถ้าไม่รีเซ็ตเพดาน คนที่กด View more ไปแล้วจะเห็นเรื่องที่ 7 ของหมวดใหม่ทันที
  function chooseCategory(name: ArticleCategory) {
    setCategory(name)
    setVisibleCount(PAGE_SIZE)
  }

  // พิมพ์คำค้นแล้วเริ่มนับ 6 ใหม่ด้วยเหตุผลเดียวกัน
  // ผลค้นหาชุดใหม่อาจมีไม่ถึงเรื่องที่ 7
  function changeQuery(value: string) {
    setQuery(value)
    setVisibleCount(PAGE_SIZE)
  }

  // บวกเพดานทีละ 6 จากค่าล่าสุด
  // ใช้ฟังก์ชัน count => เพื่อไม่ไปบวกทับค่าเก่าที่ค้างอยู่ในรอบเรนเดอร์ก่อน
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

        {/* จอแคบ: ซ่อนแถบนี้ตั้งแต่ md ขึ้นไป
            ปุ่มสี่เม็ดบนจอมือถือล้นบรรทัด จึงใช้ช่องค้นกับรายการดึงลงแทน */}
        <div className="mt-8 grid gap-3 md:hidden">
          <ArticleSearch query={query} onQuery={changeQuery} />
          <CategorySelect category={category} onCategory={chooseCategory} />
        </div>

        {/* จอกว้าง: ซ่อนบนจอแคบ ปุ่มหมวดทางซ้าย ช่องค้นทางขวา
            เรียก chooseCategory กับ changeQuery ตัวเดียวกับจอแคบ
            ย่อจอแล้วหมวดกับคำค้นจึงไม่กระโดดไปคนละค่า */}
        <div className="mt-8 hidden items-center justify-between gap-6 md:flex">
          <div className="flex min-w-0 flex-wrap gap-1 rounded-2xl bg-sand p-1.5" role="group" aria-label="หมวดบทความ">
            {categories.map((name) => {
              const active = category === name
              return (
                <button
                  key={name}
                  type="button"
                  // หมวดที่เลือกอยู่กดซ้ำไม่ได้ จะได้ไม่รีเซ็ตเพดาน 6 โดยไม่ตั้งใจ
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

        {/* วาดจาก visible ซึ่งเป็นช่วงต้นของรายการที่กรองแล้ว
            จอแคบเรียงใบเดียว ตั้งแต่ lg เรียงสองคอลัมน์
            items-stretch ทำให้การ์ดในแถวเดียวกันสูงเท่ากัน แล้ว BlogCard ใช้ h-full รับความสูงนั้น */}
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

// รายการหมวดบนจอแคบ อ่าน categories ชุดเดียวกับปุ่มจอกว้าง
function CategorySelect({
  category,
  onCategory,
}: {
  category: ArticleCategory
  onCategory: (category: ArticleCategory) => void
}) {
  return (
    <Select
      // value ทำให้ปุ่มแสดงหมวดที่เลือกอยู่ เช่น ไฮไลต์ตอนเปิดหน้า
      value={category}
      onValueChange={(value) => {
        // value ว่างได้ตอนยังไม่ได้เลือก ไม่ต้องส่งกลับไปเปลี่ยน state
        if (value && isArticleCategory(value)) onCategory(value)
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

// ช่องค้นก้อนเดียว วางทั้งจอแคบและจอกว้าง
// พิมพ์แล้ว onQuery ส่งข้อความทั้งช่องกลับไป changeQuery
// ที่นั่นทั้งเก็บคำ และรีเซ็ตจำนวนที่โชว์กลับไป 6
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
