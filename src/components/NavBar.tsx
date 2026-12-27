import { useEffect, useState } from 'react'
import { KeyRound, LayoutDashboard, LogOut, Menu, UserRound } from 'lucide-react'
import { ACCOUNT_EVENT, clearAccount, readAccount, type Account } from '../lib/account'
import MonthMenu from './MonthMenu'
import NotificationMenu from './NotificationMenu'
import UserAvatar from './UserAvatar'
import YearMenu from './YearMenu'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu'

type NavCurrent =
  | 'home'
  | 'month'
  | 'year'
  | 'login'
  | 'register'
  | 'post'
  | 'profile'
  | 'reset-password'
  | 'admin'
  | 'not-found'

// แถบเมนูตรึงบนสุดทุกหน้า
// ยังไม่เข้าสู่ระบบ: หน้าหลักใช้แฮมเบอร์เกอร์ หน้าอื่นโชว์ Log in กับ Sign up
// เข้าแล้ว: มีกระดิ่งแจ้งเตือน และเมนู Profile, Reset password, Admin panel, Log out
function NavBar({
  current,
  activeMonth,
  activeYear,
}: {
  current: NavCurrent
  activeMonth?: number
  activeYear?: number
}) {
  const [account, setAccount] = useState<Account | null>(null)

  useEffect(() => {
    function syncAccount() {
      setAccount(readAccount())
    }
    syncAccount()
    window.addEventListener(ACCOUNT_EVENT, syncAccount)
    window.addEventListener('storage', syncAccount)
    return () => {
      window.removeEventListener(ACCOUNT_EVENT, syncAccount)
      window.removeEventListener('storage', syncAccount)
    }
  }, [])

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white/95 px-3 pt-[max(0.5rem,env(safe-area-inset-top,0px))] pb-2 backdrop-blur-sm sm:px-8">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <MonthMenu activeMonth={activeMonth} />
          <YearMenu activeYear={activeYear} />
        </div>

        <div className="flex items-center gap-1.5">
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
          {account ? (
            <>
              <NotificationMenu />
              <LoggedInMenu account={account} />
            </>
          ) : current === 'home' ? (
            <GuestHomeMenu />
          ) : (
            <GuestAccountNav current={current} />
          )}
        </div>
      </div>
    </nav>
  )
}

function GuestHomeMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="เมนูบัญชี"
        className="inline-flex size-11 items-center justify-center rounded-full text-stone transition-colors hover:bg-sand"
      >
        <Menu aria-hidden="true" className="size-5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={12} className="flex w-72 flex-col gap-4 rounded-3xl bg-white p-4">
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
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function GuestAccountNav({ current }: { current: string }) {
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

function LoggedInMenu({ account }: { account: Account }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="เมนูสมาชิก"
        className="inline-flex min-h-11 items-center gap-2 rounded-full px-1.5 text-stone transition-colors hover:bg-sand sm:pr-3"
      >
        <UserAvatar src={account.avatar} name={account.name} size="sm" />
        <span className="hidden max-w-28 truncate text-xs sm:inline">{account.name}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={12} className="w-64 rounded-3xl bg-white p-2">
        <div className="flex items-center gap-3 px-3 py-2">
          <UserAvatar src={account.avatar} name={account.name} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-sm text-ink">{account.name}</p>
            <p className="truncate text-xs text-ash">{account.email}</p>
          </div>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuLinkItem href="/profile" className="min-h-11 rounded-2xl px-3">
          <UserRound aria-hidden="true" />
          Profile
        </DropdownMenuLinkItem>
        <DropdownMenuLinkItem href="/reset-password" className="min-h-11 rounded-2xl px-3">
          <KeyRound aria-hidden="true" />
          Reset password
        </DropdownMenuLinkItem>
        {account.role === 'admin' ? (
          <DropdownMenuLinkItem href="/admin" className="min-h-11 rounded-2xl px-3">
            <LayoutDashboard aria-hidden="true" />
            Admin panel
          </DropdownMenuLinkItem>
        ) : null}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="min-h-11 rounded-2xl px-3"
          onClick={() => {
            clearAccount()
            window.location.assign('/')
          }}
        >
          <LogOut aria-hidden="true" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default NavBar
