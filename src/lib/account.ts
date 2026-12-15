// บัญชีของผู้ใช้บนเบราว์เซอร์เครื่องนี้เครื่องเดียว
// ไม่มีเซิร์ฟเวอร์สมาชิก จึงไม่ได้ส่งอีเมลหรือรหัสผ่านออกไปไหน
//
// ทำไมใช้ localStorage
// ปิดแท็บแล้วเปิดใหม่ ชื่อยังอยู่ จนกว่าจะกดออกจากระบบ
// sessionStorage จะหายเมื่อปิดแท็บ คนที่กลับมาวันถัดไปต้องกรอกใหม่ทั้งที่เว็บนี้ไม่มีบัญชีจริง
//
// จำได้แค่ชื่อกับอีเมล รหัสผ่านใช้ตรวจว่าช่องไม่ว่างตอนกดปุ่ม แล้วทิ้งไป
// เหตุผล: เก็บรหัสผ่านในเบราว์เซอร์อ่านกลับได้ ไม่มีประโยชน์เพราะไม่มีเซิร์ฟเวอร์มาตรวจ
// เครื่องหนึ่งจำได้หนึ่งบัญชี สมัครหรือเข้าสู่ระบบครั้งใหม่จะทับของเก่า
//
// ใครเรียกไฟล์นี้
// - LoginPage กับ RegisterPage เรียก saveAccount หลังกรอกผ่าน
// - NavBar เรียก readAccount ตอนเปิดเมนู และ clearAccount ตอนออกจากระบบ

const STORAGE_KEY = 'film-account'

export type Account = {
  name: string
  email: string
}

// อ่านบัญชีที่เคยบันทึก เรียกได้ทั้งตอนเรนเดอร์ในเบราว์เซอร์
// บนเซิร์ฟเวอร์ไม่มี localStorage จึงคืน null หน้าจะวาดเป็นผู้ที่ยังไม่เข้าสู่ระบบ
export function readAccount(): Account | null {
  if (typeof localStorage === 'undefined') return null
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as Partial<Account>
    if (!parsed.name || !parsed.email) return null
    return { name: parsed.name, email: parsed.email }
  } catch {
    // ค่าในเครื่องเสีย ลบทิ้งแล้วถือว่ายังไม่เข้าสู่ระบบ
    localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

// จำชื่อกับอีเมลหลังสมัครหรือเข้าสู่ระบบสำเร็จ
export function saveAccount(account: Account) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(account))
}

// ลบบัญชีออกจากเครื่องนี้ ใช้ตอนกดออกจากระบบ
export function clearAccount() {
  localStorage.removeItem(STORAGE_KEY)
}
