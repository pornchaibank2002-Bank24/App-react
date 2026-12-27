// ข้อความสำเร็จหลังบันทึกในหน้า Admin
// เว็บนี้เปลี่ยนหน้าด้วยการโหลดใหม่ toast จึงหายถ้าโชว์ก่อนย้ายหน้า
// หน้าฟอร์มฝากข้อความไว้ใน sessionStorage แล้วหน้ารายการอ่านมาโชว์ต่อ

const FLASH_KEY = 'film-admin-flash'

export type AdminFlash = {
  title: string
  description: string
}

export function setAdminFlash(flash: AdminFlash) {
  sessionStorage.setItem(FLASH_KEY, JSON.stringify(flash))
}

export function takeAdminFlash(): AdminFlash | null {
  const raw = sessionStorage.getItem(FLASH_KEY)
  if (!raw) return null
  sessionStorage.removeItem(FLASH_KEY)
  try {
    const parsed = JSON.parse(raw) as Partial<AdminFlash>
    if (!parsed.title || !parsed.description) return null
    return { title: parsed.title, description: parsed.description }
  } catch {
    return null
  }
}
