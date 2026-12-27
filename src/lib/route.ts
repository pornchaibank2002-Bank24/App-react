import { monthById } from '../data/months'
import { filmYears } from '../data/years'

// ไฟล์นี้แปลที่อยู่บนแถบเบราว์เซอร์ให้เป็นหน้าที่จะแสดง
// มันไม่ได้เก็บหนัง และไม่ได้วาดหน้าเอง
//
// มีสองที่เรียกไฟล์นี้
// - App.tsx เรียก matchRoute แล้วเลือกโชว์หน้าแรก รายเดือน รายปี เข้าสู่ระบบ สมัครสมาชิก หรือหน้าไม่พบ
//   ผลลัพธ์ยังถูกส่งให้ NavBar เพื่อระบายสีปุ่ม "หน้าแรก" และไฮไลต์เดือนหรือปีที่เปิดอยู่
// - entry-server.tsx เรียก matchRoute แล้วเอา pageTitle กับ pageDescription
//   ไปใส่บนแท็บเบราว์เซอร์และคำอธิบายตอนแชร์ลิงก์
//
// ผลลัพธ์มีเจ็ดแบบเท่านั้น
// - home คือหน้าแรก ที่อยู่ "/"
// - month พร้อมเลขเดือน 1–12 ที่อยู่แบบ "/2026/07"
// - year พร้อมเลขปี ที่อยู่แบบ "/year/2024"
// - login คือหน้าเข้าสู่ระบบ ที่อยู่ "/login"
// - register คือหน้าสมัครสมาชิก ที่อยู่ "/register"
// - post พร้อมรหัสบทความ ที่อยู่แบบ "/post/1"
// - not-found คือที่อยู่ที่ไม่อยู่ในหกแบบด้านบน
export type Route =
  | { name: 'home' }
  | { name: 'month'; month: number }
  | { name: 'year'; year: number }
  | { name: 'login' }
  | { name: 'register' }
  | { name: 'profile' }
  | { name: 'reset-password' }
  | { name: 'admin' }
  | { name: 'post'; postId: number }
  | { name: 'not-found' }

// จัดที่อยู่ให้เทียบกันได้ ก่อนส่งเข้า matchRoute
// ตัดข้อความหลัง ? และหลัง # ออก เพราะอันนั้นไม่ใช่ชื่อหน้า
// เช่น "/2026/07?x=1#the-odyssey" เหลือ "/2026/07"
// ถ้าไม่มี / นำหน้าจะเติมให้ และตัด / ท้ายออก
// ดังนั้น "/2026/07/" กับ "/2026/07" กลายเป็นหน้าเดียวกัน
export function normalizePath(url: string) {
  const raw = url.split('?')[0]?.split('#')[0] ?? ''
  const withSlash = raw.startsWith('/') ? raw : `/${raw}`
  if (withSlash.length > 1 && withSlash.endsWith('/')) {
    return withSlash.slice(0, -1)
  }
  return withSlash === '' ? '/' : withSlash
}
// ตัดส่วนเกิน → เติมหน้าถ้าขาด → ลบท้ายถ้ามี → ส่งค่ากลับ

