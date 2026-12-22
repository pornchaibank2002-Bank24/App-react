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

// แถบเมนูตรึงบนสุดทุกหน้า: เลือกเดือนหรือปีทางซ้าย กลับหน้าแรกและบัญชีทางขวา
// current มาจาก App.tsx เป็นชื่อหน้าที่ route.ts จับได้
// activeMonth กับ activeYear ส่งต่อไปให้เมนูระบายสีเดือนหรือปีที่เปิดอยู่
//
// ตามโจทย์ข้อ 1 ผู้ใช้ต้องเข้า Sign up และ Log in จากแถบเมนูได้
// หน้าหลักใช้ปุ่มแฮมเบอร์เกอร์ เพราะหน้ารายการหนังแน่น
// กดแล้วแผง Log in กับ Sign up เลื่อนลงมา
// หน้าอื่นโชว์ปุ่มสองเม็ดมุมขวาบนโดยตรง เพราะไม่มีรายการหนังแย่งที่
function NavBar({
  current,
  activeMonth,
  activeYear,
}: {
  current: 'home' | 'month' | 'year' | 'login' | 'register' | 'post' | 'not-found'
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
          {/* แยกสองคอมโพเนนต์เพราะปุ่มคนละแบบ แต่ทั้งคู่เรียก readAccount ก้อนเดียวกัน */}
          {current === 'home' ? <HomeAccountMenu /> : <AccountNav current={current} />}
        </div>
      </div>
    </nav>
  )
}

// เมนูบัญชีหน้าหลัก มุมขวาบน
// กดไอคอนสามขีดแล้ว DropdownMenu ของ shadcn เปิดแผงใต้ปุ่ม
// ยังไม่เข้าสู่ระบบ: ลิงก์ Log in ไป /login และ Sign up ไป /register
// เข้าแล้ว: แผงเปลี่ยนเป็นชื่อกับปุ่มออกจากระบบ
//
// ใช้ลิงก์ <a> ไม่ใช่เราเตอร์ เพราะเว็บนี้เปลี่ยนหน้าด้วยที่อยู่
// App.tsx อ่าน pathname แล้วเลือกหน้า
//
// อ่านบัญชีใน useEffect ไม่ใช่ตอนเรนเดอร์รอบแรก
// เหตุผล: เซิร์ฟเวอร์ไม่มี localStorage ถ้าวาดชื่อตั้งแต่รอบแรก
// HTML จากเซิร์ฟเวอร์จะไม่ตรงกับเบราว์เซอร์ แล้ว React เตือน hydration ไม่ตรง
// รอบแรกจึงเป็นไอคอนเปล่า พออ่านชื่อได้ค่อยเปลี่ยนเนื้อในแผง
function HomeAccountMenu() {
  // null = ยังไม่รู้ชื่อ หรือยังไม่เข้าสู่ระบบ
  const [account, setAccount] = useState<Account | null>(null)

  useEffect(() => {
    setAccount(readAccount())
  }, [])

  return (
    <DropdownMenu>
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
            {/* clearAccount ลบ film-account setAccount(null) สลับแผงกลับเป็นสองลิงก์ทันที
                ไม่โหลดหน้าใหม่ เพราะ state อยู่ที่เมนูนี้ */}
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
                เปิดเมนูแล้วแถวแรกถูกโฟกัส ถ้าเปลี่ยนสีตอนโฟกัสจะไม่เหมือนปุ่มในภาพ */}
            <DropdownMenuLinkItem
              href="/login"
              className="min-h-12 justify-center rounded-full border border-stone bg-white px-6 text-sm text-stone data-highlighted:bg-white data-highlighted:text-stone"
            >
              Log in
            </DropdownMenuLinkItem>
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

// ปุ่มบัญชีของหน้าอื่นที่ไม่ใช่หน้าหลัก
// ยังไม่เข้าสู่ระบบ: Log in ขอบเข้ม, Sign up พื้นเข้ม
// เข้าแล้ว: โชว์ชื่อกับปุ่มออกจากระบบ
//
// current ใช้ระบายสีปุ่มของหน้าที่เปิดอยู่
// อยู่หน้า /login ปุ่ม Log in จะเข้ม อยู่หน้า /register ปุ่ม Sign up จะเข้ม
//
// อ่านบัญชีใน useEffect ด้วยเหตุผลเดียวกับ HomeAccountMenu
function AccountNav({ current }: { current: string }) {
  const [account, setAccount] = useState<Account | null>(null)

  useEffect(() => {
    setAccount(readAccount())
  }, [])

  if (account) {
    return (
      <div className="flex items-center gap-1.5">
        {/* จอแคบซ่อนชื่อ เหลือปุ่มออกจากระบบ เพื่อไม่ให้แถบบนล้น */}
        <p className="hidden max-w-36 truncate text-xs text-copy sm:block">สวัสดี {account.name}</p>
        <button
          type="button"
          className="inline-flex min-h-11 items-center rounded-full bg-stone px-3 text-xs text-white transition-colors hover:bg-ink sm:px-4"
          onClick={() => {
            clearAccount()
            setAccount(null)
          }}
        >
          ออกจากระบบ
        </button>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-1.5">
      <a
        href="/login"
        aria-current={current === 'login' ? 'page' : undefined}
        className={`inline-flex min-h-11 items-center rounded-full border px-3 text-xs transition-colors sm:px-4 ${
          current === 'login' ? 'border-stone bg-stone text-white' : 'border-stone bg-white text-stone hover:bg-sand'
        }`}
      >
        Log in
      </a>
      <a
        href="/register"
        aria-current={current === 'register' ? 'page' : undefined}
        className={`inline-flex min-h-11 items-center rounded-full px-3 text-xs text-white transition-colors sm:px-4 ${
          current === 'register' ? 'bg-ink' : 'bg-stone hover:bg-ink'
        }`}
      >
        Sign up
      </a>
    </div>
  )
}

export default NavBar
