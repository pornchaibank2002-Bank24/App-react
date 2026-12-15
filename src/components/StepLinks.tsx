// ปุ่มเดินไปรายการก่อนหน้า รายการถัดไป และลิงก์กลับ
// รายการที่ไม่มี href จะเป็นข้อความกดไม่ได้ ลูกศรจะถูกเติมให้เฉพาะปุ่มที่มีลิงก์
// วิธีใช้
//   <StepLinks
//     previous={{ href: '/2026/01', label: 'มกราคม' }}
//     next={{ label: 'ปลายปี' }}
//     home={{ href: '/', label: 'หน้าแรก' }}
//   />
type Step = {
  label: string // ข้อความบนปุ่ม
  href?: string // ไม่ส่งมา ปุ่มนั้นกดไม่ได้
}

function StepLinks({ previous, next, home }: { previous: Step; next: Step; home: Step }) {
  return (
    <div className="mt-6 flex flex-wrap gap-2 text-xs">
      <StepLink item={previous} direction="previous" />
      <StepLink item={next} direction="next" />
      {/* ลิงก์กลับโชว์เมื่อมี href เท่านั้น */}
      {home.href ? (
        <a
          href={home.href}
          className="inline-flex min-h-11 items-center rounded-full px-4 text-ash underline-offset-2 hover:underline"
        >
          {home.label}
        </a>
      ) : null}
    </div>
  )
}

// direction บอกว่าเป็นปุ่มก่อนหน้าหรือถัดไป เพื่อเติมลูกศรและเลือกสี
function StepLink({ item, direction }: { item: Step; direction: 'previous' | 'next' }) {
  // ไม่มีลิงก์ใช้ข้อความเดิม มีลิงก์จึงเติม ← หรือ →
  const label = !item.href ? item.label : direction === 'previous' ? `← ${item.label}` : `${item.label} →`
  // ปุ่มถัดไปสีเข้ม ปุ่มก่อนหน้าเป็นเส้นขอบ ปุ่มที่กดไม่ได้สีจาง
  const className =
    direction === 'next'
      ? item.href
        ? 'inline-flex min-h-11 items-center rounded-full bg-stone px-4 text-white transition-colors hover:bg-ink'
        : 'inline-flex min-h-11 items-center rounded-full bg-sand px-4 text-line-strong'
      : item.href
        ? 'inline-flex min-h-11 items-center rounded-full border border-line-strong px-4 text-stone transition-colors hover:bg-sand'
        : 'inline-flex min-h-11 items-center rounded-full border border-line px-4 text-line-strong'

  // ไม่มี href เป็นข้อความธรรมดา มี href จึงเป็นลิงก์
  if (!item.href) return <span className={className}>{label}</span>

  return (
    <a href={item.href} className={className}>
      {label}
    </a>
  )
}

export default StepLinks
