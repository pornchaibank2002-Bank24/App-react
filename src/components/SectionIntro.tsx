// หัวข้อส่วนที่ใช้ร่วมกัน: ป้ายเล็กด้านบน, ชื่อ, คำอธิบายหนึ่งบรรทัด
// วิธีใช้เป็นชื่อหน้า
//   <SectionIntro eyebrow="2026" title="มกราคม" description="5 เรื่องในเดือนนี้" />
// วิธีใช้เป็นหัวข้อย่อยในหน้า ใส่ titleAs="h2" เพื่อไม่ให้มี h1 ซ้ำ
//   <SectionIntro eyebrow="ARTICLES" title="บทความ" titleAs="h2" description="..." />
function SectionIntro({
  eyebrow,
  title,
  description,
  titleAs = 'h1',
}: {
  eyebrow: string // ป้ายเล็กด้านบน เช่น ARTICLES
  title: string // ชื่อหลักของส่วน
  description?: string // คำอธิบาย ไม่ส่งมาจะไม่โชว์บรรทัดนี้
  titleAs?: 'h1' | 'h2' // เลือกระดับหัวข้อ ค่าเริ่มต้นคือ h1
}) {
  // ชื่อแท็กมาจากค่าที่ส่งเข้ามา จึงเรนเดอร์เป็น <h1> หรือ <h2> ตามหน้าที่เรียก
  const Title = titleAs

  return (
    <div>
      <p className="text-xs tracking-[0.16em] text-mist">{eyebrow}</p>
      <Title className="mt-2 font-serif text-3xl leading-tight font-semibold text-ink sm:text-4xl">{title}</Title>
      {description ? <p className="mt-3 max-w-2xl text-sm leading-6 text-ash">{description}</p> : null}
    </div>
  )
}

export default SectionIntro
