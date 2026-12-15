// ข้อมูลหนึ่งบทความ ที่ ArticleSection ส่งเข้ามาจากการ์ดแต่ละใบ
type BlogCardProps = {
  image: string // ที่อยู่รูป เอาไปใส่ใน <img>
  category: string // ชื่อแนว เช่น ไซไฟ เอาไปใส่ป้ายมน
  title: string // ชื่อเรื่อง เอาไปเป็นหัวข้อ และเป็นคำอธิบายรูป
  description: string // คำโปรย เอาไปใส่ย่อหน้าใต้ชื่อเรื่อง
  author: string // ชื่อผู้เขียน เอาไปโชว์ท้ายการ์ด และตัดตัวแรกไปใส่ในวงกลม
  date: string // วันที่ เอาไปโชว์ต่อจากชื่อผู้เขียน
  href?: string // ลิงก์ไปหน้ารายเดือน ถ้าไม่ส่งมา รูปกับชื่อเรื่องกดไม่ได้
}

// การ์ดบทความหนึ่งเรื่อง รูปกับหัวข้อลิงก์ไปหน้าเดียวกัน
// href ไม่ใส่มาจะไม่พาไปไหน อย่าใช้ '#' เพราะทำให้หน้าเลื่อนขึ้นบนสุด
function BlogCard({ image, category, title, description, author, date, href }: BlogCardProps) {
  // ตัดช่องว่าง แล้วหยิบตัวแรกของชื่อผู้เขียนไปใส่ในวงกลม ถ้าชื่อว่างใช้ ?
  const initial = author.trim().charAt(0) || '?'

  return (
    // กรอบการ์ด เรียงรูปไว้บน ข้อความไว้ล่าง
    <div className="group flex h-full flex-col gap-4">
      {/* มีลิงก์: คลิกรูปแล้วไปหน้า href เช่น /2026/07#the-odyssey
          object-contain โชว์โปสเตอร์ทั้งใบ จะได้ไม่ตัดหัวเรื่องบนรูป */}
      {href ? (
        <a href={href} className="block overflow-hidden rounded-xl bg-sand">
          <img
            className="aspect-[16/10] w-full object-contain motion-safe:transition motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
            src={image}
            alt={title}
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
      <div className="flex flex-1 flex-col">
        {/* ป้ายแนว อยู่เหนือชื่อเรื่อง */}
        <div className="flex">
          <span className="mb-2 rounded-full bg-moss-soft px-3 py-1 text-sm font-semibold text-moss">{category}</span>
        </div>
        {/* มีลิงก์: คลิกชื่อเรื่องแล้วไปหน้าเดียวกับรูป */}
        {href ? (
          <a href={href}>
            <h2 className="mb-2 line-clamp-2 min-h-14 text-start text-xl leading-7 font-bold text-ink group-hover:underline">{title}</h2>
          </a>
        ) : (
          // ไม่มีลิงก์: ชื่อเรื่องเป็นข้อความธรรมดา
          <h2 className="mb-2 line-clamp-2 min-h-14 text-start text-xl leading-7 font-bold text-ink">{title}</h2>
        )}
        {/* คำโปรย แสดงได้ไม่เกินสามบรรทัด */}
        <p className="mb-4 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-ash">{description}</p>
        {/* ท้ายการ์ด: วงกลมตัวอักษร แล้วตามด้วยชื่อผู้เขียนและวันที่
            mt-auto ดันแถวนี้ลงก้นการ์ด เมื่อคำโปรยสั้นยาวไม่เท่ากัน */}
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
