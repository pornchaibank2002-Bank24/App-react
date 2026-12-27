import { monthById } from '../data/months'
import { filmYears } from '../data/years'

// ไฟล์นี้แปลที่อยู่บนแถบเบราว์เซอร์ให้เป็นหน้าที่จะแสดง
// มันไม่ได้เก็บหนัง และไม่ได้วาดหน้าเอง
//
// มีสองที่เรียกไฟล์นี้
// - App.tsx เรียก matchRoute แล้วเลือกโชว์หน้า
// - entry-server.tsx เรียก matchRoute แล้วเอา pageTitle กับ pageDescription
//   ไปใส่บนแท็บเบราว์เซอร์และคำอธิบายตอนแชร์ลิงก์

export type AdminSection =
  | 'articles'
  | 'article-new'
  | 'article-edit'
  | 'categories'
  | 'category-new'
  | 'category-edit'
  | 'profile'
  | 'notifications'
  | 'reset-password'

export type Route =
  | { name: 'home' }
  | { name: 'month'; month: number }
  | { name: 'year'; year: number }
  | { name: 'login' }
  | { name: 'register' }
  | { name: 'profile' }
  | { name: 'reset-password' }
  | { name: 'admin'; section: AdminSection; id?: number }
  | { name: 'post'; postId: number }
  | { name: 'not-found' }

// จัดที่อยู่ให้เทียบกันได้ ก่อนส่งเข้า matchRoute
// ตัดข้อความหลัง ? และหลัง # ออก เพราะอันนั้นไม่ใช่ชื่อหน้า
export function normalizePath(url: string) {
  const raw = url.split('?')[0]?.split('#')[0] ?? ''
  const withSlash = raw.startsWith('/') ? raw : `/${raw}`
  if (withSlash.length > 1 && withSlash.endsWith('/')) {
    return withSlash.slice(0, -1)
  }
  return withSlash === '' ? '/' : withSlash
}

function matchAdminRoute(path: string): Route | null {
  if (path === '/admin' || path === '/admin/articles') return { name: 'admin', section: 'articles' }
  if (path === '/admin/articles/new') return { name: 'admin', section: 'article-new' }
  if (path === '/admin/categories') return { name: 'admin', section: 'categories' }
  if (path === '/admin/categories/new') return { name: 'admin', section: 'category-new' }
  if (path === '/admin/profile') return { name: 'admin', section: 'profile' }
  if (path === '/admin/notifications') return { name: 'admin', section: 'notifications' }
  if (path === '/admin/reset-password') return { name: 'admin', section: 'reset-password' }

  const articleEdit = path.match(/^\/admin\/articles\/([1-9][0-9]*)\/edit$/)
  if (articleEdit) return { name: 'admin', section: 'article-edit', id: Number(articleEdit[1]) }

  const categoryEdit = path.match(/^\/admin\/categories\/([1-9][0-9]*)\/edit$/)
  if (categoryEdit) return { name: 'admin', section: 'category-edit', id: Number(categoryEdit[1]) }

  return null
}

// รับที่อยู่แล้วคืนว่าต้องเปิดหน้าไหน
export function matchRoute(url: string): Route {
  const path = normalizePath(url)
  if (path === '/') return { name: 'home' }
  if (path === '/login') return { name: 'login' }
  if (path === '/register') return { name: 'register' }
  if (path === '/profile') return { name: 'profile' }
  if (path === '/reset-password') return { name: 'reset-password' }

  const adminRoute = matchAdminRoute(path)
  if (adminRoute) return adminRoute

  const monthMatch = path.match(/^\/2026\/(0[1-9]|1[0-2])$/)
  if (monthMatch) {
    return { name: 'month', month: Number(monthMatch[1]) }
  }

  const yearMatch = path.match(new RegExp(`^/year/(${filmYears.join('|')})$`))
  if (yearMatch) {
    return { name: 'year', year: Number(yearMatch[1]) }
  }

  const postMatch = path.match(/^\/post\/([1-9][0-9]*)$/)
  if (postMatch) {
    return { name: 'post', postId: Number(postMatch[1]) }
  }

  return { name: 'not-found' }
}

export function pageTitle(route: Route) {
  if (route.name === 'home') return '10 อันดับหนังที่คนดูมากที่สุดปี 2026'
  if (route.name === 'year') return `${route.year} · หนังน่าดู`
  if (route.name === 'month') {
    const month = monthById(route.month)
    return month ? `${month.name} 2026 · หนังต่างประเทศปีนี้` : 'หนังต่างประเทศปี 2026'
  }
  if (route.name === 'login') return 'เข้าสู่ระบบ · หนังต่างประเทศปี 2026'
  if (route.name === 'register') return 'สมัครสมาชิก · หนังต่างประเทศปี 2026'
  if (route.name === 'profile') return 'โปรไฟล์ · หนังต่างประเทศปี 2026'
  if (route.name === 'reset-password') return 'เปลี่ยนรหัสผ่าน · หนังต่างประเทศปี 2026'
  if (route.name === 'admin') {
    if (route.section === 'category-new') return 'Create category · แอดมิน'
    if (route.section === 'category-edit') return 'Edit category · แอดมิน'
    if (route.section === 'categories') return 'Category management · แอดมิน'
    if (route.section === 'profile') return 'Profile · แอดมิน'
    if (route.section === 'notifications') return 'Notification · แอดมิน'
    if (route.section === 'reset-password') return 'Reset password · แอดมิน'
    if (route.section === 'article-new') return 'Create article · แอดมิน'
    if (route.section === 'article-edit') return 'Edit article · แอดมิน'
    return 'Article management · แอดมิน'
  }
  if (route.name === 'post') return 'บทความหนัง · หนังต่างประเทศปี 2026'
  return 'ไม่พบหน้า · หนังต่างประเทศปี 2026'
}

export function pageDescription(route: Route) {
  if (route.name === 'home') return '10 อันดับหนังที่คนดูมากที่สุดปี 2026 พร้อมรายการน่าดูแยกตามเดือนและปีย้อนหลัง'
  if (route.name === 'year') return `หนังน่าดูปี ${route.year} ที่คนดูและนักวิจารณ์พูดถึง`
  if (route.name === 'month') {
    const month = monthById(route.month)
    return month ? `หนังต่างประเทศที่เข้าฉายหรือมีรอบเทศกาลในเดือน${month.name} 2026` : 'หนังต่างประเทศปี 2026'
  }
  if (route.name === 'login') return 'เข้าสู่ระบบเพื่อจำชื่อบนเบราว์เซอร์เครื่องนี้'
  if (route.name === 'register') return 'สมัครสมาชิกแล้วกลับไปหน้าแรกในชื่อที่กรอก'
  if (route.name === 'profile') return 'ดูและแก้ไขโปรไฟล์สมาชิกของเว็บหนังนี้'
  if (route.name === 'reset-password') return 'เปลี่ยนรหัสผ่านของบัญชีสมาชิก'
  if (route.name === 'admin') return 'จัดการบทความ หมวดหมู่ โปรไฟล์ และการแจ้งเตือนของแอดมิน'
  if (route.name === 'post') return 'อ่านบทความหนังจากกองบรรณาธิการของเว็บนี้'
  return 'ไม่พบหน้าที่ต้องการในเว็บหนังต่างประเทศปี 2026'
}
