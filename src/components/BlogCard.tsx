// ข้อมูลหนึ่งบทความ ที่ ArticleSection ส่งเข้ามาจากการ์ดแต่ละใบ
type BlogCardProps = {
  image: string // ที่อยู่โปสเตอร์ เอาไปใส่ใน <img>
  category: string // ป้ายหมวด เช่น ข่าวหนัง รางวัล รายได้
  title: string // หัวข้อที่กดได้ และเป็นคำอธิบายรูปเมื่อรูปโหลดไม่ได้
  description: string // คำโปรยใต้หัวข้อ
  author: string // ชื่อคอลัมน์ ท้ายการ์ด และใช้หยิบตัวอักษรไปใส่ในวงกลม
  date: string // วันหรือปี โชว์ต่อจากชื่อคอลัมน์
  href?: string // หน้าหนังของเรื่องนั้น ถ้าไม่ส่งมา รูปกับหัวข้อกดไม่ได้
}

// สระที่เขียนนำหน้าพยางค์ไทย อย่าง โ ในคำว่า โน้ต
// ถ้าหยิบตัวแรกตรง ๆ วงกลมจะได้แค่ "โ" ซึ่งอ่านไม่ออกว่าเป็นชื่อใคร
const THAI_LEAD_VOWELS = 'เแโใไ'

// หยิบตัวแรกที่อ่านเป็นชื่อได้
// "กองบรรณาธิการ" ได้ ก, "โน้ตเข้าฉาย" ได้ น เพราะข้ามสระโ
// ชื่อว่างได้ ? จะได้ไม่วางวงกลมเปล่า
function authorInitial(author: string) {
  const letters = [...author.trim()]
  const letter = letters.find((item) => !THAI_LEAD_VOWELS.includes(item))
  return letter || '?'
}

// การ์ดบทความหนึ่งเรื่อง รูปกับหัวข้อลิงก์ไปหน้าเดียวกัน
// href ไม่ใส่มาจะไม่พาไปไหน อย่าใช้ '#' เพราะทำให้หน้าเลื่อนขึ้นบนสุด
function BlogCard({ image, category, title, description, author, date, href }: BlogCardProps) {
  const initial = authorInitial(author)

  return (
    // h-full ให้การ์ดสูงเท่าช่องกริด
    // การ์ดสองใบในแถวเดียวกันจึงจบที่บรรทัดเดียวกัน แม้คำโปรยยาวไม่เท่ากัน
    <div className="group flex h-full flex-col gap-4">
      {/* มีลิงก์: คลิกรูปแล้วไปหน้า href เช่น /2026/07#the-odyssey
          กรอบกว้าง 16:10 แต่โปสเตอร์เป็นแนวตั้ง
          object-contain ย่อรูปให้เห็นทั้งใบ พื้น sand คือที่ว่างสองข้าง
          ถ้าใช้ object-cover รูปจะถูกตัดหัวหรือชื่อเรื่องบนโปสเตอร์ */}
      {href ? (
        <a href={href} className="block overflow-hidden rounded-xl bg-sand">
          <img
            className="aspect-[16/10] w-full object-contain motion-safe:transition motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
            src={image}
            alt={title}
            // รูปอยู่ท้ายหน้า จึงโหลดทีหลังรูปอันดับด้านบน
            // decoding async ไม่ให้การถอดรหัสรูปขวางการวาดข้อความ
            loading="lazy"
            decoding="async"
          />
        </a>
      ) : (
        // ไม่มีลิงก์: แสดงรูปอย่างเดียว กดแล้วไม่ไปไหน
        <div className="overflow-hidden rounded-xl bg-sand">
          <img className="aspect-[16/10] w-full object-contain" src={image} alt={title} />
        </div>
      )}
      {/* flex-1 ให้ก้อนข้อความกินที่ที่เหลือใต้รูป
          แถวชื่อผู้เขียนที่ใช้ mt-auto จึงไปอยู่ก้นการ์ดเสมอ */}
      <div className="flex flex-1 flex-col">
        {/* ป้ายหมวด อยู่เหนือหัวข้อ */}
        <div className="flex">
          <span className="mb-2 rounded-full bg-moss-soft px-3 py-1 text-sm font-semibold text-moss">{category}</span>
        </div>
        {/* คลิกหัวข้อแล้วไปหน้าเดียวกับรูป
            min-h-14 จองที่ไว้สองบรรทัด เพราะ leading-7 สองบรรทัดสูง 3.5rem
            หัวข้อบรรทัดเดียวกับการ์ดข้าง ๆ ที่สองบรรทัด จึงเริ่มคำโปรยที่ระดับเดียวกัน
            line-clamp-2 ตัดหัวข้อที่ยาวกว่านั้น และเติม ... */}
        {href ? (
          <a href={href}>
            <h2 className="mb-2 line-clamp-2 min-h-14 text-start text-xl leading-7 font-bold text-ink group-hover:underline">{title}</h2>
          </a>
        ) : (
          // ไม่มีลิงก์: ชื่อเรื่องเป็นข้อความธรรมดา
          <h2 className="mb-2 line-clamp-2 min-h-14 text-start text-xl leading-7 font-bold text-ink">{title}</h2>
        )}
        {/* คำโปรยแสดงได้สามบรรทัด leading-6 สามบรรทัดคือ 4.5rem
            min-h จองความสูงนี้ไว้เสมอ คำโปรยสั้นจึงไม่ดึงชื่อผู้เขียนลอยขึ้นมา */}
        <p className="mb-4 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-ash">{description}</p>
        {/* ท้ายการ์ด: วงกลมตัวอักษร แล้วตามด้วยชื่อคอลัมน์และวัน
            mt-auto ดันแถวนี้ลงก้นการ์ด เมื่อคำโปรยสั้นยาวไม่เท่ากัน
            aria-hidden ที่วงกลม เพราะชื่อคอลัมน์เขียนเต็มอยู่ข้าง ๆ แล้ว
            โปรแกรมอ่านหน้าจอจะได้ไม่ทวนตัวอักษรซ้ำ */}
        <div className="mt-auto flex items-center text-sm text-copy">
          <span
            aria-hidden="true"
            className="mr-2 flex h-8 w-8 items-center justify-center rounded-full bg-stone text-xs font-semibold text-white"
          >
            {initial}
          </span>
          <span>{author}</span>
          <span className="mx-2 text-line-strong">|</span>
          <span>{date}</span>
        </div>
      </div>
    </div>
  )
}

export default BlogCard
