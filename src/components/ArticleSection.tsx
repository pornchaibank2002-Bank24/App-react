import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import BlogCard from './BlogCard'
import SectionIntro from './SectionIntro'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { fetchPosts, formatPostDate, type MoviePost, type PostList } from '../lib/posts'
import { useDismissible } from '../lib/useDismissible'

// บทความท้ายหน้าแรก อยู่ใต้บล็อกอันดับหนังปี 2026
// ข้อมูลไม่ได้กรองจากไฟล์ในเครื่องแล้ว
// หน้านี้ขอ GET /api/posts แล้วได้คำตอบแบบ assignment
// posts คือบทความของหน้านั้น
// totalPosts คือจำนวนหลังกรอง
// currentPage คือหน้าปัจจุบัน
// nextPage คือหน้าถัดไป
// totalPages คือจำนวนหน้าทั้งหมด
// limit คือจำนวนต่อหน้า ค่าเริ่มต้นคือ 6
//
// มีสามหมวดของเว็บหนัง: ข่าวหนัง, รางวัล, รายได้
// ปุ่มไฮไลต์แปลว่าไม่ส่ง category แล้วได้ทุกหมวด
//
// กดรูปหรือหัวข้อแล้วไป /post/:id เพื่ออ่านเนื้อหาเต็ม
//
// เปลี่ยนหมวด คำค้น หรือหน้า แล้วขอรายการใหม่
// ไม่ได้เก็บทุกหน้าไว้ในเครื่อง แล้วค่อยตัดเอง
//
// พิมพ์ในช่องค้นแล้วรายการหัวข้อโผล่ใต้ช่อง
// คำค้นถูกส่งไป API ซึ่งหาในหัวข้อ คำโปรย และเนื้อหา
// กดหัวข้อในรายการแล้วไปหน้าอ่าน /post/:id

// กี่เรื่องต่อหนึ่งหน้า ตรงกับค่าเริ่มต้นของ API
const PAGE_SIZE = 6

// ปุ่มหมวด ใช้ทั้งจอกว้างและจอแคบ เพื่อไม่ให้สองจอมีชื่อไม่ตรงกัน
const categories = ['ไฮไลต์', 'ข่าวหนัง', 'รางวัล', 'รายได้'] as const
type ArticleCategory = (typeof categories)[number]

// รายการดึงลงของ shadcn ส่งชื่อกลับมาเป็น string ทั่วไป
// ฟังก์ชันนี้ตรวจว่าชื่อนั้นเป็นหนึ่งในสี่ปุ่มจริง ก่อนจะเก็บลง state
function isArticleCategory(value: string): value is ArticleCategory {
  return categories.some((name) => name === value)
}

// คีย์ของคำขอหนึ่งชุด ใช้เทียบว่าผลที่โชว์อยู่ตรงกับหมวด คำค้น และหน้าที่เลือกหรือยัง
function queryKey(page: number, category: ArticleCategory, keyword: string) {
  return `${page}|${category}|${keyword}`
}

