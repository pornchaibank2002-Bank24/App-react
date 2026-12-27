import type { ReactNode } from 'react'
import { KeyRound, UserRound } from 'lucide-react'

// โครงหน้าสมาชิกตาม Figma
// จอกว้างมีแถบซ้ายให้สลับ Profile กับ Reset password
// จอแคบใช้แท็บด้านบนแทนแถบซ้าย เพราะพื้นที่ไม่พอวางสองคอลัมน์
function MemberLayout({
  current,
  children,
}: {
  current: 'profile' | 'reset-password'
  children: ReactNode
}) {
  const items = [
    { id: 'profile' as const, href: '/profile', label: 'Profile', icon: UserRound },
    { id: 'reset-password' as const, href: '/reset-password', label: 'Reset password', icon: KeyRound },
  ]

  return (
    <section className="bg-paper px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="hidden md:sticky md:top-[calc(5rem+env(safe-area-inset-top,0px))] md:block md:self-start">
          <div className="rounded-3xl bg-sand p-3">
            <p className="px-3 pt-2 text-xs tracking-[0.16em] text-mist">MEMBER</p>
            <nav className="mt-3 grid gap-1" aria-label="เมนูสมาชิก">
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
          </div>
        </aside>

        <div>
          <div className="mb-4 grid grid-cols-2 gap-2 md:hidden">
            {items.map((item) => {
              const active = current === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-11 items-center justify-center rounded-full text-sm ${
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

export default MemberLayout
