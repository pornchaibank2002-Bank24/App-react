import { archiveByYear } from './archive'
import { toCard, type CardMovie } from './catalog'
import { movies } from './movies'

// ไฟล์นี้เป็นคนตัดสินว่า "เรื่องไหนได้ขึ้นหน้าไหน" ไม่ได้เก็บเรื่องย่อเอง
// มันถือแค่รหัสเรื่อง แล้วไปหยิบข้อมูลเต็มจาก movies.ts หรือการ์ดสำเร็จจาก archive.ts
//
// มีสองหน้าที่เรียกไฟล์นี้
// - HomePage เรียก topWatched2026() เพื่อได้ 10 อันดับบนหน้าแรก
// - YearPage เรียก picksForYear(ปี) เพื่อได้รายการหนังน่าดูของปีนั้น
//
// รหัสเรื่องที่กองบรรณาธิการเลือกไว้ในหน้าหนังน่าดูปี 2026
// ลำดับในอาร์เรย์นี้คือลำดับการ์ดบน /year/2026
// รหัสต้องสะกดตรงกับ id ใน movies.ts เช่น "the-odyssey"
const worthWatching2026 = [
  'the-odyssey',
  'hail-mary',
  'disclosure-day',
  'fatherland',
  'bitter-christmas',
  'coward',
  'dune-3',
  'spider-man',
]

// ลำดับรายได้ทั่วโลกปี 2026
// ตัวแรกคืออันดับ 1 บนหน้าแรก ตัวสุดท้ายคืออันดับ 10
// รหัสส่วนใหญ่อยู่ใน movies.ts
// "pegasus-3" กับ "obsession" ไม่มีรอบในหน้ารายเดือน จึงไปอ่านการ์ดจาก extraHits
const mostWatchedOrder = [
  'spider-man',
  'the-odyssey',
  'toy-story-5',
  'michael',
  'mario-galaxy',
  'prada-2',
  'hail-mary',
  'pegasus-3',
  'minions-monsters',
  'obsession',
]

// การ์ดของเรื่องที่อยู่ใน 10 อันดับ แต่ไม่มีอยู่ใน movies.ts
// ฟิลด์เหมือน CardMovie ใน catalog.ts
// href ชี้กลับมาที่หน้าแรก เช่น /#pegasus-3 เพราะไม่มีหน้ารายเดือนให้ไป
// กุญแจของออบเจกต์ต้องตรงกับรหัสใน mostWatchedOrder
const extraHits: Record<string, CardMovie> = {
  'pegasus-3': {
    id: 'pegasus-3',
    title: 'Pegasus 3',
    director: 'Han Han',
    poster: 'https://upload.wikimedia.org/wikipedia/en/f/fb/Pegasus_3.jpg',
    genres: ['ตลก', 'แอ็กชัน'],
    synopsis: 'ภาคสามของหนังแข่งรถจีนเรื่องนักขับที่กลับมาชิงชัยอีกครั้ง และเป็นหนึ่งในหนังที่คนดูหนาแน่นที่สุดของปี',
    why: 'รายได้เกือบทั้งหมดมาจากนอกอเมริกา จึงเป็นตัวแทนหนังเอเชียที่คนดูมากจริงในปีนี้',
    meta: 'อันดับรายได้ทั่วโลกปี 2026',
    place: 'จีน',
    href: '/#pegasus-3',
  },
  obsession: {
    id: 'obsession',
    title: 'Obsession',
    director: 'Curry Barker',
    poster: 'https://upload.wikimedia.org/wikipedia/en/0/05/Obsession_theatrical_poster.jpeg',
    genres: ['สยองขวัญ'],
    synopsis: 'ชายคนหนึ่งขอพรให้คนที่เขาชอบรักเขาเหนือใคร แล้วความรักนั้นกลายเป็นสิ่งที่เลิกไม่ได้และเลิกรักไม่ได้',
    why: 'หนังสยองทุนน้อยที่คนดูหลั่งเข้าโรงจนแซงหนังใหญ่หลายเรื่อง',
    meta: 'อันดับรายได้ทั่วโลกปี 2026',
    place: 'สหรัฐอเมริกา',
    href: '/#obsession',
  },
}

// รวม 10 อันดับให้เป็นการ์ด แล้วใส่เลขอันดับให้แต่ละใบ
// HomePage เรียกฟังก์ชันนี้ครั้งเดียว แล้วส่งผลเข้า MovieBrowser
//
// เดินทีละรหัสใน mostWatchedOrder
// 1. ถ้ามีใน extraHits ใช้การ์ดนั้นเลย แล้วเติม rank
// 2. ถ้ามีใน movies.ts ส่งเข้า toCard เพื่อประกอบลิงก์หน้ารายเดือน แล้วเติม rank
// 3. ถ้าหาไม่เจอทั้งสองที่ หยุดพร้อมบอกว่ารหัสไหนหาย เพื่อไม่ให้หน้าแรกโชว์อันดับขาดโดยไม่มีใครรู้
export function topWatched2026(): CardMovie[] {
  // ทำแผนที่จากรหัสเรื่องไปยังข้อมูลหนังเต็ม จะได้ไม่ต้องวนหาใหม่ทุกอันดับ
  const byId = new Map(movies.map((movie) => [movie.id, movie]))

  return mostWatchedOrder.map((id, index) => {
    const rank = index + 1 // ลำดับในอาร์เรย์เริ่มที่ 0 จึงบวกหนึ่งเป็นอันดับที่โชว์
    const extra = extraHits[id]
    if (extra) return { ...extra, rank }
    const movie = byId.get(id)
    if (!movie) throw new Error(`missing movie ${id}`)
    return { ...toCard(movie), rank }
  })
}

// คืนรายการหนังน่าดูของปีที่ผู้ใช้เปิด YearPage เรียกฟังก์ชันนี้
//
// ปีอื่นที่ไม่ใช่ 2026 อ่านการ์ดสำเร็จรูปจาก archive.ts
// ถ้าไม่มีปีนั้นในคลัง จะคืนรายการว่าง หน้าเว็บจึงไม่พัง
//
// ปี 2026 ไม่อ่าน archive เพราะเรื่องอยู่เป็นข้อมูลเต็มใน movies.ts
// ฟังก์ชันจึงเดินตาม worthWatching2026 ทีละรหัส แล้วแปลงเป็นการ์ด
// รหัสที่สะกดไม่ตรงจะถูกข้ามไป ต่างจาก topWatched2026 ที่เลือกจะหยุดให้เห็นทันที
export function picksForYear(year: number): CardMovie[] {
  if (year !== 2026) return archiveByYear[year] ?? []

  const byId = new Map(movies.map((movie) => [movie.id, movie]))
  return worthWatching2026.flatMap((id) => {
    const movie = byId.get(id)
    return movie ? [toCard(movie)] : []
  })
}