function ArticleSection({ initialList }: { initialList?: PostList }) {
  // หมวดที่เลือก เปิดมาที่ไฮไลต์ จึงเห็นข่าว รางวัล และรายได้ปนกัน
  const [category, setCategory] = useState<ArticleCategory>('ไฮไลต์')
  // ข้อความดิบในช่องค้น ยังมีช่องว่างและตัวพิมพ์ใหญ่เล็กตามที่ผู้ใช้พิมพ์
  const [query, setQuery] = useState('')
  // คำค้นที่ส่งไป API แล้ว รอให้พิมพ์หยุดก่อน จะได้ไม่ยิงทุกตัวอักษร
  const [keyword, setKeyword] = useState('')
  // หน้าปัจจุบัน เริ่มที่ 1
  const [page, setPage] = useState(1)
  // ผลล่าสุดจากเซิร์ฟเวอร์ เริ่มจากก้อนที่หน้าแรกได้ตอนเรนเดอร์ฝั่งเซิร์ฟเวอร์
  const [list, setList] = useState<PostList | null>(initialList ?? null)
  // คีย์ของผลที่โชว์อยู่ ถ้าไม่ตรงกับคำขอปัจจุบัน แปลว่ากำลังรอผลใหม่
  const [loadedKey, setLoadedKey] = useState(initialList ? queryKey(1, 'ไฮไลต์', '') : '')
  // ข้อความเมื่อขอรายการไม่สำเร็จ
  const [error, setError] = useState('')

  // พิมพ์แล้วรอ 300 มิลลิวินาที ค่อยส่งคำค้น
  // ถ้าคำใหม่ต่างจากคำเก่า ให้กลับไปหน้า 1 เพราะผลชุดใหม่อาจมีไม่ถึงหน้าเดิม
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const next = query.trim()
      setKeyword((current) => {
        if (current !== next) setPage(1)
        return next
      })
    }, 300)
    return () => window.clearTimeout(timer)
  }, [query])

  const requestKey = queryKey(page, category, keyword)
  // ผลที่โชว์ยังเป็นของคำขอเก่า ระหว่างรอคำตอบใหม่
  const isStale = loadedKey !== requestKey

  useEffect(() => {
    const controller = new AbortController()
    setError('')

    // ขอรายการตามหน้า หมวด และคำค้นปัจจุบัน
    fetchPosts({
      page,
      limit: PAGE_SIZE,
      category,
      keyword,
      signal: controller.signal,
    })
      .then((data) => {
        setList(data)
        setLoadedKey(requestKey)
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setError('โหลดบทความไม่สำเร็จ ลองรีเฟรชหน้าอีกครั้ง')
      })

    return () => controller.abort()
  }, [page, category, keyword, requestKey])

  // เปลี่ยนหมวดแล้วกลับไปหน้า 1 ของหมวดนั้น
  function chooseCategory(name: ArticleCategory) {
    setCategory(name)
    setPage(1)
  }

  // เปลี่ยนหน้าแล้วเลื่อนกลับมาที่หัวข้อบทความ
  // คนที่อ่านถึงท้ายรายการจะได้ไม่ต้องเลื่อนขึ้นเอง
  function goToPage(next: number) {
    setPage(next)
    document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const posts = list?.posts ?? []
  const totalPages = list?.totalPages ?? 1
  const totalPosts = list?.totalPosts ?? 0
  const showSkeleton = !list && !error
  const showEmpty = Boolean(list) && !isStale && posts.length === 0 && !error

  return (
    <section id="articles" className="border-t border-line bg-paper">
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
          <ArticleSearch query={query} onQuery={setQuery} category={category} />
          <CategorySelect category={category} onCategory={chooseCategory} />
        </div>

        {/* จอกว้าง: ซ่อนบนจอแคบ ปุ่มหมวดทางซ้าย ช่องค้นทางขวา
            เรียก chooseCategory กับ setQuery ตัวเดียวกับจอแคบ
            ย่อจอแล้วหมวดกับคำค้นจึงไม่กระโดดไปคนละค่า */}
        <div className="mt-8 hidden items-center justify-between gap-6 md:flex">
          <div className="flex min-w-0 flex-wrap gap-1 rounded-2xl bg-sand p-1.5" role="group" aria-label="หมวดบทความ">
            {categories.map((name) => {
              const active = category === name
              return (
                <button
                  key={name}
                  type="button"
                  // หมวดที่เลือกอยู่กดซ้ำไม่ได้ จะได้ไม่รีเซ็ตหน้าโดยไม่ตั้งใจ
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
          <ArticleSearch query={query} onQuery={setQuery} category={category} className="w-64 shrink-0" />
        </div>

        {list ? (
          <p className="mt-6 text-sm text-mist">
            {totalPosts} บทความ · หน้า {list.currentPage} จาก {totalPages}
          </p>
        ) : null}

        {error ? (
          <p className="mt-8 rounded-xl border border-dashed border-line-strong px-6 py-10 text-center text-sm text-ash">
            {error}
          </p>
        ) : null}

        {showSkeleton ? (
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-2">
            {Array.from({ length: PAGE_SIZE }, (_, index) => (
              <div key={index} className="animate-pulse">
                <div className="aspect-16/10 rounded-xl bg-sand" />
                <div className="mt-4 h-4 w-20 rounded-full bg-sand" />
                <div className="mt-3 h-6 w-4/5 rounded bg-sand" />
                <div className="mt-3 h-16 rounded bg-sand" />
              </div>
            ))}
          </div>
        ) : null}

        {/* วาดจาก posts ที่ API ส่งมาของหน้านี้
            จอแคบเรียงใบเดียว ตั้งแต่ lg เรียงสองคอลัมน์
            ระหว่างรอผลใหม่ การ์ดเก่ายังอยู่ แต่จางลงเล็กน้อย */}
        {posts.length > 0 ? (
          <div
            className={`mt-8 grid grid-cols-1 items-stretch gap-x-8 gap-y-12 lg:grid-cols-2 ${isStale ? 'opacity-60' : ''}`}
          >
            {posts.map((article) => (
              <BlogCard
                key={article.id}
                image={article.image}
                category={article.category}
                title={article.title}
                description={article.description}
                author={article.author}
                date={formatPostDate(article.date)}
                href={`/post/${article.id}`}
              />
            ))}
          </div>
        ) : null}

        {showEmpty ? (
          <p className="mt-8 rounded-xl border border-dashed border-line-strong px-6 py-10 text-center text-sm text-ash">
            ไม่พบบทความที่ตรงกับคำค้นในหมวดนี้
          </p>
        ) : null}

        {/* แบ่งหน้าตาม totalPages ของคำตอบ
            ซ่อนเมื่อมีหน้าเดียว หรือยังไม่มีผล */}
        {list && totalPages > 1 ? (
          <ArticlePager page={list.currentPage} totalPages={totalPages} onPage={goToPage} />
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
      value={category}
      onValueChange={(value) => {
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

// จำนวนผลในรายการดึงลง ขอมากกว่าการ์ดต่อหน้า เพราะรายการนี้ไม่ได้แบ่งหน้า
const SEARCH_LIMIT = 18

// ช่องค้นก้อนเดียว วางทั้งจอแคบและจอกว้าง
// พิมพ์แล้ว onQuery ส่งข้อความทั้งช่องกลับไป ให้รายการการ์ดกรองตามคำนั้น
// ช่องนี้ยังขอรายการหัวข้อแยก เพื่อโชว์ดึงลงใต้ช่อง ตามโจทย์ข้อค้นหา
function ArticleSearch({
  query,
  onQuery,
  category,
  className = '',
}: {
  query: string
  onQuery: (value: string) => void
  category: ArticleCategory
  className?: string
}) {
  const keyword = query.trim()
  // รายการหัวข้อที่ตรงคำค้น โชว์ใต้ช่องเมื่อมีคำ
  const [results, setResults] = useState<MoviePost[]>([])
  const [open, setOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const rootRef = useDismissible<HTMLDivElement>(open, () => setOpen(false))

  useEffect(() => {
    if (!keyword) {
      setResults([])
      setOpen(false)
      setSearching(false)
      return
    }

    const controller = new AbortController()
    setSearching(true)
    // รอให้พิมพ์หยุดก่อน เหมือนรายการการ์ด จะได้ไม่ยิงทุกตัวอักษร
    const timer = window.setTimeout(() => {
      fetchPosts({
        page: 1,
        limit: SEARCH_LIMIT,
        category,
        keyword,
        signal: controller.signal,
      })
        .then((data) => {
          setResults(data.posts)
          setOpen(true)
          setSearching(false)
        })
        .catch((err: unknown) => {
          if (err instanceof DOMException && err.name === 'AbortError') return
          setResults([])
          setOpen(true)
          setSearching(false)
        })
    }, 300)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [keyword, category])

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <Input
        value={query}
        placeholder="ค้นหาบทความ"
        aria-label="ค้นหาบทความ"
        aria-expanded={open}
        aria-controls="article-search-results"
        autoComplete="off"
        onChange={(event) => onQuery(event.target.value)}
        onFocus={() => {
          if (keyword) setOpen(true)
        }}
        className="h-11 rounded-full bg-white pr-10 pl-4 md:h-10"
      />
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-mist"
      />
      {open && keyword ? (
        <ul
          id="article-search-results"
          role="listbox"
          className="absolute top-full right-0 z-30 mt-2 max-h-72 w-full min-w-[min(100%,20rem)] overflow-y-auto rounded-2xl bg-white py-2 shadow-lg ring-1 ring-black/5 md:w-80"
        >
          {searching && results.length === 0 ? (
            <li className="px-4 py-2 text-sm text-ash">กำลังค้นหา</li>
          ) : null}
          {results.map((post) => (
            <li key={post.id} role="option">
              <a
                href={`/post/${post.id}`}
                className="block px-4 py-2 text-sm leading-6 text-copy transition-colors hover:bg-sand hover:text-ink"
              >
                {post.title}
              </a>
            </li>
          ))}
          {!searching && results.length === 0 ? (
            <li className="px-4 py-2 text-sm text-ash">ไม่พบบทความที่ตรงกับคำค้น</li>
          ) : null}
        </ul>
      ) : null}
    </div>
  )
}

// ปุ่มก่อนหน้า ถัดไป และเลขหน้า
// หน้าแรกกดก่อนหน้าไม่ได้ หน้าสุดท้ายกดถัดไปไม่ได้
function ArticlePager({
  page,
  totalPages,
  onPage,
}: {
  page: number
  totalPages: number
  onPage: (page: number) => void
}) {
  return (
    <div className="mt-10 flex items-center justify-center gap-3">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPage(page - 1)}
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-stone bg-white px-5 text-sm font-medium text-stone transition-colors hover:bg-sand disabled:cursor-not-allowed disabled:border-line disabled:text-mist"
      >
        ก่อนหน้า
      </button>
      <p className="min-w-24 text-center text-sm text-ash">
        {page} / {totalPages}
      </p>
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPage(page + 1)}
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-stone bg-white px-5 text-sm font-medium text-stone transition-colors hover:bg-sand disabled:cursor-not-allowed disabled:border-line disabled:text-mist"
      >
        ถัดไป
      </button>
    </div>
  )
}

export default ArticleSection
