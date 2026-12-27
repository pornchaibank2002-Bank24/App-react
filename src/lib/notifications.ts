// แจ้งเตือนจำลองบน Navbar
// เว็บนี้ยังไม่มีเซิร์ฟเวอร์แจ้งเตือน จึงใช้รายการตัวอย่างที่เกี่ยวกับบทความหนัง
// สถานะอ่านแล้วเก็บใน localStorage เพื่อให้จุดแดงหายหลังเปิดดู
//
// แนวที่ใช้จากเว็บทั่วไป
// - มีจุดหรือตัวเลขบนกระดิ่งเมื่อยังไม่อ่าน
// - กดกระดิ่งแล้วเห็นรายการล่าสุด
// - กดรายการแล้วไปหน้าที่เกี่ยวข้อง และทำเครื่องหมายว่าอ่านแล้ว
// - มีปุ่มอ่านทั้งหมด

const READ_KEY = 'film-notice-read'

export type Notice = {
  id: string
  title: string
  detail: string
  time: string
  href: string
}

export const notices: Notice[] = [
  {
    id: 'comment-post-1',
    title: 'คนดูโรงหนัง แสดงความคิดเห็น',
    detail: 'ในบทความ Spider-Man: Brand New Day',
    time: '4 ชั่วโมงที่แล้ว',
    href: '/post/1',
  },
  {
    id: 'comment-post-2',
    title: 'โน้ตเข้าฉาย แสดงความคิดเห็น',
    detail: 'ในบทความ The Odyssey ของโนแลน',
    time: 'เมื่อวาน',
    href: '/post/2',
  },
  {
    id: 'new-post-3',
    title: 'มีบทความใหม่จากกองบรรณาธิการ',
    detail: 'เปิดอ่านเรื่องที่เพิ่งลงในหมวดรางวัล',
    time: '2 วันที่แล้ว',
    href: '/post/3',
  },
]

function canUseStorage() {
  return typeof localStorage !== 'undefined'
}

export function readReadNoticeIds(): string[] {
  if (!canUseStorage()) return []
  const raw = localStorage.getItem(READ_KEY)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : []
  } catch {
    localStorage.removeItem(READ_KEY)
    return []
  }
}

export function markNoticeRead(id: string) {
  const next = Array.from(new Set([...readReadNoticeIds(), id]))
  localStorage.setItem(READ_KEY, JSON.stringify(next))
  return next
}

export function markAllNoticesRead() {
  const next = notices.map((notice) => notice.id)
  localStorage.setItem(READ_KEY, JSON.stringify(next))
  return next
}

export function unreadNoticeCount(readIds = readReadNoticeIds()) {
  return notices.filter((notice) => !readIds.includes(notice.id)).length
}