// รับที่อยู่แล้วคืนว่าต้องเปิดหน้าไหน
// ตรวจทีละแบบ เจอแล้วคืนทันที ไม่ตรวจแบบถัดไป
//
// 1. "/" เป็นหน้าแรก
// 2. "/2026/01" ถึง "/2026/12" เป็นหน้ารายเดือน เลขหลังslash กลายเป็น month
//    เดือน 1 ต้องเขียน 01 เลขหลักเดียวอย่าง /2026/1 จะไม่เข้าเงื่อนไขนี้
// 3. "/year/" ตามด้วยปีที่อยู่ใน filmYears เป็นหน้ารายปี
//    เพิ่มปีในข้อมูลแล้วเส้นทางนี้ตามมาเอง ไม่ต้องมาแก้รูปแบบตรงนี้
// 4. "/login" เป็นหน้าเข้าสู่ระบบ ปุ่ม Log in ในเมนูมือถือชี้มาที่นี่
// 5. "/register" เป็นหน้าสมัครสมาชิก ปุ่ม Sign up ในเมนูมือถือชี้มาที่นี่
// 6. "/post/" ตามด้วยเลขจำนวนเต็มบวก เป็นหน้าอ่านบทความ เช่น /post/1
//    /post/01 ไม่ผ่าน เพราะเลขต้องไม่มีศูนย์นำหน้า
//    รหัสที่ไม่มีในข้อมูลยังเข้าเงื่อนไขนี้ แล้วหน้าอ่านค่อยตอบว่าไม่พบบทความ
// 7. ที่เหลือเป็นหน้าไม่พบ
export function matchRoute(url: string): Route {
  const path = normalizePath(url)
  if (path === '/') return { name: 'home' }
  if (path === '/login') return { name: 'login' }
  if (path === '/register') return { name: 'register' }
  if (path === '/profile') return { name: 'profile' }
  if (path === '/reset-password') return { name: 'reset-password' }
  if (path === '/admin') return { name: 'admin' }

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
//- normalizePath() จัดระเบียบ URL
//- matchRoute() ตรวจสอบว่าเป็นหน้าอะไร
//- Regex ตรวจสอบรูปแบบเดือนและปี
//- return ส่งข้อมูลกลับไปให้ส่วนอื่นนำไปแสดงผล

// ข้อความบนแท็บเบราว์เซอร์ ให้คนที่แชร์ลิงก์รู้ว่าเป็นหน้าไหน
// entry-server ใส่ผลลัพธ์นี้ใน <title>
// หน้ารายเดือนเอาชื่อไทยจาก months.ts เช่น เดือน 7 ได้ "กรกฎาคม 2026 · หนังต่างประเทศปีนี้"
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
  if (route.name === 'admin') return 'แอดมิน · หนังต่างประเทศปี 2026'
  if (route.name === 'post') return 'บทความหนัง · หนังต่างประเทศปี 2026'
  return 'ไม่พบหน้า · หนังต่างประเทศปี 2026'
}
/*
ฟังก์ชัน pageTitle ทำหน้าที่กำหนดชื่อหน้าเว็บไซต์ตาม Route ที่ได้รับมาจากฟังก์ชัน matchRoute 
โดยใช้คำสั่ง if ตรวจสอบ Property ที่ชื่อ name ว่าผู้ใช้งานกำลังเข้าชมหน้าใด จากนั้นจะ Return ข้อความที่เหมาะสมกับหน้านั้นออกมา

สำหรับหน้าประจำปีจะใช้ Template Literal ในการนำข้อมูลปีมาแทรกลงในข้อความ
 ส่วนหน้าประจำเดือนจะเรียกใช้ฟังก์ชัน monthById เพื่อค้นหาชื่อเดือนจากเลขเดือน และใช้ Ternary Operator 
 ตรวจสอบว่าพบข้อมูลหรือไม่ หากไม่พบก็จะใช้ข้อความสำรอง สุดท้ายจะนำข้อความที่ได้ไปกำหนดเป็นชื่อบนแท็บของ Browser ครับ 
 */

// คำอธิบายสั้นคู่กับ pageTitle
// entry-server ใส่ผลลัพธ์นี้ใน <meta name="description">
// ไม่ได้โชว์เป็นหัวข้อบนหน้า ใช้ตอนแชร์ลิงก์และให้เครื่องมือค้นหาอ่าน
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
  if (route.name === 'admin') return 'ดูรายชื่อสมาชิกจำลองของเว็บหนังนี้'
  if (route.name === 'post') return 'อ่านบทความหนังจากกองบรรณาธิการของเว็บนี้'
  return 'ไม่พบหน้าที่ต้องการในเว็บหนังต่างประเทศปี 2026'
}
