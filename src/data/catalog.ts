import type { Movie } from './movies'
import { monthPath } from './months'

// ไฟล์นี้เป็นตัวแปลง ไม่ได้เก็บรายชื่อหนัง
// movies.ts เก็บข้อมูลเต็มของปี 2026 แต่การ์ดบนหน้าเว็บไม่ได้ใช้ทุกฟิลด์
// toCard ด้านล่างจึงหยิบเฉพาะส่วนที่ MovieCard ต้องโชว์ แล้วประกอบลิงก์ให้
//
// หน้าแรก หน้ารายเดือน และหน้ารายปีส่ง CardMovie เข้า MovieBrowser เหมือนกัน
// เพราะฉะนั้นการ์ดทุกหน้ามีหน้าตาเดียวกัน แม้ข้อมูลต้นทางจะคนละไฟล์
export type CardMovie = {
  id: string // รหัสเรื่อง ใช้เป็นจุดเลื่อนบนหน้า เช่น #the-odyssey
  title: string // ชื่อเรื่อง โชว์เป็นหัวข้อและเป็นลิงก์
  director: string // ผู้กำกับ โชว์บรรทัดล่างของการ์ด
  poster: string // ที่อยู่รูปโปสเตอร์
  genres: string[] // แนว ใช้กรองใน MovieBrowser และโชว์เมื่อไม่มีอันดับ
  synopsis: string // เรื่องย่อ โชว์ใต้ชื่อเรื่อง
  why: string // เหตุผลที่กองบรรณาธิการเลือก ใช้บนหน้าแรกเรื่องอันดับหนึ่ง
  meta: string // ข้อความสั้นท้ายการ์ด เช่น วันเข้าฉาย หรือปี
  place?: string // ประเทศ ไม่ใส่มาก็ได้
  href: string // ลิงก์เมื่อกดการ์ด เช่น /2026/07#the-odyssey
  rank?: number // อันดับบนหน้าแรก ไม่มีค่านี้แปลว่าไม่ใช่รายการจัดอันดับ
}

// รับหนังหนึ่งเรื่องจาก movies.ts แล้วคืนการ์ดหนึ่งใบ
// ตัวอย่างเรื่อง month เป็น 7 และ id เป็น "the-odyssey"
// href จะกลายเป็น "/2026/07#the-odyssey"
// กดการ์ดแล้วเปิดหน้ากรกฎาคม แล้วเลื่อนไปหยุดที่การ์ดเรื่องนั้น
// MonthPage และ selections.ts เรียกฟังก์ชันนี้ ไม่ได้ประกอบลิงก์เอง
export function toCard(movie: Movie): CardMovie {
  return {
    id: movie.id,
    title: movie.title,
    director: movie.director,
    poster: movie.poster,
    genres: movie.genres,
    synopsis: movie.synopsis,
    why: movie.why,
    meta: movie.dateLabel, // วันเข้าฉายจากข้อมูลเต็ม มาโชว์ในช่อง meta
    place: movie.countries.join(' · '), // หลายประเทศต่อด้วยจุดกลาง เช่น "สหรัฐอเมริกา · สหราชอาณาจักร"
    href: `${monthPath(movie.month)}#${movie.id}`,
  }
}
