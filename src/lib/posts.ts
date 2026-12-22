// ชนิดข้อมูลและฟังก์ชันดึงบทความจาก API ของเว็บนี้
// ไฟล์นี้ไม่ได้เก็บรายการบทความ รายการจริงอยู่ที่ data/moviePosts.js
// หน้าเว็บเรียก fetchPosts กับ fetchPost แล้วได้ JSON กลับมา
//
// คำตอบของรายการมีฟิลด์เดียวกับ assignment
// totalPosts, totalPages, currentPage, limit, posts, nextPage

// หมวดที่บทความหนังใช้ได้ ไฮไลต์ไม่อยู่ในนี้ เพราะมันแปลว่าไม่กรอง
export type PostCategory = 'ข่าวหนัง' | 'รางวัล' | 'รายได้'

// หนึ่งบทความที่การ์ดและหน้าอ่านใช้
export type MoviePost = {
  id: number // รหัส ใช้ทั้ง key ของการ์ด และเลขในที่อยู่ /post/1
  image: string // โปสเตอร์
  category: PostCategory // ป้ายหมวด
  title: string // หัวข้อ
  description: string // คำโปรย
  author: string // ชื่อคอลัมน์
  date: string // วันแบบ ISO เช่น 2026-07-31T00:00:00.000Z
  likes: number // จำนวนถูกใจ โชว์ในหน้าอ่าน
  content: string // เนื้อหา Markdown
  href: string // หน้าหนังของเรื่องนั้น เช่น /2026/07#spider-man
}

// คำตอบของ GET /api/posts
export type PostList = {
  totalPosts: number // จำนวนบทความหลังกรองหมวดและคำค้น
  totalPages: number // จำนวนหน้าทั้งหมด
  currentPage: number // หน้าปัจจุบัน
  limit: number // จำนวนบทความต่อหน้า
  posts: MoviePost[] // บทความของหน้านี้
  nextPage: number | null // หน้าถัดไป ถ้าไม่มีจะเป็น null
}

// ชื่อเดือนไทย ใช้แปลงวัน ISO ให้การ์ดและหน้าอ่าน
const months = [
  'มกราคม',
  'กุมภาพันธ์',
  'มีนาคม',
  'เมษายน',
  'พฤษภาคม',
  'มิถุนายน',
  'กรกฎาคม',
  'สิงหาคม',
  'กันยายน',
  'ตุลาคม',
  'พฤศจิกายน',
  'ธันวาคม',
]

// แปลงวัน ISO เป็นข้อความไทย เช่น 31 กรกฎาคม 2026
// ใช้ getUTC* เพราะวันในข้อมูลเป็นเที่ยงคืน UTC
// ถ้าใช้เวลาท้องถิ่น เครื่องที่อยู่หลัง UTC อาจเลื่อนวันไปเป็นวันก่อนหน้า
// เซิร์ฟเวอร์กับเบราว์เซอร์จะได้ข้อความเดียวกันตอนรับช่วง HTML
export function formatPostDate(iso: string) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return `${date.getUTCDate()} ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}

// สระที่เขียนนำหน้าพยางค์ไทย อย่าง โ ในคำว่า โน้ต
// ถ้าหยิบตัวแรกตรง ๆ วงกลมจะได้แค่ "โ" ซึ่งอ่านไม่ออกว่าเป็นชื่อใคร
const THAI_LEAD_VOWELS = 'เแโใไ'

// หยิบตัวแรกที่อ่านเป็นชื่อได้
// "กองบรรณาธิการ" ได้ ก, "โน้ตเข้าฉาย" ได้ น เพราะข้ามสระโ
export function authorInitial(author: string) {
  const letters = [...author.trim()]
  const letter = letters.find((item) => !THAI_LEAD_VOWELS.includes(item))
  return letter || '?'
}

// ค่าที่หน้าแรกส่งไปขอรายการ
export type PostQuery = {
  page: number
  limit?: number
  category?: string // ไฮไลต์หรือว่าง แปลว่าไม่ส่ง category
  keyword?: string
  signal?: AbortSignal
}

// ประกอบ query string แล้วขอ GET /api/posts
// ไม่ส่ง category เมื่อเลือกไฮไลต์ เพราะโจทย์บอกว่าถ้าไม่ใส่จะได้ทุกหมวด
export async function fetchPosts({ page, limit = 6, category, keyword, signal }: PostQuery): Promise<PostList> {
  const search = new URLSearchParams()
  search.set('page', String(page))
  search.set('limit', String(limit))
  if (category && category !== 'ไฮไลต์') search.set('category', category)
  if (keyword) search.set('keyword', keyword)

  const response = await fetch(`/api/posts?${search.toString()}`, { signal })
  if (!response.ok) throw new Error('โหลดบทความไม่สำเร็จ')
  return response.json() as Promise<PostList>
}

// ขอ GET /api/posts/:id ตามรหัสในที่อยู่
// 404 คืน null เพื่อให้หน้าอ่านโชว์ว่าไม่พบบทความ
export async function fetchPost(id: number, signal?: AbortSignal): Promise<MoviePost | null> {
  const response = await fetch(`/api/posts/${id}`, { signal })
  if (response.status === 404) return null
  if (!response.ok) throw new Error('โหลดบทความไม่สำเร็จ')
  return response.json() as Promise<MoviePost>
}
