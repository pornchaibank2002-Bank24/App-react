import MonthMenu from './MonthMenu'
import YearMenu from './YearMenu'

function NavBar({
  current,
  activeMonth,
  activeYear,
}: {
  current: 'home' | 'month' | 'year' | 'not-found'
  activeMonth?: number
  activeYear?: number
}) {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-[#e8e6e2] bg-[#faf9f7]/95 px-3 pt-[max(0.5rem,env(safe-area-inset-top,0px))] pb-2 backdrop-blur-sm sm:px-8">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <MonthMenu activeMonth={activeMonth} />
          <YearMenu activeYear={activeYear} />
        </div>

        <div className="flex items-center gap-1.5">
          <a
            href="/"
            aria-current={current === 'home' ? 'page' : undefined}
            className={`inline-flex min-h-11 items-center rounded-full border px-3 text-xs sm:px-4 ${
              current === 'home'
                ? 'border-[#292722] bg-[#292722] text-white'
                : 'border-[#bdb9b2] text-[#292722]'
            }`}
          >
            หน้าแรก
          </a>
          <a
            href="/2026/12"
            className="inline-flex min-h-11 items-center rounded-full bg-[#a6b89b] px-3 text-xs font-medium text-[#292722] sm:px-4"
          >
            เดือนนี้
          </a>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
