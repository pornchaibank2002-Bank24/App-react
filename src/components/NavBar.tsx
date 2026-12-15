import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { clearAccount, readAccount, type Account } from '../lib/account'
import MonthMenu from './MonthMenu'
import YearMenu from './YearMenu'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu'

// แถบเมนูตรึงบนสุดทุกหน้า: เลือกเดือนหรือปีทางซ้าย กลับหน้าแรกทางขวา
// current บอกว่าเปิดหน้าไหนอยู่ เพื่อระบายสีปุ่ม "หน้าแรก"
// activeMonth กับ activeYear ส่งต่อไปให้เมนูระบายสีเดือนหรือปีที่เปิดอยู่
function NavBar({
  current,
  activeMonth,
  activeYear,
}: {
  current: 'home' | 'month' | 'year' | 'login' | 'register' | 'not-found'
  activeMonth?: number
  activeYear?: number
}) {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white/95 px-3 pt-[max(0.5rem,env(safe-area-inset-top,0px))] pb-2 backdrop-blur-sm sm:px-8">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <MonthMenu activeMonth={activeMonth} />
          <YearMenu activeYear={activeYear} />
        </div>

        <div className="flex items-center gap-1.5">
          {/* จอกว้างโชว์ปุ่มหน้าแรก จอแคบซ่อนเพื่อไม่ให้แถบบนล้น */}
          <div className="hidden items-center gap-1.5 md:flex">
            <a
              href="/"
              aria-current={current === 'home' ? 'page' : undefined}
              className={`inline-flex min-h-11 items-center rounded-full border px-3 text-xs transition-colors sm:px-4 ${
                current === 'home' ? 'border-stone bg-stone text-white' : 'border-line-strong text-stone hover:bg-sand'
              }`}
            >
              หน้าแรก
            </a>
          </div>
          {/* ปุ่มขวาบนทุกขนาดจอ เปิด Dropdown Menu ของ shadcn
              ข้างในเป็น Log in กับ Sign up
              จอกว้างมีปุ่มหน้าแรกอยู่ทางซ้ายของปุ่มนี้ */}
          <MobileNavMenu />
        </div>
      </div>
    </nav>
  )
}

// เมนูบัญชีมุมขวาบน โชว์ทุกขนาดจอ ไม่ใช่แค่จอมือถือ
// เหตุผล: คนเปิดจอกว้างต้องเห็นปุ่ม Log in กับ Sign up ด้วย
// ปุ่มหน้าแรกอยู่ทางซ้ายของไอคอนนี้ ปุ่ม "เดือนนี้" ถูกเอาออกแล้ว
//
// ลำดับที่เกิดขึ้น
// 1. กดไอคอนสามขีด แผงของ shadcn Dropdown Menu เปิดใต้ปุ่ม
// 2. ยังไม่เข้าสู่ระบบ: Log in ไป /login, Sign up ไป /register
//    ใช้ลิงก์ <a> เพราะเว็บนี้เปลี่ยนหน้าด้วยที่อยู่ ไม่ได้ใช้เราเตอร์
// 3. เข้าแล้ว: แผงเปลี่ยนเป็นชื่อกับปุ่มออกจากระบบ
//
// อ่านบัญชีใน useEffect ไม่ใช่ตอนเรนเดอร์รอบแรก
// เหตุผล: เซิร์ฟเวอร์ไม่มี localStorage ถ้าวาดชื่อตั้งแต่รอบแรก
// HTML จากเซิร์ฟเวอร์จะไม่ตรงกับเบราว์เซอร์ แล้ว React เตือน hydration ไม่ตรง
// รอบแรกจึงเป็นปุ่ม Log in กับ Sign up เสมอ พออ่านชื่อได้ค่อยเปลี่ยน
function MobileNavMenu() {
  // null = ยังไม่รู้ชื่อ หรือยังไม่เข้าสู่ระบบ
  const [account, setAccount] = useState<Account | null>(null)
  // รอบนี้รันเฉพาะในเบราว์เซอร์ หลังวาดปุ่มสองเม็ดไปแล้ว
  useEffect(() => {
    setAccount(readAccount())
  }, [])

  return (
    <DropdownMenu>
      {/* ปุ่มสามขีด มุมขวาของแถบบน กดแล้วแผงเปิดใต้ปุ่ม */}
      <DropdownMenuTrigger
        aria-label="เมนูบัญชี"
        className="inline-flex size-11 items-center justify-center rounded-full text-stone transition-colors hover:bg-sand"
      >
        <Menu aria-hidden="true" className="size-5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={12} className="flex w-72 flex-col gap-4 rounded-3xl bg-white p-4">
        {account ? (
          <>
            <p className="px-2 text-center text-sm text-copy">สวัสดี {account.name}</p>
            {/* clearAccount ลบชื่อในเครื่อง setAccount(null) สลับแผงกลับเป็นสองปุ่มทันที
                ไม่ต้องโหลดหน้าใหม่ เพราะ state อยู่ที่เมนูนี้ */}
            <DropdownMenuItem
              className="min-h-12 justify-center rounded-full bg-stone px-6 text-sm text-white data-highlighted:bg-ink data-highlighted:text-white"
              onClick={() => {
                clearAccount()
                setAccount(null)
              }}
            >
              ออกจากระบบ
            </DropdownMenuItem>
          </>
        ) : (
          <>
            {/* Log in: ขอบเข้ม พื้นขาวนิ่งไว้แม้ตอนโฟกัส
                เหตุผล: เปิดเมนูแล้วแถวแรกถูกโฟกัส ถ้าเปลี่ยนสีตอนโฟกัสจะไม่เหมือนปุ่มในภาพ */}
            <DropdownMenuLinkItem
              href="/login"
              className="min-h-12 justify-center rounded-full border border-stone bg-white px-6 text-sm text-stone data-highlighted:bg-white data-highlighted:text-stone"
            >
              Log in
            </DropdownMenuLinkItem>
            {/* Sign up: พื้นเข้มตัวอักษรขาว คนละแบบกับ Log in เพื่อให้ปุ่มหลักเด่นกว่า */}
            <DropdownMenuLinkItem
              href="/register"
              className="min-h-12 justify-center rounded-full bg-stone px-6 text-sm text-white data-highlighted:bg-stone data-highlighted:text-white"
            >
              Sign up
            </DropdownMenuLinkItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default NavBar
