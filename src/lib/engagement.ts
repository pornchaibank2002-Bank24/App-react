// ไลก์กับความคิดเห็นของหน้าอ่านบทความ เก็บบนเบราว์เซอร์เครื่องนี้
// ไม่มีเซิร์ฟเวอร์สมาชิก จึงไม่ได้ส่งไลก์หรือคอมเมนต์ออกไปไหน
//
// ทำไมใช้ localStorage
// รีเฟรชหน้าแล้วยังเห็นไลก์และคอมเมนต์ที่เพิ่งทำ
// ปิดแท็บแล้วเปิดใหม่ก็ยังอยู่ จนกว่าจะล้างข้อมูลเว็บ
//
// ใครเรียกไฟล์นี้
// PostEngagement อ่านตอนเปิดหน้า และเขียนเมื่อกดไลก์หรือส่งความคิดเห็น

const LIKES_KEY = 'film-post-likes'
const COMMENTS_KEY = 'film-post-comments'

// หนึ่งความคิดเห็นที่โชว์ใต้บทความ
export type PostComment = {
  id: string // รหัสไม่ซ้ำ ใช้เป็น key ตอนวาดรายการ
  postId: number // บทความที่คอมเมนต์นี้สังกัด
  author: string // ชื่อคนที่เข้าสู่ระบบตอนส่ง
  text: string // ข้อความที่พิมพ์
  date: string // วันเวลาแบบ ISO ตอนกดส่ง
}

// ความคิดเห็นตั้งต้น ให้หน้าอ่านมีรายการตัวอย่างเหมือนหน้าโจทย์
// คอมเมนต์ที่ผู้ใช้ส่งเองจะต่อท้ายรายการนี้
const starterComments: PostComment[] = [
  {
    id: 'seed-1',
    postId: 1,
    author: 'กองบรรณาธิการ',
    text: 'ภาคนี้ขึ้นอันดับหนึ่งของปีบนหน้าแรก เพราะคนดูกลับไปหาปีเตอร์อีกครั้งหลังชื่อถูกเปิด',
    date: '2026-08-02T00:00:00.000Z',
  },
  {
    id: 'seed-2',
    postId: 2,
    author: 'โน้ตเข้าฉาย',
    text: 'ถ้าอยากดูมหากาพย์จอใหญ่กลางเดือนกรกฎาคม เรื่องนี้ควรวางแผนก่อนสไปเดอร์แมนช่วงปลายเดือน',
    date: '2026-07-18T00:00:00.000Z',
  },
  {
    id: 'seed-3',
    postId: 2,
    author: 'คนดูโรงหนัง',
    text: 'ยังไม่ได้อ่านมหากาพย์ต้นทางก็ตามเรื่องได้ ใจกลางคือคนที่พยายามกลับบ้าน',
    date: '2026-07-20T00:00:00.000Z',
  },
]

// อ่านไลก์ที่เคยกด บนเซิร์ฟเวอร์ไม่มี localStorage จึงได้ก้อนว่าง
function readLikedMap(): Record<string, boolean> {
  if (typeof localStorage === 'undefined') return {}
  const raw = localStorage.getItem(LIKES_KEY)
  if (!raw) return {}
  try {
    const parsed = JSON.parse(raw) as Record<string, boolean>
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    localStorage.removeItem(LIKES_KEY)
    return {}
  }
}

// บทความนี้ถูกไลก์บนเครื่องนี้หรือยัง
export function readLiked(postId: number) {
  return Boolean(readLikedMap()[String(postId)])
}

// สลับไลก์ แล้วคืนค่าใหม่ว่าตอนนี้ไลก์อยู่หรือไม่
export function toggleLiked(postId: number) {
  const map = readLikedMap()
  const next = !map[String(postId)]
  map[String(postId)] = next
  localStorage.setItem(LIKES_KEY, JSON.stringify(map))
  return next
}

// อ่านคอมเมนต์ที่ผู้ใช้เคยส่ง แยกจากรายการตั้งต้น
function readSavedComments(): PostComment[] {
  if (typeof localStorage === 'undefined') return []
  const raw = localStorage.getItem(COMMENTS_KEY)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw) as PostComment[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    localStorage.removeItem(COMMENTS_KEY)
    return []
  }
}

// รวมคอมเมนต์ตั้งต้นกับคอมเมนต์ที่เครื่องนี้ส่ง ของบทความรหัสนี้
export function readComments(postId: number) {
  return [...starterComments, ...readSavedComments()].filter((comment) => comment.postId === postId)
}

// เพิ่มคอมเมนต์ใหม่ แล้วคืนรายการทั้งก้อนของบทความนั้น
export function addComment(postId: number, author: string, text: string) {
  const saved = readSavedComments()
  const comment: PostComment = {
    id: `local-${Date.now()}`,
    postId,
    author,
    text,
    date: new Date().toISOString(),
  }
  saved.push(comment)
  localStorage.setItem(COMMENTS_KEY, JSON.stringify(saved))
  return readComments(postId)
}

// ทางกลับหลังเข้าสู่ระบบ ต้องเป็นที่อยู่ในเว็บนี้เท่านั้น
// กันค่าอย่าง https://... หรือ //evil ที่จะพาออกนอกเว็บ
export function safeReturnPath(value: string | null) {
  if (!value || !value.startsWith('/') || value.startsWith('//')) return '/'
  return value
}
