import { useState } from 'react'
import { Search } from 'lucide-react'
import blogPosts from '../data/blogPosts.js'
import BlogCard from './BlogCard'
import SectionIntro from './SectionIntro'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'

// รายชื่อแนวชุดเดียว ใช้วาดทั้งปุ่มจอกว้างและตัวเลือกในรายการดึงลงจอแคบ
// ประโยชน์: เพิ่มบทความแนวใหม่ใน blogPosts.js แล้วชื่อแนวโผล่ทั้งสองจอเอง
// ไม่ต้องไปเขียน <button> หรือ <SelectItem> ซ้ำทีละชื่อ
// "ไฮไลต์" คือหมวดเริ่มต้นตามโจทย์ (Highlight) แต่ใช้ชื่อของเว็บนี้
// ไม่ได้เอามาจากป้าย category บนการ์ด จึงวางไว้ตัวแรกเอง
// Set ตัดชื่อซ้ำ และตัด "ไฮไลต์" ออก กันปุ่มไฮไลต์โผล่สองเม็ด
const categories = [
  'ไฮไลต์',
  ...new Set(blogPosts.map((article) => article.category).filter((name) => name !== 'ไฮไลต์')),
]

// กลุ่มบทความท้ายหน้าแรก ถูกเรียกจาก HomePage เท่านั้น
// blogPosts เป็นรายการคงที่ใน data/blogPosts.js ไม่ได้ดึงจากเซิร์ฟเวอร์
//
// ตัวกรองทำงานยังไง
// 1. useState เริ่มที่ "ไฮไลต์" ตามโจทย์ที่ให้ค่าเริ่มต้นเป็น Highlight
//    ใช้ชื่อไทยเพราะบทความของเว็บนี้เป็นหนัง ไม่ใช้ชื่อ Cat หรือ Inspiration
// 2. จอกว้างเป็นปุ่ม จอแคบเป็น Select ของ shadcn ทั้งคู่เรียก setCategory ตัวเดียวกัน
//    เหตุผล: ย่อจอแล้วรายการที่เลือกต้องไม่กระโดดกลับไปแนวอื่น
// 3. แนว "ไฮไลต์" ไม่ได้ดูป้าย category บนการ์ด แต่ดูฟิลด์ highlight ในข้อมูล
//    แนวอื่นเทียบชื่อ category ตรง ๆ
// 4. ปุ่มที่เลือกอยู่ใส่ disabled กดซ้ำไม่ได้ และสีเข้มกว่าพื้นแถบ sand
//    ปุ่มที่ยังไม่เลือก ชี้แล้วเป็นสีขาว ซึ่งอ่อนกว่า sand
function ArticleSection() {
  // เก็บแนวที่เลือกกับคำค้นไว้ที่นี่ที่เดียว
  // เปิดหน้าแล้วแนวต้องเป็นไฮไลต์ ตามโจทย์ที่ให้ค่าเริ่มต้นเป็น Highlight
  // ประโยชน์: จอแคบกับจอกว้างอ่านค่าเดียวกัน
  // กดปุ่มบนจอกว้าง แล้วเย็บจอให้แคบ รายการดึงลงจะชี้แนวเดิม
  const [category, setCategory] = useState('ไฮไลต์')
  const [query, setQuery] = useState('')
  // ตัดช่องว่างหัวท้าย และเทียบแบบตัวพิมพ์เล็ก เพื่อให้ "Dune" กับ "dune" เจอเรื่องเดียวกัน
  const keyword = query.trim().toLowerCase()
  // คัดบทความก่อนวาดการ์ด ผ่านทั้งแนวและคำค้นถึงจะเหลือใน visible
  // ประโยชน์: คนอ่านไม่ต้องเลื่อนผ่านทุกเรื่องเมื่ออยากดูแค่แนวเดียวหรือหาชื่อเรื่อง
  const visible = blogPosts.filter((article) => {
    // ไฮไลต์ดูที่ฟิลด์ highlight แนวอื่นดูว่าชื่อ category ตรงกับปุ่มที่กด
    const matchesCategory = category === 'ไฮไลต์' ? article.highlight : article.category === category
    // รวมหัวข้อ คำโปรย และชื่อผู้เขียน เป็นกองข้อความเดียวสำหรับค้น
    const haystack = `${article.title} ${article.description} ${article.author}`.toLowerCase()
    return matchesCategory && (keyword === '' || haystack.includes(keyword))
  })

  return (
    // เส้นขอบบนแยกส่วนนี้จากรายการหนังด้านบน
    <section className="border-t border-line bg-paper">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-16">
        {/* หน้าแรกมี h1 อยู่แล้ว จึงใช้ h2 เพื่อไม่ให้มีหัวข้อระดับหนึ่งซ้ำ */}
        <SectionIntro
          eyebrow="ARTICLES"
          title="บทความจากกองบรรณาธิการ"
          titleAs="h2"
          description="เปิดมาที่เรื่องเด่นก่อน แล้วสลับแนวหรือค้นชื่อเรื่องได้ กดการ์ดเพื่อไปหน้ารายเดือนของเรื่องนั้น"
        />

        {/* จอแคบ: ซ่อนแถบนี้ตั้งแต่ md ขึ้นไป แล้วใช้ปุ่มด้านล่างแทน
            ประโยชน์: ปุ่มหลายเม็ดบนจอมือถือล้นบรรทัด รายการดึงลงกินที่แถวเดียว */}
        <div className="mt-8 grid gap-3 md:hidden">
          <ArticleSearch query={query} onQuery={setQuery} />
          {/* รายการดึงลงอ่าน category ชุดเดียวกับปุ่มจอกว้าง เลือกข้อใหม่แล้ว state เปลี่ยนตาม */}
          <CategorySelect category={category} onCategory={setCategory} />
        </div>

        {/* จอกว้าง: ซ่อนบนจอแคบ แนวเป็นปุ่มเรียงแถว ช่องค้นอยู่ขวา
            categories.map วาดปุ่มจากรายชื่อแนวทีละชื่อ ด้วยแม่แบบปุ่มเดียว
            ประโยชน์: ไม่เขียนปุ่ม "มหากาพย์" "ไซไฟ" ซ้ำมือ
            เพิ่มแนวในข้อมูล ปุ่มใหม่เกิดขึ้นเอง และปุ่มที่เลือกทาสีคนละแบบกับปุ่มที่ยังไม่เลือก */}
        <div className="mt-8 hidden items-center justify-between gap-6 md:flex">
          {/* พื้นแถบเป็น sand
              ปุ่มที่เลือกอยู่ทาสีเข้มกว่าพื้นแถบ และใส่ disabled เพื่อกดซ้ำไม่ได้
              ปุ่มที่ยังไม่เลือก เอาเมาส์ชี้แล้วพื้นปุ่มเป็นขาว ซึ่งอ่อนกว่า sand */}
          <div className="flex min-w-0 flex-wrap gap-1 rounded-2xl bg-sand p-1.5" role="group" aria-label="แนวบทความ">
            {categories.map((name) => {
              const active = category === name
              return (
                <button
                  key={name}
                  type="button"
                  // แนวที่เลือกอยู่ปิดการคลิก ด้วยแอตทริบิวต์ disabled ตามโจทย์
                  disabled={active}
                  aria-pressed={active}
                  onClick={() => setCategory(name)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed ${
                    active
                      // disabled:opacity-100 กันเบราว์เซอร์ทำให้ปุ่มที่กดไม่ได้จางลง
                      // ปุ่มที่เลือกต้องยังเข้มเต็มที่ อ่านว่ารายการนี้กำลังเปิดอยู่
                      ? 'bg-stone text-white disabled:bg-stone disabled:text-white disabled:opacity-100'
                      : 'text-copy hover:bg-white'
                  }`}
                >
                  {name}
                </button>
              )
            })}
          </div>
          <ArticleSearch query={query} onQuery={setQuery} className="w-64 shrink-0" />
        </div>

        {/* วาดการ์ดจาก visible ไม่ใช่จาก blogPosts ทั้งก้อน
            visible.map ส่งบทความทีละเรื่องเข้า BlogCard ตัวเดียวกัน
            ประโยชน์: เพิ่มบทความใน blogPosts.js แล้วการ์ดเพิ่มเอง
            ไม่ต้องก็อป JSX ของการ์ดทั้งก้อนมาวางซ้ำ และรายการที่โชว์ตามตัวกรองด้านบน
            ถ้าไม่มีเรื่องที่ตรง ทั้งแนวและคำค้น จะไม่เว้นที่ว่าง แต่บอกว่าไม่พบ */}
        {visible.length > 0 ? (
          // จอแคบเรียงการ์ดทีละใบ จอกว้างตั้งแต่ lg ขึ้นไปเรียงสองคอลัมน์
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-2">
            {visible.map((article) => (
              <BlogCard
                // id คงที่ ใช้จับคู่การ์ดตอนรายการถูกเรนเดอร์ใหม่
                key={article.id}
                image={article.image}
                category={article.category}
                title={article.title}
                description={article.description}
                author={article.author}
                date={article.date}
                // พาไปหน้ารายเดือนตรงจุดของเรื่องนั้น เช่น /2026/07#the-odyssey
                href={article.href}
              />
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-xl border border-dashed border-line-strong px-6 py-10 text-center text-sm text-ash">
            ไม่พบบทความที่ตรงกับคำค้นในแนวนี้
          </p>
        )}
      </div>
    </section>
  )
}

// รายการแนวแบบดึงลง ใช้บนจอแคบแทนปุ่มเรียงแถว
// categories.map ข้างในสร้าง SelectItem ทีละชื่อจากอาร์เรย์เดียวกับปุ่มจอกว้าง
// ประโยชน์: รายการในเมนูตรงกับปุ่มด้านบนเสมอ ไม่มีชื่อแนวหลุดไปอยู่แค่จอใดจอหนึ่ง
// onCategory ส่งชื่อที่เลือกกลับไปเก็บใน category ของ ArticleSection
function CategorySelect({
  category,
  onCategory,
}: {
  category: string
  onCategory: (category: string) => void
}) {
  return (
    <Select
      // value ทำให้ปุ่มแสดงแนวที่เลือกอยู่ เช่น ไฮไลต์ตอนเปิดหน้า
      value={category}
      // onValueChange เป็น prop ของ Select จาก shadcn
      // ผู้ใช้เลือกแนวใหม่ในรายการแล้วฟังก์ชันนี้รับชื่อแนว แล้วส่งกลับไปเก็บใน category
      // state ตัวเดียวกับปุ่มจอกว้าง จึงกรองการ์ดชุดเดียวกัน
      onValueChange={(value) => {
        if (value) onCategory(value)
      }}
    >
      <SelectTrigger className="h-11 w-full rounded-full bg-white px-4" aria-label="แนวบทความ">
        <SelectValue placeholder="เลือกแนว" />
      </SelectTrigger>
      <SelectContent>
        {/* ตัวเลือกแต่ละแถวมาจาก categories ชุดเดียวกับปุ่มจอกว้าง
            เพิ่มแนวในข้อมูลแล้วแถวใหม่โผล่ในเมนูนี้เอง */}
        {categories.map((name) => (
          <SelectItem key={name} value={name}>
            {name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

// ช่องค้นบทความก้อนเดียว ถูกวางทั้งในแถบจอแคบและแถวจอกว้าง
// ประโยชน์: แก้ข้อความ placeholder หรือไอคอนที่เดียว แล้วทั้งสองจอเปลี่ยนตาม
// พิมพ์แล้ว onQuery ส่งข้อความกลับไปเก็บใน query เพื่อให้ตัวกรองด้านบนทำงาน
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
