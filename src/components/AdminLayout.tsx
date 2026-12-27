import type { ReactNode } from 'react'
import { Bell, FileText, FolderOpen, Globe, KeyRound, LogOut, UserRound } from 'lucide-react'
import { clearAccount } from '../lib/account'

export type AdminNav =
  | 'articles'
  | 'categories'
  | 'profile'
  | 'notifications'
  | 'reset-password'

const items = [
  { id: 'articles' as const, href: '/admin', label: 'Article management', icon: FileText },
  { id: 'categories' as const, href: '/admin/categories', label: 'Category management', icon: FolderOpen },
  { id: 'profile' as const, href: '/admin/profile', label: 'Profile', icon: UserRound },
  { id: 'notifications' as const, href: '/admin/notifications', label: 'Notification', icon: Bell },
  { id: 'reset-password' as const, href: '/admin/reset-password', label: 'Reset password', icon: KeyRound },
]

// โครงหน้า Admin ตาม Figma
// จอกว้างมีแถบซ้าย 5 เมนู จอแคบให้เมนูขึ้นบรรทัดใหม่ด้านบน เพื่อไม่ให้ดันหน้ากว้างเกินจอ
function AdminLayout({ current, children }: { current: AdminNav; children: ReactNode }) {
  return (
    <section className="bg-paper px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto grid min-w-0 max-w-6xl gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <aside className="hidden lg:sticky lg:top-[calc(5rem+env(safe-area-inset-top,0px))] lg:block lg:self-start">
          <div className="rounded-3xl bg-sand p-3">
            <p className="px-3 pt-2 text-xs tracking-[0.16em] text-mist">ADMIN</p>
            <nav className="mt-3 grid gap-1" aria-label="เมนูแอดมิน">
              {items.map((item) => {
                const Icon = item.icon
                const active = current === item.id
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-2xl px-3 text-sm transition-colors ${
                      active ? 'bg-stone text-white' : 'text-stone hover:bg-white'
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-4" />
                    {item.label}
                  </a>
                )
              })}
            </nav>
            <div className="mt-3 grid gap-1 border-t border-line pt-3">
              <a
                href="/"
                className="inline-flex min-h-11 items-center gap-2 rounded-2xl px-3 text-sm text-stone hover:bg-white"
              >
                <Globe aria-hidden="true" className="size-4" />
                กลับหน้าเว็บ
              </a>
              <button
                type="button"
                className="inline-flex min-h-11 items-center gap-2 rounded-2xl px-3 text-left text-sm text-stone hover:bg-white"
                onClick={() => {
                  clearAccount()
                  window.location.assign('/')
                }}
              >
                <LogOut aria-hidden="true" className="size-4" />
                Log out
              </button>
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap gap-2 lg:hidden">
            {items.map((item) => {
              const active = current === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-11 shrink-0 items-center justify-center rounded-full px-4 text-sm ${
                    active ? 'bg-stone text-white' : 'border border-line-strong bg-white text-stone'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </div>
          {children}
        </div>
      </div>
    </section>
  )
}

export default AdminLayout
